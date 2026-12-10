"use client";

/**
 * Shed Buying Guide — Top of Funnel Landing Page
 * Educational, helpful, non-salesy. Builds trust with people
 * just starting to think about outdoor storage.
 */

import React, { useState } from 'react';
import { ArrowRight, Package, Home, Hammer, Heart, CreditCard, Shield, Truck, Clock, Check, ChevronDown, Phone, MapPin, AlertTriangle } from 'lucide-react';
import { cloudinaryImages, getMobileHeroImage, IMAGES } from '@/lib/cloudinary';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { ShedGuideContent } from '@/data/defaults/shedGuideDefaults';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck, 'credit-card': CreditCard, 'shield': Shield, 'package': Package,
  'home': Home, 'hammer': Hammer, 'heart': Heart, 'clock': Clock,
};
const getIcon = (name: string) => iconMap[name] || Package;

interface ShedGuidePageClientProps {
  slug: string;
  defaults: ShedGuideContent;
}

function FAQAccordion({ question, answer, index, isEditMode, content, updateField }: {
  question: string;
  answer: string;
  index: number;
  isEditMode: boolean;
  content: ShedGuideContent;
  updateField: (field: string, value: unknown) => void;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className={`bg-white border rounded-[12px] overflow-hidden shadow-sm transition-colors ${open ? 'border-navy/40 border-t-[3px] border-t-rust' : 'border-rule'}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 md:p-6 text-left hover:bg-paper transition-colors"
      >
        <InlineEditable
          value={question}
          fieldName={`FAQ ${index + 1} question`}
          onChange={(v) => {
            const updated = [...content.faqItems];
            updated[index] = { ...updated[index], question: v };
            updateField('faqItems', updated as unknown as string);
          }}
          isEditMode={isEditMode}
          className="font-heading text-lg font-bold text-navy flex-grow"
          as="span"
        />
        <ChevronDown className={`w-5 h-5 text-rust transition-transform flex-shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 md:px-6 pb-6 pt-1 border-t border-rule/60">
          <InlineEditable
            value={answer}
            fieldName={`FAQ ${index + 1} answer`}
            type="textarea"
            onChange={(v) => {
              const updated = [...content.faqItems];
              updated[index] = { ...updated[index], answer: v };
              updateField('faqItems', updated as unknown as string);
            }}
            isEditMode={isEditMode}
            className="text-ink-muted leading-relaxed pt-3"
            as="p"
          />
        </div>
      )}
    </div>
  );
}

