"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, CheckCircle2, Download, ExternalLink } from "lucide-react";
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
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const AUTO_OPEN_DELAY_MS = 12_000;
const EXIT_INTENT_MIN_TIME_MS = 3_000;

const CATALOG_PDF_URL = "/downloads/summit-product-catalog.pdf";
const CATALOG_DOWNLOAD_FILENAME = "Summit-Portable-Buildings-Catalog.pdf";
const CATALOG_COVER_URL = "/images/catalog-cover.jpg";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function triggerPdfDownload() {
  const link = document.createElement("a");
  link.href = CATALOG_PDF_URL;
  link.download = CATALOG_DOWNLOAD_FILENAME;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function CatalogPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);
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
  const { toast } = useToast();

  // Routes where auto-popup should stay quiet (buyers-guide has its own modal; admin is internal)
  const isSuppressedRoute =
    !pathname ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/buyers-guide") ||
    pathname.startsWith("/3d-configurator");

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

    const timer = window.setTimeout(() => {
      if (shouldAutoOpen()) {
        hasAutoTriggeredRef.current = true;
        setIsOpen(true);
      }
    }, AUTO_OPEN_DELAY_MS);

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
      window.clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isSuppressedRoute, shouldAutoOpen]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open && !hasAccess) {
      try {
        localStorage.setItem(DISMISSED_STORAGE_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check - silently succeed without sending webhooks
    if (honeypot) {
      localStorage.setItem(ACCESS_STORAGE_KEY, "true");
      setHasAccess(true);
      triggerPdfDownload();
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

    setIsSubmitting(true);

    const trimmed = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      zipCode: formData.zipCode.trim(),
    };
    const nameParts = trimmed.name.split(/\s+/);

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
        landing_url: landingUrlRef.current || window.location.href,
        tracking: utmParams,
      },
      { keepalive: true }
    );

    try {
      const formPayload = new URLSearchParams();
      formPayload.append("name", trimmed.name);
      formPayload.append("phone", trimmed.phone);
      formPayload.append("email", trimmed.email);
      formPayload.append("zipCode", trimmed.zipCode);
      formPayload.append("source", "Product Catalog");
      formPayload.append("timestamp", new Date().toISOString());
      formPayload.append(
        "page_submitted_from",
        landingUrlRef.current || window.location.href
      );
      formPayload.append("htmlContent", generateHtmlContent(trimmed));
      Object.entries(utmParams).forEach(([key, val]) =>
        formPayload.append(key, val)
      );

      const summitAiData = {
        full_name: trimmed.name,
        phone: trimmed.phone,
        email: trimmed.email,
        zip_code: trimmed.zipCode,
        form_type: "catalog_download",
        page_submitted_from: landingUrlRef.current || window.location.href,
        submitted_at: new Date().toISOString(),
        html_content: generateHtmlContent(trimmed),
        ...utmParams,
      };

      const [summitResult, zapierResult] = await Promise.allSettled([
        fetch(SUMMIT_AI_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(summitAiData),
        }),
        fetch(WEBHOOK_URL, {
          method: "POST",
          body: formPayload,
        }),
      ]);

      const anySucceeded =
        summitResult.status === "fulfilled" ||
        zapierResult.status === "fulfilled";
      if (!anySucceeded) {
        throw new Error("Failed to submit catalog request");
      }

      recordFormSubmission("catalog_download");

      localStorage.setItem(ACCESS_STORAGE_KEY, "true");
      setHasAccess(true);
      triggerPdfDownload();

      toast({
        title: "Your catalog is downloading!",
        description:
          "If it didn't start automatically, use the Download button in the popup.",
      });
    } catch (error) {
      console.error("Error submitting catalog form:", error);
      toast({
        title: "Submission Error",
        description: "Could not submit your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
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
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/15 transition-all hover:bg-navy-dark hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
        >
          <BookOpen className="h-4 w-4 text-secondary" />
          <span>Free Catalog</span>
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
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <DialogHeader>
                    <DialogTitle className="font-heading text-2xl text-navy">
                      Your Catalog Is Ready
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                      Thank you for your interest in Summit Portable Buildings.
                      Download or view our full 20-page product catalog below.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <Button
                      asChild
                      className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold"
                    >
                      <a
                        href={CATALOG_PDF_URL}
                        download={CATALOG_DOWNLOAD_FILENAME}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download Catalog PDF
                      </a>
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
                      disabled={isSubmitting}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      {isSubmitting
                        ? "Preparing Your Catalog..."
                        : "Download Free Catalog (PDF)"}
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
