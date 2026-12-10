"use client";

/**
 * Homepage - Brochure Redesign (Dec 2026) with CMS-First Architecture
 * Preserves all EditablePageWrapper / InlineEditable bindings, ContactForm tracking,
 * and public phone number (5737474700) for client-side Ads DNI.
 */

import React from 'react';
import Link from "next/link";
import { getCatalogTileImage } from '@/lib/catalogImages';
import {
  ArrowRight,
  ChevronRight,
  Check,
  Truck,
  CreditCard,
  Shield,
  Package,
  Frown,
  ThumbsDown,
  Home,
  Hammer,
  Heart,
  Monitor,
  Car,
  TrendingUp,
  Lock,
  Clock,
  AlertTriangle,
  Phone,
  Star,
  Quote,
  MapPin,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { Button } from '@/components/ui/button';
import { useEditableTestimonials } from '@/hooks/useEditableTestimonials';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableLink from '@/components/admin/InlineEditableLink';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { LocationCityText } from '@/components/LocationCityText';
import { homeDefaults, HomeContent } from '@/data/defaults/homeDefaults';

// Icon mapping for CMS content (maps string identifiers to Lucide icons)
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck,
  'credit-card': CreditCard,
  'shield': Shield,
  'package': Package,
  'frown': Frown,
  'thumbs-down': ThumbsDown,
  'home': Home,
  'hammer': Hammer,
  'heart': Heart,
  'monitor': Monitor,
  'car': Car,
  'trending-up': TrendingUp,
  'lock': Lock,
  'clock': Clock,
};

const getIcon = (iconName: string, fallback: React.ComponentType<{ className?: string }> = Package) => {
  return iconMap[iconName] || fallback;
};

const stakesIcons = [Package, Frown, ThumbsDown];
const howItWorksIcons = [Monitor, Hammer, Truck];
const imagineIcons = [Car, Shield, Hammer, TrendingUp, Lock, Clock];

const detailMosaic = [
  { src: '/images/redesign/detail-workbench.jpg', alt: 'Built-in workbench interior detail' },
  { src: '/images/redesign/detail-window.jpg', alt: 'Insulated window and shutter detail' },
  { src: '/images/redesign/detail-ramp.jpg', alt: 'Treated wood entry ramp detail' },
  { src: '/images/redesign/detail-flowerbox.jpg', alt: 'Custom flower box exterior detail' },
];

