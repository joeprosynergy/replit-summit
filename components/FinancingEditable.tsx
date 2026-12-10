"use client";

/**
 * FinancingEditable - Admin Editing Component
 * Lazy-loaded ONLY for admins
 * Wraps Financing with inline editing capabilities
 */

import { CheckCircle2, Calendar, DollarSign, Home, FileText, CreditCard, Key, Truck, ShieldCheck, Percent, Building } from "lucide-react";
import { EditablePageWrapper } from "@/components/admin/EditablePageWrapper";
import { InlineEditable } from "@/components/admin/InlineEditable";
import InlineEditableButton from "@/components/admin/InlineEditableButton";
import { financingDefaults, type FinancingContent } from "@/data/defaults/financingDefaults";

interface FinancingEditableProps {
  initialContent: FinancingContent;
}

export default function FinancingEditable({ initialContent }: FinancingEditableProps) {
  const stepIcons = [Home, FileText, CreditCard, Key];

  return (
    <EditablePageWrapper<FinancingContent> slug="financing" defaultContent={initialContent}>
      {({ content, isEditMode, updateField }) => {
        // Defensive fallbacks for nested content sections
        const hero = content.hero || financingDefaults.hero;
        const howItWorks = content.howItWorks || financingDefaults.howItWorks;
        const rentToOwn = content.rentToOwn || financingDefaults.rentToOwn;
        const financing = content.financing || financingDefaults.financing;
        const financingCards = content.financingCards || financingDefaults.financingCards;
        const cta = content.cta || financingDefaults.cta;

        // Helper to update nested fields
        const updateNestedField = (section: string, field: string, value: any) => {
          const currentSection = (content as any)[section] || (financingDefaults as any)[section];
          const newSection = { ...currentSection, [field]: value };
          updateField(section as keyof FinancingContent, newSection as any);
        };

        const updateStep = (index: number, field: string, value: string) => {
          const steps = [...howItWorks.steps];
          steps[index] = { ...steps[index], [field]: value };
          updateNestedField('howItWorks', 'steps', steps);
        };

        const updateBenefit = (section: 'rentToOwn' | 'financing', index: number, value: string) => {
          const sectionData = section === 'rentToOwn' ? rentToOwn : financing;
          const benefits = [...sectionData.benefits];
          benefits[index] = value;
          updateNestedField(section, 'benefits', benefits);
        };

        return (
          <div className="bg-white">
            {/* Hero Section */}
            <section className="hero-daylight py-7 md:py-10 border-b border-rule relative overflow-hidden">
              <div className="container-custom relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                  <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
                    <InlineEditable value={hero.badge} fieldName="Hero badge" onChange={(v) => updateNestedField('hero', 'badge', v)} isEditMode={isEditMode} as="span" />
                  </span>
                  <InlineEditable value={hero.heading} fieldName="Hero heading" onChange={(v) => updateNestedField('hero', 'heading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.85rem]" as="h1" />
                  <div className="rust-rule-centered !my-3" />
                  <InlineEditable value={hero.description} fieldName="Hero description" onChange={(v) => updateNestedField('hero', 'description', v)} isEditMode={isEditMode} className="text-ink text-lg md:text-xl mb-2.5" as="p" />
                  <InlineEditable value={hero.highlight} fieldName="Hero highlight" onChange={(v) => updateNestedField('hero', 'highlight', v)} isEditMode={isEditMode} className="font-heading font-extrabold uppercase tracking-[0.04em] text-rust text-base mb-5" as="p" />
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <InlineEditableButton
                      text={hero.button1Text}
                      href={hero.button1Link}
                      onTextChange={(v) => updateNestedField('hero', 'button1Text', v)}
                      onHrefChange={(v) => updateNestedField('hero', 'button1Link', v)}
                      isEditMode={isEditMode}
                      isExternal={hero.button1OpenInNewTab}
                      onExternalChange={(v) => updateNestedField('hero', 'button1OpenInNewTab', v)}
                    >
                      <a
                        href={hero.button1Link}
                        target={hero.button1OpenInNewTab ? '_blank' : undefined}
                        rel={hero.button1OpenInNewTab ? 'noopener noreferrer' : undefined}
                        onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                        className="btn-brochure-rust px-8 py-4"
                      >
                        {hero.button1Text}
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={hero.button2Text}
                      href={hero.button2Link}
                      onTextChange={(v) => updateNestedField('hero', 'button2Text', v)}
                      onHrefChange={(v) => updateNestedField('hero', 'button2Link', v)}
                      isEditMode={isEditMode}
                      isExternal={hero.button2OpenInNewTab}
                      onExternalChange={(v) => updateNestedField('hero', 'button2OpenInNewTab', v)}
                    >
                      <a
                        href={hero.button2Link}
                        target={hero.button2OpenInNewTab ? '_blank' : undefined}
                        rel={hero.button2OpenInNewTab ? 'noopener noreferrer' : undefined}
                        onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                        className="btn-brochure-outline px-8 py-4"
                      >
                        {hero.button2Text}
                      </a>
                    </InlineEditableButton>
                  </div>
                </div>
              </div>
            </section>

            {/* Existing-customer RTO payment helper (data-no-dni keeps payment lookups on main IVR) */}
            <section className="section-paper border-b border-rule py-3.5" data-no-dni>
              <div className="container-custom">
                <p className="text-sm text-ink text-center max-w-4xl mx-auto">
                  <strong className="font-bold text-navy">Making a Rent-to-Own payment?</strong>{' '}
                  Existing Summit Portable Buildings RTO contracts are serviced through SmartPay — use the online payment link on your rental agreement, or call{' '}
                  <a href="tel:5737474700" className="font-bold text-rust underline hover:text-navy transition-colors">
                    (573) 747-4700
                  </a>{' '}
                  and press option 4 for payment info.{' '}
                  <span className="text-ink-muted">
                    Looking for Summit Management Group? That is a separate company not affiliated with Summit Portable Buildings.
                  </span>
                </p>
              </div>
            </section>

            {/* How It Works Section */}
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="text-center mb-14">
                  <p className="eyebrow mb-2">Simple Process</p>
                  <InlineEditable value={howItWorks.heading} fieldName="How it works heading" onChange={(v) => updateNestedField('howItWorks', 'heading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl" as="h2" />
                  <div className="rust-rule-centered" />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                  {howItWorks.steps.map((item, index) => {
                    const IconComponent = stepIcons[index] || Home;
                    return (
                      <div key={item.id} className="text-center relative">
                        {index < howItWorks.steps.length - 1 && (
                          <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-rule" />
                        )}
                        <div className="relative z-10">
                          <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <IconComponent className="w-9 h-9 text-white" />
                          </div>
                          <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.08em] text-xs px-3.5 py-1 rounded-full mb-3">
                            Step {item.step}
                          </span>
                          <InlineEditable value={item.title} fieldName={`Step ${index + 1} title`} onChange={(v) => updateStep(index, 'title', v)} isEditMode={isEditMode} className="font-heading text-lg font-extrabold uppercase text-navy mb-2" as="h3" />
                          <InlineEditable value={item.description} fieldName={`Step ${index + 1} description`} onChange={(v) => updateStep(index, 'description', v)} isEditMode={isEditMode} className="text-ink-muted text-sm leading-relaxed" as="p" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Rent to Own Section */}
            <section id="rent-to-own" className="section-padding section-paper border-y border-rule scroll-mt-24">
              <div className="container-custom">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-12">
                    <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
                      <InlineEditable value={rentToOwn.badge} fieldName="RTO badge" onChange={(v) => updateNestedField('rentToOwn', 'badge', v)} isEditMode={isEditMode} as="span" />
                    </span>
                    <InlineEditable value={rentToOwn.heading} fieldName="RTO heading" onChange={(v) => updateNestedField('rentToOwn', 'heading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl" as="h2" />
                    <div className="rust-rule-centered" />
                    <InlineEditable value={rentToOwn.description} fieldName="RTO description" onChange={(v) => updateNestedField('rentToOwn', 'description', v)} isEditMode={isEditMode} className="text-lg text-ink-muted max-w-3xl mx-auto" as="p" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                          <Percent className="w-6 h-6 text-rust" />
                        </div>
                        <InlineEditable value={rentToOwn.card1Title} fieldName="RTO card 1 title" onChange={(v) => updateNestedField('rentToOwn', 'card1Title', v)} isEditMode={isEditMode} className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy" as="h3" />
                      </div>
                      <InlineEditable value={rentToOwn.card1Description} fieldName="RTO card 1 desc" onChange={(v) => updateNestedField('rentToOwn', 'card1Description', v)} isEditMode={isEditMode} className="text-ink-muted leading-relaxed" as="p" />
                    </div>

                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                          <ShieldCheck className="w-6 h-6 text-rust" />
                        </div>
                        <InlineEditable value={rentToOwn.card2Title} fieldName="RTO card 2 title" onChange={(v) => updateNestedField('rentToOwn', 'card2Title', v)} isEditMode={isEditMode} className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy" as="h3" />
                      </div>
                      <InlineEditable value={rentToOwn.card2Description} fieldName="RTO card 2 desc" onChange={(v) => updateNestedField('rentToOwn', 'card2Description', v)} isEditMode={isEditMode} className="text-ink-muted leading-relaxed" as="p" />
                    </div>

                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                          <Truck className="w-6 h-6 text-rust" />
                        </div>
                        <InlineEditable value={rentToOwn.card3Title} fieldName="RTO card 3 title" onChange={(v) => updateNestedField('rentToOwn', 'card3Title', v)} isEditMode={isEditMode} className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy" as="h3" />
                      </div>
                      <InlineEditable value={rentToOwn.card3Description} fieldName="RTO card 3 desc" onChange={(v) => updateNestedField('rentToOwn', 'card3Description', v)} isEditMode={isEditMode} className="text-ink-muted leading-relaxed" as="p" />
                    </div>

                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                      <div className="flex items-center gap-3.5 mb-4">
                        <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                          <Building className="w-6 h-6 text-rust" />
                        </div>
                        <InlineEditable value={rentToOwn.card4Title} fieldName="RTO card 4 title" onChange={(v) => updateNestedField('rentToOwn', 'card4Title', v)} isEditMode={isEditMode} className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy" as="h3" />
                      </div>
                      <InlineEditable value={rentToOwn.card4Description} fieldName="RTO card 4 desc" onChange={(v) => updateNestedField('rentToOwn', 'card4Description', v)} isEditMode={isEditMode} className="text-ink-muted leading-relaxed" as="p" />
                    </div>
                  </div>

                  {/* Down Payment Info */}
                  <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy shadow-sm mb-12">
                    <InlineEditable value={rentToOwn.downPaymentHeading} fieldName="Down payment heading" onChange={(v) => updateNestedField('rentToOwn', 'downPaymentHeading', v)} isEditMode={isEditMode} className="display-title text-2xl mb-6 text-center" as="h3" />
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="section-sky rounded-[10px] p-6 border border-rule border-t-[3px] border-t-rust">
                        <InlineEditable value={rentToOwn.term24_36Title} fieldName="Term 24-36 title" onChange={(v) => updateNestedField('rentToOwn', 'term24_36Title', v)} isEditMode={isEditMode} className="font-heading text-lg font-extrabold uppercase text-rust mb-2" as="h3" />
                        <InlineEditable value={rentToOwn.term24_36Description} fieldName="Term 24-36 desc" onChange={(v) => updateNestedField('rentToOwn', 'term24_36Description', v)} isEditMode={isEditMode} className="text-ink font-medium" as="p" />
                        <InlineEditable value={rentToOwn.term24_36Note} fieldName="Term 24-36 note" onChange={(v) => updateNestedField('rentToOwn', 'term24_36Note', v)} isEditMode={isEditMode} className="text-sm text-ink-muted mt-1" as="p" />
                      </div>
                      <div className="section-sky rounded-[10px] p-6 border border-rule border-t-[3px] border-t-rust">
                        <InlineEditable value={rentToOwn.term48_60Title} fieldName="Term 48-60 title" onChange={(v) => updateNestedField('rentToOwn', 'term48_60Title', v)} isEditMode={isEditMode} className="font-heading text-lg font-extrabold uppercase text-rust mb-2" as="h3" />
                        <InlineEditable value={rentToOwn.term48_60Description} fieldName="Term 48-60 desc" onChange={(v) => updateNestedField('rentToOwn', 'term48_60Description', v)} isEditMode={isEditMode} className="text-ink font-medium" as="p" />
                        <InlineEditable value={rentToOwn.term48_60Note} fieldName="Term 48-60 note" onChange={(v) => updateNestedField('rentToOwn', 'term48_60Note', v)} isEditMode={isEditMode} className="text-sm text-ink-muted mt-1" as="p" />
                      </div>
                    </div>
                    <InlineEditable value={rentToOwn.customNote} fieldName="Custom note" onChange={(v) => updateNestedField('rentToOwn', 'customNote', v)} isEditMode={isEditMode} className="text-center text-ink-muted mt-6 text-sm" as="p" />
                  </div>

                  {/* All Benefits */}
                  <InlineEditable value={rentToOwn.benefitsHeading} fieldName="Benefits heading" onChange={(v) => updateNestedField('rentToOwn', 'benefitsHeading', v)} isEditMode={isEditMode} className="display-title text-2xl mb-6 text-center" as="h3" />
                  <div className="grid sm:grid-cols-2 gap-4 mb-10">
                    {(rentToOwn.benefits || []).map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3 bg-white rounded-[10px] p-4 border border-rule shadow-sm">
                        <CheckCircle2 className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                        <InlineEditable value={benefit} fieldName={`RTO benefit ${index + 1}`} onChange={(v) => updateBenefit('rentToOwn', index, v)} isEditMode={isEditMode} className="text-ink font-medium" as="span" />
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <InlineEditableButton
                      text={rentToOwn.buttonText}
                      href={rentToOwn.buttonLink}
                      onTextChange={(v) => updateNestedField('rentToOwn', 'buttonText', v)}
                      onHrefChange={(v) => updateNestedField('rentToOwn', 'buttonLink', v)}
                      isEditMode={isEditMode}
                      isExternal={rentToOwn.buttonOpenInNewTab}
                      onExternalChange={(v) => updateNestedField('rentToOwn', 'buttonOpenInNewTab', v)}
                    >
                      <a
                        href={rentToOwn.buttonLink}
                        target={rentToOwn.buttonOpenInNewTab ? '_blank' : undefined}
                        rel={rentToOwn.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                        className="btn-brochure-rust px-8 py-4"
                      >
                        {rentToOwn.buttonText}
                      </a>
                    </InlineEditableButton>
                  </div>
                </div>
              </div>
            </section>

            {/* Financing Section */}
            <section id="financing" className="section-padding section-sky border-b border-rule scroll-mt-24">
              <div className="container-custom">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-12">
                    <span className="inline-block bg-navy text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
                      <InlineEditable value={financing.badge} fieldName="Financing badge" onChange={(v) => updateNestedField('financing', 'badge', v)} isEditMode={isEditMode} as="span" />
                    </span>
                    <InlineEditable value={financing.heading} fieldName="Financing heading" onChange={(v) => updateNestedField('financing', 'heading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl" as="h2" />
                    <div className="rust-rule-centered" />
                    <InlineEditable value={financing.description} fieldName="Financing description" onChange={(v) => updateNestedField('financing', 'description', v)} isEditMode={isEditMode} className="text-lg text-ink-muted max-w-3xl mx-auto" as="p" />
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                      <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Percent className="w-7 h-7 text-rust" />
                      </div>
                      <InlineEditable value={financingCards.card1Title} fieldName="Fin card 1 title" onChange={(v) => updateNestedField('financingCards', 'card1Title', v)} isEditMode={isEditMode} className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2" as="h3" />
                      <InlineEditable value={financingCards.card1Value} fieldName="Fin card 1 value" onChange={(v) => updateNestedField('financingCards', 'card1Value', v)} isEditMode={isEditMode} className="font-heading text-3xl md:text-4xl font-black text-rust" as="p" />
                      <InlineEditable value={financingCards.card1Subtitle} fieldName="Fin card 1 subtitle" onChange={(v) => updateNestedField('financingCards', 'card1Subtitle', v)} isEditMode={isEditMode} className="text-ink-muted text-sm mt-1" as="p" />
                    </div>

                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                      <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <DollarSign className="w-7 h-7 text-rust" />
                      </div>
                      <InlineEditable value={financingCards.card2Title} fieldName="Fin card 2 title" onChange={(v) => updateNestedField('financingCards', 'card2Title', v)} isEditMode={isEditMode} className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2" as="h3" />
                      <InlineEditable value={financingCards.card2Value} fieldName="Fin card 2 value" onChange={(v) => updateNestedField('financingCards', 'card2Value', v)} isEditMode={isEditMode} className="font-heading text-3xl md:text-4xl font-black text-rust" as="p" />
                      <InlineEditable value={financingCards.card2Subtitle} fieldName="Fin card 2 subtitle" onChange={(v) => updateNestedField('financingCards', 'card2Subtitle', v)} isEditMode={isEditMode} className="text-ink-muted text-sm mt-1" as="p" />
                    </div>

                    <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                      <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-7 h-7 text-rust" />
                      </div>
                      <InlineEditable value={financingCards.card3Title} fieldName="Fin card 3 title" onChange={(v) => updateNestedField('financingCards', 'card3Title', v)} isEditMode={isEditMode} className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2" as="h3" />
                      <InlineEditable value={financingCards.card3Value} fieldName="Fin card 3 value" onChange={(v) => updateNestedField('financingCards', 'card3Value', v)} isEditMode={isEditMode} className="font-heading text-3xl md:text-4xl font-black text-rust" as="p" />
                      <InlineEditable value={financingCards.card3Subtitle} fieldName="Fin card 3 subtitle" onChange={(v) => updateNestedField('financingCards', 'card3Subtitle', v)} isEditMode={isEditMode} className="text-ink-muted text-sm mt-1" as="p" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                    {(financing.benefits || []).map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3 bg-white rounded-[10px] p-4 border border-rule shadow-sm">
                        <CheckCircle2 className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                        <InlineEditable value={benefit} fieldName={`Financing benefit ${index + 1}`} onChange={(v) => updateBenefit('financing', index, v)} isEditMode={isEditMode} className="text-ink font-medium" as="span" />
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <InlineEditable value={financing.applyText} fieldName="Apply text" onChange={(v) => updateNestedField('financing', 'applyText', v)} isEditMode={isEditMode} className="text-ink-muted mb-6" as="p" />
                    <InlineEditableButton
                      text={financing.buttonText}
                      href={financing.buttonLink}
                      onTextChange={(v) => updateNestedField('financing', 'buttonText', v)}
                      onHrefChange={(v) => updateNestedField('financing', 'buttonLink', v)}
                      isEditMode={isEditMode}
                      isExternal={financing.buttonOpenInNewTab}
                      onExternalChange={(v) => updateNestedField('financing', 'buttonOpenInNewTab', v)}
                    >
                      <a
                        href={financing.buttonLink}
                        target={financing.buttonOpenInNewTab ? '_blank' : undefined}
                        rel={financing.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                        className="btn-brochure-navy px-8 py-4"
                      >
                        {financing.buttonText}
                      </a>
                    </InlineEditableButton>
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
              <div className="container-custom text-center">
                <p className="eyebrow text-[#F07B5B] mb-2">Ready To Get Started?</p>
                <InlineEditable value={cta.heading} fieldName="CTA heading" onChange={(v) => updateNestedField('cta', 'heading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl text-white" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={cta.description} fieldName="CTA description" onChange={(v) => updateNestedField('cta', 'description', v)} isEditMode={isEditMode} className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed" as="p" />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <InlineEditableButton
                    text={cta.button1Text}
                    href={cta.button1Link}
                    onTextChange={(v) => updateNestedField('cta', 'button1Text', v)}
                    onHrefChange={(v) => updateNestedField('cta', 'button1Link', v)}
                    isEditMode={isEditMode}
                    isExternal={cta.button1OpenInNewTab}
                    onExternalChange={(v) => updateNestedField('cta', 'button1OpenInNewTab', v)}
                  >
                    <a
                      href={cta.button1Link}
                      target={cta.button1OpenInNewTab ? '_blank' : undefined}
                      rel={cta.button1OpenInNewTab ? 'noopener noreferrer' : undefined}
                      onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                      className="btn-brochure-rust px-8 py-4"
                    >
                      {cta.button1Text}
                    </a>
                  </InlineEditableButton>
                  <InlineEditableButton
                    text={cta.button2Text}
                    href={cta.button2Link}
                    onTextChange={(v) => updateNestedField('cta', 'button2Text', v)}
                    onHrefChange={(v) => updateNestedField('cta', 'button2Link', v)}
                    isEditMode={isEditMode}
                    isExternal={cta.button2OpenInNewTab}
                    onExternalChange={(v) => updateNestedField('cta', 'button2OpenInNewTab', v)}
                  >
                    <a
                      href={cta.button2Link}
                      target={cta.button2OpenInNewTab ? '_blank' : undefined}
                      rel={cta.button2OpenInNewTab ? 'noopener noreferrer' : undefined}
                      onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                      className="btn-brochure-outline-white px-8 py-4"
                    >
                      {cta.button2Text}
                    </a>
                  </InlineEditableButton>
                  <InlineEditableButton
                    text={cta.button3Text}
                    href={cta.button3Link}
                    onTextChange={(v) => updateNestedField('cta', 'button3Text', v)}
                    onHrefChange={(v) => updateNestedField('cta', 'button3Link', v)}
                    isEditMode={isEditMode}
                    isExternal={cta.button3OpenInNewTab}
                    onExternalChange={(v) => updateNestedField('cta', 'button3OpenInNewTab', v)}
                  >
                    <a
                      href={cta.button3Link}
                      target={cta.button3OpenInNewTab ? '_blank' : undefined}
                      rel={cta.button3OpenInNewTab ? 'noopener noreferrer' : undefined}
                      onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                      className="btn-brochure-outline-white px-8 py-4"
                    >
                      {cta.button3Text}
                    </a>
                  </InlineEditableButton>
                </div>
              </div>
            </section>
          </div>
        );
      }}
    </EditablePageWrapper>
  );
}
