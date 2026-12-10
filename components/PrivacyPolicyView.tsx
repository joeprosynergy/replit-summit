"use client";

/**
 * PrivacyPolicyView - Pure Presentation Component
 * NO admin code - lightweight for public users
 */

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { PrivacyPolicyContent } from '@/data/defaults/privacyPolicyDefaults';
import { formatDisplayWebsiteUrl, normalizeWebsiteUrl } from '@/lib/seo-overrides';

interface PrivacyPolicyViewProps {
  content: PrivacyPolicyContent;
}

export function PrivacyPolicyView({ content }: PrivacyPolicyViewProps) {
  const websiteUrl = normalizeWebsiteUrl(
    content.contactWebsiteUrl,
    'https://www.summitbuildings.com'
  );
  const displayWebsiteUrl = formatDisplayWebsiteUrl(websiteUrl) || websiteUrl;
  return (
    <div className="bg-paper min-h-screen">
      {/* Compact Breadcrumb Bar */}
      <div className="bg-paper border-b border-rule py-3.5 md:py-4">
        <div className="container-custom max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted mb-1.5">
            <Link href="/" className="hover:text-rust transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
            <span className="text-navy">{content.heading}</span>
          </nav>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="display-title text-2xl md:text-3xl">{content.heading}</h1>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Last updated: {content.lastUpdated}
            </p>
          </div>
        </div>
      </div>

      {/* Document Body */}
      <section className="py-10 md:py-14">
        <div className="container-custom max-w-4xl">
          <div className="bg-white rounded-[12px] border border-rule border-t-[3px] border-t-rust shadow-sm p-6 sm:p-10">
            <div className="space-y-5 text-ink-muted leading-relaxed">
              <p>{content.intro1}</p>
              <p>{content.intro2}</p>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.interpretationSectionTitle}</h2>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.interpretationHeading}</h3>
              <p>{content.interpretationText}</p>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.definitionsHeading}</h3>
              <p>{content.definitionsIntro}</p>

              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-navy">Account</strong> {content.accountDef}</li>
                <li><strong className="text-navy">Affiliate</strong> {content.affiliateDef}</li>
                <li><strong className="text-navy">Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Agreement) refers to {content.companyDef}.</li>
                <li><strong className="text-navy">Cookies</strong> {content.cookiesDef}</li>
                <li><strong className="text-navy">Country</strong> refers to: {content.countryDef}</li>
                <li><strong className="text-navy">Device</strong> {content.deviceDef}</li>
                <li><strong className="text-navy">Personal Data</strong> {content.personalDataDef}</li>
                <li><strong className="text-navy">Service</strong> {content.serviceDef}</li>
                <li><strong className="text-navy">Service Provider</strong> {content.serviceProviderDef}</li>
                <li><strong className="text-navy">Usage Data</strong> {content.usageDataDef}</li>
                <li><strong className="text-navy">Website</strong> refers to {content.websiteDef}, accessible from <a href={websiteUrl} className="text-rust font-semibold hover:text-rust-dark underline">{displayWebsiteUrl}</a></li>
                <li><strong className="text-navy">You</strong> {content.youDef}</li>
              </ul>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.collectingSectionTitle}</h2>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.collectingTypesHeading}</h3>

              <h3 className="font-heading text-lg font-bold text-navy mt-4 mb-2">{content.personalDataHeading}</h3>
              <p>{content.personalDataIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {(content.personalDataItems || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3 className="font-heading text-lg font-bold text-navy mt-6 mb-2">{content.smsHeading}</h3>
              <p>{content.smsIntro}</p>

              <p className="font-semibold text-navy mt-4">{content.smsCollectionHeading}</p>
              <p>{content.smsCollectionIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {(content.smsCollectionItems || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <p className="font-semibold text-navy mt-4">{content.smsNoSharingHeading}</p>
              <p>{content.smsNoSharingIntro}</p>
              <p>{content.smsNoSharingText1}</p>
              <p>{content.smsNoSharingText2}</p>

              <p className="font-semibold text-navy mt-4">{content.smsOptOutHeading}</p>
              <p>{content.smsOptOutText}</p>

              <p className="font-semibold text-navy mt-4">{content.smsDataSecurityHeading}</p>
              <p>{content.smsDataSecurityText}</p>

              <p className="font-semibold text-navy mt-4">{content.smsNoPurchaseHeading}</p>
              <p>{content.smsNoPurchaseText}</p>

              <p className="font-semibold text-navy mt-4">{content.smsFrequencyHeading}</p>
              <p>{content.smsFrequencyText}</p>

              <h3 className="font-heading text-lg font-bold text-navy mt-6 mb-2">{content.usageDataHeading}</h3>
              <p>{content.usageDataText1}</p>
              <p>{content.usageDataText2}</p>
              <p>{content.usageDataText3}</p>

              <h3 className="font-heading text-lg font-bold text-navy mt-6 mb-2">{content.trackingHeading}</h3>
              <p>{content.trackingIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong className="text-navy">Cookies or Browser Cookies.</strong> {content.cookiesBrowserDef}</li>
                <li><strong className="text-navy">Web Beacons.</strong> {content.webBeaconsDef}</li>
              </ul>
              <p>{content.persistentSessionText}</p>
              <p>{content.cookiesUsageIntro}</p>

              <div className="bg-paper rounded-[8px] border border-rule p-5 space-y-4">
                <div>
                  <p className="font-semibold text-navy">{content.necessaryCookiesTitle}</p>
                  <p>{content.necessaryCookiesType}</p>
                  <p>{content.necessaryCookiesAdmin}</p>
                  <p>Purpose: {content.necessaryCookiesPurpose}</p>
                </div>
                <div className="pt-3 border-t border-rule">
                  <p className="font-semibold text-navy">{content.acceptanceCookiesTitle}</p>
                  <p>{content.acceptanceCookiesType}</p>
                  <p>{content.acceptanceCookiesAdmin}</p>
                  <p>Purpose: {content.acceptanceCookiesPurpose}</p>
                </div>
                <div className="pt-3 border-t border-rule">
                  <p className="font-semibold text-navy">{content.functionalityCookiesTitle}</p>
                  <p>{content.functionalityCookiesType}</p>
                  <p>{content.functionalityCookiesAdmin}</p>
                  <p>Purpose: {content.functionalityCookiesPurpose}</p>
                </div>
              </div>

              <p>{content.cookiesMoreInfo}</p>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.useOfDataHeading}</h3>
              <p>{content.useOfDataIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {(content.usePurposes || []).map((purpose, index) => (
                  <li key={index}>{purpose}</li>
                ))}
              </ul>
              <p className="mt-4">{content.shareIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {(content.sharePurposes || []).map((purpose, index) => (
                  <li key={index}>{purpose}</li>
                ))}
              </ul>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.retentionHeading}</h3>
              <p>{content.retentionText1}</p>
              <p>{content.retentionText2}</p>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.transferHeading}</h3>
              <p>{content.transferText1}</p>
              <p>{content.transferText2}</p>
              <p>{content.transferText3}</p>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.deleteHeading}</h3>
              <p>{content.deleteText1}</p>
              <p>{content.deleteText2}</p>
              <p>{content.deleteText3}</p>
              <p>{content.deleteText4}</p>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.disclosureHeading}</h3>

              <h3 className="font-heading text-lg font-bold text-navy mt-4 mb-2">{content.disclosureBusinessHeading}</h3>
              <p>{content.disclosureBusinessText}</p>

              <h3 className="font-heading text-lg font-bold text-navy mt-4 mb-2">{content.disclosureLawHeading}</h3>
              <p>{content.disclosureLawText}</p>

              <h3 className="font-heading text-lg font-bold text-navy mt-4 mb-2">{content.disclosureOtherHeading}</h3>
              <p>{content.disclosureOtherIntro}</p>
              <ul className="list-disc pl-6 space-y-2">
                {(content.disclosureOtherItems || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3 className="font-heading text-xl font-bold text-navy mt-6 mb-3">{content.securityHeading}</h3>
              <p>{content.securityText}</p>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.linksHeading}</h2>
              <p>{content.linksText}</p>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.childrenHeading}</h2>
              <p>{content.childrenText}</p>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.changesHeading}</h2>
              <p>{content.changesText1}</p>
              <p>{content.changesText2}</p>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-navy pt-4 mt-8 mb-4 border-t border-rule">{content.contactHeading}</h2>
              <p>{content.contactText}</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>By email: <span className="font-semibold text-navy">{content.contactEmail}</span></li>
                <li>By visiting this page on our website: <a href={websiteUrl} className="text-rust font-semibold hover:text-rust-dark underline">{websiteUrl}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
