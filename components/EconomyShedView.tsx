"use client";

/**
 * Economy Shed View Component
 * Pure presentation component - NO admin code
 * Used by both public users and as preview for admins
 */

import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { useBackPath } from '@/hooks/useBackPath';
import { EconomyShedContent } from '@/data/defaults/economyShedDefaults';
import { filterValidGalleryImages, sanitizeImageSrc } from '@/lib/resolveImageSrc';
import { getCatalogHeroImage } from '@/lib/catalogImages';

interface EconomyShedViewProps {
  content: EconomyShedContent;
}

export function EconomyShedView({ content }: EconomyShedViewProps) {
  const backPath = useBackPath({
    defaultPath: '/types/basic-storage#economy',
    defaultLabel: '← Back to Basic Storage',
    stylesPath: '/styles/utility',
    stylesLabel: '← Back to Styles',
  });

  // Build gallery images array
  const rawGallery: { src: string; alt: string }[] = [];
  let i = 1;
  while (content[`galleryImage${i}`]) {
    rawGallery.push({
      src: content[`galleryImage${i}`] as string,
      alt: content[`galleryImage${i}Alt`] as string || '',
    });
    i++;
  }
  const galleryImages = filterValidGalleryImages(rawGallery);

  const card1Features = [
    content.card1Feature1,
    content.card1Feature2,
    content.card1Feature3,
    content.card1Feature4,
  ].filter(Boolean);

  const card2Features = [
    content.card2Feature1,
    content.card2Feature2,
    content.card2Feature3,
    content.card2Feature4,
  ].filter(Boolean);

  const benefits = [
    content.valueBenefit1,
    content.valueBenefit2,
    content.valueBenefit3,
    content.valueBenefit4,
    content.valueBenefit5,
    content.valueBenefit6,
    content.valueBenefit7,
    content.valueBenefit8,
    content.valueBenefit9,
  ].filter(Boolean);

  return (
    <>
      <div className="min-h-screen">
        <main>
          <ProductHero
            backPath={backPath}
            title={content.title}
            titleHighlight={content.titleHighlight}
            titlePosition="before"
            description={content.description}
            subtitle={content.subtitle}
            image={getCatalogHeroImage('economy-shed', content.heroImage)}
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

          {/* Image Gallery */}
          <section className="section-padding bg-background">
            <div className="container-custom">
              <GallerySection images={galleryImages} />
            </div>
          </section>

          {/* Two Style Options Section */}
          <section className="section-padding bg-muted/30">
            <div className="container-custom">
              <div className="max-w-5xl mx-auto">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
                  {content.sectionHeading}
                </h2>
                <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                  {content.sectionSubheading}
                </p>
                
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Economy Shed Card */}
                  <div className="bg-card rounded-xl overflow-hidden border border-border shadow-lg">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={content.card1Image}
                        alt={content.card1ImageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                        {content.card1Title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {content.card1Description}
                      </p>
                      <div className="space-y-3">
                        {card1Features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3 text-foreground">
                            <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Lofted Economy Shed Card */}
                  <div className="bg-card rounded-xl overflow-hidden border border-border shadow-lg">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={content.card2Image}
                        alt={content.card2ImageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                        {content.card2Title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {content.card2Description}
                      </p>
                      <div className="space-y-3">
                        {card2Features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3 text-foreground">
                            <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <a
                    href={content.designButtonLink}
                    target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                    rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  >
                    <Button variant="hero" size="xl">
                      {content.designButtonText}
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Value Proposition Section */}
          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                  {content.valueHeading}
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border/50">
                      <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-foreground font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-secondary/10 rounded-xl border border-secondary/20">
                  <p className="text-center text-muted-foreground">
                    {content.valueNote}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Color & Material Options */}
          <BrochureColorsSection
            heading={content.colorHeading}
            sidingCategories={[
              {
                id: 'metal',
                title: content.colorAccordionTitle || 'Metal Siding & Roof Colors',
              },
            ]}
          />

          {/* Important Notes */}
          <section className="py-8 bg-white border-t border-rule">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-sm text-ink-muted">
                  {content.importantNote}
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
            <div className="container-custom text-center max-w-2xl mx-auto">
              <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                Customize Online In 3D
              </p>
              <h2 className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4">
                {content.ctaHeading}
              </h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                {content.ctaDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={content.ctaPrimaryButtonLink}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-rust"
                >
                  {content.ctaPrimaryButton}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={content.ctaSecondaryButtonLink}
                  target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-outline-white"
                >
                  {content.ctaSecondaryButton}
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
