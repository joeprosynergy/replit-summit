"use client";

import { useEffect } from 'react';
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Plus, X } from 'lucide-react';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { mergeCategoryInitialContent } from '@/lib/seo-overrides';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogTileImage } from '@/lib/catalogImages';

export interface TypesCategoryModelItem {
  id: string;
  name: string;
  tagline: string;
  features: string[];
  image: string;
  gallery: string[];
  detailLink: string;
  detailLinkOpenInNewTab: boolean;
  designLink?: string;
  designLinkOpenInNewTab?: boolean;
  designButtonLabel?: string;
}

export interface TypesCategoryQuickNavItem {
  id: string;
  name: string;
  image: string;
}

export interface TypesCategoryPageContent {
  quickNavTitle: string;
  quickNavItems: TypesCategoryQuickNavItem[];
  models: TypesCategoryModelItem[];
  ctaHeading: string;
  ctaDescription: string;
  ctaPhoneText: string;
  ctaPhoneNumber: string;
  ctaSecondaryButtonText: string;
  ctaSecondaryButtonLink: string;
  ctaSecondaryButtonOpenInNewTab: boolean;
  [key: string]: unknown;
}

interface BrochureTypesCategoryViewProps<T extends TypesCategoryPageContent> {
  slug: string;
  eyebrow: string;
  defaultContent: T;
  initialContent: any;
  defaultDesignLabel?: string;
}

