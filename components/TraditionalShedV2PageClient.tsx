"use client";

/**
 * Traditional A-Frame Shed Landing Page V2
 * Redesigned with the Summit brochure design system for maximum conversion.
 * Hero with side-by-side form, social proof bar, product tiers,
 * FAQ answers section addressing top lead questions, gallery, uses, final CTA.
 */

import React, { useState } from 'react';
import { ArrowRight, Truck, CreditCard, Shield, Package, Home, Hammer, Heart, Clock, Phone, MapPin, Check, ChevronDown, Star, Quote } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import QuickQuoteForm from '@/components/QuickQuoteForm';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { TraditionalShedV2Content } from '@/data/defaults/traditionalShedV2Defaults';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck, 'credit-card': CreditCard, 'shield': Shield, 'package': Package,
  'home': Home, 'hammer': Hammer, 'heart': Heart, 'clock': Clock,
};
const getIcon = (name: string) => iconMap[name] || Package;

interface TraditionalShedV2PageClientProps {
  slug: string;
  defaults: TraditionalShedV2Content;
}

function AnswerAccordion({ question, answer, icon, index, isEditMode, content, updateField }: {
  question: string;
  answer: string;
  icon: string;
  index: number;
  isEditMode: boolean;
  content: TraditionalShedV2Content;
  updateField: (field: string, value: unknown) => void;
}) {
  const [open, setOpen] = useState(true);
  const Icon = getIcon(icon);

  return (
    <div className="bg-white rounded-[12px] border border-rule border-l-[3px] border-l-rust shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-6 text-left hover:bg-paper transition-colors"
      >
        <div className="w-10 h-10 rounded-lg bg-sky-top border border-navy/15 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-navy" />
        </div>
        <InlineEditable
          value={question}
          fieldName={`Answer ${index + 1} question`}
          onChange={(v) => {
            const updated = [...content.answers];
            updated[index] = { ...updated[index], question: v };
            updateField('answers', updated as unknown as string);
          }}
          isEditMode={isEditMode}
          className="font-heading text-lg font-extrabold text-navy flex-grow"
          as="span"
        />
        <ChevronDown className={`w-5 h-5 text-rust transition-transform flex-shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-6 pb-6 pl-20">
          <InlineEditable
            value={answer}
            fieldName={`Answer ${index + 1} answer`}
            type="textarea"
            onChange={(v) => {
              const updated = [...content.answers];
              updated[index] = { ...updated[index], answer: v };
              updateField('answers', updated as unknown as string);
            }}
            isEditMode={isEditMode}
            className="text-ink-muted leading-relaxed"
            as="p"
          />
        </div>
      )}
    </div>
  );
}

export default function TraditionalShedV2PageClient({ slug, defaults }: TraditionalShedV2PageClientProps) {
  return (
    <EditablePageWrapper<TraditionalShedV2Content>
      slug={slug}
      defaultContent={defaults}
    >
      {({ content: c, isEditMode, updateField }) => (
        <div className="bg-white text-ink">

          {/* ===== HERO SECTION — Split layout: copy left, QuickQuoteForm card right ===== */}
          <section className="hero-daylight relative overflow-hidden border-b border-rule py-10 lg:py-14">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                {/* Left: Copy */}
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable
                      value={c.heroTagline}
                      fieldName="heroTagline"
                      onChange={(v) => updateField('heroTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>
                  <InlineEditable
                    value={c.heroHeading}
                    fieldName="heroHeading"
                    onChange={(v) => updateField('heroHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-[2.25rem] sm:text-[2.85rem] lg:text-[3.4rem] leading-[1.03] mb-2"
                    as="h1"
                  />
                  <div className="rust-rule" />
                  <div className="mb-7">
                    <InlineEditable
                      value={c.heroSubheading}
                      fieldName="heroSubheading"
                      type="textarea"
                      onChange={(v) => updateField('heroSubheading', v)}
                      isEditMode={isEditMode}
                      className="text-lg md:text-xl text-ink-muted leading-relaxed"
                      as="p"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {c.heroBadges.map((badge, index) => {
                      const BadgeIcon = getIcon(badge.icon);
                      return (
                        <div key={index} className="hero-badge-pill">
                          <BadgeIcon className="w-4 h-4 text-rust shrink-0" />
                          <InlineEditable
                            value={badge.label}
                            fieldName={`Hero badge ${index + 1}`}
                            onChange={(v) => {
                              const updated = [...c.heroBadges];
                              updated[index] = { ...updated[index], label: v };
                              updateField('heroBadges', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-xs font-semibold text-navy"
                            as="span"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Brochure Quick Quote Form Card */}
                <div>
                  <div className="bg-white rounded-[12px] border-[1.25px] border-navy border-t-4 border-t-rust shadow-md p-7 lg:p-9">
                    <InlineEditable
                      value={c.heroFormHeading}
                      fieldName="heroFormHeading"
                      onChange={(v) => updateField('heroFormHeading', v)}
                      isEditMode={isEditMode}
                      className="font-heading text-2xl font-black uppercase text-navy mb-2"
                      as="h2"
                    />
                    <InlineEditable
                      value={c.heroFormSubheading}
                      fieldName="heroFormSubheading"
                      onChange={(v) => updateField('heroFormSubheading', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted text-sm mb-6"
                      as="p"
                    />
                    <QuickQuoteForm />
                    {/* Trust badges below hero form */}
                    {c.trustBadges && c.trustBadges.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-rule flex flex-wrap justify-center gap-x-4 gap-y-2">
                        {c.trustBadges.map((badge, i) => {
                          const TBIcon = getIcon(badge.icon);
                          return (
                            <div key={i} className="flex items-center gap-1.5 text-ink-muted text-xs font-medium">
                              <TBIcon className="w-3.5 h-3.5 text-rust" />
                              <span>{badge.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== SOCIAL PROOF BAR ===== */}
          <section className="section-navy py-8 border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {c.proofStats.map((stat, index) => (
                  <div key={index}>
                    <InlineEditable
                      value={stat.value}
                      fieldName={`Proof stat ${index + 1} value`}
                      onChange={(v) => {
                        const updated = [...c.proofStats];
                        updated[index] = { ...updated[index], value: v };
                        updateField('proofStats', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      className="text-3xl md:text-4xl font-heading font-black text-[#F07B5B]"
                      as="div"
                    />
                    <InlineEditable
                      value={stat.label}
                      fieldName={`Proof stat ${index + 1} label`}
                      onChange={(v) => {
                        const updated = [...c.proofStats];
                        updated[index] = { ...updated[index], label: v };
                        updateField('proofStats', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      className="text-white/80 text-xs font-heading font-bold uppercase tracking-[0.1em] mt-1"
                      as="div"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== PRODUCT TIERS ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-14 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.tiersTagline}
                  fieldName="tiersTagline"
                  onChange={(v) => updateField('tiersTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.tiersHeading}
                  fieldName="tiersHeading"
                  onChange={(v) => updateField('tiersHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.tiersSubheading}
                  fieldName="tiersSubheading"
                  type="textarea"
                  onChange={(v) => updateField('tiersSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-7">
                {c.tiers.map((tier, index) => (
                  <div
                    key={index}
                    className={`bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col ${
                      tier.badge ? 'ring-2 ring-rust/30' : ''
                    }`}
                  >
                    <div className="bg-navy px-6 py-4 border-b-[3px] border-b-rust text-white flex items-center justify-between gap-2">
                      <InlineEditable
                        value={tier.name}
                        fieldName={`Tier ${index + 1} name`}
                        onChange={(v) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], name: v };
                          updateField('tiers', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-black uppercase tracking-tight text-white"
                        as="h3"
                      />
                      {(tier.badge || isEditMode) && (
                        <span className="bg-rust text-white text-[11px] font-heading font-extrabold uppercase tracking-[0.08em] px-2.5 py-1 rounded shrink-0">
                          <InlineEditable
                            value={tier.badge || '(add badge)'}
                            fieldName={`Tier ${index + 1} badge`}
                            onChange={(v) => {
                              const updated = [...c.tiers];
                              updated[index] = { ...updated[index], badge: v === '(add badge)' ? '' : v };
                              updateField('tiers', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className=""
                            as="span"
                          />
                        </span>
                      )}
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                      <InlineEditableImage
                        src={tier.image}
                        alt={`${tier.name} traditional A-frame shed`}
                        onImageChange={(url) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], image: url };
                          updateField('tiers', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        imageClassName="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      {/* Wall height & sizes */}
                      <div className="flex flex-wrap gap-2 mb-4 text-xs">
                        <div className="flex items-center gap-1.5 bg-paper border border-rule rounded px-2.5 py-1">
                          <span className="text-ink-muted">Wall Height:</span>
                          <InlineEditable
                            value={tier.wallHeight}
                            fieldName={`Tier ${index + 1} wall height`}
                            onChange={(v) => {
                              const updated = [...c.tiers];
                              updated[index] = { ...updated[index], wallHeight: v };
                              updateField('tiers', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="font-bold text-navy"
                            as="span"
                          />
                        </div>
                        <div className="flex items-center gap-1.5 bg-paper border border-rule rounded px-2.5 py-1">
                          <span className="text-ink-muted">Sizes:</span>
                          <InlineEditable
                            value={tier.sizes}
                            fieldName={`Tier ${index + 1} sizes`}
                            onChange={(v) => {
                              const updated = [...c.tiers];
                              updated[index] = { ...updated[index], sizes: v };
                              updateField('tiers', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="font-bold text-navy"
                            as="span"
                          />
                        </div>
                      </div>
                      <InlineEditable
                        value={tier.description}
                        fieldName={`Tier ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], description: v };
                          updateField('tiers', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted mb-6 leading-relaxed text-sm"
                        as="p"
                      />
                      <ul className="space-y-2.5 mb-6 flex-grow">
                        {tier.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-rust flex-shrink-0 mt-0.5" />
                            <InlineEditable
                              value={feature}
                              fieldName={`Tier ${index + 1} feature ${fIdx + 1}`}
                              onChange={(v) => {
                                const updated = [...c.tiers];
                                const features = [...updated[index].features];
                                features[fIdx] = v;
                                updated[index] = { ...updated[index], features };
                                updateField('tiers', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              className="text-sm text-ink"
                              as="span"
                            />
                          </li>
                        ))}
                      </ul>
                      <InlineEditableButton
                        text={tier.buttonText}
                        href={tier.buttonLink}
                        onTextChange={(v) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], buttonText: v };
                          updateField('tiers', updated as unknown as string);
                        }}
                        onHrefChange={(v) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], buttonLink: v };
                          updateField('tiers', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        isExternal={tier.buttonOpenInNewTab}
                        onExternalChange={(v) => {
                          const updated = [...c.tiers];
                          updated[index] = { ...updated[index], buttonOpenInNewTab: v };
                          updateField('tiers', updated as unknown as string);
                        }}
                      >
                        <a
                          href={tier.buttonLink}
                          target={tier.buttonOpenInNewTab ? '_blank' : undefined}
                          rel={tier.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                          className="btn-brochure-rust w-full"
                        >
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

          {/* ===== ANSWERS SECTION — FAQ accordion ===== */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom max-w-4xl">
              <div className="text-center mb-12">
                <InlineEditable
                  value={c.answersTagline}
                  fieldName="answersTagline"
                  onChange={(v) => updateField('answersTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.answersHeading}
                  fieldName="answersHeading"
                  onChange={(v) => updateField('answersHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.answersSubheading}
                  fieldName="answersSubheading"
                  type="textarea"
                  onChange={(v) => updateField('answersSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="space-y-4">
                {c.answers.map((item, index) => (
                  <AnswerAccordion
                    key={index}
                    question={item.question}
                    answer={item.answer}
                    icon={item.icon}
                    index={index}
                    isEditMode={isEditMode}
                    content={c}
                    updateField={updateField}
                  />
                ))}
              </div>
              <div className="text-center mt-10">
                <a href="#final-cta" className="text-rust hover:text-rust-dark transition-colors font-heading font-bold uppercase text-sm tracking-[0.06em] underline underline-offset-4">
                  Still have questions? Get in touch below
                </a>
              </div>
            </div>
          </section>

          {/* ===== TESTIMONIALS ===== */}
          {c.testimonials && c.testimonials.length > 0 && (
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="text-center mb-12 max-w-3xl mx-auto">
                  <InlineEditable
                    value={c.testimonialsTagline}
                    fieldName="testimonialsTagline"
                    onChange={(v) => updateField('testimonialsTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={c.testimonialsHeading}
                    fieldName="testimonialsHeading"
                    onChange={(v) => updateField('testimonialsHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                    as="h2"
                  />
                  <div className="rust-rule-centered" />
                </div>
                <div className="grid md:grid-cols-3 gap-7 max-w-6xl mx-auto">
                  {c.testimonials.map((t, index) => (
                    <div key={index} className="bg-white rounded-[12px] p-7 border border-rule border-t-[3px] border-t-rust shadow-sm flex flex-col">
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-rust text-rust" />
                        ))}
                      </div>
                      <Quote className="w-7 h-7 text-rust/25 mb-3 rotate-180" />
                      <InlineEditable
                        value={t.quote}
                        fieldName={`Testimonial ${index + 1} quote`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.testimonials];
                          updated[index] = { ...updated[index], quote: v };
                          updateField('testimonials', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted leading-relaxed flex-grow mb-6 text-sm"
                        as="p"
                      />
                      <div className="border-t border-rule pt-4">
                        <InlineEditable
                          value={t.name}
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
                          value={`${t.location} — ${t.detail}`}
                          fieldName={`Testimonial ${index + 1} location`}
                          onChange={(v) => {
                            const updated = [...c.testimonials];
                            const parts = v.split(' — ');
                            updated[index] = { ...updated[index], location: parts[0] || '', detail: parts[1] || '' };
                            updateField('testimonials', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-xs text-ink-muted block mt-1"
                          as="span"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ===== GALLERY ===== */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.galleryTagline}
                  fieldName="galleryTagline"
                  onChange={(v) => updateField('galleryTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.galleryHeading}
                  fieldName="galleryHeading"
                  onChange={(v) => updateField('galleryHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {c.galleryImages.map((img, index) => (
                  <div key={index} className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.25px] border-navy bg-sky-top shadow-sm">
                    <InlineEditableImage
                      src={img.src}
                      alt={img.alt}
                      onImageChange={(url) => {
                        const updated = [...c.galleryImages];
                        updated[index] = { ...updated[index], src: url };
                        updateField('galleryImages', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      imageClassName="w-full h-full object-contain object-center hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== USES ===== */}
          <section className="section-padding section-navy border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.usesTagline}
                  fieldName="usesTagline"
                  onChange={(v) => updateField('usesTagline', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.usesHeading}
                  fieldName="usesHeading"
                  onChange={(v) => updateField('usesHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem] text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {c.usesList.map((use, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white/[0.055] border border-white/10 border-t-[3px] border-t-rust p-4 rounded-[12px]">
                    <Check className="w-4 h-4 text-[#F07B5B] flex-shrink-0" />
                    <InlineEditable
                      value={use}
                      fieldName={`Use ${index + 1}`}
                      onChange={(v) => {
                        const updated = [...c.usesList];
                        updated[index] = v;
                        updateField('usesList', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      className="text-white/90 text-sm font-medium"
                      as="span"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== FINAL CTA with Form + Contact Info ===== */}
          <section id="final-cta" className="section-padding section-sky-contact border-t border-rule scroll-mt-24">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.finalCtaHeading}
                  fieldName="finalCtaHeading"
                  onChange={(v) => updateField('finalCtaHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.finalCtaDescription}
                  fieldName="finalCtaDescription"
                  type="textarea"
                  onChange={(v) => updateField('finalCtaDescription', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
                {/* Urgency text */}
                {c.urgencyText && (
                  <div className="mt-5 inline-flex items-center gap-2 bg-white border border-rule border-l-[3px] border-l-rust text-navy font-semibold text-sm px-4 py-2 rounded-md shadow-sm">
                    <Clock className="w-4 h-4 text-rust" />
                    <InlineEditable
                      value={c.urgencyText}
                      fieldName="urgencyText"
                      onChange={(v) => updateField('urgencyText', v)}
                      isEditMode={isEditMode}
                      className=""
                      as="span"
                    />
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
                <div className="bg-white p-7 sm:p-9 rounded-[12px] border-[1.25px] border-navy shadow-md">
                  <InlineEditable
                    value={c.finalCtaFormHeading}
                    fieldName="finalCtaFormHeading"
                    onChange={(v) => updateField('finalCtaFormHeading', v)}
                    isEditMode={isEditMode}
                    className="font-heading text-xl font-black uppercase text-navy mb-6"
                    as="h3"
                  />
                  <ContactForm />
                  {/* Trust badges below final CTA form */}
                  {c.trustBadges && c.trustBadges.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-rule flex flex-wrap justify-center gap-x-5 gap-y-2">
                      {c.trustBadges.map((badge, i) => {
                        const TBIcon = getIcon(badge.icon);
                        return (
                          <div key={i} className="flex items-center gap-1.5 text-ink-muted text-sm font-medium">
                            <TBIcon className="w-4 h-4 text-rust" />
                            <span>{badge.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Brochure Navy Contact Panel */}
                <div className="bg-navy border-t-4 border-t-rust rounded-[12px] p-7 sm:p-8 text-white shadow-md space-y-6">
                  <div>
                    <h3 className="font-heading font-black uppercase tracking-[0.03em] text-2xl text-white">
                      Contact Us Today
                    </h3>
                    <div className="w-11 h-[2px] bg-white/80 mt-3" />
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <p className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1">
                        Call Us
                      </p>
                      <a
                        href={`tel:${c.contactPhoneNumber.replace(/\D/g, '')}`}
                        className="font-heading font-black text-2xl text-white hover:text-[#F5977D] transition-colors"
                      >
                        <InlineEditable
                          value={c.contactPhoneNumber}
                          fieldName="contactPhoneNumber"
                          onChange={(v) => updateField('contactPhoneNumber', v)}
                          isEditMode={isEditMode}
                          className=""
                          as="span"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <p className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1">
                        Visit Us
                      </p>
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={c.contactAddress1}
                          fieldName="contactAddress1"
                          onChange={(v) => updateField('contactAddress1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={c.contactAddress2}
                          fieldName="contactAddress2"
                          onChange={(v) => updateField('contactAddress2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <p className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1">
                        Hours
                      </p>
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={c.contactHours1}
                          fieldName="contactHours1"
                          onChange={(v) => updateField('contactHours1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={c.contactHours2}
                          fieldName="contactHours2"
                          onChange={(v) => updateField('contactHours2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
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
