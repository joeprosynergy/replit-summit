"use client";

/**
 * StylesModernPageClient - Brochure Redesign + CMS-First Architecture
 * Uses EditablePageWrapper with consolidated defaults.
 * Filters out legacy Garage option so only the Modern style shed is shown.
 */

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { withStylesFromParam } from "@/shared/productStyleRoutes";
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableLink from '@/components/admin/InlineEditableLink';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import MountainBand from '@/components/MountainBand';
import { stylesModernDefaults, StylesModernContent, OptionItem } from '@/data/defaults/stylesModernDefaults';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogTileImage } from '@/lib/catalogImages';

function isGarageOption(option: OptionItem): boolean {
  const id = (option.id || '').toLowerCase();
  const name = (option.name || '').toLowerCase();
  const link = (option.link || '').toLowerCase();
  return id.includes('garage') || name === 'garage' || link.endsWith('/garage');
}

export default function StylesModernPageClient({ initialContent }: { initialContent: any }) {
  return (
    <EditablePageWrapper<StylesModernContent>
      slug="styles-modern"
      defaultContent={stylesModernDefaults}
      initialContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => {
        const visibleOptions = (content.options || []).filter((opt) => !isGarageOption(opt));
        const optionsToRender = visibleOptions.length > 0 ? visibleOptions : stylesModernDefaults.options;

        const updateOption = (optionId: string, field: keyof OptionItem, value: string | boolean | string[]) => {
          const updated = (content.options || []).map((opt) =>
            opt.id === optionId ? { ...opt, [field]: value } : opt
          );
          updateField('options', updated as unknown as StylesModernContent['options']);
        };

        const updateOptionFeature = (optionId: string, featureIndex: number, value: string) => {
          const updated = (content.options || []).map((opt) => {
            if (opt.id !== optionId) return opt;
            const features = [...opt.features];
            features[featureIndex] = value;
            return { ...opt, features };
          });
          updateField('options', updated as unknown as StylesModernContent['options']);
        };

        return (
          <main>
            {/* Daylight Brochure Hero */}
            <section className="hero-daylight py-6 md:py-8 border-b border-rule">
              <div className="container-custom text-center max-w-3xl mx-auto">
                {isEditMode ? (
                  <InlineEditable
                    value={content.heroTagline}
                    fieldName="heroTagline"
                    onChange={(v) => updateField('heroTagline', v)}
                    isEditMode={isEditMode}
                    className="eyebrow mb-1.5 inline-block"
                    as="span"
                  />
                ) : (
                  <Link
                    href="/styles"
                    className="eyebrow mb-1.5 inline-flex items-center gap-1.5 hover:text-navy transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {content.heroTagline.replace(/^←\s*/, '')}
                  </Link>
                )}
                <InlineEditable
                  value={content.heroHeading}
                  fieldName="heroHeading"
                  onChange={(v) => updateField('heroHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[42px]"
                  as="h1"
                />
                <div className="rust-rule-centered !my-3" />
                <InlineEditable
                  value={content.heroSubheading}
                  fieldName="heroSubheading"
                  onChange={(v) => updateField('heroSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-base md:text-lg text-ink-muted leading-relaxed max-w-2xl mx-auto"
                  as="p"
                />
              </div>
            </section>

            <MountainBand />

            {/* Featured Modern Shed Option */}
            <section className="pt-7 md:pt-9 pb-14 md:pb-16 bg-white">
              <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-6">
                  <p className="eyebrow mb-1.5">Single-Slope Architecture</p>
                  <InlineEditable
                    value={content.sectionTitle}
                    fieldName="sectionTitle"
                    onChange={(v) => updateField('sectionTitle', v)}
                    isEditMode={isEditMode}
                    className="display-title text-2xl md:text-3xl"
                    as="h2"
                  />
                  <div className="rust-rule-centered !my-2.5 !mb-0" />
                </div>

                <div className={optionsToRender.length === 1 ? "max-w-4xl mx-auto" : "grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto"}>
                  {optionsToRender.map((option) => {
                    const imgSrc = getCatalogTileImage(
                      { id: 'modern-shed', link: option.link, name: option.name },
                      sanitizeImageSrc(option.image, '/images/redesign/style-modern.jpg')
                    );
                    const isSingle = optionsToRender.length === 1;

                    return (
                      <div
                        key={option.id}
                        className={`group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden ${
                          isSingle ? 'grid grid-cols-1 md:grid-cols-2 items-stretch' : 'flex flex-col'
                        }`}
                      >
                        {isEditMode ? (
                          <>
                            <div className={isSingle ? "aspect-[4/3] md:aspect-auto overflow-hidden bg-sky-top" : "aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule"}>
                              <InlineEditableImage
                                src={imgSrc}
                                alt={`${option.name} modern storage shed - Summit Portable Buildings`}
                                onImageChange={(url) => updateOption(option.id, 'image', url)}
                                isEditMode={isEditMode}
                                imageClassName="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
                              />
                            </div>
                            <div className="p-7 flex flex-col justify-center">
                              <InlineEditableLink
                                text={option.name}
                                href={option.link}
                                onTextChange={(text) => updateOption(option.id, 'name', text)}
                                onHrefChange={(href) => updateOption(option.id, 'link', href)}
                                isEditMode={isEditMode}
                                isExternal={option.openInNewTab}
                                onExternalChange={(ext) => updateOption(option.id, 'openInNewTab', ext)}
                                className="font-heading font-black text-2xl text-navy group-hover:text-rust transition-colors uppercase tracking-wide mb-2"
                              />
                              <InlineEditable
                                value={option.description}
                                fieldName={`${option.name} description`}
                                onChange={(v) => updateOption(option.id, 'description', v)}
                                isEditMode={isEditMode}
                                className="text-ink-muted text-sm mb-5 leading-relaxed"
                                as="p"
                              />
                              <div className="pt-4 border-t border-rule space-y-2">
                                <p className="font-heading text-[11px] font-extrabold text-rust uppercase tracking-[0.12em]">
                                  Standard Features
                                </p>
                                <ul className="text-sm text-ink-muted space-y-1.5">
                                  {option.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                      <Check className="w-4 h-4 text-rust shrink-0 mt-0.5" />
                                      <InlineEditable
                                        value={feature}
                                        fieldName={`${option.name} feature ${idx + 1}`}
                                        onChange={(v) => updateOptionFeature(option.id, idx, v)}
                                        isEditMode={isEditMode}
                                        as="span"
                                      />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <Link
                              href={withStylesFromParam(option.link)}
                              target={option.openInNewTab ? '_blank' : undefined}
                              rel={option.openInNewTab ? 'noopener noreferrer' : undefined}
                              className={isSingle ? "aspect-[4/3] md:aspect-auto overflow-hidden bg-sky-top block" : "aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule block"}
                            >
                              <img
                                src={imgSrc}
                                alt={`${option.name} modern storage shed - Summit Portable Buildings`}
                                className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
                              />
                            </Link>
                            <div className="p-7 flex flex-col justify-center">
                              <p className="eyebrow mb-1.5">Pro Series</p>
                              <h3 className="font-heading font-black text-2xl text-navy uppercase tracking-wide mb-2">
                                {option.name}
                              </h3>
                              <p className="text-ink-muted text-sm mb-5 leading-relaxed">
                                {option.description}
                              </p>
                              <div className="pt-4 border-t border-rule space-y-2 mb-6">
                                <p className="font-heading text-[11px] font-extrabold text-rust uppercase tracking-[0.12em]">
                                  Standard Features
                                </p>
                                <ul className="text-sm text-ink-muted space-y-1.5">
                                  {option.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                      <Check className="w-4 h-4 text-rust shrink-0 mt-0.5" />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <Link
                                  href={withStylesFromParam(option.link)}
                                  target={option.openInNewTab ? '_blank' : undefined}
                                  rel={option.openInNewTab ? 'noopener noreferrer' : undefined}
                                  className="btn-brochure-navy"
                                >
                                  Explore Modern Shed
                                  <ArrowRight className="w-4 h-4" />
                                </Link>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Brochure Navy CTA */}
            <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
              <div className="container-custom text-center max-w-2xl mx-auto">
                <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                  Customize Online In 3D
                </p>
                <InlineEditable
                  value={content.ctaHeading}
                  fieldName="ctaHeading"
                  onChange={(v) => updateField('ctaHeading', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4"
                  as="h2"
                />
                <InlineEditable
                  value={content.ctaDescription}
                  fieldName="ctaDescription"
                  onChange={(v) => updateField('ctaDescription', v)}
                  isEditMode={isEditMode}
                  className="text-white/80 text-lg mb-8 leading-relaxed"
                  as="p"
                />
                <InlineEditableButton
                  text={content.ctaButtonText}
                  href={content.ctaButtonLink}
                  onTextChange={(v) => updateField('ctaButtonText', v)}
                  onHrefChange={(v) => updateField('ctaButtonLink', v)}
                  isEditMode={isEditMode}
                  isExternal={content.ctaButtonOpenInNewTab}
                  onExternalChange={(v) => updateField('ctaButtonOpenInNewTab', v)}
                >
                  <a
                    href={content.ctaButtonLink}
                    target={content.ctaButtonOpenInNewTab ? '_blank' : undefined}
                    rel={content.ctaButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust"
                  >
                    {content.ctaButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
              </div>
            </section>
          </main>
        );
      }}
    </EditablePageWrapper>
  );
}
