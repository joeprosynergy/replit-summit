"use client";

/**
 * Traditional A-Frame Shed Landing Page
 * High-converting product landing page with full inline CMS editing
 * styled with the Summit brochure design system.
 */

import React from 'react';
import { ArrowRight, Truck, CreditCard, Shield, Package, Home, Hammer, Heart, Monitor, Car, TrendingUp, Lock, Clock, Phone, MapPin, Check, ThumbsDown, Star } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getHeroImage, getMobileHeroImage, IMAGES } from '@/lib/cloudinary';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { TraditionalShedContent } from '@/data/defaults/traditionalShedDefaults';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck, 'credit-card': CreditCard, 'shield': Shield, 'package': Package,
  'home': Home, 'hammer': Hammer, 'heart': Heart, 'monitor': Monitor,
  'car': Car, 'trending-up': TrendingUp, 'lock': Lock, 'clock': Clock,
};
const getIcon = (name: string, fallback: React.ComponentType<{ className?: string }> = Package) => iconMap[name] || fallback;
const stakesIcons = [ThumbsDown, Package, Star];
const howItWorksIcons = [Monitor, Hammer, Truck];

interface TraditionalShedPageClientProps {
  slug: string;
  defaults: TraditionalShedContent;
}

export default function TraditionalShedPageClient({ slug, defaults }: TraditionalShedPageClientProps) {
  return (
    <EditablePageWrapper<TraditionalShedContent>
      slug={slug}
      defaultContent={defaults}
    >
      {({ content: c, isEditMode, updateField }) => (
        <div className="bg-white text-ink">
          {/* HERO SECTION */}
          <section className="hero-daylight relative overflow-hidden border-b border-rule py-10 lg:py-14">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
                {/* Left: Editorial Copy & CTAs */}
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable value={c.heroTagline} fieldName="heroTagline" onChange={(v) => updateField('heroTagline', v)} isEditMode={isEditMode} className="eyebrow" as="p" />
                  </div>
                  <InlineEditable value={c.heroHeading} fieldName="heroHeading" onChange={(v) => updateField('heroHeading', v)} isEditMode={isEditMode} className="display-title text-[2.25rem] sm:text-[2.85rem] lg:text-[3.4rem] leading-[1.03] mb-2" as="h1" />
                  <div className="rust-rule" />
                  <InlineEditable value={c.heroSubheading} fieldName="heroSubheading" type="textarea" onChange={(v) => updateField('heroSubheading', v)} isEditMode={isEditMode} className="text-lg sm:text-xl text-ink font-medium leading-relaxed mb-3 max-w-xl" as="p" />
                  <InlineEditable value={c.heroCtaDescription} fieldName="heroCtaDescription" type="textarea" onChange={(v) => updateField('heroCtaDescription', v)} isEditMode={isEditMode} className="text-base text-ink-muted leading-relaxed mb-7 max-w-xl" as="p" />
                  <div className="flex flex-col sm:flex-row gap-3.5 mb-4">
                    <InlineEditableButton text={c.heroButton1Text} href={c.heroButton1Link} onTextChange={(v) => updateField('heroButton1Text', v)} onHrefChange={(v) => updateField('heroButton1Link', v)} isEditMode={isEditMode} isExternal={c.heroButton1OpenInNewTab} onExternalChange={(v) => updateField('heroButton1OpenInNewTab', v)}>
                      <a href={c.heroButton1Link} target={c.heroButton1OpenInNewTab ? '_blank' : undefined} rel={c.heroButton1OpenInNewTab ? 'noopener noreferrer' : undefined} className="btn-brochure-rust">
                        {c.heroButton1Text}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton text={c.heroButton2Text} href={c.heroButton2Link} onTextChange={(v) => updateField('heroButton2Text', v)} onHrefChange={(v) => updateField('heroButton2Link', v)} isEditMode={isEditMode} isExternal={c.heroButton2OpenInNewTab} onExternalChange={(v) => updateField('heroButton2OpenInNewTab', v)}>
                      <a href={c.heroButton2Link} target={c.heroButton2OpenInNewTab ? '_blank' : undefined} rel={c.heroButton2OpenInNewTab ? 'noopener noreferrer' : undefined} className="btn-brochure-outline">
                        {c.heroButton2Text}
                      </a>
                    </InlineEditableButton>
                  </div>
                  <div className="mb-5">
                    <a href="#contact" className="text-rust hover:text-rust-dark transition-colors text-sm font-semibold underline underline-offset-4">
                      Or get a free quote — jump to the form below
                    </a>
                  </div>
                  <InlineEditable value={c.heroServiceText} fieldName="heroServiceText" onChange={(v) => updateField('heroServiceText', v)} isEditMode={isEditMode} className="font-heading font-bold text-xs tracking-[0.1em] uppercase text-ink-muted mb-5" as="p" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {c.heroBadges.map((badge, index) => {
                      const BadgeIcon = getIcon(badge.icon, Truck);
                      return (
                        <div key={index} className="hero-badge-pill">
                          <BadgeIcon className="w-4 h-4 text-rust shrink-0" />
                          <InlineEditable value={badge.label} fieldName={`Hero badge ${index + 1}`} onChange={(v) => { const updated = [...c.heroBadges]; updated[index] = { ...updated[index], label: v }; updateField('heroBadges', updated as unknown as string); }} isEditMode={isEditMode} className="text-xs font-semibold text-navy leading-tight" as="span" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Framed Brochure Hero Photo */}
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-lg">
                    <picture className="block w-full h-full">
                      <source media="(max-width: 768px)" srcSet={getMobileHeroImage(IMAGES.utilityShed3)} />
                      <img src={getHeroImage(IMAGES.utilityShed3)} alt="Traditional A-Frame storage shed" fetchPriority="high" loading="eager" decoding="async" width={1600} height={900} className="w-full h-full object-contain object-center" />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* STAKES SECTION */}
          <section className="section-padding section-navy border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable value={c.stakesTagline} fieldName="stakesTagline" onChange={(v) => updateField('stakesTagline', v)} isEditMode={isEditMode} className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2" as="p" />
                <InlineEditable value={c.stakesHeading} fieldName="stakesHeading" onChange={(v) => updateField('stakesHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem] text-white" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={c.stakesSubheading} fieldName="stakesSubheading" type="textarea" onChange={(v) => updateField('stakesSubheading', v)} isEditMode={isEditMode} className="text-lg text-white/80 max-w-2xl mx-auto" as="p" />
              </div>
              <div className="grid md:grid-cols-3 gap-7 mb-12">
                {c.stakesPainPoints.map((point, index) => {
                  const Icon = stakesIcons[index] || Package;
                  return (
                    <div key={index} className="bg-white/[0.055] border border-white/10 border-t-[3px] border-t-rust rounded-[12px] p-7 text-center">
                      <div className="w-14 h-14 mx-auto mb-5 bg-rust/20 border border-rust-light/40 rounded-xl flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#F5977D]" />
                      </div>
                      <InlineEditable value={point.title} fieldName={`Pain point ${index + 1} title`} onChange={(v) => { const updated = [...c.stakesPainPoints]; updated[index] = { ...updated[index], title: v }; updateField('stakesPainPoints', updated as unknown as string); }} isEditMode={isEditMode} className="font-heading text-xl font-extrabold uppercase text-white mb-3" as="h3" />
                      <InlineEditable value={point.description} fieldName={`Pain point ${index + 1} description`} type="textarea" onChange={(v) => { const updated = [...c.stakesPainPoints]; updated[index] = { ...updated[index], description: v }; updateField('stakesPainPoints', updated as unknown as string); }} isEditMode={isEditMode} className="text-white/80 leading-relaxed text-sm" as="p" />
                    </div>
                  );
                })}
              </div>
              <InlineEditable value={c.stakesClosingText} fieldName="stakesClosingText" onChange={(v) => updateField('stakesClosingText', v)} isEditMode={isEditMode} className="text-xl text-[#F07B5B] font-heading font-extrabold uppercase tracking-wide text-center" as="p" />
            </div>
          </section>

          {/* PRODUCT TIERS SECTION */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-14 max-w-3xl mx-auto">
                <InlineEditable value={c.tiersTagline} fieldName="tiersTagline" onChange={(v) => updateField('tiersTagline', v)} isEditMode={isEditMode} className="eyebrow mb-2" as="p" />
                <InlineEditable value={c.tiersHeading} fieldName="tiersHeading" onChange={(v) => updateField('tiersHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem]" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={c.tiersSubheading} fieldName="tiersSubheading" type="textarea" onChange={(v) => updateField('tiersSubheading', v)} isEditMode={isEditMode} className="text-lg text-ink-muted max-w-2xl mx-auto" as="p" />
              </div>
              <div className="grid md:grid-cols-3 gap-7">
                {c.tiers.map((tier, index) => (
                  <div key={index} className="bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col">
                    <div className="bg-navy px-6 py-4 border-b-[3px] border-b-rust text-white flex items-center justify-between gap-2">
                      <InlineEditable value={tier.name} fieldName={`Tier ${index + 1} name`} onChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], name: v }; updateField('tiers', updated as unknown as string); }} isEditMode={isEditMode} className="font-heading text-xl font-black uppercase tracking-tight text-white" as="h3" />
                      {(tier.badge || isEditMode) && (
                        <span className="bg-rust text-white text-[11px] font-heading font-extrabold uppercase tracking-[0.08em] px-2.5 py-1 rounded shrink-0">
                          <InlineEditable value={tier.badge || '(add badge)'} fieldName={`Tier ${index + 1} badge`} onChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], badge: v === '(add badge)' ? '' : v }; updateField('tiers', updated as unknown as string); }} isEditMode={isEditMode} className="" as="span" />
                        </span>
                      )}
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                      <InlineEditableImage
                        src={tier.image}
                        alt={`${tier.name} traditional A-frame shed`}
                        onImageChange={(url) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], image: url }; updateField('tiers', updated as unknown as string); }}
                        isEditMode={isEditMode}
                        imageClassName="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <InlineEditable value={tier.description} fieldName={`Tier ${index + 1} description`} type="textarea" onChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], description: v }; updateField('tiers', updated as unknown as string); }} isEditMode={isEditMode} className="text-ink-muted mb-6 leading-relaxed text-sm" as="p" />
                      <ul className="space-y-2.5 mb-6 flex-grow">
                        {tier.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-rust flex-shrink-0 mt-0.5" />
                            <InlineEditable value={feature} fieldName={`Tier ${index + 1} feature ${fIdx + 1}`} onChange={(v) => { const updated = [...c.tiers]; const features = [...updated[index].features]; features[fIdx] = v; updated[index] = { ...updated[index], features }; updateField('tiers', updated as unknown as string); }} isEditMode={isEditMode} className="text-sm text-ink" as="span" />
                          </li>
                        ))}
                      </ul>
                      <InlineEditableButton text={tier.buttonText} href={tier.buttonLink} onTextChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], buttonText: v }; updateField('tiers', updated as unknown as string); }} onHrefChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], buttonLink: v }; updateField('tiers', updated as unknown as string); }} isEditMode={isEditMode} isExternal={tier.buttonOpenInNewTab} onExternalChange={(v) => { const updated = [...c.tiers]; updated[index] = { ...updated[index], buttonOpenInNewTab: v }; updateField('tiers', updated as unknown as string); }}>
                        <a href={tier.buttonLink} target={tier.buttonOpenInNewTab ? '_blank' : undefined} rel={tier.buttonOpenInNewTab ? 'noopener noreferrer' : undefined} className="btn-brochure-rust w-full">
                          {tier.buttonText}
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </InlineEditableButton>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURES SECTION */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable value={c.featuresTagline} fieldName="featuresTagline" onChange={(v) => updateField('featuresTagline', v)} isEditMode={isEditMode} className="eyebrow" as="p" />
                  </div>
                  <InlineEditable value={c.featuresHeading} fieldName="featuresHeading" onChange={(v) => updateField('featuresHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.6rem]" as="h2" />
                  <div className="rust-rule" />
                  <InlineEditable value={c.featuresDescription} fieldName="featuresDescription" type="textarea" onChange={(v) => updateField('featuresDescription', v)} isEditMode={isEditMode} className="text-ink-muted leading-relaxed mb-7" as="p" />
                  <ul className="space-y-3.5 mb-6">
                    {c.featuresList.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                        <InlineEditable value={feature} fieldName={`Feature ${index + 1}`} onChange={(v) => { const updated = [...c.featuresList]; updated[index] = v; updateField('featuresList', updated as unknown as string); }} isEditMode={isEditMode} className="text-ink" as="span" />
                      </li>
                    ))}
                  </ul>
                  <InlineEditable value={c.featuresNote} fieldName="featuresNote" onChange={(v) => updateField('featuresNote', v)} isEditMode={isEditMode} className="text-sm text-ink-muted italic" as="p" />
                </div>
                <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border-[1.25px] border-navy bg-sky-top shadow-md">
                  <InlineEditableImage
                    src={c.featuresImage}
                    alt={c.featuresImageAlt}
                    onImageChange={(url) => updateField('featuresImage', url)}
                    isEditMode={isEditMode}
                    imageClassName="w-full h-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY SECTION */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable value={c.galleryTagline} fieldName="galleryTagline" onChange={(v) => updateField('galleryTagline', v)} isEditMode={isEditMode} className="eyebrow mb-2" as="p" />
                <InlineEditable value={c.galleryHeading} fieldName="galleryHeading" onChange={(v) => updateField('galleryHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem]" as="h2" />
                <div className="rust-rule-centered" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {c.galleryImages.map((img, index) => (
                  <div key={index} className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.25px] border-navy bg-sky-top shadow-sm">
                    <InlineEditableImage
                      src={img.src}
                      alt={img.alt}
                      onImageChange={(url) => { const updated = [...c.galleryImages]; updated[index] = { ...updated[index], src: url }; updateField('galleryImages', updated as unknown as string); }}
                      isEditMode={isEditMode}
                      imageClassName="w-full h-full object-contain object-center hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* USES SECTION */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable value={c.usesTagline} fieldName="usesTagline" onChange={(v) => updateField('usesTagline', v)} isEditMode={isEditMode} className="eyebrow mb-2" as="p" />
                <InlineEditable value={c.usesHeading} fieldName="usesHeading" onChange={(v) => updateField('usesHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem]" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={c.usesSubheading} fieldName="usesSubheading" type="textarea" onChange={(v) => updateField('usesSubheading', v)} isEditMode={isEditMode} className="text-lg text-ink-muted max-w-2xl mx-auto" as="p" />
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-8">
                {c.usesList.map((use, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-[10px] border border-rule border-l-[3px] border-l-rust shadow-sm">
                    <Check className="w-4 h-4 text-rust flex-shrink-0" />
                    <InlineEditable value={use} fieldName={`Use ${index + 1}`} onChange={(v) => { const updated = [...c.usesList]; updated[index] = v; updateField('usesList', updated as unknown as string); }} isEditMode={isEditMode} className="text-navy text-sm font-semibold" as="span" />
                  </div>
                ))}
              </div>
              <InlineEditable value={c.usesNote} fieldName="usesNote" type="textarea" onChange={(v) => updateField('usesNote', v)} isEditMode={isEditMode} className="text-ink-muted text-center max-w-2xl mx-auto" as="p" />
            </div>
          </section>

          {/* HOW IT WORKS SECTION */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-14 max-w-3xl mx-auto">
                <InlineEditable value={c.howItWorksTagline} fieldName="howItWorksTagline" onChange={(v) => updateField('howItWorksTagline', v)} isEditMode={isEditMode} className="eyebrow mb-2" as="p" />
                <InlineEditable value={c.howItWorksHeading} fieldName="howItWorksHeading" onChange={(v) => updateField('howItWorksHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem]" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={c.howItWorksSubheading} fieldName="howItWorksSubheading" type="textarea" onChange={(v) => updateField('howItWorksSubheading', v)} isEditMode={isEditMode} className="text-lg text-ink-muted max-w-2xl mx-auto" as="p" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
                {c.howItWorksSteps.map((step, index) => {
                  const Icon = howItWorksIcons[index] || Monitor;
                  return (
                    <div key={index} className="bg-white rounded-[12px] p-7 border border-rule border-t-[3px] border-t-rust shadow-sm text-center h-full">
                      <div className="inline-flex items-center justify-center w-9 h-9 bg-navy text-white rounded-md font-heading font-black text-sm mb-5">
                        0{index + 1}
                      </div>
                      <div className="w-16 h-16 mx-auto mb-5 bg-sky-top border border-navy/15 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-navy" />
                      </div>
                      <InlineEditable value={step.title} fieldName={`Step ${index + 1} title`} onChange={(v) => { const updated = [...c.howItWorksSteps]; updated[index] = { ...updated[index], title: v }; updateField('howItWorksSteps', updated as unknown as string); }} isEditMode={isEditMode} className="font-heading text-xl font-extrabold uppercase text-navy mb-3" as="h3" />
                      <InlineEditable value={step.description} fieldName={`Step ${index + 1} description`} type="textarea" onChange={(v) => { const updated = [...c.howItWorksSteps]; updated[index] = { ...updated[index], description: v }; updateField('howItWorksSteps', updated as unknown as string); }} isEditMode={isEditMode} className="text-ink-muted leading-relaxed text-sm" as="p" />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CTA BANNER SECTION */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust relative overflow-hidden">
            <div className="container-custom text-center max-w-4xl mx-auto">
              <InlineEditable value={c.ctaBannerBadge} fieldName="ctaBannerBadge" onChange={(v) => updateField('ctaBannerBadge', v)} isEditMode={isEditMode} className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2 block" as="span" />
              <InlineEditable value={c.ctaBannerHeading} fieldName="ctaBannerHeading" onChange={(v) => updateField('ctaBannerHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem] text-white" as="h2" />
              <div className="rust-rule-centered" />
              <InlineEditable value={c.ctaBannerDescription1} fieldName="ctaBannerDescription1" type="textarea" onChange={(v) => updateField('ctaBannerDescription1', v)} isEditMode={isEditMode} className="text-lg text-white/80 mb-4 max-w-3xl mx-auto leading-relaxed" as="p" />
              <InlineEditable value={c.ctaBannerDescription2} fieldName="ctaBannerDescription2" type="textarea" onChange={(v) => updateField('ctaBannerDescription2', v)} isEditMode={isEditMode} className="text-base text-white/75 mb-9 max-w-3xl mx-auto leading-relaxed" as="p" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <InlineEditableButton text={c.ctaBannerButton} href={c.ctaBannerButtonLink} onTextChange={(v) => updateField('ctaBannerButton', v)} onHrefChange={(v) => updateField('ctaBannerButtonLink', v)} isEditMode={isEditMode} isExternal={c.ctaBannerButtonOpenInNewTab} onExternalChange={(v) => updateField('ctaBannerButtonOpenInNewTab', v)}>
                  <a href={c.ctaBannerButtonLink} target={c.ctaBannerButtonOpenInNewTab ? '_blank' : undefined} rel={c.ctaBannerButtonOpenInNewTab ? 'noopener noreferrer' : undefined} className="btn-brochure-rust">
                    {c.ctaBannerButton}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
                <a href={`tel:${c.ctaBannerPhoneNumber.replace(/\D/g, '')}`} className="btn-brochure-outline-white">
                  <Phone className="w-4 h-4" />
                  <InlineEditable value={c.ctaBannerPhoneNumber} fieldName="ctaBannerPhoneNumber" onChange={(v) => updateField('ctaBannerPhoneNumber', v)} isEditMode={isEditMode} className="" as="span" />
                </a>
              </div>
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="section-padding section-sky-contact border-t border-rule scroll-mt-24">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable value={c.contactTagline} fieldName="contactTagline" onChange={(v) => updateField('contactTagline', v)} isEditMode={isEditMode} className="eyebrow mb-2" as="p" />
                <InlineEditable value={c.contactHeading} fieldName="contactHeading" onChange={(v) => updateField('contactHeading', v)} isEditMode={isEditMode} className="display-title text-3xl md:text-4xl lg:text-[2.75rem]" as="h2" />
                <div className="rust-rule-centered" />
                <InlineEditable value={c.contactSubheading} fieldName="contactSubheading" type="textarea" onChange={(v) => updateField('contactSubheading', v)} isEditMode={isEditMode} className="text-ink-muted text-lg max-w-2xl mx-auto" as="p" />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
                <div className="bg-white p-7 sm:p-9 rounded-[12px] border-[1.25px] border-navy shadow-md">
                  <ContactForm />
                </div>
                <div className="bg-navy border-t-4 border-t-rust rounded-[12px] p-7 sm:p-8 text-white shadow-md space-y-6">
                  <div>
                    <h3 className="font-heading font-black uppercase tracking-[0.03em] text-2xl text-white">
                      Contact Us Today
                    </h3>
                    <div className="w-11 h-[2px] bg-white/80 mt-3" />
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable value={c.contactCallTitle} fieldName="contactCallTitle" onChange={(v) => updateField('contactCallTitle', v)} isEditMode={isEditMode} className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1" as="p" />
                      <a href={`tel:${c.contactPhoneNumber.replace(/\D/g, '')}`} className="font-heading font-black text-2xl text-white hover:text-[#F5977D] transition-colors">
                        <InlineEditable value={c.contactPhoneNumber} fieldName="contactPhoneNumber" onChange={(v) => updateField('contactPhoneNumber', v)} isEditMode={isEditMode} className="" as="span" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable value={c.contactLocationTitle} fieldName="contactLocationTitle" onChange={(v) => updateField('contactLocationTitle', v)} isEditMode={isEditMode} className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1" as="p" />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable value={c.contactAddress1} fieldName="contactAddress1" onChange={(v) => updateField('contactAddress1', v)} isEditMode={isEditMode} as="p" />
                        <InlineEditable value={c.contactAddress2} fieldName="contactAddress2" onChange={(v) => updateField('contactAddress2', v)} isEditMode={isEditMode} as="p" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable value={c.contactHoursTitle} fieldName="contactHoursTitle" onChange={(v) => updateField('contactHoursTitle', v)} isEditMode={isEditMode} className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1" as="p" />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable value={c.contactHours1} fieldName="contactHours1" onChange={(v) => updateField('contactHours1', v)} isEditMode={isEditMode} as="p" />
                        <InlineEditable value={c.contactHours2} fieldName="contactHours2" onChange={(v) => updateField('contactHours2', v)} isEditMode={isEditMode} as="p" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </EditablePageWrapper>
  );
}
