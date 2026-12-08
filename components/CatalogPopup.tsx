"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, CheckCircle2, Download, ExternalLink, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { trackFormSubmit } from "@/lib/ghl-track";
import { recordFormSubmission } from "@/lib/ga4-events";
import { notifyLotlineLead } from "@/lib/lotline-lead";
import { getTrackingParams } from "@/lib/tracking-params";

interface CatalogFormData {
  name: string;
  phone: string;
  email: string;
  zipCode: string;
}

const WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/20240386/uwfjnan/";
const SUMMIT_AI_WEBHOOK_URL = process.env.NEXT_PUBLIC_SUMMIT_AI_URL
  ? `${process.env.NEXT_PUBLIC_SUMMIT_AI_URL}/api/webhook/website-form`
  : "https://summit-ai-nextjs.vercel.app/api/webhook/website-form";

const ACCESS_STORAGE_KEY = "summitCatalogAccess";
const DISMISSED_STORAGE_KEY = "summitCatalogPopupDismissedAt";
const DISMISSED_SESSION_KEY = "summitCatalogPopupDismissedSession";
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const HOMEPAGE_AUTO_OPEN_DELAY_MS = 1_500;
const EXIT_INTENT_MIN_TIME_MS = 3_000;

const CATALOG_PDF_URL = "/downloads/summit-product-catalog.pdf";
const CATALOG_DOWNLOAD_FILENAME = "Summit-Portable-Buildings-Catalog.pdf";
const CATALOG_COVER_URL = "/images/catalog-cover.jpg";
const ESTIMATED_CATALOG_BYTES = 6_920_000; // ~6.6 MB fallback when Content-Length is omitted

type DownloadStatus = "idle" | "downloading" | "complete" | "error";

