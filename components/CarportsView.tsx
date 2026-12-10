"use client";

/**
 * CarportsView - Carports & RV Covers View Component
 * Pure presentation component - NO admin code
 * SPECIAL LAYOUT - Has 2 sub-products (Carports, RV Covers)
 */

import { Check, ArrowRight, Shield, Sun, Cloud, Wind } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { useBackPath } from '@/hooks/useBackPath';
import { CarportsContent, CarportProduct } from '@/data/defaults/carportsDefaults';
import { getCatalogHeroImage } from '@/lib/catalogImages';

// Product section component
function ProductSection({ product, reversed = false }: { product: CarportProduct; reversed?: boolean }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="eyebrow mb-2">Steel Carport Line</p>
            <h2 className="display-title text-3xl md:text-4xl">
              {product.heading}{' '}
              <span className="text-rust">{product.highlight}</span>
            </h2>
            <div className="rust-rule-centered" />
            <p className="text-ink-muted max-w-2xl mx-auto">
              {product.description}
            </p>
          </div>

          <div className={`grid md:grid-cols-2 gap-8 items-start ${reversed ? 'md:flex-row-reverse' : ''}`}>
            <div className={`relative ${reversed ? 'md:order-2' : ''}`}>
              <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-contain object-center"
                />
              </div>
              {product.badge && (
                <div className="brochure-stamp absolute -bottom-3 -right-2">
                  <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            <div className={`bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md ${reversed ? 'md:order-1' : ''}`}>
              <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                {product.highlight} Features
              </h3>
              <div className="space-y-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                    <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CarportsViewProps {
  content: CarportsContent;
}

export function CarportsView({ content }: CarportsViewProps) {
  const backPath = useBackPath(content.backPath);

  return (
    <div className="bg-white">
          {/* Hero Section */}
          <ProductHero
            backPath={backPath}
            title={content.title}
            titleHighlight={content.titleHighlight}
            description={content.description}
            image={getCatalogHeroImage('carports', content.heroImage)}
            imageAlt={content.heroImageAlt}
            isEditMode={false}
            onUpdateField={() => {}}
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
                text: content.designButtonText,
                href: content.designButtonLink,
                variant: 'hero',
                external: content.designButtonOpenInNewTab,
              },
              {
                text: content.heroButton1Text,
                href: content.heroButton1Link,
                variant: 'heroOutline',
                external: content.heroButton1OpenInNewTab,
              },
            ]}
          />

          {/* Gallery Section */}
          {content.galleryImages.length > 0 && (
            <section className="section-padding section-paper border-b border-rule">
              <div className="container-custom">
                <div className="flanked-heading mb-9">
                  <span className="font-heading font-black text-lg sm:text-xl uppercase tracking-[0.06em] text-navy">
                    Photo Gallery
                  </span>
                </div>
                <GallerySection images={content.galleryImages} />
              </div>
            </section>
          )}

          {/* Carport Product Section */}
          <ProductSection product={content.carportProduct} />

          {/* RV Cover Product Section */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                  <p className="eyebrow mb-2">Tall-Clearance Protection</p>
                  <h2 className="display-title text-3xl md:text-4xl">
                    {content.rvProduct.heading}{' '}
                    <span className="text-rust">{content.rvProduct.highlight}</span>
                  </h2>
                  <div className="rust-rule-centered" />
                  <p className="text-ink-muted max-w-2xl mx-auto">
                    {content.rvProduct.description}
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
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                      <img
                        src={content.rvProduct.image}
                        alt={content.rvProduct.imageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    {content.rvProduct.badge && (
                      <div className="brochure-stamp absolute -bottom-3 -left-2">
                        <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                          {content.rvProduct.badge}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-10 text-center">
                  <a
                    href={content.designButtonLink}
                    target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                    rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust px-8 py-4"
                  >
                    {content.rvDesignButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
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
              </div>
            </div>
          </section>

          {/* Color Options Section */}
          {content.sidingCategories.length > 0 && (
            <BrochureColorsSection
              heading={content.colorHeading}
              sidingCategories={content.sidingCategories}
            />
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
            <div className="container-custom text-center max-w-3xl mx-auto relative z-10">
              <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                Get Started Today
              </p>
              <h2 className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4">
                {content.ctaHeading}
              </h2>
              <div className="rust-rule-centered" />
              <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                {content.ctaDescription}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
                <a
                  href={content.designButtonLink}
                  target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-rust px-8 py-4"
                >
                  {content.designButtonText}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={content.ctaPrimaryButtonLink}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-outline-white px-8 py-4"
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

export default CarportsView;
