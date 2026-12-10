"use client";

/**
 * CarportsView - Carports & RV Covers View Component
 * Pure presentation component - NO admin code
 * SPECIAL LAYOUT - Has 2 sub-products (Carports, RV Covers)
 */

import { Button } from '@/components/ui/button';
import { Check, ArrowRight, Shield, Sun, Cloud, Wind } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { useBackPath } from '@/hooks/useBackPath';
import { CarportsContent, CarportProduct } from '@/data/defaults/carportsDefaults';
import { getCatalogHeroImage } from '@/lib/catalogImages';

// Product section component
function ProductSection({ product, reversed = false }: { product: CarportProduct; reversed?: boolean }) {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            {product.heading}{' '}
            <span className="text-secondary">{product.highlight}</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            {product.description}
          </p>

          <div className={`grid md:grid-cols-2 gap-8 items-center ${reversed ? 'md:flex-row-reverse' : ''}`}>
            <div className={`relative ${reversed ? 'md:order-2' : ''}`}>
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-muted">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className="w-full h-full object-contain object-center"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-secondary text-primary-foreground px-4 py-2 rounded-lg font-heading text-sm">
                {product.badge}
              </div>
            </div>

            <div className={`bg-card rounded-xl p-8 border border-border shadow-lg ${reversed ? 'md:order-1' : ''}`}>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                {product.highlight} Features
              </h3>
              <div className="space-y-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-foreground">
                    <Check className="w-5 h-5 text-secondary flex-shrink-0" />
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
    <>
      <div className="min-h-screen">
        <main>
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
            <section className="section-padding bg-background">
              <div className="container-custom">
                <GallerySection images={content.galleryImages} />
              </div>
            </section>
          )}

          {/* Carport Product Section */}
          <ProductSection product={content.carportProduct} />

          {/* RV Cover Product Section */}
          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
                  {content.rvProduct.heading}{' '}
                  <span className="text-secondary">{content.rvProduct.highlight}</span>
                </h2>
                <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                  {content.rvProduct.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="bg-card rounded-xl p-8 border border-border shadow-lg">
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                      RV Cover Features
                    </h3>
                    <div className="space-y-3">
                      {content.rvProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 text-foreground">
                          <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg bg-muted">
                      <img
                        src={content.rvProduct.image}
                        alt={content.rvProduct.imageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="absolute -bottom-3 -left-3 bg-secondary text-primary-foreground px-4 py-2 rounded-lg font-heading text-sm">
                      {content.rvProduct.badge}
                    </div>
                  </div>
                </div>

                <div className="mt-10 text-center">
                  <a
                    href={content.designButtonLink}
                    target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                    rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  >
                    <Button variant="hero" size="xl">
                      {content.rvDesignButtonText}
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Uses Section */}
          <section className="section-padding bg-muted/30">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                  {content.usesHeading}
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {content.uses.map((use, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border/50"
                    >
                      <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-foreground font-medium">{use}</span>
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
            <section className="py-8 bg-muted/30">
              <div className="container-custom">
                <div className="max-w-3xl mx-auto text-center">
                  <p className="text-sm text-muted-foreground">{content.importantNote}</p>
                </div>
              </div>
            </section>
          )}

          {/* CTA Section */}
          <section className="section-padding bg-gradient-to-r from-secondary to-primary">
            <div className="container-custom text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                {content.ctaHeading}
              </h2>
              <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
                {content.ctaDescription}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 justify-center">
                <a
                  href={content.designButtonLink}
                  target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                >
                  <Button
                    variant="heroOutline"
                    size="xl"
                    className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
                  >
                    {content.designButtonText}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </a>
                <a
                  href={content.ctaPrimaryButtonLink}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                >
                  <Button variant="heroOutline" size="xl">
                    {content.ctaPrimaryButton}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </a>
                <a
                  href={content.ctaSecondaryButtonLink}
                  target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                >
                  <Button variant="heroOutline" size="xl">
                    {content.ctaSecondaryButton}
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default CarportsView;