function formatMegabytes(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function triggerDirectPdfDownload(href: string = CATALOG_PDF_URL) {
  const link = document.createElement("a");
  link.href = href;
  link.download = CATALOG_DOWNLOAD_FILENAME;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function saveBlobAsFile(blob: Blob) {
  const objectUrl = URL.createObjectURL(blob);
  triggerDirectPdfDownload(objectUrl);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 15_000);
}

export function CatalogPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [justMinimized, setJustMinimized] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<DownloadStatus>("idle");
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadedBytes, setDownloadedBytes] = useState(0);
  const [totalBytes, setTotalBytes] = useState(ESTIMATED_CATALOG_BYTES);
  const [formData, setFormData] = useState<CatalogFormData>({
    name: "",
    phone: "",
    email: "",
    zipCode: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CatalogFormData, string>>
  >({});
  const [honeypot, setHoneypot] = useState("");
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const landingUrlRef = useRef("");
  const hasAutoTriggeredRef = useRef(false);
  const mountedAtRef = useRef<number>(Date.now());
  const cachedPdfBlobRef = useRef<Blob | null>(null);
  const downloadInFlightRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const minimizeTimerRef = useRef<number | null>(null);
  const { toast } = useToast();

  const isHomepage = pathname === "/";

  // Routes where auto-popup should stay quiet (buyers-guide has its own modal; admin is internal)
  const isSuppressedRoute =
    !pathname ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/buyers-guide") ||
    pathname.startsWith("/3d-configurator");

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      if (minimizeTimerRef.current) {
        window.clearTimeout(minimizeTimerRef.current);
      }
    };
  }, []);

  const startCatalogDownload = useCallback(async () => {
    if (downloadInFlightRef.current) return;

    // Instant re-download if already fetched this session
    if (cachedPdfBlobRef.current) {
      setTotalBytes(cachedPdfBlobRef.current.size);
      setDownloadedBytes(cachedPdfBlobRef.current.size);
      setDownloadProgress(100);
      setDownloadStatus("complete");
      saveBlobAsFile(cachedPdfBlobRef.current);
      return;
    }

    downloadInFlightRef.current = true;
    setDownloadStatus("downloading");
    setDownloadProgress(0);
    setDownloadedBytes(0);
    setTotalBytes(ESTIMATED_CATALOG_BYTES);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch(CATALOG_PDF_URL, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Catalog fetch failed (${response.status})`);
      }

      const contentLengthHeader = response.headers.get("content-length");
      const parsedLength = contentLengthHeader ? Number(contentLengthHeader) : 0;
      const expectedTotal =
        Number.isFinite(parsedLength) && parsedLength > 0
          ? parsedLength
          : ESTIMATED_CATALOG_BYTES;
      setTotalBytes(expectedTotal);

      if (!response.body) {
        const blob = await response.blob();
        cachedPdfBlobRef.current = blob;
        setDownloadedBytes(blob.size);
        setTotalBytes(blob.size);
        setDownloadProgress(100);
        setDownloadStatus("complete");
        saveBlobAsFile(blob);
        return;
      }

      const reader = response.body.getReader();
      const chunks: BlobPart[] = [];
      let received = 0;
      let lastUiUpdate = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.byteLength;

          const now = Date.now();
          if (now - lastUiUpdate >= 60) {
            lastUiUpdate = now;
            const denominator = Math.max(expectedTotal, received);
            const pct = Math.min(99, Math.round((received / denominator) * 100));
            setDownloadedBytes(received);
            setDownloadProgress(pct);
          }
        }
      }

      const blob = new Blob(chunks, { type: "application/pdf" });
      cachedPdfBlobRef.current = blob;
      setDownloadedBytes(received || blob.size);
      setTotalBytes(received || blob.size);
      setDownloadProgress(100);
      setDownloadStatus("complete");
      saveBlobAsFile(blob);
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("Catalog streaming download failed, falling back:", error);
      setDownloadStatus("error");
      triggerDirectPdfDownload();
    } finally {
      downloadInFlightRef.current = false;
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    landingUrlRef.current = window.location.href;
    const tracking = getTrackingParams();
    if (Object.keys(tracking).length > 0) setUtmParams(tracking);

    const storedAccess = localStorage.getItem(ACCESS_STORAGE_KEY) === "true";
    setHasAccess(storedAccess);
    setShowFloatingButton(true);

    // Direct link support: ?catalog=1 opens immediately
    const params = new URLSearchParams(window.location.search);
    if (params.get("catalog") === "1" && !pathname?.startsWith("/admin")) {
      hasAutoTriggeredRef.current = true;
      setIsOpen(true);
    }
  }, [pathname]);

  const shouldAutoOpen = useCallback((): boolean => {
    if (isSuppressedRoute || hasAutoTriggeredRef.current) return false;
    try {
      if (localStorage.getItem(ACCESS_STORAGE_KEY) === "true") return false;
      if (sessionStorage.getItem(DISMISSED_SESSION_KEY) === "true") return false;
      const dismissedRaw = localStorage.getItem(DISMISSED_STORAGE_KEY);
      if (dismissedRaw) {
        const dismissedAt = Number(dismissedRaw);
        if (
          Number.isFinite(dismissedAt) &&
          Date.now() - dismissedAt < DISMISS_COOLDOWN_MS
        ) {
          return false;
        }
      }
    } catch {
      return false;
    }
    return true;
  }, [isSuppressedRoute]);

  useEffect(() => {
    if (isSuppressedRoute) return;
    mountedAtRef.current = Date.now();

    let timer: number | undefined;
    if (isHomepage) {
      timer = window.setTimeout(() => {
        if (shouldAutoOpen()) {
          hasAutoTriggeredRef.current = true;
          setIsOpen(true);
        }
      }, HOMEPAGE_AUTO_OPEN_DELAY_MS);
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 0) return;
      if (Date.now() - mountedAtRef.current < EXIT_INTENT_MIN_TIME_MS) return;
      if (shouldAutoOpen()) {
        hasAutoTriggeredRef.current = true;
        setIsOpen(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isHomepage, isSuppressedRoute, shouldAutoOpen]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setJustMinimized(true);
      if (minimizeTimerRef.current) {
        window.clearTimeout(minimizeTimerRef.current);
      }
      minimizeTimerRef.current = window.setTimeout(() => {
        setJustMinimized(false);
      }, 2500);

      if (!hasAccess) {
        try {
          sessionStorage.setItem(DISMISSED_SESSION_KEY, "true");
          localStorage.setItem(DISMISSED_STORAGE_KEY, String(Date.now()));
        } catch {
          // ignore storage errors
        }
      }
    } else {
      setJustMinimized(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CatalogFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(
        formData.phone.trim()
      )
    ) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "Zip code is required";
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode.trim())) {
      newErrors.zipCode = "Please enter a valid 5-digit zip code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateHtmlContent = (data: CatalogFormData): string => {
    const utmDisplay = Object.entries(utmParams)
      .map(([k, v]) => `${escapeHtml(k)}=${escapeHtml(v)}`)
      .join(", ");
    const pageUrl = escapeHtml(landingUrlRef.current || window.location.href);
    return `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
        <h2 style="color: #333; margin-bottom: 20px;">New Product Catalog Download Request</h2>
        <table style="background-color: white; padding: 20px; border-radius: 8px; width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Name:</td>
            <td style="padding: 12px; color: #333;">${escapeHtml(data.name)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Phone:</td>
            <td style="padding: 12px; color: #333;">${escapeHtml(data.phone)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Email:</td>
            <td style="padding: 12px; color: #333;">${escapeHtml(data.email)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Zip Code:</td>
            <td style="padding: 12px; color: #333;">${escapeHtml(data.zipCode)}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Form Type:</td>
            <td style="padding: 12px; color: #333;">Product Catalog</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Page URL:</td>
            <td style="padding: 12px; color: #333;">${pageUrl}</td>
          </tr>
          ${
            Object.keys(utmParams).length > 0
              ? `
          <tr style="background-color: #fff3cd;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Ad Source:</td>
            <td style="padding: 12px; color: #333;">${utmDisplay}</td>
          </tr>`
              : ""
          }
        </table>
        <p style="margin-top: 20px; color: #777; font-size: 12px;">
          Submitted on ${new Date().toLocaleString()}
        </p>
      </div>
    `;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check - silently succeed without sending webhooks
    if (honeypot) {
      try {
        localStorage.setItem(ACCESS_STORAGE_KEY, "true");
      } catch {
        // ignore storage errors
      }
      setHasAccess(true);
      void startCatalogDownload();
      return;
    }

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fill out all required fields correctly.",
        variant: "destructive",
      });
      return;
    }

    const trimmed = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      zipCode: formData.zipCode.trim(),
    };
    const nameParts = trimmed.name.split(/\s+/);
    const submittedUrl = landingUrlRef.current || window.location.href;
    const submittedAt = new Date().toISOString();
    const htmlContent = generateHtmlContent(trimmed);

    // 1. GHL external-tracking via same-origin proxy
    trackFormSubmit({
      formId: "Summit Product Catalog",
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" "),
      email: trimmed.email,
      phone: trimmed.phone,
      postalCode: trimmed.zipCode,
      tracking: utmParams,
    });

    // 2. Lotline lead capture (fire-and-forget)
    notifyLotlineLead(
      {
        name: trimmed.name,
        firstName: nameParts[0] || "",
        lastName: nameParts.slice(1).join(" "),
        phone: trimmed.phone,
        email: trimmed.email,
        zipCode: trimmed.zipCode,
        interest: "Product Catalog",
        landing_url: submittedUrl,
        tracking: utmParams,
      },
      { keepalive: true }
    );

    // 3. Summit AI + Zapier (GHL CRM) webhooks in background so PDF download starts immediately
    const formPayload = new URLSearchParams();
    formPayload.append("name", trimmed.name);
    formPayload.append("phone", trimmed.phone);
    formPayload.append("email", trimmed.email);
    formPayload.append("zipCode", trimmed.zipCode);
    formPayload.append("source", "Product Catalog");
    formPayload.append("timestamp", submittedAt);
    formPayload.append("page_submitted_from", submittedUrl);
    formPayload.append("htmlContent", htmlContent);
    Object.entries(utmParams).forEach(([key, val]) =>
      formPayload.append(key, val)
    );

    const summitAiData = {
      full_name: trimmed.name,
      phone: trimmed.phone,
      email: trimmed.email,
      zip_code: trimmed.zipCode,
      form_type: "catalog_download",
      page_submitted_from: submittedUrl,
      submitted_at: submittedAt,
      html_content: htmlContent,
      ...utmParams,
    };

    void fetch(SUMMIT_AI_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(summitAiData),
      keepalive: true,
    }).catch((error) => {
      console.error("Summit AI catalog webhook error:", error);
    });

    void fetch(WEBHOOK_URL, {
      method: "POST",
      body: formPayload,
      keepalive: true,
    }).catch((error) => {
      console.error("Zapier catalog webhook error:", error);
    });

    recordFormSubmission("catalog_download");

    try {
      localStorage.setItem(ACCESS_STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
    setHasAccess(true);
    void startCatalogDownload();
  };

  const handleInputChange = (field: keyof CatalogFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {showFloatingButton && !isOpen && !pathname?.startsWith("/buyers-guide") && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Download our free product catalog"
          className={cn(
            "fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/15 transition-all hover:bg-navy-dark hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 animate-in fade-in slide-in-from-bottom-2 duration-300",
            justMinimized && "ring-2 ring-secondary ring-offset-2"
          )}
        >
          {downloadStatus === "downloading" ? (
            <>
              <Loader2 className="h-4 w-4 text-secondary animate-spin" />
              <span>Downloading… {downloadProgress}%</span>
            </>
          ) : (
            <>
              <BookOpen className="h-4 w-4 text-secondary" />
              <span>Free Catalog</span>
            </>
          )}
        </button>
      )}

      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="p-0 overflow-hidden sm:max-w-[700px] border-0 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left visual panel */}
            <div className="md:col-span-5 bg-gradient-to-b from-navy to-navy-dark p-6 text-white flex flex-col items-center justify-center text-center">
              <span className="inline-block rounded-full bg-secondary/20 border border-secondary/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white mb-4">
                Free 20-Page Catalog
              </span>
              <div className="w-36 sm:w-44 md:w-48 rounded-md overflow-hidden shadow-xl ring-1 ring-white/20 mb-4 bg-white">
                <img
                  src={CATALOG_COVER_URL}
                  alt="Summit Portable Buildings Product Catalog Cover"
                  className="w-full h-auto block"
                />
              </div>
              <ul className="text-left text-xs text-white/85 space-y-1.5 w-full max-w-[220px]">
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">•</span>
                  <span>Sheds, Barns, Garages &amp; Cabins</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">•</span>
                  <span>Specs, Sizing &amp; Construction Details</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary font-bold">•</span>
                  <span>Colors, Siding &amp; Upgrade Options</span>
                </li>
              </ul>
            </div>

            {/* Right form / unlocked panel */}
            <div className="md:col-span-7 p-6 bg-background flex flex-col justify-center">
              {hasAccess ? (
                <div className="space-y-4 py-4 text-center md:text-left">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700 mx-auto md:mx-0">
                    {downloadStatus === "downloading" ? (
                      <Loader2 className="h-6 w-6 animate-spin text-navy" />
                    ) : (
                      <CheckCircle2 className="h-6 w-6" />
                    )}
                  </div>
                  <DialogHeader>
                    <DialogTitle className="font-heading text-2xl text-navy">
                      {downloadStatus === "downloading"
                        ? "Downloading Your Catalog…"
                        : "Your Catalog Is Ready"}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      {downloadStatus === "downloading"
                        ? "Your 20-page Summit Portable Buildings catalog is downloading now."
                        : "Thank you for your interest in Summit Portable Buildings. Download or view our full 20-page product catalog below."}
                    </DialogDescription>
                  </DialogHeader>

                  {downloadStatus === "downloading" && (
                    <div className="space-y-1.5 rounded-md border bg-muted/40 p-3 text-left">
                      <div className="flex items-center justify-between text-xs font-medium text-navy">
                        <span>Downloading PDF…</span>
                        <span>
                          {downloadProgress}% ({formatMegabytes(downloadedBytes)}{" "}
                          / {formatMegabytes(totalBytes)} MB)
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Catalog download progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={downloadProgress}
                        className="h-2.5 w-full overflow-hidden rounded-full bg-navy/15"
                      >
                        <div
                          className="h-full rounded-full bg-secondary transition-all duration-150 ease-out"
                          style={{ width: `${Math.max(4, downloadProgress)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {downloadStatus === "complete" && (
                    <p className="rounded-md bg-green-50 border border-green-200 px-3 py-2 text-xs text-green-800 text-left">
                      Download complete ({formatMegabytes(totalBytes)} MB) —
                      check your downloads folder.
                    </p>
                  )}

                  {downloadStatus === "error" && (
                    <p className="rounded-md bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 text-left">
                      Your browser download was triggered directly. If it
                      didn&apos;t start, use the direct link below.
                    </p>
                  )}

                  <div className="flex flex-col gap-2.5 pt-1">
                    <Button
                      type="button"
                      onClick={() => void startCatalogDownload()}
                      disabled={downloadStatus === "downloading"}
                      className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold"
                    >
                      {downloadStatus === "downloading" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Downloading… {downloadProgress}%
                        </>
                      ) : (
                        <>
                          <Download className="mr-2 h-4 w-4" />
                          {downloadStatus === "complete"
                            ? "Download Catalog Again"
                            : "Download Catalog PDF (6.6 MB)"}
                        </>
                      )}
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <a
                        href={CATALOG_PDF_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open in New Tab
                      </a>
                    </Button>
                    <a
                      href={CATALOG_PDF_URL}
                      download={CATALOG_DOWNLOAD_FILENAME}
                      className="text-center text-xs text-muted-foreground underline underline-offset-2 hover:text-navy"
                    >
                      Direct PDF download link
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <DialogHeader className="mb-4 pr-6">
                    <DialogTitle className="font-heading text-2xl text-navy">
                      Download Our Product Catalog
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      Enter your info below for instant PDF access to all Summit
                      models, specs, and options.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    {/* Honeypot field */}
                    <div
                      className="absolute opacity-0 pointer-events-none h-0 overflow-hidden"
                      aria-hidden="true"
                      tabIndex={-1}
                    >
                      <label htmlFor="catalog-website">Website</label>
                      <input
                        type="text"
                        id="catalog-website"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="catalog-name">
                        Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="catalog-name"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="John Doe"
                        className={cn(errors.name && "border-destructive")}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor="catalog-phone">
                          Phone <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="catalog-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          placeholder="(555) 123-4567"
                          className={cn(errors.phone && "border-destructive")}
                        />
                        {errors.phone && (
                          <p className="text-xs text-destructive">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <Label htmlFor="catalog-zip">
                          Zip Code <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="catalog-zip"
                          value={formData.zipCode}
                          onChange={(e) =>
                            handleInputChange("zipCode", e.target.value)
                          }
                          placeholder="63640"
                          maxLength={10}
                          className={cn(errors.zipCode && "border-destructive")}
                        />
                        {errors.zipCode && (
                          <p className="text-xs text-destructive">
                            {errors.zipCode}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="catalog-email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="catalog-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="john@example.com"
                        className={cn(errors.email && "border-destructive")}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold mt-1"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Free Catalog (PDF)
                    </Button>

                    <p className="text-[11px] text-center text-muted-foreground">
                      Instant PDF download. We respect your privacy and never
                      spam.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default CatalogPopup;