export function BrochureTypesCategoryView<T extends TypesCategoryPageContent>({
  slug,
  eyebrow,
  defaultContent,
  initialContent,
  defaultDesignLabel = 'Design This Shed',
}: BrochureTypesCategoryViewProps<T>) {
  useEffect(() => {
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  const resolvedInitialContent = mergeCategoryInitialContent(
    defaultContent as any,
    initialContent
  );

  return (
    <EditablePageWrapper<T>
      slug={slug}
      defaultContent={defaultContent}
      initialContent={resolvedInitialContent}
    >
      {({ content, isEditMode, updateField }) => {
        const updateModel = (index: number, field: keyof TypesCategoryModelItem, value: any) => {
          const updated = [...content.models];
          updated[index] = { ...updated[index], [field]: value };
          updateField('models' as keyof T, updated as any);
        };

        const updateModelFeature = (modelIndex: number, featureIndex: number, value: string) => {
          const updated = [...content.models];
          const features = [...updated[modelIndex].features];
          features[featureIndex] = value;
          updated[modelIndex] = { ...updated[modelIndex], features };
          updateField('models' as keyof T, updated as any);
        };

        const updateModelGallery = (modelIndex: number, imageIndex: number, url: string) => {
          const updated = [...content.models];
          const gallery = [...updated[modelIndex].gallery];
          gallery[imageIndex] = url;
          updated[modelIndex] = { ...updated[modelIndex], gallery };
          updateField('models' as keyof T, updated as any);
        };

        const addModelGalleryImage = (modelIndex: number) => {
          const updated = [...content.models];
          const gallery = [...updated[modelIndex].gallery];
          if (gallery.length < 6) {
            gallery.push('/placeholder.svg');
            updated[modelIndex] = { ...updated[modelIndex], gallery };
            updateField('models' as keyof T, updated as any);
          }
        };

        const deleteModelGalleryImage = (modelIndex: number, imageIndex: number) => {
          const updated = [...content.models];
          const gallery = updated[modelIndex].gallery.filter((_, i) => i !== imageIndex);
          updated[modelIndex] = { ...updated[modelIndex], gallery };
          updateField('models' as keyof T, updated as any);
        };

        const updateQuickNavItem = (index: number, field: keyof TypesCategoryQuickNavItem, value: string) => {
          const updated = [...content.quickNavItems];
          updated[index] = { ...updated[index], [field]: value };
          updateField('quickNavItems' as keyof T, updated as any);
        };

        return (
          <main>
            {/* Compact Breadcrumb + Title Bar */}
            <section className="bg-paper border-b border-rule py-3.5 md:py-4">
              <div className="container-custom flex flex-col gap-1">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-ink-muted">
                  <Link href="/" className="hover:text-rust transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
                  <Link href="/types" className="hover:text-rust transition-colors">Building Types</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
                  <span className="text-navy">{content.quickNavTitle}</span>
                </nav>
                <InlineEditable
                  value={content.quickNavTitle}
                  fieldName="quickNavTitle"
                  onChange={(v) => updateField('quickNavTitle' as keyof T, v as any)}
                  isEditMode={isEditMode}
                  className="display-title text-2xl md:text-3xl"
                  as="h1"
                />
              </div>
            </section>

            {/* Quick-Nav Building Cards */}
            <section className="py-6 md:py-7 bg-white border-b border-rule">
              <div className="container-custom">

                <div
                  className={`grid gap-5 mx-auto ${
                    content.quickNavItems.length <= 2
                      ? 'grid-cols-2 max-w-xl'
                      : content.quickNavItems.length === 3
                        ? 'grid-cols-1 sm:grid-cols-3 max-w-3xl'
                        : 'grid-cols-2 md:grid-cols-4 max-w-4xl'
                  }`}
                >
                  {content.quickNavItems.map((item, index) => {
                    const fallbackImg = defaultContent.quickNavItems[index]?.image || '/images/redesign/catalog-budget-pro-utility.jpg';
                    const matchedModel = content.models.find((m) => m.id === item.id);
                    const imgSrc = getCatalogTileImage(
                      { id: item.id, link: matchedModel?.detailLink, name: item.name },
                      sanitizeImageSrc(item.image, fallbackImg)
                    );

                    return (
                      <div
                        key={item.id}
                        className="group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all overflow-hidden text-center"
                      >
                        {isEditMode ? (
                          <>
                            <div className="aspect-[4/3] overflow-hidden bg-sky-top">
                              <InlineEditableImage
                                src={imgSrc}
                                alt={`${item.name} portable building - Summit Portable Buildings`}
                                onImageChange={(url) => updateQuickNavItem(index, 'image', url)}
                                isEditMode={isEditMode}
                                imageClassName="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <div className="p-3.5">
                              <InlineEditable
                                value={item.name}
                                fieldName={`${item.name} quick nav name`}
                                onChange={(v) => updateQuickNavItem(index, 'name', v)}
                                isEditMode={isEditMode}
                                className="font-heading font-extrabold text-navy group-hover:text-rust transition-colors uppercase text-sm tracking-wide"
                                as="h3"
                              />
                            </div>
                          </>
                        ) : (
                          <a href={`#${item.id}`} className="block">
                            <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                              <img
                                src={imgSrc}
                                alt={`${item.name} portable building - Summit Portable Buildings`}
                                decoding="async"
                                onError={(e) => {
                                  const img = e.currentTarget;
                                  if (img.dataset.fallbackApplied) return;
                                  img.dataset.fallbackApplied = '1';
                                  img.src = fallbackImg;
                                }}
                                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <div className="p-3.5">
                              <h3 className="font-heading font-extrabold text-navy group-hover:text-rust transition-colors uppercase text-sm tracking-wide">
                                {item.name}
                              </h3>
                            </div>
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Models Detail Sections */}
            {content.models.map((model, index) => {
              const fallbackImg = defaultContent.models[index]?.image || '/images/redesign/catalog-budget-pro-utility.jpg';
              const mainImgSrc = getCatalogTileImage(
                { id: model.id, link: model.detailLink, name: model.name },
                sanitizeImageSrc(model.image, fallbackImg)
              );
              const validGallery = (model.gallery || [])
                .slice(0, 6)
                .map((g, gi) => sanitizeImageSrc(g, defaultContent.models[index]?.gallery?.[gi] || ''))
                .filter(Boolean);
              const designLabel = model.designButtonLabel || defaultDesignLabel;

              return (
                <section
                  key={model.id}
                  id={model.id}
                  className={`section-padding scroll-mt-24 border-t border-rule ${
                    index % 2 === 1 ? 'section-sky' : 'bg-white'
                  }`}
                >
                  <div className="container-custom">
                    <div className="bg-white rounded-[14px] border-[1.25px] border-navy shadow-sm overflow-hidden">
                      <div className="bg-navy px-6 py-4 border-b-[3px] border-b-rust flex items-center justify-between gap-4">
                        <InlineEditable
                          value={model.name}
                          fieldName={`${model.name} header`}
                          onChange={(v) => updateModel(index, 'name', v)}
                          isEditMode={isEditMode}
                          className="font-heading font-black text-xl md:text-2xl text-white uppercase tracking-wide"
                          as="h2"
                        />
                        <span className="hidden sm:inline-block font-heading font-extrabold text-[11px] uppercase tracking-[0.12em] text-[#F07B5B]">
                          Summit Lineup
                        </span>
                      </div>

                      <div className="p-6 md:p-10">
                        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                          {/* Text Content */}
                          <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                            <InlineEditable
                              value={model.tagline}
                              fieldName={`${model.name} tagline`}
                              onChange={(v) => updateModel(index, 'tagline', v)}
                              isEditMode={isEditMode}
                              className="display-title text-2xl md:text-3xl mb-4"
                              as="h3"
                            />
                            <div className="rust-rule mt-3 mb-6" />
                            <ul className="space-y-3 mb-8">
                              {model.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <Check className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                                  <InlineEditable
                                    value={feature}
                                    fieldName={`${model.name} feature ${i + 1}`}
                                    onChange={(v) => updateModelFeature(index, i, v)}
                                    isEditMode={isEditMode}
                                    className="text-ink-muted"
                                    as="span"
                                  />
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-col sm:flex-row gap-3.5">
                              {isEditMode ? (
                                <>
                                  <InlineEditableButton
                                    text="View Details"
                                    href={model.detailLink}
                                    onTextChange={() => {}}
                                    onHrefChange={(v) => updateModel(index, 'detailLink', v)}
                                    isEditMode={isEditMode}
                                    isExternal={model.detailLinkOpenInNewTab}
                                    onExternalChange={(v) => updateModel(index, 'detailLinkOpenInNewTab', v)}
                                  >
                                    <span className="btn-brochure-rust">View Details</span>
                                  </InlineEditableButton>
                                  <InlineEditableButton
                                    text={designLabel}
                                    href={model.designLink || 'https://summitbuildings.shedpro.co/'}
                                    onTextChange={() => {}}
                                    onHrefChange={(v) => updateModel(index, 'designLink', v)}
                                    isEditMode={isEditMode}
                                    isExternal={model.designLinkOpenInNewTab ?? true}
                                    onExternalChange={(v) => updateModel(index, 'designLinkOpenInNewTab', v)}
                                  >
                                    <span className="btn-brochure-outline">{designLabel}</span>
                                  </InlineEditableButton>
                                </>
                              ) : (
                                <>
                                  <Link
                                    href={model.detailLink}
                                    target={model.detailLinkOpenInNewTab ? '_blank' : undefined}
                                    rel={model.detailLinkOpenInNewTab ? 'noopener noreferrer' : undefined}
                                    className="btn-brochure-rust"
                                  >
                                    View Details
                                    <ArrowRight className="w-4 h-4" />
                                  </Link>
                                  {model.designLink && (
                                    <a
                                      href={model.designLink}
                                      target={model.designLinkOpenInNewTab ? '_blank' : undefined}
                                      rel={model.designLinkOpenInNewTab ? 'noopener noreferrer' : undefined}
                                      className="btn-brochure-outline"
                                    >
                                      {designLabel}
                                    </a>
                                  )}
                                </>
                              )}
                            </div>
                          </div>

                          {/* Image and Gallery */}
                          <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                            <div className="aspect-[4/3] rounded-[10px] overflow-hidden border-[1.25px] border-navy bg-sky-top shadow-md mb-4">
                              {isEditMode ? (
                                <InlineEditableImage
                                  src={mainImgSrc}
                                  alt={`${model.name} storage building - Summit Portable Buildings`}
                                  onImageChange={(url) => updateModel(index, 'image', url)}
                                  isEditMode={isEditMode}
                                  imageClassName="w-full h-full object-contain"
                                />
                              ) : (
                                <img
                                  src={mainImgSrc}
                                  alt={`${model.name} storage building - Summit Portable Buildings`}
                                  decoding="async"
                                  onError={(e) => {
                                    const img = e.currentTarget;
                                    if (img.dataset.fallbackApplied) return;
                                    img.dataset.fallbackApplied = '1';
                                    img.src = fallbackImg;
                                  }}
                                  className="w-full h-full object-contain"
                                />
                              )}
                            </div>

                            {validGallery.length > 0 && (
                              <div className="grid grid-cols-6 gap-2">
                                {validGallery.map((img, i) => (
                                  <div
                                    key={i}
                                    className="aspect-[4/3] rounded-md overflow-hidden border border-rule bg-sky-top relative group"
                                  >
                                    {isEditMode ? (
                                      <>
                                        <InlineEditableImage
                                          src={img}
                                          alt={`${model.name} gallery ${i + 1}`}
                                          onImageChange={(url) => updateModelGallery(index, i, url)}
                                          isEditMode={isEditMode}
                                          imageClassName="w-full h-full object-contain object-center hover:scale-105 transition-transform cursor-pointer"
                                        />
                                        <button
                                          onClick={() => deleteModelGalleryImage(index, i)}
                                          className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                          title="Delete image"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      </>
                                    ) : (
                                      <img
                                        src={img}
                                        alt={`${model.name} view ${i + 1}`}
                                        decoding="async"
                                        onError={(e) => {
                                          const el = e.currentTarget;
                                          if (el.dataset.fallbackApplied) return;
                                          el.dataset.fallbackApplied = '1';
                                          el.src = mainImgSrc;
                                        }}
                                        className="w-full h-full object-contain object-center hover:scale-105 transition-transform"
                                      />
                                    )}
                                  </div>
                                ))}
                                {isEditMode && validGallery.length < 6 && (
                                  <button
                                    onClick={() => addModelGalleryImage(index)}
                                    className="aspect-[4/3] rounded-md overflow-hidden bg-sky-mid flex items-center justify-center border-2 border-dashed border-navy/30 hover:border-navy transition-colors"
                                    title="Add gallery image"
                                  >
                                    <Plus className="w-5 h-5 text-navy/50" />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}

            {/* Brochure Navy CTA */}
            <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
              <div className="container-custom text-center max-w-2xl mx-auto">
                <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                  Talk With A Building Specialist
                </p>
                <InlineEditable
                  value={content.ctaHeading}
                  fieldName="ctaHeading"
                  onChange={(v) => updateField('ctaHeading' as keyof T, v as any)}
                  isEditMode={isEditMode}
                  className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4"
                  as="h2"
                />
                <InlineEditable
                  value={content.ctaDescription}
                  fieldName="ctaDescription"
                  onChange={(v) => updateField('ctaDescription' as keyof T, v as any)}
                  isEditMode={isEditMode}
                  className="text-white/80 text-lg mb-8 leading-relaxed"
                  as="p"
                />
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {isEditMode ? (
                    <>
                      <InlineEditableButton
                        text={content.ctaPhoneText}
                        href={content.ctaPhoneNumber}
                        onTextChange={(v) => updateField('ctaPhoneText' as keyof T, v as any)}
                        onHrefChange={(v) => updateField('ctaPhoneNumber' as keyof T, v as any)}
                        isEditMode={isEditMode}
                        isExternal={false}
                        onExternalChange={() => {}}
                      >
                        <span className="btn-brochure-rust">{content.ctaPhoneText}</span>
                      </InlineEditableButton>
                      <InlineEditableButton
                        text={content.ctaSecondaryButtonText}
                        href={content.ctaSecondaryButtonLink}
                        onTextChange={(v) => updateField('ctaSecondaryButtonText' as keyof T, v as any)}
                        onHrefChange={(v) => updateField('ctaSecondaryButtonLink' as keyof T, v as any)}
                        isEditMode={isEditMode}
                        isExternal={content.ctaSecondaryButtonOpenInNewTab}
                        onExternalChange={(v) => updateField('ctaSecondaryButtonOpenInNewTab' as keyof T, v as any)}
                      >
                        <span className="btn-brochure-outline-white">{content.ctaSecondaryButtonText}</span>
                      </InlineEditableButton>
                    </>
                  ) : (
                    <>
                      <a href={content.ctaPhoneNumber} className="btn-brochure-rust">
                        {content.ctaPhoneText}
                      </a>
                      <Link
                        href={content.ctaSecondaryButtonLink}
                        target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline-white"
                      >
                        {content.ctaSecondaryButtonText}
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </section>
          </main>
        );
      }}
    </EditablePageWrapper>
  );
}

export default BrochureTypesCategoryView;
