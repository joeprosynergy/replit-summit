"use client";

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { trackFormSubmit } from '@/lib/ghl-track';
import { recordFormSubmission } from '@/lib/ga4-events';
import { notifyLotlineLead } from '@/lib/lotline-lead';
import { getTrackingParams } from '@/lib/tracking-params';

interface BuyersGuideFormData {
  name: string;
  phone: string;
  email: string;
  zipCode: string;
  formType: 'Buyers Guide';
}

const WEBHOOK_URL = 'https://hooks.zapier.com/hooks/catch/20240386/uwfjnan/';
const SUMMIT_AI_WEBHOOK_URL = process.env.NEXT_PUBLIC_SUMMIT_AI_URL
  ? `${process.env.NEXT_PUBLIC_SUMMIT_AI_URL}/api/webhook/website-form`
  : 'https://summit-ai-nextjs.vercel.app/api/webhook/website-form';
const STORAGE_KEY = 'buyersGuideAccess';

export function BuyersGuideLinkInterceptor({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const [formData, setFormData] = useState<BuyersGuideFormData>({
    name: '',
    phone: '',
    email: '',
    zipCode: '',
    formType: 'Buyers Guide',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BuyersGuideFormData, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const landingUrlRef = useRef('');
  const router = useRouter();
  const { toast } = useToast();

  // Capture attribution params (UTMs + Google Ads ValueTrack) on mount
  useEffect(() => {
    landingUrlRef.current = window.location.href;
    const tracking = getTrackingParams();
    if (Object.keys(tracking).length > 0) setUtmParams(tracking);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link) {
        const href = link.getAttribute('href');
        
        // Check if this is a buyers guide link
        if (href === '/buyers-guide' || href?.includes('buyers-guide')) {
          // Check if user has access
          const hasAccess = localStorage.getItem(STORAGE_KEY) === 'true';
          
          if (!hasAccess) {
            e.preventDefault();
            e.stopPropagation();
            setPendingNavigation(href);
            setIsOpen(true);
          }
        }
      }
    };

    // Attach click listener to document
    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BuyersGuideFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'Zip code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
      newErrors.zipCode = 'Please enter a valid zip code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateHtmlContent = (data: BuyersGuideFormData): string => {
    const utmDisplay = Object.entries(utmParams).map(([k, v]) => `${k}=${v}`).join(', ');
    return `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
        <h2 style="color: #333; margin-bottom: 20px;">New Buyers Guide Request</h2>
        <table style="background-color: white; padding: 20px; border-radius: 8px; width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Name:</td>
            <td style="padding: 12px; color: #333;">${data.name}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Phone:</td>
            <td style="padding: 12px; color: #333;">${data.phone}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Email:</td>
            <td style="padding: 12px; color: #333;">${data.email}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Zip Code:</td>
            <td style="padding: 12px; color: #333;">${data.zipCode}</td>
          </tr>
          <tr>
            <td style="padding: 12px; font-weight: bold; color: #555;">Form Type:</td>
            <td style="padding: 12px; color: #333;">${data.formType}</td>
          </tr>
          <tr style="border-bottom: 1px solid #e0e0e0;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Page URL:</td>
            <td style="padding: 12px; color: #333;">${landingUrlRef.current || window.location.href}</td>
          </tr>
          ${Object.keys(utmParams).length > 0 ? `
          <tr style="background-color: #fff3cd;">
            <td style="padding: 12px; font-weight: bold; color: #555;">Ad Source:</td>
            <td style="padding: 12px; color: #333;">${utmDisplay}</td>
          </tr>` : ''}
        </table>
        <p style="margin-top: 20px; color: #777; font-size: 12px;">
          Submitted on ${new Date().toLocaleString()}
        </p>
      </div>
    `;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check - silently "succeed" so bot doesn't retry
    if (honeypot) {
      localStorage.setItem(STORAGE_KEY, 'true');
      setIsOpen(false);
      toast({
        title: 'Success!',
        description: 'Thank you for your interest. Redirecting to Buyers Guide...',
      });
      if (pendingNavigation) {
        setTimeout(() => router.push(pendingNavigation), 1000);
      }
      return;
    }

    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fill out all required fields correctly.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Primary: fire GHL external-tracking via our same-origin proxy.
    const nameParts = formData.name.trim().split(/\s+/);
    trackFormSubmit({
      formId: 'Summit Buyers Guide',
      firstName: nameParts[0] || '',
      lastName: nameParts.slice(1).join(' '),
      email: formData.email,
      phone: formData.phone,
      postalCode: formData.zipCode,
      tracking: utmParams,
    });

    // Exclusive of BuyersGuideGate for a single submit: this modal
    // only runs on link intercept. After success we set
    // buyersGuideAccess so the page gate does not collect again.
    notifyLotlineLead(
      {
        name: formData.name,
        firstName: nameParts[0] || '',
        lastName: nameParts.slice(1).join(' '),
        phone: formData.phone,
        email: formData.email,
        zipCode: formData.zipCode,
        interest: 'Buyers Guide',
        landing_url: landingUrlRef.current || window.location.href,
        tracking: utmParams,
      },
      { keepalive: true },
    );

    try {
      // Use URLSearchParams to avoid CORS issues with Zapier webhooks
      const formPayload = new URLSearchParams();
      formPayload.append('name', formData.name);
      formPayload.append('phone', formData.phone);
      formPayload.append('email', formData.email);
      formPayload.append('zipCode', formData.zipCode);
      formPayload.append('source', formData.formType);
      formPayload.append('timestamp', new Date().toISOString());
      formPayload.append('page_submitted_from', landingUrlRef.current || window.location.href);
      formPayload.append('htmlContent', generateHtmlContent(formData));
      Object.entries(utmParams).forEach(([key, val]) => formPayload.append(key, val));

      // Send to Summit AI (attribution) and Zapier (email notifications) in parallel
      const summitAiData = {
        full_name: formData.name,
        phone: formData.phone,
        email: formData.email,
        zip_code: formData.zipCode,
        form_type: 'buyers_guide',
        page_submitted_from: landingUrlRef.current || window.location.href,
        submitted_at: new Date().toISOString(),
        html_content: generateHtmlContent(formData),
        ...utmParams,
      };

      const [summitResult, zapierResult] = await Promise.allSettled([
        fetch(SUMMIT_AI_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(summitAiData),
        }),
        fetch(WEBHOOK_URL, {
          method: 'POST',
          body: formPayload,
        }),
      ]);

      const anySucceeded = summitResult.status === 'fulfilled' || zapierResult.status === 'fulfilled';
      if (!anySucceeded) {
        throw new Error('Failed to submit form');
      }

      // GTM dataLayer event for Google Ads conversion + additive GA4 contact_form
      recordFormSubmission('buyers_guide');

      // Store access in localStorage
      localStorage.setItem(STORAGE_KEY, 'true');
      setIsOpen(false);

      toast({
        title: 'Success!',
        description: 'Thank you for your interest. Redirecting to Buyers Guide...',
      });

      // Navigate to the buyers guide
      if (pendingNavigation) {
        setTimeout(() => {
          router.push(pendingNavigation);
        }, 1000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: 'Submission Error',
        description: 'Failed to submit form. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof BuyersGuideFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {children}
      
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Access Buyers Guide</DialogTitle>
            <DialogDescription>
              Please fill out this form to access our comprehensive Buyers Guide.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot field - hidden from real users, bots will fill it */}
            <div className="absolute opacity-0 pointer-events-none h-0 overflow-hidden" aria-hidden="true" tabIndex={-1}>
              <label htmlFor="intercept-website">Website</label>
              <input
                type="text"
                id="intercept-website"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="John Doe"
                className={cn(errors.name && 'border-destructive')}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Phone Number <span className="text-destructive">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="(555) 123-4567"
                className={cn(errors.phone && 'border-destructive')}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="john@example.com"
                className={cn(errors.email && 'border-destructive')}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="zipCode">
                Zip Code <span className="text-destructive">*</span>
              </Label>
              <Input
                id="zipCode"
                value={formData.zipCode}
                onChange={(e) => handleInputChange('zipCode', e.target.value)}
                placeholder="12345"
                maxLength={10}
                className={cn(errors.zipCode && 'border-destructive')}
              />
              {errors.zipCode && (
                <p className="text-sm text-destructive">{errors.zipCode}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Get Access'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default BuyersGuideLinkInterceptor;