export default function ShedGuidePageClient({ slug, defaults }: ShedGuidePageClientProps) {
  return (
    <EditablePageWrapper<ShedGuideContent>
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
                    <a href="#signs" className="btn-brochure-rust">
                      Read the Guide
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="https://summitbuildings.shedpro.co/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brochure-outline"
                    >
                      Or Jump to the 3D Designer
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="rounded-[12px] border-[1.25px] border-navy shadow-md overflow-hidden bg-white">
                    <picture>
                      <source media="(max-width: 768px)" srcSet={getMobileHeroImage(IMAGES.utilityShed1)} />
                      <img
                        src={cloudinaryImages.utilityShed1}
                        alt="Storage shed on a residential property"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        width={1600}
                        height={900}
                        className="w-full h-auto aspect-[4/3] object-cover"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== SIGNS YOU NEED A SHED ===== */}
          <section id="signs" className="scroll-mt-24 section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.introTagline}
                    fieldName="introTagline"
                    onChange={(v) => updateField('introTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.introHeading}
                  fieldName="introHeading"
                  onChange={(v) => updateField('introHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {c.introCards.map((card, index) => {
                  const Icon = getIcon(card.icon);
                  return (
                    <div key={index} className="bg-white rounded-[12px] border border-rule border-t-[3px] border-t-rust p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 rounded-[8px] bg-paper border border-rule flex items-center justify-center mb-5">
                        <Icon className="w-6 h-6 text-rust" />
                      </div>
                      <InlineEditable
                        value={card.heading}
                        fieldName={`Intro card ${index + 1} heading`}
                        onChange={(v) => {
                          const updated = [...c.introCards];
                          updated[index] = { ...updated[index], heading: v };
                          updateField('introCards', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-navy mb-2.5"
                        as="h3"
                      />
                      <InlineEditable
                        value={card.description}
                        fieldName={`Intro card ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.introCards];
                          updated[index] = { ...updated[index], description: v };
                          updateField('introCards', updated as unknown as string);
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

          {/* ===== 7 THINGS TO THINK ABOUT ===== */}
          <section className="section-navy section-padding border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                  <InlineEditable
                    value={c.considerationsTagline}
                    fieldName="considerationsTagline"
                    onChange={(v) => updateField('considerationsTagline', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B]"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                </div>
                <InlineEditable
                  value={c.considerationsHeading}
                  fieldName="considerationsHeading"
                  onChange={(v) => updateField('considerationsHeading', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-[-0.015em] text-3xl md:text-4xl lg:text-5xl text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.considerationsSubheading}
                  fieldName="considerationsSubheading"
                  type="textarea"
                  onChange={(v) => updateField('considerationsSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-white/80 max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="max-w-4xl mx-auto space-y-5">
                {c.considerations.map((item, index) => (
                  <div key={index} className="flex gap-5 md:gap-6 items-start bg-white/[0.055] border border-white/10 border-t-[3px] border-t-rust rounded-[12px] p-6 md:p-8">
                    <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-[8px] bg-rust/25 border border-[#F07B5B]/40 flex items-center justify-center">
                      <InlineEditable
                        value={item.number}
                        fieldName={`Consideration ${index + 1} number`}
                        onChange={(v) => {
                          const updated = [...c.considerations];
                          updated[index] = { ...updated[index], number: v };
                          updateField('considerations', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-[#F07B5B] font-heading text-lg font-extrabold"
                        as="span"
                      />
                    </div>
                    <div>
                      <InlineEditable
                        value={item.heading}
                        fieldName={`Consideration ${index + 1} heading`}
                        onChange={(v) => {
                          const updated = [...c.considerations];
                          updated[index] = { ...updated[index], heading: v };
                          updateField('considerations', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-white mb-2"
                        as="h3"
                      />
                      <InlineEditable
                        value={item.description}
                        fieldName={`Consideration ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.considerations];
                          updated[index] = { ...updated[index], description: v };
                          updateField('considerations', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-white/80 leading-relaxed"
                        as="p"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== COMPARISON TABLE ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.comparisonTagline}
                    fieldName="comparisonTagline"
                    onChange={(v) => updateField('comparisonTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.comparisonHeading}
                  fieldName="comparisonHeading"
                  onChange={(v) => updateField('comparisonHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.comparisonSubheading}
                  fieldName="comparisonSubheading"
                  type="textarea"
                  onChange={(v) => updateField('comparisonSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              {/* Mobile: cards / Desktop: table */}
              <div className="max-w-5xl mx-auto">
                {/* Desktop table */}
                <div className="hidden md:block overflow-x-auto rounded-[12px] border-[1.25px] border-navy shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-navy text-white border-b-[3px] border-b-rust">
                      <tr>
                        <th className="py-4 px-5 font-heading uppercase tracking-wider text-xs">Option</th>
                        <th className="py-4 px-5 font-heading uppercase tracking-wider text-xs">Monthly Cost</th>
                        <th className="py-4 px-5 font-heading uppercase tracking-wider text-xs">Ownership</th>
                        <th className="py-4 px-5 font-heading uppercase tracking-wider text-xs">Access</th>
                        <th className="py-4 px-5 font-heading uppercase tracking-wider text-xs">Customizable</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.comparisonItems.map((item, index) => (
                        <tr
                          key={index}
                          className={`border-b border-rule last:border-b-0 ${
                            index === 0 ? 'bg-[#F1F6FB]' : index % 2 === 1 ? 'bg-white' : 'bg-paper'
                          }`}
                        >
                          <td className="py-5 px-5">
                            <span className={`font-heading font-extrabold text-base ${index === 0 ? 'text-rust' : 'text-navy'}`}>
                              {item.option}
                            </span>
                          </td>
                          <td className="py-5 px-5 text-ink-muted text-sm">{item.monthlyCost}</td>
                          <td className="py-5 px-5 text-ink-muted text-sm">{item.ownership}</td>
                          <td className="py-5 px-5 text-ink-muted text-sm">{item.access}</td>
                          <td className="py-5 px-5 text-ink-muted text-sm">{item.customizable}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Mobile cards */}
                <div className="md:hidden space-y-5">
                  {c.comparisonItems.map((item, index) => (
                    <div
                      key={index}
                      className={`bg-white rounded-[12px] p-6 shadow-sm ${
                        index === 0
                          ? 'border-[1.25px] border-navy border-t-[3px] border-t-rust'
                          : 'border border-rule'
                      }`}
                    >
                      <h3 className={`font-heading text-xl font-extrabold uppercase mb-4 ${index === 0 ? 'text-rust' : 'text-navy'}`}>
                        {item.option}
                      </h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between gap-4 border-b border-rule/60 pb-2"><span className="text-ink-muted">Monthly Cost</span><span className="font-semibold text-navy text-right">{item.monthlyCost}</span></div>
                        <div className="flex justify-between gap-4 border-b border-rule/60 pb-2"><span className="text-ink-muted">Ownership</span><span className="font-semibold text-navy text-right">{item.ownership}</span></div>
                        <div className="flex justify-between gap-4 border-b border-rule/60 pb-2"><span className="text-ink-muted">Access</span><span className="font-semibold text-navy text-right">{item.access}</span></div>
                        <div className="flex justify-between gap-4"><span className="text-ink-muted">Customizable</span><span className="font-semibold text-navy text-right">{item.customizable}</span></div>
                      </div>
                      <p className="mt-4 pt-3 border-t border-rule text-sm text-rust font-semibold">{item.verdict}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ===== SIZE GUIDE ===== */}
          <section className="section-paper border-y border-rule section-padding">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.sizeGuideTagline}
                    fieldName="sizeGuideTagline"
                    onChange={(v) => updateField('sizeGuideTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.sizeGuideHeading}
                  fieldName="sizeGuideHeading"
                  onChange={(v) => updateField('sizeGuideHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.sizeGuideSubheading}
                  fieldName="sizeGuideSubheading"
                  type="textarea"
                  onChange={(v) => updateField('sizeGuideSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {c.sizeGuideItems.map((item, index) => (
                  <div key={index} className="bg-white rounded-[12px] border-[1.25px] border-navy overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <InlineEditableImage
                      src={item.image}
                      alt={`${item.size} shed`}
                      onImageChange={(url) => {
                        const updated = [...c.sizeGuideItems];
                        updated[index] = { ...updated[index], image: url };
                        updateField('sizeGuideItems', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      imageClassName="w-full h-44 object-contain bg-paper border-b border-rule p-2"
                    />
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <InlineEditable
                          value={item.size}
                          fieldName={`Size guide ${index + 1} size`}
                          onChange={(v) => {
                            const updated = [...c.sizeGuideItems];
                            updated[index] = { ...updated[index], size: v };
                            updateField('sizeGuideItems', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="font-heading text-2xl font-black text-navy"
                          as="span"
                        />
                        <span className="text-xs font-heading font-bold uppercase tracking-wider text-rust">{item.sqft}</span>
                      </div>
                      <InlineEditable
                        value={item.bestFor}
                        fieldName={`Size guide ${index + 1} bestFor`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.sizeGuideItems];
                          updated[index] = { ...updated[index], bestFor: v };
                          updateField('sizeGuideItems', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-sm text-ink-muted leading-relaxed"
                        as="p"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== COMMON MISTAKES ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12 md:mb-14">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.mistakesTagline}
                    fieldName="mistakesTagline"
                    onChange={(v) => updateField('mistakesTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.mistakesHeading}
                  fieldName="mistakesHeading"
                  onChange={(v) => updateField('mistakesHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.mistakesSubheading}
                  fieldName="mistakesSubheading"
                  type="textarea"
                  onChange={(v) => updateField('mistakesSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="max-w-3xl mx-auto space-y-5">
                {c.mistakes.map((item, index) => (
                  <div key={index} className="bg-white rounded-[12px] border border-rule border-l-[3px] border-l-rust p-6 md:p-8 shadow-sm">
                    <div className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-10 h-10 rounded-[8px] bg-rust/10 flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-rust" />
                      </div>
                      <div>
                        <InlineEditable
                          value={item.mistake}
                          fieldName={`Mistake ${index + 1}`}
                          onChange={(v) => {
                            const updated = [...c.mistakes];
                            updated[index] = { ...updated[index], mistake: v };
                            updateField('mistakes', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="font-heading text-lg font-extrabold text-navy mb-2"
                          as="h3"
                        />
                        <div className="flex gap-2 items-start">
                          <Check className="w-5 h-5 text-navy flex-shrink-0 mt-0.5" />
                          <InlineEditable
                            value={item.tip}
                            fieldName={`Mistake ${index + 1} tip`}
                            type="textarea"
                            onChange={(v) => {
                              const updated = [...c.mistakes];
                              updated[index] = { ...updated[index], tip: v };
                              updateField('mistakes', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-ink-muted leading-relaxed"
                            as="p"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== GALLERY ===== */}
          <section className="section-sky border-y border-rule section-padding">
            <div className="container-custom">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.galleryTagline}
                    fieldName="galleryTagline"
                    onChange={(v) => updateField('galleryTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.galleryHeading}
                  fieldName="galleryHeading"
                  onChange={(v) => updateField('galleryHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.gallerySubheading}
                  fieldName="gallerySubheading"
                  type="textarea"
                  onChange={(v) => updateField('gallerySubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {c.galleryImages.map((img, index) => (
                  <div key={index} className="rounded-[12px] border border-rule overflow-hidden shadow-sm bg-white">
                    <InlineEditableImage
                      src={img.src}
                      alt={img.alt}
                      onImageChange={(url) => {
                        const updated = [...c.galleryImages];
                        updated[index] = { ...updated[index], src: url };
                        updateField('galleryImages', updated as unknown as string);
                      }}
                      isEditMode={isEditMode}
                      imageClassName="w-full h-48 md:h-64 object-contain p-2 hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section className="section-padding bg-white">
            <div className="container-custom max-w-4xl">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  <InlineEditable
                    value={c.faqTagline}
                    fieldName="faqTagline"
                    onChange={(v) => updateField('faqTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow"
                    as="p"
                  />
                  <span className="w-8 h-[2.5px] bg-rust inline-block" />
                </div>
                <InlineEditable
                  value={c.faqHeading}
                  fieldName="faqHeading"
                  onChange={(v) => updateField('faqHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-5xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
              </div>
              <div className="space-y-4">
                {c.faqItems.map((item, index) => (
                  <FAQAccordion
                    key={index}
                    question={item.question}
                    answer={item.answer}
                    index={index}
                    isEditMode={isEditMode}
                    content={c}
                    updateField={updateField}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ===== SOFT CTA — Not pushy ===== */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
            <div className="container-custom text-center max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                <span className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B]">
                  Ready When You Are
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
                >
                  <a href={c.ctaButtonLink} className="btn-brochure-rust">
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
                  isExternal={true}
                >
                  <a href={c.ctaSecondaryLink} target="_blank" rel="noopener noreferrer" className="btn-brochure-outline-white">
                    {c.ctaSecondaryText}
                  </a>
                </InlineEditableButton>
              </div>
              {/* Contact info inline */}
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
