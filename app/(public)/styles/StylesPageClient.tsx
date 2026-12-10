"use client";

/**
 * Styles Page - Brochure Redesign + CMS-First Architecture
 * Uses EditablePageWrapper with consolidated defaults
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableLink from '@/components/admin/InlineEditableLink';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import MountainBand from '@/components/MountainBand';
import { stylesDefaults, StylesContent } from '@/data/defaults/stylesDefaults';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogTileImage } from '@/lib/catalogImages';

export default function StylesPageClient({ initialContent }: { initialContent: any }) {
  return (
    <EditablePageWrapper<StylesContent>
      slug="styles"
      defaultContent={stylesDefaults}
      initialContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => (
        <main>
          {/* Daylight Brochure Hero */}
          <section className="hero-daylight py-6 md:py-8 border-b border-rule">
            <div className="container-custom text-center max-w-3xl mx-auto">
              <InlineEditable
                value={content.heroTagline}
                fieldName="heroTagline"
                onChange={(v) => updateField('heroTagline', v)}
                isEditMode={isEditMode}
                className="eyebrow mb-1.5"
                as="p"
              />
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

          {/* Roof Styles Grid */}
          <section className="pt-7 md:pt-9 pb-14 md:pb-16 bg-white">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-6">
                <p className="eyebrow mb-1.5">Explore By Roof Profile</p>
                <InlineEditable
                  value={content.roofStylesHeader}
                  fieldName="roofStylesHeader"
                  onChange={(v) => updateField('roofStylesHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-2xl md:text-3xl"
                  as="h2"
                />
                <div className="rust-rule-centered !my-2.5 !mb-0" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-5xl mx-auto">
                {content.roofStyles.map((style, index) => {
                  const fallbackImg = stylesDefaults.roofStyles[index]?.image || '/images/redesign/catalog-budget-pro-utility.jpg';
                  const imgSrc = getCatalogTileImage(
                    { id: style.id, link: style.link, name: style.name },
                    sanitizeImageSrc(style.image, fallbackImg)
                  );

                  return (
                    <div
                      key={style.id}
                      className="group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col"
                    >
                      {isEditMode ? (
                        <>
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top">
                            <InlineEditableImage
                              src={imgSrc}
                              alt={`${style.name} storage building - Summit Portable Buildings`}
                              onImageChange={(url) => {
                                const updated = [...content.roofStyles];
                                updated[index] = { ...updated[index], image: url };
                                updateField('roofStyles', updated as unknown as StylesContent['roofStyles']);
                              }}
                              isEditMode={isEditMode}
                              imageClassName="w-full h-full transition-transform duration-300 hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-6 text-center flex-1 flex flex-col justify-between">
                            <div>
                              <InlineEditableLink
                                text={style.name}
                                href={style.link}
                                onTextChange={(text) => {
                                  const updated = [...content.roofStyles];
                                  updated[index] = { ...updated[index], name: text };
                                  updateField('roofStyles', updated as unknown as StylesContent['roofStyles']);
                                }}
                                onHrefChange={(href) => {
                                  const updated = [...content.roofStyles];
                                  updated[index] = { ...updated[index], link: href };
                                  updateField('roofStyles', updated as unknown as StylesContent['roofStyles']);
                                }}
                                isEditMode={isEditMode}
                                isExternal={style.openInNewTab}
                                onExternalChange={(ext) => {
                                  const updated = [...content.roofStyles];
                                  updated[index] = { ...updated[index], openInNewTab: ext };
                                  updateField('roofStyles', updated as unknown as StylesContent['roofStyles']);
                                }}
                                className="font-heading font-black text-xl text-navy hover:text-rust transition-colors uppercase tracking-wide"
                              />
                              <InlineEditable
                                value={style.subtitle}
                                fieldName={`roof-style-${style.id}-subtitle`}
                                onChange={(v) => {
                                  const updated = [...content.roofStyles];
                                  updated[index] = { ...updated[index], subtitle: v };
                                  updateField('roofStyles', updated as unknown as StylesContent['roofStyles']);
                                }}
                                isEditMode={isEditMode}
                                className="text-ink-muted text-sm mt-1.5"
                                as="p"
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <Link
                          href={style.link}
                          target={style.openInNewTab ? '_blank' : undefined}
                          rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="flex flex-col flex-1"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                            <img
                              src={imgSrc}
                              alt={`${style.name} storage building - Summit Portable Buildings`}
                              loading="lazy"
                              className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-6 flex-1 flex flex-col justify-between text-center">
                            <div>
                              <h3 className="font-heading font-black text-xl text-navy group-hover:text-rust transition-colors uppercase tracking-wide">
                                {style.name}
                              </h3>
                              <p className="text-ink-muted text-sm mt-1.5 leading-relaxed">
                                {style.subtitle}
                              </p>
                            </div>
                            <span className="mt-5 inline-flex items-center justify-center gap-1.5 font-heading font-extrabold text-xs uppercase tracking-[0.1em] text-rust">
                              Explore Style
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Specialty Structures Grid */}
          <section className="section-padding section-sky border-t border-rule">
            <div className="container-custom">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <p className="eyebrow mb-2">Purpose-Built Structures</p>
                <InlineEditable
                  value={content.specialtyHeader}
                  fieldName="specialtyHeader"
                  onChange={(v) => updateField('specialtyHeader', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl"
                  as="h2"
                />
                <div className="rust-rule-centered mb-0" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-3xl mx-auto">
                {content.specialtyStyles.map((style, index) => {
                  const fallbackImg = stylesDefaults.specialtyStyles[index]?.image || '/images/redesign/style-greenhouse.jpg';
                  const imgSrc = getCatalogTileImage(
                    { id: style.id, link: style.link, name: style.name },
                    sanitizeImageSrc(style.image, fallbackImg)
                  );

                  return (
                    <div
                      key={style.id}
                      className="group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col"
                    >
                      {isEditMode ? (
                        <>
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top">
                            <InlineEditableImage
                              src={imgSrc}
                              alt={`${style.name} storage building - Summit Portable Buildings`}
                              onImageChange={(url) => {
                                const updated = [...content.specialtyStyles];
                                updated[index] = { ...updated[index], image: url };
                                updateField('specialtyStyles', updated as unknown as StylesContent['specialtyStyles']);
                              }}
                              isEditMode={isEditMode}
                              imageClassName="w-full h-full transition-transform duration-300 hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-6 text-center">
                            <InlineEditableLink
                              text={style.name}
                              href={style.link}
                              onTextChange={(text) => {
                                const updated = [...content.specialtyStyles];
                                updated[index] = { ...updated[index], name: text };
                                updateField('specialtyStyles', updated as unknown as StylesContent['specialtyStyles']);
                              }}
                              onHrefChange={(href) => {
                                const updated = [...content.specialtyStyles];
                                updated[index] = { ...updated[index], link: href };
                                updateField('specialtyStyles', updated as unknown as StylesContent['specialtyStyles']);
                              }}
                              isEditMode={isEditMode}
                              isExternal={style.openInNewTab}
                              onExternalChange={(ext) => {
                                const updated = [...content.specialtyStyles];
                                updated[index] = { ...updated[index], openInNewTab: ext };
                                updateField('specialtyStyles', updated as unknown as StylesContent['specialtyStyles']);
                              }}
                              className="font-heading font-black text-xl text-navy hover:text-rust transition-colors uppercase tracking-wide"
                            />
                            <InlineEditable
                              value={style.subtitle}
                              fieldName={`specialty-style-${style.id}-subtitle`}
                              onChange={(v) => {
                                const updated = [...content.specialtyStyles];
                                updated[index] = { ...updated[index], subtitle: v };
                                updateField('specialtyStyles', updated as unknown as StylesContent['specialtyStyles']);
                              }}
                              isEditMode={isEditMode}
                              className="text-ink-muted text-sm mt-1.5"
                              as="p"
                            />
                          </div>
                        </>
                      ) : (
                        <Link
                          href={style.link}
                          target={style.openInNewTab ? '_blank' : undefined}
                          rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="flex flex-col flex-1"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                            <img
                              src={imgSrc}
                              alt={`${style.name} storage building - Summit Portable Buildings`}
                              loading="lazy"
                              className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-cover"
                            />
                          </div>
                          <div className="p-6 flex-1 flex flex-col justify-between text-center">
                            <div>
                              <h3 className="font-heading font-black text-xl text-navy group-hover:text-rust transition-colors uppercase tracking-wide">
                                {style.name}
                              </h3>
                              <p className="text-ink-muted text-sm mt-1.5 leading-relaxed">
                                {style.subtitle}
                              </p>
                            </div>
                            <span className="mt-5 inline-flex items-center justify-center gap-1.5 font-heading font-extrabold text-xs uppercase tracking-[0.1em] text-rust">
                              Explore Style
                              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                            </span>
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
                type="textarea"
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
