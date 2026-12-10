"use client";

/**
 * CarportsEditable - Carports & RV Covers Admin Component
 * ADMIN ONLY - Lazy-loaded for authenticated admins
 * SPECIAL LAYOUT - Has 2 sub-products (Carports, RV Covers)
 */

import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Shield, Sun, Cloud, Wind, Plus, X } from 'lucide-react';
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

import { CarportsContent } from '@/data/defaults/carportsDefaults';
import { SimpleColorSwatch } from '@/components/ui/GlobalColorSwatch';

interface CarportsEditableProps {
  initialContent: CarportsContent;
}

export default function CarportsEditable({ initialContent }: CarportsEditableProps) {
  const backPath = useBackPath(initialContent.backPath);

  return (
    <EditablePageWrapper<CarportsContent>
      slug="carports"
      defaultContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => (
          <div className="bg-white">
              {/* Hero Section */}
              <div className="relative">
                <ProductHero
                  backPath={backPath}
                  title={content.title || 'CARPORTS &'}
                  titleHighlight={content.titleHighlight || 'RV COVERS'}
                  description={content.description}
                  image={content.heroImage}
                  imageAlt={content.heroImageAlt}
                  isEditMode={isEditMode}
                  onUpdateField={(field, value) => updateField(field as keyof CarportsContent, value as string)}
                  extraContent={
                    <div className="flex flex-wrap gap-3 mb-7">
                      <div className="hero-badge-pill">
                        <Shield className="w-4 h-4 text-rust" />
                        <span>Hurricane Rated</span>
                      </div>
                      <div className="hero-badge-pill">
                        <Sun className="w-4 h-4 text-rust" />
                        <span>UV Protection</span>
                      </div>
                      <div className="hero-badge-pill">
                        <Cloud className="w-4 h-4 text-rust" />
                        <span>Weather Resistant</span>
                      </div>
                      <div className="hero-badge-pill">
                        <Wind className="w-4 h-4 text-rust" />
                        <span>Wind Certified</span>
                      </div>
                    </div>
                  }
                  ctaButtons={[
                    {
                      text: content.designButtonText || 'Design Your Carport in 3D',
                      href: content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings',
                      variant: 'hero',
                      external: content.designButtonOpenInNewTab ?? true,
                    },
                    {
                      text: content.heroButton1Text || 'Browse Our Inventory',
                      href: content.heroButton1Link || 'https://summitportablebuildings.shedsuite.com/821',
                      variant: 'heroOutline',
                      external: content.heroButton1OpenInNewTab ?? false,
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
                    </div>
                    <div className="border-t border-border pt-3">
                      <p className="text-sm font-medium text-foreground mb-2">Hero Buttons</p>
                      <div className="space-y-3">
                        <InlineEditableButton
                          text={content.designButtonText || 'Design Your Carport in 3D'}
                          href={content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings'}
                          isExternal={content.designButtonOpenInNewTab ?? true}
                          onTextChange={(val) => updateField('designButtonText', val)}
                          onHrefChange={(val) => updateField('designButtonLink', val)}
                          onExternalChange={(val) => updateField('designButtonOpenInNewTab', val)}
                          isEditMode={isEditMode}
                        >
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            {content.designButtonText || 'Design Your Carport in 3D'}
                          </Button>
                        </InlineEditableButton>
                        <InlineEditableButton
                          text={content.heroButton1Text || 'Browse Our Inventory'}
                          href={content.heroButton1Link || 'https://summitportablebuildings.shedsuite.com/821'}
                          isExternal={content.heroButton1OpenInNewTab ?? false}
                          onTextChange={(val) => updateField('heroButton1Text', val)}
                          onHrefChange={(val) => updateField('heroButton1Link', val)}
                          onExternalChange={(val) => updateField('heroButton1OpenInNewTab', val)}
                          isEditMode={isEditMode}
                        >
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            {content.heroButton1Text || 'Browse Our Inventory'}
                          </Button>
                        </InlineEditableButton>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Gallery Section */}
              {content.galleryImages.length > 0 && (
                <section className="section-padding section-paper border-b border-rule">
                  <div className="container-custom">
                    <div className="flanked-heading mb-9">
                      <span className="font-heading font-black text-lg sm:text-xl uppercase tracking-[0.06em] text-navy">
                        Photo Gallery
                      </span>
                    </div>
                    {isEditMode ? (
                      <>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                          {content.galleryImages.map((img, index) => (
                            <div key={index} className="relative group">
                              <InlineEditableImage
                                src={img.src}
                                alt={img.alt}
                                onImageChange={(url) => {
                                  const newImages = [...content.galleryImages];
                                  newImages[index] = { ...newImages[index], src: url };
                                  updateField('galleryImages', newImages as unknown as string);
                                }}
                                isEditMode={isEditMode}
                                className="w-full aspect-video object-cover rounded-lg"
                              />
                              <button
                                onClick={() => {
                                  const newImages = content.galleryImages.filter((_, i) => i !== index);
                                  updateField('galleryImages', newImages as unknown as string);
                                }}
                                className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete image"
                              >
                                <X className="w-4 h-4" />
                              </button>
                              <div className="mt-2">
                                <InlineEditable
                                  value={img.alt}
                                  fieldName={`galleryAlt${index}`}
                                  onChange={(val) => {
                                    const newImages = [...content.galleryImages];
                                    newImages[index] = { ...newImages[index], alt: val };
                                    updateField('galleryImages', newImages as unknown as string);
                                  }}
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
                            onClick={() => {
                              const newImages = [...content.galleryImages, { src: '/placeholder.svg', alt: 'New gallery image' }];
                              updateField('galleryImages', newImages as unknown as string);
                            }}
                            className="flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Add Gallery Image
                          </Button>
                        </div>
                      </>
                    ) : (
                      <GallerySection images={content.galleryImages} />
                    )}
                  </div>
                </section>
              )}

              {/* Carport Product Section */}
              <section className="section-padding bg-white">
                <div className="container-custom">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-10">
                      <p className="eyebrow mb-2">Steel Carport Line</p>
                      <h2 className="display-title text-3xl md:text-4xl">
                        <InlineEditable
                          value={content.carportProduct.heading}
                          fieldName="carportProduct.heading"
                          onChange={(val) => {
                            const updated = { ...content.carportProduct, heading: val };
                            updateField('carportProduct', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          as="span"
                        />
                        {' '}
                        <span className="text-rust">
                          <InlineEditable
                            value={content.carportProduct.highlight}
                            fieldName="carportProduct.highlight"
                            onChange={(val) => {
                              const updated = { ...content.carportProduct, highlight: val };
                              updateField('carportProduct', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </span>
                      </h2>
                      <div className="rust-rule-centered" />
                      <p className="text-ink-muted max-w-2xl mx-auto">
                        <InlineEditable
                          value={content.carportProduct.description}
                          fieldName="carportProduct.description"
                          type="textarea"
                          onChange={(val) => {
                            const updated = { ...content.carportProduct, description: val };
                            updateField('carportProduct', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-start">
                      <div className="relative">
                        <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                          <InlineEditableImage
                            src={content.carportProduct.image}
                            alt={content.carportProduct.imageAlt}
                            onImageChange={(url) => {
                              const updated = { ...content.carportProduct, image: url };
                              updateField('carportProduct', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="w-full h-full object-contain object-center"
                          />
                        </div>
                        <div className="brochure-stamp absolute -bottom-3 -right-2">
                          <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                            <InlineEditable
                              value={content.carportProduct.badge}
                              fieldName="carportProduct.badge"
                              onChange={(val) => {
                                const updated = { ...content.carportProduct, badge: val };
                                updateField('carportProduct', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              as="span"
                            />
                          </span>
                        </div>
                        {isEditMode && (
                          <div className="mt-4">
                            <InlineEditable
                              value={content.carportProduct.imageAlt}
                              fieldName="carportProduct.imageAlt"
                              onChange={(val) => {
                                const updated = { ...content.carportProduct, imageAlt: val };
                                updateField('carportProduct', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              as="span"
                              className="text-xs text-ink-muted"
                            />
                          </div>
                        )}
                      </div>

                      <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                        <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                          {content.carportProduct.highlight} Features
                        </h3>
                        <div className="space-y-3">
                          {content.carportProduct.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                              <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                              <span>
                                <InlineEditable
                                  value={feature}
                                  fieldName={`carportFeature${index}`}
                                  onChange={(val) => {
                                    const updatedFeatures = [...content.carportProduct.features];
                                    updatedFeatures[index] = val;
                                    const updated = { ...content.carportProduct, features: updatedFeatures };
                                    updateField('carportProduct', updated as unknown as string);
                                  }}
                                  isEditMode={isEditMode}
                                  as="span"
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* RV Cover Product Section */}
              <section className="section-padding section-paper border-y border-rule">
                <div className="container-custom">
                  <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-10">
                      <p className="eyebrow mb-2">Tall-Clearance Protection</p>
                      <h2 className="display-title text-3xl md:text-4xl">
                        <InlineEditable
                          value={content.rvProduct.heading}
                          fieldName="rvProduct.heading"
                          onChange={(val) => {
                            const updated = { ...content.rvProduct, heading: val };
                            updateField('rvProduct', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          as="span"
                        />
                        {' '}
                        <span className="text-rust">
                          <InlineEditable
                            value={content.rvProduct.highlight}
                            fieldName="rvProduct.highlight"
                            onChange={(val) => {
                              const updated = { ...content.rvProduct, highlight: val };
                              updateField('rvProduct', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            as="span"
                          />
                        </span>
                      </h2>
                      <div className="rust-rule-centered" />
                      <p className="text-ink-muted max-w-2xl mx-auto">
                        <InlineEditable
                          value={content.rvProduct.description}
                          fieldName="rvProduct.description"
                          type="textarea"
                          onChange={(val) => {
                            const updated = { ...content.rvProduct, description: val };
                            updateField('rvProduct', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-start">
                      <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                        <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                          RV Cover Features
                        </h3>
                        <div className="space-y-3">
                          {content.rvProduct.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                              <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                              <span>
                                <InlineEditable
                                  value={feature}
                                  fieldName={`rvFeature${index}`}
                                  onChange={(val) => {
                                    const updatedFeatures = [...content.rvProduct.features];
                                    updatedFeatures[index] = val;
                                    const updated = { ...content.rvProduct, features: updatedFeatures };
                                    updateField('rvProduct', updated as unknown as string);
                                  }}
                                  isEditMode={isEditMode}
                                  as="span"
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                          <InlineEditableImage
                            src={content.rvProduct.image}
                            alt={content.rvProduct.imageAlt}
                            onImageChange={(url) => {
                              const updated = { ...content.rvProduct, image: url };
                              updateField('rvProduct', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="w-full h-full object-contain object-center"
                          />
                        </div>
                        <div className="brochure-stamp absolute -bottom-3 -left-2">
                          <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                            <InlineEditable
                              value={content.rvProduct.badge}
                              fieldName="rvProduct.badge"
                              onChange={(val) => {
                                const updated = { ...content.rvProduct, badge: val };
                                updateField('rvProduct', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              as="span"
                            />
                          </span>
                        </div>
                        {isEditMode && (
                          <div className="mt-4">
                            <InlineEditable
                              value={content.rvProduct.imageAlt}
                              fieldName="rvProduct.imageAlt"
                              onChange={(val) => {
                                const updated = { ...content.rvProduct, imageAlt: val };
                                updateField('rvProduct', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              as="span"
                              className="text-xs text-ink-muted"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-10 text-center">
                      <InlineEditableButton
                        text={content.rvDesignButtonText || 'Design Your RV Cover in 3D'}
                        href={content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings'}
                        isExternal={content.designButtonOpenInNewTab ?? true}
                        onTextChange={(val) => updateField('rvDesignButtonText', val)}
                        onHrefChange={(val) => updateField('designButtonLink', val)}
                        onExternalChange={(val) => updateField('designButtonOpenInNewTab', val)}
                        isEditMode={isEditMode}
                      >
                        <a
                          href={content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings'}
                          target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                          rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                          className="btn-brochure-rust px-8 py-4"
                        >
                          {content.rvDesignButtonText || 'Design Your RV Cover in 3D'}
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </InlineEditableButton>
                    </div>
                  </div>
                </div>
              </section>

              {/* Uses Section */}
              <section className="section-padding bg-white">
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
                      {content.uses.map((use, index) => (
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
                              fieldName={`use${index}`}
                              onChange={(val) => {
                                const updatedUses = [...content.uses];
                                updatedUses[index] = val;
                                updateField('uses', updatedUses as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              as="span"
                            />
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Color Options Section */}
              {content.sidingCategories.length > 0 && (
                <section className="section-padding section-sky border-y border-rule">
                  <div className="container-custom">
                    <div className="flex items-start justify-between gap-4 mb-8">
                      <div>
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
                      {isEditMode && (
                        <span className="text-xs text-ink-muted bg-white border border-rule px-3 py-1 rounded-full">
                          Colors edited via database
                        </span>
                      )}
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

              {/* Important Notes */}
              {content.importantNote && (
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
              )}

              {/* CTA Section */}
              <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust relative overflow-hidden">
                <div className="pointer-events-none absolute bottom-0 right-6 text-white opacity-[0.08]">
                  <MountainSilhouetteSVG className="w-[340px] h-[82px]" />
                </div>
                <div className="container-custom text-center max-w-3xl mx-auto relative z-10">
                  <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                    Get Started Today
                  </p>
                  <h2 className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4">
                    <InlineEditable
                      value={content.ctaHeading || 'Ready to Get Started?'}
                      fieldName="ctaHeading"
                      onChange={(val) => updateField('ctaHeading', val)}
                      isEditMode={isEditMode}
                      as="span"
                    />
                  </h2>
                  <div className="rust-rule-centered" />
                  <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                    <InlineEditable
                      value={content.ctaDescription || 'Contact us today for a free quote.'}
                      fieldName="ctaDescription"
                      type="textarea"
                      onChange={(val) => updateField('ctaDescription', val)}
                      isEditMode={isEditMode}
                      as="span"
                    />
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
                    <InlineEditableButton
                      text={content.designButtonText || 'Design Your Carport in 3D'}
                      href={content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings'}
                      isExternal={content.designButtonOpenInNewTab ?? true}
                      onTextChange={(val) => updateField('designButtonText', val)}
                      onHrefChange={(val) => updateField('designButtonLink', val)}
                      onExternalChange={(val) => updateField('designButtonOpenInNewTab', val)}
                      isEditMode={isEditMode}
                    >
                      <a
                        href={content.designButtonLink || 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings'}
                        target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust px-8 py-4"
                      >
                        {content.designButtonText || 'Design Your Carport in 3D'}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={content.ctaPrimaryButton || 'Browse Our Inventory'}
                      href={content.ctaPrimaryButtonLink || 'https://summitportablebuildings.shedsuite.com/821'}
                      isExternal={content.ctaPrimaryButtonOpenInNewTab ?? false}
                      onTextChange={(val) => updateField('ctaPrimaryButton', val)}
                      onHrefChange={(val) => updateField('ctaPrimaryButtonLink', val)}
                      onExternalChange={(val) => updateField('ctaPrimaryButtonOpenInNewTab', val)}
                      isEditMode={isEditMode}
                    >
                      <a
                        href={content.ctaPrimaryButtonLink || 'https://summitportablebuildings.shedsuite.com/821'}
                        target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline-white px-8 py-4"
                      >
                        {content.ctaPrimaryButton || 'Browse Our Inventory'}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={content.ctaSecondaryButton || 'See More Models'}
                      href={content.ctaSecondaryButtonLink || '/types'}
                      isExternal={content.ctaSecondaryButtonOpenInNewTab ?? false}
                      onTextChange={(val) => updateField('ctaSecondaryButton', val)}
                      onHrefChange={(val) => updateField('ctaSecondaryButtonLink', val)}
                      onExternalChange={(val) => updateField('ctaSecondaryButtonOpenInNewTab', val)}
                      isEditMode={isEditMode}
                    >
                      <a
                        href={content.ctaSecondaryButtonLink || '/types'}
                        target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline-white px-8 py-4"
                      >
                        {content.ctaSecondaryButton || 'See More Models'}
                      </a>
                    </InlineEditableButton>
                  </div>
                </div>
              </section>
          </div>
      )}
    </EditablePageWrapper>
  );
}