export default function HomePageClient({ initialContent }: { initialContent: any }) {
  const {
    testimonials,
    updateTestimonial,
  } = useEditableTestimonials();

  return (
    <EditablePageWrapper<HomeContent>
      slug="home"
      defaultContent={homeDefaults}
      initialContent={initialContent}
    >
      {({ content: editableContent, isEditMode, updateField }) => (
        <div className="min-h-screen bg-white text-ink">
          {/* 1. HERO SECTION (Light Daylight Brochure Cover) */}
          <section className="hero-daylight relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-20">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
                {/* Left: Editorial Copy & CTAs */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable
                      value={editableContent.heroTagline}
                      fieldName="heroTagline"
                      onChange={(v) => updateField('heroTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>

                  <InlineEditable
                    value={editableContent.heroHeading}
                    fieldName="heroHeading"
                    onChange={(v) => updateField('heroHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-[2.4rem] sm:text-[3rem] lg:text-[3.65rem] leading-[1.02] mb-2"
                    as="h1"
                  />

                  <div className="rust-rule" />

                  <InlineEditable
                    value={editableContent.heroSubheading}
                    fieldName="heroSubheading"
                    type="textarea"
                    onChange={(v) => updateField('heroSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-lg sm:text-xl text-ink font-medium leading-relaxed mb-3 max-w-xl"
                    as="p"
                  />

                  <InlineEditable
                    value={editableContent.heroCtaDescription}
                    fieldName="heroCtaDescription"
                    onChange={(v) => updateField('heroCtaDescription', v)}
                    isEditMode={isEditMode}
                    className="text-base text-ink-muted leading-relaxed mb-7 max-w-xl"
                    as="p"
                  />

                  <div className="flex flex-col sm:flex-row gap-3.5 mb-6">
                    <InlineEditableButton
                      text={editableContent.heroButton1Text}
                      href={editableContent.heroButton1Link}
                      onTextChange={(v) => updateField('heroButton1Text', v)}
                      onHrefChange={(v) => updateField('heroButton1Link', v)}
                      isEditMode={isEditMode}
                      isExternal={editableContent.heroButton1OpenInNewTab}
                      onExternalChange={(v) => updateField('heroButton1OpenInNewTab', v)}
                    >
                      <a
                        href={editableContent.heroButton1Link}
                        target={editableContent.heroButton1OpenInNewTab ? '_blank' : undefined}
                        rel={editableContent.heroButton1OpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust"
                      >
                        {editableContent.heroButton1Text}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={editableContent.heroButton2Text}
                      href={editableContent.heroButton2Link}
                      onTextChange={(v) => updateField('heroButton2Text', v)}
                      onHrefChange={(v) => updateField('heroButton2Link', v)}
                      isEditMode={isEditMode}
                      isExternal={editableContent.heroButton2OpenInNewTab}
                      onExternalChange={(v) => updateField('heroButton2OpenInNewTab', v)}
                    >
                      <a
                        href={editableContent.heroButton2Link}
                        target={editableContent.heroButton2OpenInNewTab ? '_blank' : undefined}
                        rel={editableContent.heroButton2OpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline"
                      >
                        {editableContent.heroButton2Text}
                      </a>
                    </InlineEditableButton>
                  </div>

                  <InlineEditable
                    value={editableContent.heroServiceText}
                    fieldName="heroServiceText"
                    onChange={(v) => updateField('heroServiceText', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-bold text-xs tracking-[0.1em] uppercase text-ink-muted mb-5"
                    as="p"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {editableContent.heroBadges.map((badge, index) => {
                      const BadgeIcon = getIcon(badge.icon, Truck);
                      return (
                        <div key={index} className="hero-badge-pill">
                          <BadgeIcon className="w-4 h-4 text-rust shrink-0" />
                          <InlineEditable
                            value={badge.label}
                            fieldName={`Hero badge ${index + 1}`}
                            onChange={(v) => {
                              const updated = [...editableContent.heroBadges];
                              updated[index] = { ...updated[index], label: v };
                              updateField('heroBadges', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-xs font-semibold text-navy leading-tight"
                            as="span"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Framed Brochure Hero Photo with Stamp & Callout */}
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-lg">
                    <img
                      src="/images/redesign/hero-cover.jpg"
                      alt="Summit Portable Buildings hand-crafted storage shed"
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      width={1200}
                      height={900}
                      className="w-full h-full object-contain object-center"
                    />
                  </div>

                  {/* Tilted Brochure Stamp */}
                  <div className="brochure-stamp hidden sm:block absolute -top-4 -right-3 z-10 text-center">
                    <p className="font-heading font-black text-xs uppercase tracking-[0.1em] text-navy leading-tight">
                      Hand-Crafted
                    </p>
                    <p className="font-heading font-extrabold text-[11px] uppercase tracking-[0.08em] text-rust mt-0.5">
                      USA Built • Est. 2016
                    </p>
                  </div>

                  {/* Architectural Spec Callout */}
                  <div className="callout-tag hidden sm:flex items-center gap-3 absolute -bottom-4 left-4 z-10 max-w-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-rust ring-4 ring-rust/20 shrink-0" />
                    <div>
                      <p className="font-heading font-extrabold text-xs uppercase tracking-[0.06em] text-navy">
                        Up to 5-Year Craftsmanship Warranty
                      </p>
                      <p className="text-[11px] text-ink-muted leading-snug">
                        Free delivery &amp; level setup within 50 miles
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. STAKES SECTION (Navy Band — "We Understand") */}
          <section className="section-padding section-navy border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-14">
                <InlineEditable
                  value={editableContent.stakesTagline}
                  fieldName="stakesTagline"
                  onChange={(v) => updateField('stakesTagline', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.stakesHeading}
                  fieldName="stakesHeading"
                  onChange={(v) => updateField('stakesHeading', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-[-0.015em] leading-[1.06] text-3xl md:text-4xl lg:text-[2.75rem] text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.stakesSubheading}
                  fieldName="stakesSubheading"
                  onChange={(v) => updateField('stakesSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-white/85 max-w-2xl mx-auto"
                  as="p"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-7 mb-12">
                {editableContent.stakesPainPoints.map((point, index) => {
                  const Icon = stakesIcons[index] || Package;
                  return (
                    <div
                      key={index}
                      className="bg-white/[0.055] border border-white/10 border-t-[3px] border-t-rust rounded-[12px] p-8 text-center"
                    >
                      <div className="w-[62px] h-[62px] mx-auto mb-5 rounded-full border-2 border-rust bg-rust/15 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#F5977D]" />
                      </div>
                      <InlineEditable
                        value={point.title}
                        fieldName={`Pain point ${index + 1} title`}
                        onChange={(v) => {
                          const updated = [...editableContent.stakesPainPoints];
                          updated[index] = { ...updated[index], title: v };
                          updateField('stakesPainPoints', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase tracking-[0.03em] text-xl text-white mb-3"
                        as="h3"
                      />
                      <InlineEditable
                        value={point.description}
                        fieldName={`Pain point ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...editableContent.stakesPainPoints];
                          updated[index] = { ...updated[index], description: v };
                          updateField('stakesPainPoints', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-white/80 leading-relaxed text-[15px]"
                        as="p"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-white/15 pt-8 text-center">
                <InlineEditable
                  value={editableContent.stakesClosingText}
                  fieldName="stakesClosingText"
                  onChange={(v) => updateField('stakesClosingText', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-extrabold uppercase tracking-[0.05em] text-lg md:text-xl text-[#F5977D]"
                  as="p"
                />
              </div>
            </div>
          </section>

          {/* 3. GUIDE SECTION (Story + Stats Ledger + Credentials Panel) */}
          <section className="section-padding bg-white relative overflow-hidden">
            <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-navy opacity-[0.045]">
              <MountainSilhouetteSVG className="w-[460px] h-[110px]" />
            </div>
            <div className="container-custom relative z-10">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-14 items-start">
                <div>
                  <InlineEditable
                    value={editableContent.guideTagline}
                    fieldName="guideTagline"
                    onChange={(v) => updateField('guideTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={editableContent.guideHeading}
                    fieldName="guideHeading"
                    onChange={(v) => updateField('guideHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl lg:text-[2.65rem]"
                    as="h2"
                  />
                  <div className="rust-rule" />

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-serif text-5xl leading-none text-rust select-none" aria-hidden="true">
                      &ldquo;
                    </span>
                    <InlineEditable
                      value={editableContent.guideParagraph1}
                      fieldName="guideParagraph1"
                      onChange={(v) => updateField('guideParagraph1', v)}
                      isEditMode={isEditMode}
                      className="text-xl text-navy font-semibold leading-snug"
                      as="p"
                    />
                  </div>
                  <InlineEditable
                    value={editableContent.guideParagraph2}
                    fieldName="guideParagraph2"
                    type="textarea"
                    onChange={(v) => updateField('guideParagraph2', v)}
                    isEditMode={isEditMode}
                    className="text-ink-muted leading-relaxed mb-4"
                    as="p"
                  />
                  <InlineEditable
                    value={editableContent.guideParagraph3}
                    fieldName="guideParagraph3"
                    type="textarea"
                    onChange={(v) => updateField('guideParagraph3', v)}
                    isEditMode={isEditMode}
                    className="text-ink-muted leading-relaxed mb-4"
                    as="p"
                  />
                  <InlineEditable
                    value={editableContent.guideParagraph4}
                    fieldName="guideParagraph4"
                    type="textarea"
                    onChange={(v) => updateField('guideParagraph4', v)}
                    isEditMode={isEditMode}
                    className="text-ink-muted leading-relaxed mb-8"
                    as="p"
                  />

                  {/* 4-Column Stats Ledger */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 border-t-2 border-navy pt-5 divide-y sm:divide-y-0 sm:divide-x divide-rule">
                    {editableContent.guideStats.map((stat, index) => (
                      <div key={index} className="text-center py-2 sm:py-0 sm:px-3">
                        <InlineEditable
                          value={stat.value}
                          fieldName={`Stat ${index + 1} value`}
                          onChange={(v) => {
                            const updated = [...editableContent.guideStats];
                            updated[index] = { ...updated[index], value: v };
                            updateField('guideStats', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className={`text-3xl md:text-4xl font-heading font-black ${
                            index % 2 === 1 ? 'text-rust' : 'text-navy'
                          }`}
                          as="p"
                        />
                        <InlineEditable
                          value={stat.label}
                          fieldName={`Stat ${index + 1} label`}
                          onChange={(v) => {
                            const updated = [...editableContent.guideStats];
                            updated[index] = { ...updated[index], label: v };
                            updateField('guideStats', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-xs font-semibold uppercase tracking-wide text-ink-muted mt-1"
                          as="p"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Credentials Panel + Framed Photo */}
                <div className="space-y-5">
                  <div className="border-[1.25px] border-navy rounded-[12px] p-5 bg-white shadow-sm">
                    <div className="grid grid-cols-2 gap-4">
                      {editableContent.guideCredentials.map((cred, index) => {
                        const CredIcon = getIcon(cred.icon, Home);
                        return (
                          <div
                            key={index}
                            className="bg-paper border border-rule rounded-[10px] p-5 text-center"
                          >
                            <div className="w-[56px] h-[56px] mx-auto mb-3.5 rounded-full border-2 border-rust bg-white flex items-center justify-center">
                              <CredIcon className="w-6 h-6 text-navy" />
                            </div>
                            <InlineEditable
                              value={cred.label}
                              fieldName={`Credential ${index + 1} label`}
                              onChange={(v) => {
                                const updated = [...editableContent.guideCredentials];
                                updated[index] = { ...updated[index], label: v };
                                updateField('guideCredentials', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              className="font-heading font-extrabold uppercase text-sm tracking-wide text-navy mb-1"
                              as="h3"
                            />
                            <InlineEditable
                              value={cred.sublabel}
                              fieldName={`Credential ${index + 1} sublabel`}
                              onChange={(v) => {
                                const updated = [...editableContent.guideCredentials];
                                updated[index] = { ...updated[index], sublabel: v };
                                updateField('guideCredentials', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              className="text-xs text-ink-muted"
                              as="p"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.25px] border-navy shadow-sm bg-sky-top">
                    <img
                      src="/images/redesign/guide-metal-shed.jpg"
                      alt="Summit Portable Buildings craftsmanship"
                      loading="lazy"
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. HOW IT WORKS SECTION (Sky Gradient — "The Plan") */}
          <section id="how-it-works" className="section-padding section-sky">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-14">
                <InlineEditable
                  value={editableContent.howItWorksTagline}
                  fieldName="howItWorksTagline"
                  onChange={(v) => updateField('howItWorksTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.howItWorksHeading}
                  fieldName="howItWorksHeading"
                  onChange={(v) => updateField('howItWorksHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.howItWorksSubheading}
                  fieldName="howItWorksSubheading"
                  onChange={(v) => updateField('howItWorksSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-5 mb-12">
                {editableContent.howItWorksSteps.map((step, index) => {
                  const Icon = howItWorksIcons[index] || Monitor;
                  return (
                    <React.Fragment key={index}>
                      <div className="bg-white rounded-[12px] p-7 border-[1.25px] border-navy shadow-sm text-center flex flex-col justify-between">
                        <div>
                          <div className="w-10 h-10 mx-auto mb-4 rounded-full border-2 border-navy text-navy font-heading font-black text-lg flex items-center justify-center">
                            {index + 1}
                          </div>
                          <InlineEditable
                            value={step.title}
                            fieldName={`Step ${index + 1} title`}
                            onChange={(v) => {
                              const updated = [...editableContent.howItWorksSteps];
                              updated[index] = { ...updated[index], title: v };
                              updateField('howItWorksSteps', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="font-heading font-extrabold uppercase tracking-[0.04em] text-lg text-rust mb-3"
                            as="h3"
                          />
                          <InlineEditable
                            value={step.description}
                            fieldName={`Step ${index + 1} description`}
                            type="textarea"
                            onChange={(v) => {
                              const updated = [...editableContent.howItWorksSteps];
                              updated[index] = { ...updated[index], description: v };
                              updateField('howItWorksSteps', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-ink-muted text-[15px] leading-relaxed"
                            as="p"
                          />
                        </div>
                        <div className="mt-6 pt-5 border-t border-rule flex justify-center">
                          <div className="w-12 h-12 rounded-full bg-chip-bg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-navy" />
                          </div>
                        </div>
                      </div>
                      {index < editableContent.howItWorksSteps.length - 1 && (
                        <div className="flex items-center justify-center text-rust">
                          <ChevronRight className="w-7 h-7 rotate-90 md:rotate-0" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="text-center">
                <InlineEditableButton
                  text={editableContent.howItWorksButtonText}
                  href={editableContent.howItWorksButtonLink}
                  onTextChange={(v) => updateField('howItWorksButtonText', v)}
                  onHrefChange={(v) => updateField('howItWorksButtonLink', v)}
                  isEditMode={isEditMode}
                  isExternal={editableContent.howItWorksButtonOpenInNewTab}
                  onExternalChange={(v) => updateField('howItWorksButtonOpenInNewTab', v)}
                >
                  <a
                    href={editableContent.howItWorksButtonLink}
                    target={editableContent.howItWorksButtonOpenInNewTab ? '_blank' : undefined}
                    rel={editableContent.howItWorksButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust px-10"
                  >
                    {editableContent.howItWorksButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
              </div>
            </div>
          </section>

          {/* 5. BUILDING STYLES / PRODUCTS SECTION */}
          <section id="products" className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <InlineEditable
                  value={editableContent.productsTagline}
                  fieldName="productsTagline"
                  onChange={(v) => updateField('productsTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.productsHeading}
                  fieldName="productsHeading"
                  onChange={(v) => updateField('productsHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.productsSubheading}
                  fieldName="productsSubheading"
                  onChange={(v) => updateField('productsSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-lg"
                  as="p"
                />
              </div>

              <div className="flanked-heading mb-9">
                <InlineEditable
                  value={editableContent.productsSectionTitle}
                  fieldName="productsSectionTitle"
                  onChange={(v) => updateField('productsSectionTitle', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black text-xl uppercase tracking-[0.06em] text-navy"
                  as="h3"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                {editableContent.productsStyles.map((style, index) => (
                  <div
                    key={style.id}
                    className="group rounded-[12px] border-[1.25px] border-navy hover:border-rust bg-gradient-to-b from-sky-top via-[#F4F8FC] to-white p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
                  >
                    <div className="mb-3">
                      {isEditMode ? (
                        <>
                          <InlineEditableLink
                            text={style.name}
                            href={style.link}
                            onTextChange={(text) => {
                              const updated = [...editableContent.productsStyles];
                              updated[index] = { ...updated[index], name: text };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            onHrefChange={(href) => {
                              const updated = [...editableContent.productsStyles];
                              updated[index] = { ...updated[index], link: href };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            isExternal={style.openInNewTab}
                            onExternalChange={(ext) => {
                              const updated = [...editableContent.productsStyles];
                              updated[index] = { ...updated[index], openInNewTab: ext };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            className="font-heading font-black text-base text-navy hover:text-rust transition-colors uppercase tracking-[0.04em]"
                          />
                          <InlineEditable
                            value={style.subtitle}
                            fieldName={`${style.name} subtitle`}
                            onChange={(v) => {
                              const updated = [...editableContent.productsStyles];
                              updated[index] = { ...updated[index], subtitle: v };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-rust font-semibold text-xs mt-1"
                            as="p"
                          />
                        </>
                      ) : (
                        <Link
                          href={style.link}
                          target={style.openInNewTab ? '_blank' : undefined}
                          rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="block"
                        >
                          <h4 className="font-heading font-black text-base text-navy group-hover:text-rust transition-colors uppercase tracking-[0.04em]">
                            {style.name}
                          </h4>
                          <p className="text-rust font-semibold text-xs mt-0.5">
                            {style.subtitle}
                          </p>
                        </Link>
                      )}
                    </div>

                    <Link
                      href={style.link}
                      target={style.openInNewTab ? '_blank' : undefined}
                      rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                      className="block"
                      tabIndex={isEditMode ? -1 : 0}
                      aria-hidden={isEditMode}
                      onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[8px] bg-white border border-rule">
                        <InlineEditableImage
                          src={getCatalogTileImage({ id: style.id, link: style.link, name: style.name }, style.image)}
                          alt={`${style.name} storage building style - Summit Portable Buildings`}
                          onImageChange={(url) => {
                            const updated = [...editableContent.productsStyles];
                            updated[index] = { ...updated[index], image: url };
                            updateField('productsStyles', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          imageClassName="w-full h-full transition-transform duration-300 group-hover:scale-105 object-contain"
                        />
                      </div>
                    </Link>
                  </div>
                ))}
              </div>

              <div className="text-center mt-10">
                <Link
                  href="/styles"
                  className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase tracking-[0.06em] text-sm text-rust hover:text-rust-dark underline underline-offset-4 transition-colors"
                >
                  <InlineEditable
                    value={editableContent.productsLinkText}
                    fieldName="productsLinkText"
                    onChange={(v) => updateField('productsLinkText', v)}
                    isEditMode={isEditMode}
                    as="span"
                  />
                </Link>
              </div>
            </div>
          </section>

          {/* 6. IMAGINE THIS / EVERYDAY BENEFITS + PHOTO MOSAIC */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <InlineEditable
                  value={editableContent.imagineTagline}
                  fieldName="imagineTagline"
                  onChange={(v) => updateField('imagineTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.imagineHeading}
                  fieldName="imagineHeading"
                  onChange={(v) => updateField('imagineHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.65rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.imagineSubheading}
                  fieldName="imagineSubheading"
                  type="textarea"
                  onChange={(v) => updateField('imagineSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
                <div>
                  <div className="flex items-center gap-3 pb-3.5 mb-6 border-b-[1.5px] border-navy">
                    <div className="w-9 h-9 rounded-full border-2 border-rust flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4 text-rust" />
                    </div>
                    <h3 className="font-heading font-black text-base uppercase tracking-[0.06em] text-navy">
                      Built For Everyday Peace of Mind
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {editableContent.imagineBenefits.map((benefit, index) => {
                      const Icon = imagineIcons[index] || Car;
                      return (
                        <div
                          key={index}
                          className="flex items-center gap-4 bg-white rounded-[10px] p-5 border border-rule shadow-sm"
                        >
                          <div className="w-11 h-11 bg-chip-bg rounded-full flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-rust" />
                          </div>
                          <InlineEditable
                            value={benefit}
                            fieldName={`Benefit ${index + 1}`}
                            onChange={(v) => {
                              const updated = [...editableContent.imagineBenefits];
                              updated[index] = v;
                              updateField('imagineBenefits', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-ink font-medium text-[15px] leading-snug"
                            as="p"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2x2 Craftsmanship Detail Mosaic */}
                <div className="grid grid-cols-2 gap-3.5">
                  {detailMosaic.map((photo, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-[10px] overflow-hidden border-[1.25px] border-navy shadow-sm bg-white"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. CTA BAND ("Don't Wait") */}
          <section className="section-padding bg-navy border-y-4 border-rust text-white relative overflow-hidden">
            <div className="pointer-events-none absolute bottom-0 right-6 text-white opacity-[0.08]">
              <MountainSilhouetteSVG className="w-[340px] h-[82px]" />
            </div>
            <div className="container-custom relative z-10">
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-rust/25 border border-rust/50 text-[#FFD5C8] px-4 py-1.5 rounded-full mb-5">
                  <AlertTriangle className="w-4 h-4 text-[#F07B5B]" />
                  <InlineEditable
                    value={editableContent.ctaBannerBadge}
                    fieldName="ctaBannerBadge"
                    onChange={(v) => updateField('ctaBannerBadge', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-extrabold text-xs uppercase tracking-[0.12em]"
                    as="span"
                  />
                </div>
                <InlineEditable
                  value={editableContent.ctaBannerHeading}
                  fieldName="ctaBannerHeading"
                  onChange={(v) => updateField('ctaBannerHeading', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-[-0.015em] leading-[1.06] text-3xl md:text-4xl lg:text-[2.75rem] text-white mb-5"
                  as="h2"
                />
                <InlineEditable
                  value={editableContent.ctaBannerDescription1}
                  fieldName="ctaBannerDescription1"
                  type="textarea"
                  onChange={(v) => updateField('ctaBannerDescription1', v)}
                  isEditMode={isEditMode}
                  className="text-white/90 text-lg mb-3 max-w-2xl mx-auto"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.ctaBannerDescription2}
                  fieldName="ctaBannerDescription2"
                  onChange={(v) => updateField('ctaBannerDescription2', v)}
                  isEditMode={isEditMode}
                  className="text-white/75 mb-4 max-w-2xl mx-auto"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.ctaBannerClosingText}
                  fieldName="ctaBannerClosingText"
                  onChange={(v) => updateField('ctaBannerClosingText', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-extrabold uppercase tracking-[0.04em] text-[#F5977D] text-lg mb-8"
                  as="p"
                />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <InlineEditableButton
                    text={editableContent.ctaBannerButton}
                    href={editableContent.ctaBannerButtonLink}
                    onTextChange={(v) => updateField('ctaBannerButton', v)}
                    onHrefChange={(v) => updateField('ctaBannerButtonLink', v)}
                    isEditMode={isEditMode}
                    isExternal={editableContent.ctaBannerButtonOpenInNewTab}
                    onExternalChange={(v) => updateField('ctaBannerButtonOpenInNewTab', v)}
                  >
                    <a
                      href={editableContent.ctaBannerButtonLink}
                      target={editableContent.ctaBannerButtonOpenInNewTab ? '_blank' : undefined}
                      rel={editableContent.ctaBannerButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                      className="btn-brochure-rust px-8 py-4"
                    >
                      {editableContent.ctaBannerButton}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </InlineEditableButton>
                  <InlineEditableButton
                    text={`Call ${editableContent.ctaBannerPhoneNumber}`}
                    href={`tel:${editableContent.ctaBannerPhoneNumber.replace(/[^0-9]/g, '')}`}
                    onTextChange={(v) => {
                      const phone = v.replace(/^Call\s*/i, '');
                      updateField('ctaBannerPhoneNumber', phone);
                    }}
                    onHrefChange={() => {}}
                    isEditMode={isEditMode}
                  >
                    <a
                      href={`tel:${editableContent.ctaBannerPhoneNumber.replace(/[^0-9]/g, '')}`}
                      className="btn-brochure-outline-white px-8 py-4"
                    >
                      <Phone className="w-4 h-4" />
                      Call {editableContent.ctaBannerPhoneNumber}
                    </a>
                  </InlineEditableButton>
                </div>
              </div>
            </div>
          </section>

          {/* 8. TESTIMONIALS SECTION ("Real Families. Real Results.") */}
          <section className="section-padding section-sky">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-14">
                <InlineEditable
                  value={editableContent.testimonialsTagline}
                  fieldName="testimonialsTagline"
                  onChange={(v) => updateField('testimonialsTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.testimonialsHeading}
                  fieldName="testimonialsHeading"
                  onChange={(v) => updateField('testimonialsHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.testimonialsSubheading}
                  fieldName="testimonialsSubheading"
                  type="textarea"
                  onChange={(v) => updateField('testimonialsSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="bg-white p-7 rounded-[12px] border-[1.25px] border-navy shadow-sm relative flex flex-col justify-between"
                  >
                    <Quote className="w-9 h-9 text-rust/15 absolute top-5 right-5" />
                    <div>
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-rust fill-rust" />
                        ))}
                      </div>
                      <div className="text-ink text-[15px] mb-6 leading-relaxed">
                        <InlineEditable
                          value={`"${testimonial.text}"`}
                          fieldName={`${testimonial.name}'s testimonial`}
                          type="textarea"
                          onChange={(v) => updateTestimonial(testimonial.id, 'text', v.replace(/^"|"$/g, ''))}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                    <div className="pt-4 border-t border-rule">
                      <InlineEditable
                        value={testimonial.name}
                        fieldName="Name"
                        onChange={(v) => updateTestimonial(testimonial.id, 'name', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-sm tracking-wide text-navy"
                        as="p"
                      />
                      <p className="text-rust text-xs font-semibold uppercase tracking-wider mt-0.5">
                        {testimonial.source || 'Google Review'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 9. LOCATIONS / SERVICE AREAS SECTION */}
          <section id="locations" className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <InlineEditable
                  value={editableContent.locationsTagline}
                  fieldName="locationsTagline"
                  onChange={(v) => updateField('locationsTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.locationsHeading}
                  fieldName="locationsHeading"
                  onChange={(v) => updateField('locationsHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.locationsSubheading}
                  fieldName="locationsSubheading"
                  type="textarea"
                  onChange={(v) => updateField('locationsSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-lg"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                {editableContent.locationsStates.map((state, stateIndex) => (
                  <div
                    key={stateIndex}
                    className="bg-white p-6 rounded-[12px] border-[1.25px] border-navy shadow-sm"
                  >
                    <div className="flex items-baseline gap-2.5 pb-3 mb-4 border-b border-rule">
                      <InlineEditable
                        value={state.abbrev}
                        fieldName={`State ${stateIndex + 1} abbrev`}
                        onChange={(v) => {
                          const updated = [...editableContent.locationsStates];
                          updated[stateIndex] = { ...updated[stateIndex], abbrev: v };
                          updateField('locationsStates', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-3xl font-heading font-black text-rust leading-none"
                        as="span"
                      />
                      <InlineEditable
                        value={state.state}
                        fieldName={`State ${stateIndex + 1} name`}
                        onChange={(v) => {
                          const updated = [...editableContent.locationsStates];
                          updated[stateIndex] = { ...updated[stateIndex], state: v };
                          updateField('locationsStates', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase tracking-wide text-base text-navy"
                        as="h3"
                      />
                    </div>
                    <ul className="space-y-1.5">
                      {state.cities.map((city, cityIndex) => (
                        <li key={cityIndex} className="flex items-center gap-2 text-ink-muted text-sm">
                          <Check className="w-3.5 h-3.5 text-rust shrink-0" />
                          <LocationCityText
                            city={city}
                            fieldName={`${state.state} city ${cityIndex + 1}`}
                            onChange={(v) => {
                              const updated = [...editableContent.locationsStates];
                              const updatedCities = [...updated[stateIndex].cities];
                              updatedCities[cityIndex] = v;
                              updated[stateIndex] = { ...updated[stateIndex], cities: updatedCities };
                              updateField('locationsStates', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            currentSlug="home"
                            linkClassName="text-navy font-medium hover:text-rust underline underline-offset-4 transition-colors"
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <InlineEditable
                value={editableContent.locationsFooterNote}
                fieldName="locationsFooterNote"
                onChange={(v) => updateField('locationsFooterNote', v)}
                isEditMode={isEditMode}
                className="text-center text-ink-muted text-sm mb-10"
                as="p"
              />

              {/* Ready Box */}
              <div className="bg-navy border-t-4 border-t-rust rounded-[16px] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-md">
                <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-white opacity-[0.06]">
                  <MountainSilhouetteSVG className="w-[300px] h-[72px]" />
                </div>
                <div className="relative z-10">
                  <InlineEditable
                    value={editableContent.locationsCtaHeading}
                    fieldName="locationsCtaHeading"
                    onChange={(v) => updateField('locationsCtaHeading', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-black uppercase tracking-[-0.01em] text-2xl md:text-3xl text-white mb-3"
                    as="h3"
                  />
                  <InlineEditable
                    value={editableContent.locationsCtaDescription}
                    fieldName="locationsCtaDescription"
                    type="textarea"
                    onChange={(v) => updateField('locationsCtaDescription', v)}
                    isEditMode={isEditMode}
                    className="text-white/80 mb-7 max-w-2xl mx-auto"
                    as="p"
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <InlineEditableButton
                      text={editableContent.locationsCtaButton}
                      href={editableContent.locationsCtaButtonLink}
                      onTextChange={(v) => updateField('locationsCtaButton', v)}
                      onHrefChange={(v) => updateField('locationsCtaButtonLink', v)}
                      isEditMode={isEditMode}
                      isExternal={editableContent.locationsCtaButtonOpenInNewTab}
                      onExternalChange={(v) => updateField('locationsCtaButtonOpenInNewTab', v)}
                    >
                      <a
                        href={editableContent.locationsCtaButtonLink}
                        target={editableContent.locationsCtaButtonOpenInNewTab ? '_blank' : undefined}
                        rel={editableContent.locationsCtaButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust"
                      >
                        {editableContent.locationsCtaButton}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={editableContent.locationsSecondaryButton}
                      href={editableContent.locationsSecondaryButtonLink}
                      onTextChange={(v) => updateField('locationsSecondaryButton', v)}
                      onHrefChange={(v) => updateField('locationsSecondaryButtonLink', v)}
                      isEditMode={isEditMode}
                      isExternal={editableContent.locationsSecondaryButtonOpenInNewTab}
                      onExternalChange={(v) => updateField('locationsSecondaryButtonOpenInNewTab', v)}
                    >
                      {editableContent.locationsSecondaryButtonOpenInNewTab ? (
                        <a
                          href={editableContent.locationsSecondaryButtonLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-brochure-outline-white"
                        >
                          {editableContent.locationsSecondaryButton}
                        </a>
                      ) : (
                        <Link
                          href={editableContent.locationsSecondaryButtonLink}
                          className="btn-brochure-outline-white"
                        >
                          {editableContent.locationsSecondaryButton}
                        </Link>
                      )}
                    </InlineEditableButton>
                  </div>
                  <p className="text-white/70 text-sm mt-6">
                    <InlineEditable
                      value={editableContent.locationsPhoneText}
                      fieldName="locationsPhoneText"
                      onChange={(v) => updateField('locationsPhoneText', v)}
                      isEditMode={isEditMode}
                      as="span"
                    />{' '}
                    <a href="tel:5737474700" className="text-[#F5977D] font-bold hover:underline">
                      573-747-4700
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 10. CONTACT / QUOTE SECTION (Brochure Back Cover) */}
          <section id="contact" className="section-padding section-sky-contact border-t border-rule">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <InlineEditable
                  value={editableContent.contactTagline}
                  fieldName="contactTagline"
                  onChange={(v) => updateField('contactTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={editableContent.contactHeading}
                  fieldName="contactHeading"
                  onChange={(v) => updateField('contactHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={editableContent.contactSubheading}
                  fieldName="contactSubheading"
                  type="textarea"
                  onChange={(v) => updateField('contactSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-lg max-w-2xl mx-auto"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
                <div className="bg-white p-7 sm:p-9 rounded-[12px] border-[1.25px] border-navy shadow-md">
                  <ContactForm />
                </div>

                {/* Brochure Contact Panel */}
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
                      <InlineEditable
                        value={editableContent.contactCallTitle}
                        fieldName="contactCallTitle"
                        onChange={(v) => updateField('contactCallTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <a
                        href="tel:5737474700"
                        className="font-heading font-black text-2xl text-white hover:text-[#F5977D] transition-colors"
                      >
                        <InlineEditable
                          value={editableContent.contactPhoneNumber}
                          fieldName="contactPhoneNumber"
                          onChange={(v) => updateField('contactPhoneNumber', v)}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable
                        value={editableContent.contactLocationTitle}
                        fieldName="contactLocationTitle"
                        onChange={(v) => updateField('contactLocationTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={editableContent.contactAddress1}
                          fieldName="contactAddress1"
                          onChange={(v) => updateField('contactAddress1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={editableContent.contactAddress2}
                          fieldName="contactAddress2"
                          onChange={(v) => updateField('contactAddress2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable
                        value={editableContent.contactHoursTitle}
                        fieldName="contactHoursTitle"
                        onChange={(v) => updateField('contactHoursTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={editableContent.contactHours1}
                          fieldName="contactHours1"
                          onChange={(v) => updateField('contactHours1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={editableContent.contactHours2}
                          fieldName="contactHours2"
                          onChange={(v) => updateField('contactHours2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="aspect-[21/9] rounded-[8px] overflow-hidden border border-white/20 mt-2 bg-navy-dark">
                    <img
                      src="/images/redesign/contact-scenic.jpg"
                      alt="Summit Portable Buildings Farmington MO lot"
                      decoding="async"
                      className="w-full h-full object-contain object-center"
                    />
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
