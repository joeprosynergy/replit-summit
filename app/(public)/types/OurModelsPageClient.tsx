"use client";

/**
 * OurModels (Types) Page - Brochure Redesign + CMS-First Architecture
 * Uses EditablePageWrapper with consolidated defaults
 */

import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableLink from '@/components/admin/InlineEditableLink';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { ourModelsDefaults, OurModelsContent, CategoryItem, ModelItem } from '@/data/defaults/ourModelsDefaults';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogTileImage } from '@/lib/catalogImages';

export default function OurModelsPageClient({ initialContent }: { initialContent: any }) {
  return (
    <EditablePageWrapper<OurModelsContent>
      slug="types"
      defaultContent={ourModelsDefaults}
      initialContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => {
        const updateCategory = (categoryIndex: number, field: keyof CategoryItem, value: string) => {
          const updated = [...content.categories];
          updated[categoryIndex] = { ...updated[categoryIndex], [field]: value };
          updateField('categories', updated as unknown as OurModelsContent['categories']);
        };

        const updateModel = (categoryIndex: number, modelIndex: number, field: keyof ModelItem, value: string | boolean) => {
          const updated = [...content.categories];
          updated[categoryIndex] = {
            ...updated[categoryIndex],
            models: updated[categoryIndex].models.map((m, i) =>
              i === modelIndex ? { ...m, [field]: value } : m
            ),
          };
          updateField('categories', updated as unknown as OurModelsContent['categories']);
        };

        return (
          <main>
            {/* Compact Breadcrumb + Title Bar */}
            <section className="bg-paper border-b border-rule py-3.5 md:py-4">
              <div className="container-custom flex flex-col gap-1">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-ink-muted">
                  <Link href="/" className="hover:text-rust transition-colors">Home</Link>
                  <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
                  <span className="text-navy">Building Types</span>
                </nav>
                <InlineEditable
                  value={content.heroHeading}
                  fieldName="heroHeading"
                  onChange={(v) => updateField('heroHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-2xl md:text-3xl"
                  as="h1"
                />
              </div>
            </section>

            {/* Categories */}
            {content.categories.map((category, categoryIndex) => (
              <section
                key={category.id}
                className={`${categoryIndex === 0 ? 'pt-6 md:pt-8 pb-14' : 'py-12 md:py-14'} ${categoryIndex > 0 ? 'border-t border-rule' : ''} ${
                  categoryIndex % 2 === 1 ? 'section-sky' : 'bg-white'
                }`}
              >
                <div className="container-custom">
                  <div className="max-w-5xl mx-auto mb-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-rule pb-3">
                    <InlineEditable
                      value={category.name}
                      fieldName={`category-${category.id}-name`}
                      onChange={(v) => updateCategory(categoryIndex, 'name', v)}
                      isEditMode={isEditMode}
                      className="display-title text-xl md:text-2xl"
                      as="h2"
                    />
                    <InlineEditable
                      value={category.description}
                      fieldName={`category-${category.id}-description`}
                      onChange={(v) => updateCategory(categoryIndex, 'description', v)}
                      isEditMode={isEditMode}
                      className="text-ink-muted text-sm leading-snug max-w-xl"
                      as="p"
                    />
                  </div>

                  <div
                    className={`grid gap-6 mx-auto ${
                      category.models.length <= 2
                        ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl'
                        : category.models.length === 3
                          ? 'grid-cols-1 sm:grid-cols-3 max-w-4xl'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl'
                    }`}
                  >
                    {category.models.map((model, modelIndex) => {
                      const fallbackImg =
                        ourModelsDefaults.categories[categoryIndex]?.models[modelIndex]?.image ||
                        '/images/redesign/style-utility.jpg';
                      const imgSrc = getCatalogTileImage(
                        { link: model.link, name: model.name },
                        sanitizeImageSrc(model.image, fallbackImg)
                      );

                      return (
                        <div
                          key={`${category.id}-${modelIndex}`}
                          className="group bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden text-center"
                        >
                          <Link
                            href={model.link}
                            target={model.openInNewTab ? '_blank' : undefined}
                            rel={model.openInNewTab ? 'noopener noreferrer' : undefined}
                            className="block"
                            tabIndex={isEditMode ? -1 : 0}
                            aria-hidden={isEditMode}
                            onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                          >
                            <div className="aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                              {isEditMode ? (
                                <InlineEditableImage
                                  src={imgSrc}
                                  alt={`${model.name} portable building - Summit Portable Buildings`}
                                  onImageChange={(url) => updateModel(categoryIndex, modelIndex, 'image', url)}
                                  isEditMode={isEditMode}
                                  imageClassName="w-full h-full transition-transform duration-300 group-hover:scale-105 object-contain"
                                />
                              ) : (
                                <img
                                  src={imgSrc}
                                  alt={`${model.name} portable building - Summit Portable Buildings`}
                                  loading="lazy"
                                  className="w-full h-full transition-transform duration-300 group-hover:scale-105 object-contain"
                                />
                              )}
                            </div>
                          </Link>
                          <div className="p-4">
                            {isEditMode ? (
                              <InlineEditableLink
                                text={model.name}
                                href={model.link}
                                onTextChange={(text) => updateModel(categoryIndex, modelIndex, 'name', text)}
                                onHrefChange={(href) => updateModel(categoryIndex, modelIndex, 'link', href)}
                                isEditMode={isEditMode}
                                isExternal={model.openInNewTab}
                                onExternalChange={(ext) => updateModel(categoryIndex, modelIndex, 'openInNewTab', ext)}
                                className="font-heading font-extrabold text-base text-navy hover:text-rust transition-colors uppercase tracking-wide"
                              />
                            ) : (
                              <Link
                                href={model.link}
                                target={model.openInNewTab ? '_blank' : undefined}
                                rel={model.openInNewTab ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center justify-center gap-1.5 font-heading font-extrabold text-base text-navy group-hover:text-rust transition-colors uppercase tracking-wide"
                              >
                                {model.name}
                                <ArrowRight className="w-3.5 h-3.5 text-rust transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            ))}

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
        );
      }}
    </EditablePageWrapper>
  );
}
