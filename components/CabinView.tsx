"use client";

/**
 * CabinView - Summit Cabin View Component
 * Pure presentation component - NO admin code
 * INDIVIDUAL TREATMENT for Cabin page
 */

import { Check, ArrowRight } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { useBackPath } from '@/hooks/useBackPath';
import { CabinContent } from '@/data/defaults/cabinDefaults';
import {
  BROCHURE_PHOTO_ADDONS,
  UPGRADE_CATEGORY_LINEART,
} from '@/data/brochureVisuals';
import { filterValidGalleryImages } from '@/lib/resolveImageSrc';
import { getCatalogHeroImage } from '@/lib/catalogImages';

interface CabinViewProps {
  content: CabinContent;
}

export function CabinView({ content }: CabinViewProps) {
  const backPath = useBackPath(content.backPath);
  const galleryImages = filterValidGalleryImages(content.galleryImages);

  return (
    <div className="bg-white">
          {/* Hero Section */}
          <ProductHero
            backPath={backPath}
            title={content.title}
            titleHighlight={content.titleHighlight}
            description={content.description}
            secondaryDescription={content.secondaryDescription}
            subtitle={content.subtitle}
            image={getCatalogHeroImage('cabin', content.heroImage)}
            imageAlt={content.heroImageAlt}
            isEditMode={false}
            onUpdateField={() => {}}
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

          {/* Gallery Section */}
          {galleryImages.length > 0 && (
            <section className="section-padding section-paper border-b border-rule">
              <div className="container-custom">
                <div className="flanked-heading mb-9">
                  <span className="font-heading font-black text-lg sm:text-xl uppercase tracking-[0.06em] text-navy">
                    Photo Gallery
                  </span>
                </div>
                <GallerySection images={galleryImages} />
              </div>
            </section>
          )}

          {/* Features Section */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                  <p className="eyebrow mb-2">Standard Specifications</p>
                  <h2 className="display-title text-3xl md:text-4xl">
                    {content.featuresHeading}
                  </h2>
                  <div className="rust-rule-centered" />
                  <p className="text-ink-muted max-w-2xl mx-auto">
                    {content.featuresDescription}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                      <img
                        src={content.featuresImage}
                        alt={content.featuresImageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    {content.featuresBadge && (
                      <div className="brochure-stamp absolute -bottom-3 -right-2">
                        <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                          {content.featuresBadge}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                    <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                      {content.featuresCardTitle}
                    </h3>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {content.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                          <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <a
                        href={content.designButtonLink}
                        target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust w-full"
                      >
                        {content.designButtonText}
                        <ArrowRight className="w-4 h-4" />
                      </a>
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
                    {content.usesHeading}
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
                      <span className="text-navy font-semibold text-sm">{use}</span>
                    </div>
                  ))}
                </div>
                {content.usesNote && (
                  <p className="text-center text-ink-muted mt-7 text-sm">
                    {content.usesNote}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Color & Siding Options Section */}
          {content.sidingCategories.length > 0 && (
            <BrochureColorsSection
              heading={content.colorHeading}
              sidingCategories={content.sidingCategories}
            />
          )}

          {/* Upgrades Section */}
          {content.upgradeCategories.length > 0 && (
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="mb-10">
                  <p className="eyebrow mb-2">Customize Your Building</p>
                  <h2 className="display-title text-3xl md:text-4xl">
                    {content.upgradesHeading}
                  </h2>
                  <div className="rust-rule mb-0" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  {BROCHURE_PHOTO_ADDONS.map((addon) => (
                    <div
                      key={addon.src}
                      className="bg-white rounded-[10px] overflow-hidden border-[1.25px] border-navy shadow-sm"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-sky-top">
                        <img
                          src={addon.src}
                          alt={addon.alt}
                          loading="lazy"
                          className="w-full h-full object-contain object-center"
                        />
                      </div>
                      <div className="p-3.5 border-t border-rule">
                        <p className="font-heading text-sm font-extrabold uppercase tracking-wide text-navy">
                          {addon.label}
                        </p>
                        {addon.sublabel && (
                          <p className="text-xs text-ink-muted mt-0.5">
                            {addon.sublabel}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {content.upgradeCategories.map((category) => {
                    const lineArt = UPGRADE_CATEGORY_LINEART[category.id];
                    return (
                      <div
                        key={category.id}
                        className="bg-white rounded-[12px] p-6 border border-rule border-t-[3px] border-t-rust shadow-sm"
                      >
                        {lineArt && (
                          <div className="mb-4 rounded-lg bg-paper p-3 border border-rule flex items-center justify-center">
                            <img
                              src={lineArt.src}
                              alt={lineArt.alt}
                              loading="lazy"
                              className="w-full max-w-[220px] h-24 object-contain"
                            />
                          </div>
                        )}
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
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {/* Important Notes */}
          {content.importantNote && (
            <section className="py-10 bg-white border-t border-rule">
              <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center">
                  <p className="text-sm text-ink-muted">{content.importantNote}</p>
                </div>
              </div>
            </section>
          )}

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
                {content.ctaHeading}
              </h2>
              <div className="rust-rule-centered" />
              <p className="text-white/85 text-lg mb-8 leading-relaxed">
                {content.ctaDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={content.ctaPrimaryButtonLink}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-rust px-8 py-4"
                >
                  {content.ctaPrimaryButton}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={content.ctaSecondaryButtonLink}
                  target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-outline-white px-8 py-4"
                >
                  {content.ctaSecondaryButton}
                </a>
              </div>
            </div>
          </section>
    </div>
  );
}

export default CabinView;
