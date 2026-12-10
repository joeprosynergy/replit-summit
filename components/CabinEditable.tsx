"use client";

/**
 * CabinEditable - Summit Cabin Admin Component
 * ADMIN ONLY - Lazy-loaded for authenticated admins
 * INDIVIDUAL TREATMENT for Cabin page
 */

import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Plus, X } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { useBackPath } from '@/hooks/useBackPath';

// Admin imports
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import InlineEditableImage from '@/components/admin/InlineEditableImage';

import { CabinContent } from '@/data/defaults/cabinDefaults';
import { SimpleColorSwatch } from '@/components/ui/GlobalColorSwatch';

interface CabinEditableProps {
  initialContent: CabinContent;
}

export default function CabinEditable({ initialContent }: CabinEditableProps) {
  const backPath = useBackPath(initialContent.backPath);

  return (
    <EditablePageWrapper<CabinContent>
      slug="cabin"
      defaultContent={initialContent}
    >
      {({ content, isEditMode, updateField, updateDynamicField }) => {
        // Extract gallery images from dynamic fields if needed
        const galleryImages = content.galleryImages?.length 
          ? content.galleryImages 
          : (() => {
              const images: Array<{ src: string; alt: string }> = [];
              let i = 1;
              while ((content as Record<string, unknown>)[`galleryImage${i}`]) {
                images.push({
                  src: (content as Record<string, unknown>)[`galleryImage${i}`] as string,
                  alt: ((content as Record<string, unknown>)[`galleryImage${i}Alt`] as string) || '',
                });
                i++;
              }
              return images;
            })();

        // Extract features from dynamic fields if needed
        const features = content.features?.length 
          ? content.features 
          : (() => {
              const f: string[] = [];
              let i = 1;
              while ((content as Record<string, unknown>)[`feature${i}`]) {
                f.push((content as Record<string, unknown>)[`feature${i}`] as string);
                i++;
              }
              return f;
            })();

        // Extract uses from dynamic fields if needed
        const uses = content.uses?.length 
          ? content.uses 
          : (() => {
              const u: string[] = [];
              let i = 1;
              while ((content as Record<string, unknown>)[`use${i}`]) {
                u.push((content as Record<string, unknown>)[`use${i}`] as string);
                i++;
              }
              return u;
            })();

        const addGalleryImage = () => {
          const nextIndex = galleryImages.length + 1;
          updateDynamicField(`galleryImage${nextIndex}`, '/placeholder.svg');
          updateDynamicField(`galleryImage${nextIndex}Alt`, 'New gallery image');
        };

        const deleteGalleryImage = (indexToDelete: number) => {
          const totalImages = galleryImages.length;
          for (let i = indexToDelete; i < totalImages; i++) {
            const nextSrc = (content as Record<string, unknown>)[`galleryImage${i + 1}`] as string || '';
            const nextAlt = (content as Record<string, unknown>)[`galleryImage${i + 1}Alt`] as string || '';
            updateDynamicField(`galleryImage${i}`, nextSrc);
            updateDynamicField(`galleryImage${i}Alt`, nextAlt);
          }
          updateDynamicField(`galleryImage${totalImages}`, '');
          updateDynamicField(`galleryImage${totalImages}Alt`, '');
        };

        return (
            <div className="bg-white">
                {/* Hero Section */}
                <div className="relative">
                  <ProductHero
                    backPath={backPath}
                    title={content.title}
                    titleHighlight={content.titleHighlight}
                    description={content.description}
                    secondaryDescription={content.secondaryDescription}
                    subtitle={content.subtitle}
                    image={content.heroImage}
                    imageAlt={content.heroImageAlt}
                    isEditMode={isEditMode}
                    onUpdateField={(field, value) => updateField(field as keyof CabinContent, value as string | boolean)}
                    ctaButtons={[
                      {
                        text: content.heroButton1Text,
                        href: content.heroButton1Link,
                        variant: 'hero',
                        external: content.heroButton1OpenInNewTab,
                      },
                      {
                        text: content.heroButton2Text,
                        href: content.heroButton2Link,
                        variant: 'heroOutline',
                        external: content.heroButton2OpenInNewTab,
                      },
                    ]}
                  />
                  {isEditMode && (
                    <div className="absolute bottom-4 right-4 z-10 bg-card/90 backdrop-blur-sm p-4 rounded-lg border border-border shadow-lg max-w-xs space-y-4">
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Hero Image</p>
                        <InlineEditableImage
                          src={content.heroImage}
                          alt={content.heroImageAlt}
                          onImageChange={(url) => updateField('heroImage', url)}
                          isEditMode={isEditMode}
                          className="w-32 h-20 object-cover rounded"
                        />
                        <div className="mt-2">
                          <p className="text-xs text-muted-foreground mb-1">Alt Text:</p>
                          <InlineEditable
                            value={content.heroImageAlt}
                            fieldName="heroImageAlt"
                            onChange={(val) => updateField('heroImageAlt', val)}
                            isEditMode={isEditMode}
                            as="span"
                            className="text-xs"
                          />
                        </div>
                      </div>
                      <div className="border-t border-border pt-3">
                        <p className="text-sm font-medium text-foreground mb-2">Hero Buttons</p>
                        <div className="space-y-3">
                          <InlineEditableButton
                            text={content.heroButton1Text}
                            href={content.heroButton1Link}
                            isExternal={content.heroButton1OpenInNewTab}
                            onTextChange={(val) => updateField('heroButton1Text', val)}
                            onHrefChange={(val) => updateField('heroButton1Link', val)}
                            onExternalChange={(val) => updateField('heroButton1OpenInNewTab', val)}
                            isEditMode={isEditMode}
                          >
                            <Button variant="outline" size="sm" className="w-full justify-start">
                              {content.heroButton1Text}
                            </Button>
                          </InlineEditableButton>
                          <InlineEditableButton
                            text={content.heroButton2Text}
                            href={content.heroButton2Link}
                            isExternal={content.heroButton2OpenInNewTab}
                            onTextChange={(val) => updateField('heroButton2Text', val)}
                            onHrefChange={(val) => updateField('heroButton2Link', val)}
                            onExternalChange={(val) => updateField('heroButton2OpenInNewTab', val)}
                            isEditMode={isEditMode}
                          >
                            <Button variant="outline" size="sm" className="w-full justify-start">
                              {content.heroButton2Text}
                            </Button>
                          </InlineEditableButton>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Gallery Section */}
                <section className="section-padding section-paper border-b border-rule">
                  <div className="container-custom">
                    <div className="flanked-heading mb-9">
                      <span className="font-heading font-black text-lg sm:text-xl uppercase tracking-[0.06em] text-navy">
                        Photo Gallery
                      </span>
                    </div>
                    {isEditMode ? (
                      <>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                          {galleryImages.map((img, index) => (
                            <div key={index} className="relative group">
                              <InlineEditableImage
                                src={img.src}
                                alt={img.alt}
                                onImageChange={(url) =>
                                  updateDynamicField(`galleryImage${index + 1}`, url)
                                }
                                isEditMode={isEditMode}
                                className="w-full aspect-video object-cover rounded-lg"
                              />
                              <button
                                onClick={() => deleteGalleryImage(index + 1)}
                                className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete image"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              <div className="mt-2">
                                <InlineEditable
                                  value={img.alt}
                                  fieldName={`galleryImage${index + 1}Alt`}
                                  onChange={(val) =>
                                    updateDynamicField(`galleryImage${index + 1}Alt`, val)
                                  }
                                  isEditMode={isEditMode}
                                  as="span"
                                  className="text-xs text-muted-foreground"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-center">
                          <Button
                            variant="outline"
                            onClick={addGalleryImage}
                            className="flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Add Gallery Image
                          </Button>
                        </div>
                      </>
                    ) : (
                      <GallerySection images={galleryImages} />
                    )}
                  </div>
                </section>

                {/* Features Section */}
                <section className="section-padding bg-white">
                  <div className="container-custom">
                    <div className="max-w-5xl mx-auto">
                      <div className="text-center mb-10">
                        <p className="eyebrow mb-2">Standard Specifications</p>
                        <h2 className="display-title text-3xl md:text-4xl">
                          <InlineEditable
                            value={content.featuresHeading}
                            fieldName="featuresHeading"
                            onChange={(val) => updateField('featuresHeading', val)}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </h2>
                        <div className="rust-rule-centered" />
                        <p className="text-ink-muted max-w-2xl mx-auto">
                          <InlineEditable
                            value={content.featuresDescription}
                            fieldName="featuresDescription"
                            type="textarea"
                            onChange={(val) => updateField('featuresDescription', val)}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-8 items-start">
                        <div className="relative">
                          <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                            <InlineEditableImage
                              src={content.featuresImage}
                              alt={content.featuresImageAlt}
                              onImageChange={(url) => updateField('featuresImage', url)}
                              isEditMode={isEditMode}
                              className="w-full h-full object-contain object-center"
                            />
                          </div>
                          <div className="brochure-stamp absolute -bottom-3 -right-2">
                            <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                              <InlineEditable
                                value={content.featuresBadge}
                                fieldName="featuresBadge"
                                onChange={(val) => updateField('featuresBadge', val)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </span>
                          </div>
                          {isEditMode && (
                            <div className="mt-4">
                              <InlineEditable
                                value={content.featuresImageAlt}
                                fieldName="featuresImageAlt"
                                onChange={(val) => updateField('featuresImageAlt', val)}
                                isEditMode={isEditMode}
                                as="span"
                                className="text-xs text-ink-muted"
                              />
                            </div>
                          )}
                        </div>

                        <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                          <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                            <InlineEditable
                              value={content.featuresCardTitle}
                              fieldName="featuresCardTitle"
                              onChange={(val) => updateField('featuresCardTitle', val)}
                              isEditMode={isEditMode}
                              as="span"
                            />
                          </h3>
                          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                            {features.map((feature, index) => (
                              <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                                <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                                <span>
                                  <InlineEditable
                                    value={feature}
                                    fieldName={`feature${index + 1}`}
                                    onChange={(val) => updateDynamicField(`feature${index + 1}`, val)}
                                    isEditMode={isEditMode}
                                    as="span"
                                  />
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-6">
                            <InlineEditableButton
                              text={content.designButtonText}
                              href={content.designButtonLink}
                              isExternal={content.designButtonOpenInNewTab}
                              onTextChange={(val) => updateField('designButtonText', val)}
                              onHrefChange={(val) => updateField('designButtonLink', val)}
                              onExternalChange={(val) => updateField('designButtonOpenInNewTab', val)}
                              isEditMode={isEditMode}
                            >
                              <a
                                href={content.designButtonLink}
                                target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                                rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                                className="btn-brochure-rust w-full"
                              >
                                {content.designButtonText}
                                <ArrowRight className="w-4 h-4" />
                              </a>
                            </InlineEditableButton>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Uses Section */}
                <section className="section-padding section-paper border-y border-rule">
                  <div className="container-custom">
                    <div className="max-w-5xl mx-auto">
                      <div className="text-center mb-10">
                        <p className="eyebrow mb-2">Built For Your Needs</p>
                        <h2 className="display-title text-2xl md:text-3xl">
                          <InlineEditable
                            value={content.usesHeading}
                            fieldName="usesHeading"
                            onChange={(val) => updateField('usesHeading', val)}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </h2>
                        <div className="rust-rule-centered" />
                      </div>
                      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {uses.map((use, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 bg-white p-4 rounded-[10px] border border-rule shadow-sm"
                          >
                            <span className="w-7 h-7 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0">
                              <Check className="w-4 h-4" />
                            </span>
                            <span className="text-navy font-semibold text-sm">
                              <InlineEditable
                                value={use}
                                fieldName={`use${index + 1}`}
                                onChange={(val) => updateDynamicField(`use${index + 1}`, val)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="text-center text-ink-muted mt-7 text-sm">
                        <InlineEditable
                          value={content.usesNote}
                          fieldName="usesNote"
                          type="textarea"
                          onChange={(val) => updateField('usesNote', val)}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </p>
                    </div>
                  </div>
                </section>

                {/* Color & Siding Options Section */}
                {content.sidingCategories.length > 0 && (
                  <section className="section-padding section-sky border-b border-rule">
                    <div className="container-custom">
                      <div className="mb-8">
                        <p className="eyebrow mb-2">Finish &amp; Color Palette</p>
                        <h2 className="display-title text-3xl md:text-4xl">
                          <InlineEditable
                            value={content.colorHeading}
                            fieldName="colorHeading"
                            onChange={(val) => updateField('colorHeading', val)}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </h2>
                        <div className="rust-rule mb-0" />
                      </div>

                      <div className="bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm overflow-hidden">
                        <Accordion
                          type="single"
                          collapsible
                          defaultValue={content.sidingCategories[0]?.id}
                          className="w-full"
                        >
                          {content.sidingCategories.map((category, index) => (
                            <AccordionItem
                              key={category.id}
                              value={category.id}
                              className={
                                index < content.sidingCategories.length - 1
                                  ? 'border-b border-rule'
                                  : 'border-none'
                              }
                            >
                              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                                <span className="font-heading text-lg font-extrabold text-navy uppercase tracking-wide">
                                  {category.title}
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="px-6 pb-6">
                              <div className="flex flex-wrap gap-6 pt-4">
                                {category.colors.map((swatch) => (
                                  <SimpleColorSwatch
                                    key={swatch.name}
                                    name={swatch.name}
                                    color={swatch.color}
                                    categoryId={category.id}
                                  />
                                ))}
                              </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </div>
                    </div>
                  </section>
                )}

                {/* Upgrades Section */}
                {content.upgradeCategories.length > 0 && (
                  <section className="section-padding bg-white">
                    <div className="container-custom">
                      <div className="mb-10">
                        <p className="eyebrow mb-2">Customize Your Building</p>
                        <h2 className="display-title text-3xl md:text-4xl">
                          <InlineEditable
                            value={content.upgradesHeading}
                            fieldName="upgradesHeading"
                            onChange={(val) => updateField('upgradesHeading', val)}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </h2>
                        <div className="rust-rule mb-0" />
                      </div>

                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {content.upgradeCategories.map((category) => (
                          <div
                            key={category.id}
                            className="bg-white rounded-[12px] p-6 border border-rule border-t-[3px] border-t-rust shadow-sm"
                          >
                            <h3 className="font-heading text-base font-black uppercase tracking-[0.04em] text-navy mb-4 pb-2.5 border-b border-rule">
                              {category.category}
                            </h3>
                            <ul className="space-y-2">
                              {category.items.map((item, index) => (
                                <li
                                  key={index}
                                  className="text-sm text-ink-muted flex items-start gap-2"
                                >
                                  <Check className="w-4 h-4 text-rust flex-shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Important Notes */}
                <section className="py-10 bg-white border-t border-rule">
                  <div className="container-custom">
                    <div className="max-w-3xl mx-auto text-center">
                      <p className="text-sm text-ink-muted">
                        <InlineEditable
                          value={content.importantNote}
                          fieldName="importantNote"
                          type="textarea"
                          onChange={(val) => updateField('importantNote', val)}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </p>
                    </div>
                  </div>
                </section>

                {/* CTA Section */}
                <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust relative overflow-hidden">
                  <div className="pointer-events-none absolute bottom-0 right-6 text-white opacity-[0.08]">
                    <MountainSilhouetteSVG className="w-[340px] h-[82px]" />
                  </div>
                  <div className="container-custom text-center max-w-2xl mx-auto relative z-10">
                    <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                      Get Started Today
                    </p>
                    <h2 className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4">
                      <InlineEditable
                        value={content.ctaHeading}
                        fieldName="ctaHeading"
                        onChange={(val) => updateField('ctaHeading', val)}
                        isEditMode={isEditMode}
                        as="span"
                      />
                    </h2>
                    <div className="rust-rule-centered" />
                    <p className="text-white/85 text-lg mb-8 leading-relaxed">
                      <InlineEditable
                        value={content.ctaDescription}
                        fieldName="ctaDescription"
                        type="textarea"
                        onChange={(val) => updateField('ctaDescription', val)}
                        isEditMode={isEditMode}
                        as="span"
                      />
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <InlineEditableButton
                        text={content.ctaPrimaryButton}
                        href={content.ctaPrimaryButtonLink}
                        onTextChange={(val) => updateField('ctaPrimaryButton', val)}
                        onHrefChange={(val) => updateField('ctaPrimaryButtonLink', val)}
                        isEditMode={isEditMode}
                        isExternal={content.ctaPrimaryButtonOpenInNewTab}
                        onExternalChange={(val) => updateField('ctaPrimaryButtonOpenInNewTab', val)}
                      >
                        <a
                          href={content.ctaPrimaryButtonLink}
                          target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                          rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                          className="btn-brochure-rust px-8 py-4"
                        >
                          {content.ctaPrimaryButton}
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </InlineEditableButton>
                      <InlineEditableButton
                        text={content.ctaSecondaryButton}
                        href={content.ctaSecondaryButtonLink}
                        onTextChange={(val) => updateField('ctaSecondaryButton', val)}
                        onHrefChange={(val) => updateField('ctaSecondaryButtonLink', val)}
                        isEditMode={isEditMode}
                        isExternal={content.ctaSecondaryButtonOpenInNewTab}
                        onExternalChange={(val) => updateField('ctaSecondaryButtonOpenInNewTab', val)}
                      >
                        <a
                          href={content.ctaSecondaryButtonLink}
                          target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                          rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                          className="btn-brochure-outline-white px-8 py-4"
                        >
                          {content.ctaSecondaryButton}
                        </a>
                      </InlineEditableButton>
                    </div>
                  </div>
                </section>
            </div>
        );
      }}
    </EditablePageWrapper>
  );
}
