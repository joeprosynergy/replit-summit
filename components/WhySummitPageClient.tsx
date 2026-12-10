"use client";

/**
 * Why Summit — Mid-Funnel Landing Page
 * For people comparing dealers. Shows quality proof, building styles,
 * the $50 site visit offer, payment options, and testimonials.
 */

import React from 'react';
import { ArrowRight, Phone, MapPin, Clock, Check, Star, Truck, CreditCard, Shield, Hammer, Layers, Ruler, Users, Layout, Calendar, Percent, DollarSign, ChevronRight, BookOpen } from 'lucide-react';
import { getHeroImage, getMobileHeroImage, IMAGES } from '@/lib/cloudinary';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { WhySummitContent } from '@/data/defaults/whySummitDefaults';
import Link from 'next/link';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck, 'credit-card': CreditCard, 'shield': Shield, 'hammer': Hammer,
  'layers': Layers, 'ruler': Ruler, 'users': Users, 'layout': Layout,
  'calendar': Calendar, 'percent': Percent, 'dollar-sign': DollarSign,
};
const getIcon = (name: string) => iconMap[name] || Shield;

interface WhySummitPageClientProps {
  slug: string;
  defaults: WhySummitContent;
}

export default function WhySummitPageClient({ slug, defaults }: WhySummitPageClientProps) {
  return (
    <EditablePageWrapper<WhySummitContent>
      slug={slug}
      defaultContent={defaults}
    >
      {({ content: c, isEditMode, updateField }) => (
        <div className="bg-white">

          {/* ===== HERO — Editorial Daylight Hero ===== */}
          <section className="hero-daylight border-b border-rule py-10 lg:py-14">
            <div className="container-custom">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-[2.5px] bg-rust inline-block" />
                    <InlineEditable
                      value={c.heroTagline}
                      fieldName="heroTagline"
                      onChange={(v) => updateField('heroTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="span"
                    />
                  </div>
                  <InlineEditable
                    value={c.heroHeading}
                    fieldName="heroHeading"
                    onChange={(v) => updateField('heroHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-4xl md:text-5xl lg:text-[54px]"
                    as="h1"
                  />
                  <div className="rust-rule" />
                  <InlineEditable
                    value={c.heroSubheading}
                    fieldName="heroSubheading"
                    type="textarea"
                    onChange={(v) => updateField('heroSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-lg text-ink-muted leading-relaxed mb-8 max-w-2xl"
                    as="p"
                  />
                  <div className="flex flex-wrap gap-3.5">
                    <a href="#offer" className="btn-brochure-rust">
                      Book a Free Site Visit
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href={c.ctaButtonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brochure-outline"
                    >
                      Design Yours in 3D
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-[12px] border-[1.25px] border-navy shadow-md overflow-hidden bg-white">
                    <picture>
                      <source media="(max-width: 768px)" srcSet={getMobileHeroImage(IMAGES.loftedBarn1)} />
                      <img
                        src={getHeroImage(IMAGES.loftedBarn1)}
                        alt="Summit portable building on a customer's property"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        width={1600}
                        height={900}
                        className="w-full h-auto aspect-[4/3] object-cover object-center"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== JOURNEY PROGRESS BAR ===== */}
          <section className="bg-paper border-b border-rule">
            <div className="container-custom py-3.5">
              <div className="flex items-center justify-center gap-2 md:gap-4 max-w-2xl mx-auto">
                {c.journeySteps.map((step, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && (
                      <ChevronRight className="w-4 h-4 text-ink-muted/50 flex-shrink-0" />
                    )}
                    <Link
                      href={step.link}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-[6px] transition-colors text-xs md:text-sm ${
                        step.active
                          ? 'bg-white border border-rust/40 text-navy font-heading font-bold shadow-sm'
                          : 'text-ink-muted hover:text-navy hover:bg-white/70'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-heading font-extrabold flex-shrink-0 ${
                        step.active
                          ? 'bg-rust text-white'
                          : 'bg-rule/60 text-navy'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="hidden sm:inline">{step.description}</span>
                      <span className="sm:hidden">{step.label}</span>
                    </Link>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* ===== HOW IT WORKS — 3 Steps ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.processTagline}
                    fieldName="processTagline"
                    onChange={(v) => updateField('processTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.processHeading}
                  fieldName="processHeading"
                  onChange={(v) => updateField('processHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.processSubheading}
                  fieldName="processSubheading"
                  type="textarea"
                  onChange={(v) => updateField('processSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                {c.processSteps.map((step, index) => {
                  const Icon = getIcon(step.icon);
                  return (
                    <div key={index} className="bg-white rounded-[12px] border border-rule border-t-[3px] border-t-rust p-6 md:p-7 text-center shadow-sm relative">
                      <div className="w-16 h-16 rounded-[10px] bg-paper border border-rule flex items-center justify-center mx-auto mb-5 relative">
                        <Icon className="w-8 h-8 text-navy" />
                        <span className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-rust text-white font-heading font-extrabold text-xs flex items-center justify-center shadow-sm">
                          {step.number}
                        </span>
                      </div>
                      <InlineEditable
                        value={step.heading}
                        fieldName={`Process step ${index + 1} heading`}
                        onChange={(v) => {
                          const updated = [...c.processSteps];
                          updated[index] = { ...updated[index], heading: v };
                          updateField('processSteps', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-navy mb-2.5"
                        as="h3"
                      />
                      <InlineEditable
                        value={step.description}
                        fieldName={`Process step ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.processSteps];
                          updated[index] = { ...updated[index], description: v };
                          updateField('processSteps', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted leading-relaxed text-sm"
                        as="p"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ===== BUILDING STYLES ===== */}
          <section className="section-paper border-y border-rule section-padding">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.stylesTagline}
                    fieldName="stylesTagline"
                    onChange={(v) => updateField('stylesTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.stylesHeading}
                  fieldName="stylesHeading"
                  onChange={(v) => updateField('stylesHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.stylesSubheading}
                  fieldName="stylesSubheading"
                  type="textarea"
                  onChange={(v) => updateField('stylesSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {c.styles.map((style, index) => (
                  <Link key={index} href={style.link} className="group">
                    <div className="bg-white rounded-[12px] border-[1.25px] border-navy overflow-hidden shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 h-full flex flex-col">
                      <InlineEditableImage
                        src={style.image}
                        alt={style.name}
                        onImageChange={(url) => {
                          const updated = [...c.styles];
                          updated[index] = { ...updated[index], image: url };
                          updateField('styles', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        imageClassName="w-full h-48 object-contain bg-paper border-b border-rule p-2 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-6 flex flex-col flex-grow">
                        <InlineEditable
                          value={style.name}
                          fieldName={`Style ${index + 1} name`}
                          onChange={(v) => {
                            const updated = [...c.styles];
                            updated[index] = { ...updated[index], name: v };
                            updateField('styles', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="font-heading text-xl font-extrabold uppercase text-navy mb-1"
                          as="h3"
                        />
                        <InlineEditable
                          value={style.startingPrice}
                          fieldName={`Style ${index + 1} price`}
                          onChange={(v) => {
                            const updated = [...c.styles];
                            updated[index] = { ...updated[index], startingPrice: v };
                            updateField('styles', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-rust font-heading font-bold text-sm mb-3"
                          as="p"
                        />
                        <InlineEditable
                          value={style.description}
                          fieldName={`Style ${index + 1} description`}
                          type="textarea"
                          onChange={(v) => {
                            const updated = [...c.styles];
                            updated[index] = { ...updated[index], description: v };
                            updateField('styles', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-sm text-ink-muted leading-relaxed flex-grow"
                          as="p"
                        />
                        <div className="mt-4 pt-3 border-t border-rule flex items-center gap-1.5 text-rust font-heading font-extrabold uppercase tracking-[0.06em] text-xs group-hover:gap-2.5 transition-all">
                          View Details <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ===== WHY SUMMIT — Differentiators ===== */}
          <section className="section-navy section-padding border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                  <InlineEditable
                    value={c.whyTagline}
                    fieldName="whyTagline"
                    onChange={(v) => updateField('whyTagline', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B]"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                </div>
                <InlineEditable
                  value={c.whyHeading}
                  fieldName="whyHeading"
                  onChange={(v) => updateField('whyHeading', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-[-0.015em] text-3xl md:text-4xl lg:text-5xl text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.whySubheading}
                  fieldName="whySubheading"
                  type="textarea"
                  onChange={(v) => updateField('whySubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-white/80 max-w-3xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {c.differentiators.map((item, index) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <div key={index} className="bg-white/[0.055] rounded-[12px] p-6 md:p-7 border border-white/10 border-t-[3px] border-t-rust">
                      <div className="w-12 h-12 rounded-[8px] bg-rust/25 border border-[#F07B5B]/40 flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6 text-[#F07B5B]" />
                      </div>
                      <InlineEditable
                        value={item.heading}
                        fieldName={`Differentiator ${index + 1} heading`}
                        onChange={(v) => {
                          const updated = [...c.differentiators];
                          updated[index] = { ...updated[index], heading: v };
                          updateField('differentiators', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-white mb-2.5"
                        as="h3"
                      />
                      <InlineEditable
                        value={item.description}
                        fieldName={`Differentiator ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.differentiators];
                          updated[index] = { ...updated[index], description: v };
                          updateField('differentiators', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-white/80 leading-relaxed text-sm"
                        as="p"
                      />
                    </div>
                  );
                })}
              </div>
              <p className="text-center text-white/50 text-xs mt-8 max-w-2xl mx-auto">
                {c.whyDisclaimer}
              </p>
            </div>
          </section>

          {/* ===== $50 SITE VISIT OFFER ===== */}
          <section id="offer" className="scroll-mt-24 section-padding bg-white">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <div className="bg-paper rounded-[12px] border-[1.5px] border-navy border-t-[4px] border-t-rust p-8 md:p-12 shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-[2.5px] bg-rust inline-block" />
                    <InlineEditable
                      value={c.offerTagline}
                      fieldName="offerTagline"
                      onChange={(v) => updateField('offerTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>
                  <InlineEditable
                    value={c.offerHeading}
                    fieldName="offerHeading"
                    onChange={(v) => updateField('offerHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl lg:text-[44px]"
                    as="h2"
                  />
                  <div className="rust-rule" />
                  <InlineEditable
                    value={c.offerDescription}
                    fieldName="offerDescription"
                    type="textarea"
                    onChange={(v) => updateField('offerDescription', v)}
                    isEditMode={isEditMode}
                    className="text-lg text-ink-muted leading-relaxed mb-8 max-w-3xl"
                    as="p"
                  />

                  <div className="space-y-3.5 mb-9">
                    {c.offerDetails.map((detail, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-rust text-white flex items-center justify-center mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <InlineEditable
                          value={detail.text}
                          fieldName={`Offer detail ${index + 1}`}
                          onChange={(v) => {
                            const updated = [...c.offerDetails];
                            updated[index] = { text: v };
                            updateField('offerDetails', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-navy font-semibold text-base md:text-lg"
                          as="span"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <a href={c.offerCtaLink} className="btn-brochure-rust">
                      <Phone className="w-4 h-4" />
                      {c.offerCta}
                    </a>
                    <span className="text-ink-muted text-sm font-medium">
                      Call <strong className="text-navy">{c.contactPhoneNumber}</strong> to schedule
                    </span>
                  </div>

                  <p className="text-xs text-ink-muted/75 mt-6 pt-4 border-t border-rule">
                    {c.offerFinePrint}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ===== PAYMENT OPTIONS ===== */}
          <section className="section-sky border-y border-rule section-padding">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.paymentTagline}
                    fieldName="paymentTagline"
                    onChange={(v) => updateField('paymentTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.paymentHeading}
                  fieldName="paymentHeading"
                  onChange={(v) => updateField('paymentHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.paymentSubheading}
                  fieldName="paymentSubheading"
                  type="textarea"
                  onChange={(v) => updateField('paymentSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {c.paymentOptions.map((option, index) => {
                  const Icon = getIcon(option.icon);
                  return (
                    <div
                      key={index}
                      className={`bg-white rounded-[12px] p-7 relative shadow-sm ${
                        index === 0
                          ? 'border-[1.5px] border-navy border-t-[3px] border-t-rust'
                          : 'border border-rule border-t-[3px] border-t-navy'
                      }`}
                    >
                      {option.highlight && (
                        <span className={`absolute -top-3 left-6 px-3 py-1 text-[11px] font-heading font-extrabold uppercase tracking-[0.08em] rounded-[4px] ${
                          index === 0
                            ? 'bg-rust text-white'
                            : 'bg-navy text-white'
                        }`}>
                          {option.highlight}
                        </span>
                      )}
                      <div className="w-12 h-12 rounded-[8px] bg-paper border border-rule flex items-center justify-center mb-5 mt-1">
                        <Icon className="w-6 h-6 text-rust" />
                      </div>
                      <InlineEditable
                        value={option.name}
                        fieldName={`Payment option ${index + 1} name`}
                        onChange={(v) => {
                          const updated = [...c.paymentOptions];
                          updated[index] = { ...updated[index], name: v };
                          updateField('paymentOptions', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-navy mb-2"
                        as="h3"
                      />
                      <InlineEditable
                        value={option.description}
                        fieldName={`Payment option ${index + 1} description`}
                        onChange={(v) => {
                          const updated = [...c.paymentOptions];
                          updated[index] = { ...updated[index], description: v };
                          updateField('paymentOptions', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-rust font-semibold text-sm mb-3"
                        as="p"
                      />
                      <InlineEditable
                        value={option.details}
                        fieldName={`Payment option ${index + 1} details`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.paymentOptions];
                          updated[index] = { ...updated[index], details: v };
                          updateField('paymentOptions', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted leading-relaxed text-sm"
                        as="p"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ===== TESTIMONIALS ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.testimonialsTagline}
                    fieldName="testimonialsTagline"
                    onChange={(v) => updateField('testimonialsTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.testimonialsHeading}
                  fieldName="testimonialsHeading"
                  onChange={(v) => updateField('testimonialsHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
              </div>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {c.testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white rounded-[12px] border border-rule border-t-[3px] border-t-rust p-6 md:p-7 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: testimonial.stars }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C89933] text-[#C89933]" />
                        ))}
                      </div>
                      <InlineEditable
                        value={testimonial.quote}
                        fieldName={`Testimonial ${index + 1} quote`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.testimonials];
                          updated[index] = { ...updated[index], quote: v };
                          updateField('testimonials', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink leading-relaxed mb-6 italic text-sm md:text-base"
                        as="p"
                      />
                    </div>
                    <div className="pt-4 border-t border-rule">
                      <InlineEditable
                        value={testimonial.name}
                        fieldName={`Testimonial ${index + 1} name`}
                        onChange={(v) => {
                          const updated = [...c.testimonials];
                          updated[index] = { ...updated[index], name: v };
                          updateField('testimonials', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold text-navy"
                        as="span"
                      />
                      <InlineEditable
                        value={testimonial.location}
                        fieldName={`Testimonial ${index + 1} location`}
                        onChange={(v) => {
                          const updated = [...c.testimonials];
                          updated[index] = { ...updated[index], location: v };
                          updateField('testimonials', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted text-xs ml-2 uppercase tracking-wider font-semibold"
                        as="span"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== BRIDGE TO TOF ===== */}
          <section className="bg-paper border-y border-rule">
            <div className="container-custom py-5">
              <div className="flex items-center justify-center gap-3 text-navy">
                <BookOpen className="w-5 h-5 text-rust flex-shrink-0" />
                <Link href={c.tofLinkHref} className="hover:text-rust transition-colors font-heading font-bold text-sm uppercase tracking-[0.05em]">
                  {c.tofLinkText}
                  <ArrowRight className="w-4 h-4 inline ml-1.5" />
                </Link>
              </div>
            </div>
          </section>

          {/* ===== BOTTOM CTA — Push to BOF ===== */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
            <div className="container-custom text-center max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                <span className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B]">
                  Start Your Build
                </span>
                <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
              </div>
              <InlineEditable
                value={c.ctaHeading}
                fieldName="ctaHeading"
                onChange={(v) => updateField('ctaHeading', v)}
                isEditMode={isEditMode}
                className="font-heading font-black uppercase tracking-[-0.015em] text-3xl md:text-4xl lg:text-5xl text-white"
                as="h2"
              />
              <div className="rust-rule-centered" />
              <InlineEditable
                value={c.ctaDescription}
                fieldName="ctaDescription"
                type="textarea"
                onChange={(v) => updateField('ctaDescription', v)}
                isEditMode={isEditMode}
                className="text-lg text-white/80 leading-relaxed mb-10"
                as="p"
              />
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <InlineEditableButton
                  text={c.ctaButtonText}
                  href={c.ctaButtonLink}
                  onTextChange={(v) => updateField('ctaButtonText', v)}
                  onHrefChange={(v) => updateField('ctaButtonLink', v)}
                  isEditMode={isEditMode}
                  isExternal={true}
                >
                  <a href={c.ctaButtonLink} target="_blank" rel="noopener noreferrer" className="btn-brochure-rust">
                    {c.ctaButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
                <InlineEditableButton
                  text={c.ctaSecondaryText}
                  href={c.ctaSecondaryLink}
                  onTextChange={(v) => updateField('ctaSecondaryText', v)}
                  onHrefChange={(v) => updateField('ctaSecondaryLink', v)}
                  isEditMode={isEditMode}
                >
                  <a href={c.ctaSecondaryLink} className="btn-brochure-outline-white">
                    <Phone className="w-4 h-4" />
                    {c.ctaSecondaryText}
                  </a>
                </InlineEditableButton>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-white/75 text-sm">
                <a href={`tel:${c.contactPhoneNumber.replace(/\D/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-[#F07B5B]" />
                  <span>{c.contactPhoneNumber}</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#F07B5B]" />
                  <span>{c.contactAddress1}, {c.contactAddress2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F07B5B]" />
                  <span>{c.contactHours1} | {c.contactHours2}</span>
                </div>
              </div>
            </div>
          </section>

        </div>
      )}
    </EditablePageWrapper>
  );
}
