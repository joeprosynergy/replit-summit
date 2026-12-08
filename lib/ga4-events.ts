/**
 * Additive GA4 key-event helpers for www.summitbuildings.com (`G-5EGJYGFPNK`).
 *
 * Safety architecture:
 * - GTM container `GTM-W65NW3KB` loads GA4 (`G-5EGJYGFPNK`) via `__googtag`
 *   (Tag 0) and Google Ads form conversion (`AW-10834349342/bcD9CJ3s_NwYEJ6anK4o`)
 *   via `__awct` (Tag 2, triggered on `{ event: 'form_submit' }`).
 * - GTM Tag 6 (`phone_conversion_number: "573-747-4700"`) stays safely dormant
 *   while `window.gtag` is undefined, protecting Summit's intentional Twilio DNI
 *   swap (`lib/ads-dni.ts` -> `573-747-4052`).
 * - Therefore this module MUST NEVER assign `window.gtag`. Instead it pushes
 *   native JS `Arguments` objects (`window.dataLayer.push(arguments)`) from a
 *   module-scoped function, restricted strictly to `send_to: 'G-5EGJYGFPNK'`.
 */

export const GA4_MEASUREMENT_ID = 'G-5EGJYGFPNK';

export type FormSubmissionType =
  | 'contact'
  | 'shed_move'
  | 'quick_quote'
  | 'buyers_guide'
  | 'catalog_download';

/**
 * Push a native `gtag`-format JS `Arguments` object onto `window.dataLayer`
 * without defining a global `window.gtag` function.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function pushGtagCommand(..._args: unknown[]): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // Google's gtag/js checks `[object Arguments]` (not plain Arrays) on dataLayer entries.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function normalizePhoneDigits(href: string | null | undefined): string | null {
  if (!href) return null;
  const numberPart = href.toLowerCase().startsWith('tel:')
    ? href.slice(4).split(/[;?]/)[0] || ''
    : href;
  const digits = numberPart.replace(/\D/g, '');
  if (!digits) return null;
  return digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
}

/**
 * Emit GA4 key event `contact_form` targeted strictly to `G-5EGJYGFPNK`.
 */
export function trackGa4ContactForm(formType: FormSubmissionType): void {
  if (typeof window === 'undefined') return;
  try {
    pushGtagCommand('event', 'contact_form', {
      send_to: GA4_MEASUREMENT_ID,
      form_type: formType,
      page_path: window.location?.pathname || '/',
    });
  } catch {
    /* additive analytics must never interrupt form submission */
  }
}

/**
 * Emit the existing GTM/Google Ads `form_submit` event (unchanged) AND
 * additively fire GA4 key event `contact_form` to `G-5EGJYGFPNK`.
 */
export function recordFormSubmission(formType: FormSubmissionType): void {
  if (typeof window === 'undefined') return;
  // Preserve exact existing GTM Tag 2 trigger (`AW-10834349342/bcD9CJ3s_NwYEJ6anK4o`)
  window.dataLayer?.push({ event: 'form_submit', form_type: formType });
  // Additive GA4 key event isolated so it can never interfere with form_submit
  try {
    trackGa4ContactForm(formType);
  } catch {
    /* swallow */
  }
}

/**
 * Emit GA4 key event `click_number` targeted strictly to `G-5EGJYGFPNK` with
 * `transport_type: 'beacon'` so hits survive mobile `tel:` dialer handoff.
 */
export function trackGa4ClickNumber(phoneHref?: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    const phoneDigits = normalizePhoneDigits(phoneHref);
    pushGtagCommand('event', 'click_number', {
      send_to: GA4_MEASUREMENT_ID,
      ...(phoneDigits ? { phone_number: phoneDigits } : {}),
      page_path: window.location?.pathname || '/',
      transport_type: 'beacon',
    });
  } catch {
    /* additive analytics must never disrupt the tel: dialer */
  }
}
