"use client";

/**
 * AboutUsEditable - Admin Editing Component
 * Lazy-loaded ONLY for admins
 * Wraps AboutUsView with inline editing capabilities
 */

import Link from 'next/link';
import { 
  Heart, 
  Star, 
  Shield, 
  Users, 
  HandHeart,
  Hammer,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { AboutUsContent } from '@/data/defaults/aboutUsDefaults';
import {
  BROCHURE_MATERIAL_SWATCHES,
  BROCHURE_PRO_CUTAWAY,
  BROCHURE_WARRANTY_BADGES,
} from '@/data/brochureVisuals';

const iconMap: Record<string, any> = { Heart, Star, Shield, Users, HandHeart };

interface AboutUsEditableProps {
  initialContent: AboutUsContent;
}

export default function AboutUsEditable({ initialContent }: AboutUsEditableProps) {
  return (
    <EditablePageWrapper<AboutUsContent> slug="about-us" defaultContent={initialContent}>
      {({ content, isEditMode, updateField }) => {
        return (
          <div className="bg-white">
            {/* Hero Section */}
            <section className="hero-daylight py-7 lg:py-10 border-b border-rule">
              <div className="container-custom">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable
                      value={content.heroTagline}
                      fieldName="Hero tagline"
                      onChange={(v) => updateField('heroTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>
                  <h1 className="display-title text-3xl md:text-4xl lg:text-[2.85rem] leading-[1.04]">
                    <InlineEditable
                      value={content.heroHeading}
                      fieldName="Hero heading"
                      onChange={(v) => updateField('heroHeading', v)}
                      isEditMode={isEditMode}
                      as="span"
                    />{' '}
                    <InlineEditable
                      value={content.heroHeadingHighlight}
                      fieldName="Hero heading highlight"
                      onChange={(v) => updateField('heroHeadingHighlight', v)}
                      isEditMode={isEditMode}
                      className="text-rust"
                      as="span"
                    />
                  </h1>
                  <div className="rust-rule !my-3" />
                  <InlineEditable
                    value={content.heroSubheading}
                    fieldName="Hero subheading"
                    onChange={(v) => updateField('heroSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-base md:text-lg text-ink-muted max-w-2xl leading-relaxed"
                    as="p"
                  />
                </div>
              </div>
            </section>

            {/* Mission Statement */}
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="max-w-4xl mx-auto text-center">
                  <InlineEditable
                    value={content.missionTagline}
                    fieldName="Mission tagline"
                    onChange={(v) => updateField('missionTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={content.missionHeading}
                    fieldName="Mission heading"
                    onChange={(v) => updateField('missionHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl"
                    as="h2"
                  />
                  <div className="rust-rule-centered" />
                  <InlineEditable
                    value={content.missionDescription}
                    fieldName="Mission description"
                    onChange={(v) => updateField('missionDescription', v)}
                    isEditMode={isEditMode}
                    className="text-lg md:text-xl text-ink-muted leading-relaxed"
                    as="p"
                  />
                </div>
              </div>
            </section>

            {/* Family Owned + Guide Section */}
            <section className="section-padding section-paper border-y border-rule">
              <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <InlineEditable
                      value={content.familyTagline}
                      fieldName="Family tagline"
                      onChange={(v) => updateField('familyTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow mb-2"
                      as="p"
                    />
                    <InlineEditable
                      value={content.familyHeading}
                      fieldName="Family heading"
                      onChange={(v) => updateField('familyHeading', v)}
                      isEditMode={isEditMode}
                      className="display-title text-3xl md:text-4xl"
                      as="h2"
                    />
                    <div className="rust-rule" />
                    <InlineEditable
                      value={content.familyParagraph1}
                      fieldName="Family paragraph 1"
                      onChange={(v) => updateField('familyParagraph1', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted leading-relaxed mb-5"
                      as="p"
                    />
                    <InlineEditable
                      value={content.familyParagraph2}
                      fieldName="Family paragraph 2"
                      onChange={(v) => updateField('familyParagraph2', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted leading-relaxed"
                      as="p"
                    />
                  </div>
                  <div className="bg-white rounded-[12px] p-8 lg:p-10 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-12 h-12 rounded-[10px] bg-rust/10 border border-rust/20 flex items-center justify-center shrink-0">
                        <Hammer className="w-6 h-6 text-rust" />
                      </div>
                      <InlineEditable
                        value={content.familyBoxTitle}
                        fieldName="Box title"
                        onChange={(v) => updateField('familyBoxTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading text-xl md:text-2xl font-extrabold uppercase text-navy"
                        as="h3"
                      />
                    </div>
                    <InlineEditable
                      value={content.familyBoxDescription}
                      fieldName="Box description"
                      onChange={(v) => updateField('familyBoxDescription', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted leading-relaxed"
                      as="p"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Our Values */}
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="text-center mb-14">
                  <InlineEditable
                    value={content.valuesTagline}
                    fieldName="Values tagline"
                    onChange={(v) => updateField('valuesTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={content.valuesHeading}
                    fieldName="Values heading"
                    onChange={(v) => updateField('valuesHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl lg:text-[2.6rem]"
                    as="h2"
                  />
                  <div className="rust-rule-centered" />
                  <InlineEditable
                    value={content.valuesSubheading}
                    fieldName="Values subheading"
                    onChange={(v) => updateField('valuesSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-lg text-ink-muted max-w-2xl mx-auto"
                    as="p"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {(content.values || []).map((value, index) => {
                    const IconComponent = iconMap[value.icon] || Heart;
                    return (
                      <div
                        key={value.id}
                        className="bg-white rounded-[12px] p-7 border border-rule border-t-[3px] border-t-rust shadow-sm hover:border-navy hover:shadow-md transition-all duration-200"
                      >
                        <div className="w-12 h-12 bg-rust/10 rounded-[10px] flex items-center justify-center mb-5">
                          <IconComponent className="w-6 h-6 text-rust" />
                        </div>
                        <InlineEditable
                          value={value.title}
                          fieldName={`Value ${index + 1} title`}
                          onChange={(v) => {
                            const newValues = [...content.values];
                            newValues[index] = { ...newValues[index], title: v };
                            updateField('values', newValues);
                          }}
                          isEditMode={isEditMode}
                          className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-navy mb-2.5"
                          as="h3"
                        />
                        <InlineEditable
                          value={value.description}
                          fieldName={`Value ${index + 1} description`}
                          onChange={(v) => {
                            const newValues = [...content.values];
                            newValues[index] = { ...newValues[index], description: v };
                            updateField('values', newValues);
                          }}
                          isEditMode={isEditMode}
                          className="text-ink-muted text-sm md:text-base leading-relaxed"
                          as="p"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Craftsmen & Features */}
            <section id="warranty" className="section-padding section-navy border-t-[3px] border-t-rust scroll-mt-24">
              <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center mb-12">
                  <InlineEditable
                    value={content.craftsmenTagline}
                    fieldName="Craftsmen tagline"
                    onChange={(v) => updateField('craftsmenTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow text-[#F07B5B] mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={content.craftsmenHeading}
                    fieldName="Craftsmen heading"
                    onChange={(v) => updateField('craftsmenHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl text-white"
                    as="h2"
                  />
                  <div className="rust-rule-centered" />
                  <InlineEditable
                    value={content.craftsmenDescription}
                    fieldName="Craftsmen description"
                    onChange={(v) => updateField('craftsmenDescription', v)}
                    isEditMode={isEditMode}
                    className="text-white/80 leading-relaxed"
                    as="p"
                  />
                </div>

                {/* Pro Series Construction Cutaway */}
                <div className="mb-12 rounded-[12px] overflow-hidden bg-white p-4 border-[1.25px] border-white/20 shadow-lg">
                  <img
                    src={BROCHURE_PRO_CUTAWAY.src}
                    alt={BROCHURE_PRO_CUTAWAY.alt}
                    loading="lazy"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(content.features || []).map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-[10px] p-4">
                      <CheckCircle className="w-5 h-5 text-[#F07B5B] flex-shrink-0 mt-0.5" />
                      <InlineEditable
                        value={feature}
                        fieldName={`Feature ${index + 1}`}
                        onChange={(v) => {
                          const newFeatures = [...content.features];
                          newFeatures[index] = v;
                          updateField('features', newFeatures);
                        }}
                        isEditMode={isEditMode}
                        className="text-white/90 text-sm leading-relaxed"
                        as="span"
                      />
                    </div>
                  ))}
                </div>

                {/* Official Material Swatches & Warranty Shields */}
                <div className="mt-14 pt-12 border-t border-white/15">
                  <h3 className="font-heading text-2xl font-extrabold uppercase tracking-[0.02em] text-white text-center mb-8">
                    Materials &amp; Limited Warranties
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                    {BROCHURE_WARRANTY_BADGES.map((badge) => (
                      <div
                        key={badge.src}
                        className="bg-white/5 border border-white/10 rounded-[12px] p-5 text-center flex flex-col items-center"
                      >
                        <img
                          src={badge.src}
                          alt={badge.alt}
                          loading="lazy"
                          className="h-24 w-auto object-contain mb-3"
                        />
                        <p className="font-heading text-sm font-extrabold uppercase text-white">
                          {badge.label}
                        </p>
                        {badge.sublabel && (
                          <p className="text-xs text-white/75 mt-1">
                            {badge.sublabel}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    {BROCHURE_MATERIAL_SWATCHES.map((swatch) => (
                      <div
                        key={swatch.src}
                        className="bg-white/5 border border-white/10 rounded-[12px] p-4 flex items-center gap-4"
                      >
                        <img
                          src={swatch.src}
                          alt={swatch.alt}
                          loading="lazy"
                          className="w-16 h-20 object-cover rounded-lg flex-shrink-0 border border-white/20"
                        />
                        <div>
                          <p className="font-heading text-sm font-extrabold uppercase text-white">
                            {swatch.label}
                          </p>
                          {swatch.sublabel && (
                            <p className="text-xs text-white/75 mt-1">
                              {swatch.sublabel}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Service Areas */}
            <section className="section-padding section-sky border-t border-rule">
              <div className="container-custom">
                <div className="text-center mb-12">
                  <InlineEditable
                    value={content.serviceAreasTagline}
                    fieldName="Service areas tagline"
                    onChange={(v) => updateField('serviceAreasTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-2"
                    as="p"
                  />
                  <InlineEditable
                    value={content.serviceAreasHeading}
                    fieldName="Service areas heading"
                    onChange={(v) => updateField('serviceAreasHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl"
                    as="h2"
                  />
                  <div className="rust-rule-centered" />
                  <InlineEditable
                    value={content.serviceAreasSubheading}
                    fieldName="Service areas subheading"
                    onChange={(v) => updateField('serviceAreasSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-lg text-ink-muted max-w-2xl mx-auto"
                    as="p"
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                  <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
                    <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                      <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">MO</span>
                      Missouri
                    </h3>
                    <InlineEditable
                      value={content.missouriAreas}
                      fieldName="Missouri areas"
                      onChange={(v) => updateField('missouriAreas', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted text-sm leading-relaxed"
                      as="p"
                    />
                  </div>
                  <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
                    <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                      <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">IL</span>
                      Illinois
                    </h3>
                    <InlineEditable
                      value={content.illinoisAreas}
                      fieldName="Illinois areas"
                      onChange={(v) => updateField('illinoisAreas', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted text-sm leading-relaxed"
                      as="p"
                    />
                  </div>
                  <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
                    <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                      <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">KY</span>
                      Kentucky
                    </h3>
                    <InlineEditable
                      value={content.kentuckyAreas}
                      fieldName="Kentucky areas"
                      onChange={(v) => updateField('kentuckyAreas', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted text-sm leading-relaxed"
                      as="p"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
              <div className="container-custom text-center">
                <p className="eyebrow text-[#F07B5B] mb-2">Built To Last</p>
                <InlineEditable
                  value={content.ctaHeading}
                  fieldName="CTA heading"
                  onChange={(v) => updateField('ctaHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={content.ctaDescription}
                  fieldName="CTA description"
                  onChange={(v) => updateField('ctaDescription', v)}
                  isEditMode={isEditMode}
                  className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed"
                  as="p"
                />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {isEditMode ? (
                    <InlineEditableButton
                      text={content.ctaButtonText}
                      href={content.ctaButtonLink}
                      onTextChange={(v) => updateField('ctaButtonText', v)}
                      onHrefChange={(v) => updateField('ctaButtonLink', v)}
                      isEditMode={isEditMode}
                      isExternal={content.ctaButtonOpenInNewTab}
                      onExternalChange={(v) => updateField('ctaButtonOpenInNewTab', v)}
                    >
                      <span className="btn-brochure-rust px-8 py-4">
                        {content.ctaButtonText}
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </InlineEditableButton>
                  ) : (
                    <Link
                      href={content.ctaButtonLink}
                      target={content.ctaButtonOpenInNewTab ? '_blank' : undefined}
                      rel={content.ctaButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                      className="btn-brochure-rust px-8 py-4"
                    >
                      {content.ctaButtonText}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  )}
                  <Link href="/contact-us" className="btn-brochure-outline-white px-8 py-4">
                    Contact Our Team
                  </Link>
                </div>
              </div>
            </section>
          </div>
        );
      }}
    </EditablePageWrapper>
  );
}
