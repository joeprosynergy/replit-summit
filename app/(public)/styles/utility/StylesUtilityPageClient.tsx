"use client";

/**
 * StylesUtilityPageClient - Brochure Redesign + CMS-First Architecture
 * Uses EditablePageWrapper with consolidated defaults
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
import { stylesUtilityDefaults, StylesUtilityContent, OptionItem } from '@/data/defaults/stylesUtilityDefaults';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogTileImage } from '@/lib/catalogImages';

export default function StylesUtilityPageClient({ initialContent }: { initialContent: any }) {
  const renderOptionCard = (
    option: OptionItem,
    index: number,
    content: StylesUtilityContent,
    isEditMode: boolean,
    updateField: <K extends keyof StylesUtilityContent>(field: K, value: StylesUtilityContent[K]) => void,
    fieldName: 'storageOptions' | 'cabinOptions' | 'garageOptions'
  ) => {
    const defaultList = stylesUtilityDefaults[fieldName] || [];
    const fallbackImg = defaultList[index]?.image || '/images/redesign/catalog-budget-pro-utility.jpg';
    const imgSrc = getCatalogTileImage(
      { id: option.id, link: option.link, name: option.name },
      sanitizeImageSrc(option.image, fallbackImg)
    );

    const updateOption = (field: keyof OptionItem, value: string | boolean | string[]) => {
      const options = [...(content[fieldName] as OptionItem[])];
      options[index] = { ...options[index], [field]: value };
      updateField(fieldName, options as unknown as StylesUtilityContent[typeof fieldName]);
    };

    const updateFeature = (featureIndex: number, value: string) => {
      const options = [...(content[fieldName] as OptionItem[])];
      const features = [...options[index].features];
      features[featureIndex] = value;
      options[index] = { ...options[index], features };
      updateField(fieldName, options as unknown as StylesUtilityContent[typeof fieldName]);
    };

    return (
      <div
        key={option.id}
        className="group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col"
      >
        {isEditMode ? (
          <>
            <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
              <InlineEditableImage
                src={imgSrc}
                alt={`${option.name} utility storage shed - Summit Portable Buildings`}
                onImageChange={(url) => updateOption('image', url)}
                isEditMode={isEditMode}
                imageClassName="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <InlineEditableLink
                text={option.name}
                href={option.link}
                onTextChange={(text) => updateOption('name', text)}
                onHrefChange={(href) => updateOption('link', href)}
                isEditMode={isEditMode}
                isExternal={option.openInNewTab}
                onExternalChange={(ext) => updateOption('openInNewTab', ext)}
                className="font-heading font-black text-xl text-navy group-hover:text-rust transition-colors uppercase tracking-wide mb-2"
              />
              <InlineEditable
                value={option.description}
                fieldName={`${option.name} description`}
                onChange={(v) => updateOption('description', v)}
                isEditMode={isEditMode}
                className="text-ink-muted text-sm mb-4 leading-relaxed"
                as="p"
              />
              <div className="mt-auto pt-4 border-t border-rule space-y-1.5">
                <p className="font-heading text-[11px] font-extrabold text-rust uppercase tracking-[0.12em]">
                  Standard Features
                </p>
                <ul className="text-xs text-ink-muted space-y-1.5">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-rust shrink-0 mt-0.5" />
                      <InlineEditable
                        value={feature}
                        fieldName={`${option.name} feature ${idx + 1}`}
                        onChange={(v) => updateFeature(idx, v)}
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
          <Link
            href={withStylesFromParam(option.link)}
            target={option.openInNewTab ? '_blank' : undefined}
            rel={option.openInNewTab ? 'noopener noreferrer' : undefined}
            className="flex flex-col flex-1"
          >
            <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
              <img
                src={imgSrc}
                alt={`${option.name} utility storage shed - Summit Portable Buildings`}
                loading="lazy"
                className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-heading font-black text-xl text-navy group-hover:text-rust transition-colors uppercase tracking-wide mb-2">
                {option.name}
              </h3>
              <p className="text-ink-muted text-sm mb-4 leading-relaxed">
                {option.description}
              </p>
              <div className="mt-auto pt-4 border-t border-rule space-y-1.5">
                <p className="font-heading text-[11px] font-extrabold text-rust uppercase tracking-[0.12em]">
                  Standard Features
                </p>
                <ul className="text-xs text-ink-muted space-y-1.5">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-rust shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <span className="pt-3 inline-flex items-center gap-1.5 font-heading font-extrabold text-xs uppercase tracking-[0.1em] text-navy group-hover:text-rust transition-colors">
                  View Model Specs
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        )}
      </div>
    );
  };

  return (
    <EditablePageWrapper<StylesUtilityContent>
      slug="styles-utility"
      defaultContent={stylesUtilityDefaults}
      initialContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => (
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

          {/* Storage Section */}
          <section className="pt-7 md:pt-9 pb-14 md:pb-16 bg-white">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-6">
                <p className="eyebrow mb-1.5">A-Frame Roof Lineup</p>
                <InlineEditable
                  value={content.storageHeader}
                  fieldName="storageHeader"
                  onChange={(v) => updateField('storageHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-2xl md:text-3xl"
                  as="h2"
                />
                <div className="rust-rule-centered !my-2.5 !mb-0" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-5xl mx-auto">
                {content.storageOptions.map((option, index) =>
                  renderOptionCard(option, index, content, isEditMode, updateField, 'storageOptions')
                )}
              </div>
            </div>
          </section>

          {/* Cabins & Tiny Homes Section */}
          <section className="section-padding section-sky border-t border-rule">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="eyebrow mb-2">Living &amp; Workspace Series</p>
                <InlineEditable
                  value={content.cabinsHeader}
                  fieldName="cabinsHeader"
                  onChange={(v) => updateField('cabinsHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl"
                  as="h2"
                />
                <div className="rust-rule-centered mb-0" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-3xl mx-auto">
                {content.cabinOptions.map((option, index) =>
                  renderOptionCard(option, index, content, isEditMode, updateField, 'cabinOptions')
                )}
              </div>
            </div>
          </section>

          {/* Garages & Carports Section */}
          <section className="section-padding bg-white border-t border-rule">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="eyebrow mb-2">Heavy-Duty Vehicle Storage</p>
                <InlineEditable
                  value={content.garagesHeader}
                  fieldName="garagesHeader"
                  onChange={(v) => updateField('garagesHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl"
                  as="h2"
                />
                <div className="rust-rule-centered mb-0" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-5xl mx-auto">
                {content.garageOptions.map((option, index) =>
                  renderOptionCard(option, index, content, isEditMode, updateField, 'garageOptions')
                )}
              </div>
            </div>
          </section>

          {/* Looking for Something Different Section */}
          <section className="section-padding section-paper border-t border-rule">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="eyebrow mb-2">Compare Roof Profiles</p>
                <InlineEditable
                  value={content.otherStylesHeader}
                  fieldName="otherStylesHeader"
                  onChange={(v) => updateField('otherStylesHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={content.otherStylesDescription}
                  fieldName="otherStylesDescription"
                  onChange={(v) => updateField('otherStylesDescription', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-base max-w-xl mx-auto"
                  as="p"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
                {content.otherStyles.map((style, index) => {
                  const fallbackImg = stylesUtilityDefaults.otherStyles[index]?.image || '/images/redesign/catalog-pro-lofted-barn.jpg';
                  const imgSrc = getCatalogTileImage(
                    { id: style.id, link: style.link, name: style.name },
                    sanitizeImageSrc(style.image, fallbackImg)
                  );

                  return (
                    <div
                      key={style.id}
                      className="group bg-white rounded-[12px] border border-rule hover:border-navy shadow-sm hover:shadow-md transition-all overflow-hidden text-center"
                    >
                      {isEditMode ? (
                        <>
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top">
                            <InlineEditableImage
                              src={imgSrc}
                              alt={`${style.name} storage shed style - Summit Portable Buildings`}
                              onImageChange={(url) => {
                                const updated = [...content.otherStyles];
                                updated[index] = { ...updated[index], image: url };
                                updateField('otherStyles', updated as unknown as StylesUtilityContent['otherStyles']);
                              }}
                              isEditMode={isEditMode}
                              imageClassName="w-full h-full transition-transform duration-300 hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <InlineEditableLink
                              text={style.name}
                              href={style.link}
                              onTextChange={(text) => {
                                const updated = [...content.otherStyles];
                                updated[index] = { ...updated[index], name: text };
                                updateField('otherStyles', updated as unknown as StylesUtilityContent['otherStyles']);
                              }}
                              onHrefChange={(href) => {
                                const updated = [...content.otherStyles];
                                updated[index] = { ...updated[index], link: href };
                                updateField('otherStyles', updated as unknown as StylesUtilityContent['otherStyles']);
                              }}
                              isEditMode={isEditMode}
                              isExternal={style.openInNewTab}
                              onExternalChange={(ext) => {
                                const updated = [...content.otherStyles];
                                updated[index] = { ...updated[index], openInNewTab: ext };
                                updateField('otherStyles', updated as unknown as StylesUtilityContent['otherStyles']);
                              }}
                              className="font-heading font-extrabold text-base text-navy hover:text-rust transition-colors uppercase tracking-wide"
                            />
                            <InlineEditable
                              value={style.subtitle}
                              fieldName={`${style.name} subtitle`}
                              onChange={(v) => {
                                const updated = [...content.otherStyles];
                                updated[index] = { ...updated[index], subtitle: v };
                                updateField('otherStyles', updated as unknown as StylesUtilityContent['otherStyles']);
                              }}
                              isEditMode={isEditMode}
                              className="text-ink-muted text-xs mt-1"
                              as="p"
                            />
                          </div>
                        </>
                      ) : (
                        <Link
                          href={style.link}
                          target={style.openInNewTab ? '_blank' : undefined}
                          rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="block"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                            <img
                              src={imgSrc}
                              alt={`${style.name} storage shed style - Summit Portable Buildings`}
                              loading="lazy"
                              className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-heading font-extrabold text-base text-navy group-hover:text-rust transition-colors uppercase tracking-wide">
                              {style.name}
                            </h3>
                            <p className="text-ink-muted text-xs mt-1">
                              {style.subtitle}
                            </p>
                          </div>
                        </Link>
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
      )}
    </EditablePageWrapper>
  );
}
