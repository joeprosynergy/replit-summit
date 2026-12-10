"use client";

/**
 * Economy Shed View Component
 * Pure presentation component - NO admin code
 * Used by both public users and as preview for admins
 */

import { Check, ArrowRight } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { useBackPath } from '@/hooks/useBackPath';
import { EconomyShedContent } from '@/data/defaults/economyShedDefaults';
import { filterValidGalleryImages } from '@/lib/resolveImageSrc';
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
    <div className="bg-white">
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

          {/* Two Style Options Section */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                  <p className="eyebrow mb-2">Choose Your Style</p>
                  <h2 className="display-title text-3xl md:text-4xl">
                    {content.sectionHeading}
                  </h2>
                  <div className="rust-rule-centered" />
                  <p className="text-ink-muted max-w-2xl mx-auto">
                    {content.sectionSubheading}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Economy Shed Card */}
                  <div className="bg-white rounded-[12px] overflow-hidden border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                      <img
                        src={content.card1Image}
                        alt={content.card1ImageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-7 sm:p-8">
                      <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-3 pb-3 border-b border-rule">
                        {content.card1Title}
                      </h3>
                      <p className="text-ink-muted text-sm mb-5 leading-relaxed">
                        {content.card1Description}
                      </p>
                      <div className="space-y-3">
                        {card1Features.map((feature, index) => (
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

                  {/* Lofted Economy Shed Card */}
                  <div className="bg-white rounded-[12px] overflow-hidden border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                    <div className="relative aspect-[4/3] overflow-hidden bg-sky-top border-b border-rule">
                      <img
                        src={content.card2Image}
                        alt={content.card2ImageAlt}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                    <div className="p-7 sm:p-8">
                      <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-3 pb-3 border-b border-rule">
                        {content.card2Title}
                      </h3>
                      <p className="text-ink-muted text-sm mb-5 leading-relaxed">
                        {content.card2Description}
                      </p>
                      <div className="space-y-3">
                        {card2Features.map((feature, index) => (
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

                <div className="mt-10 text-center">
                  <a
                    href={content.designButtonLink}
                    target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                    rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust px-8 py-4"
                  >
                    {content.designButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Value Proposition Section */}
          <section className="section-padding section-paper border-y border-rule">
            <div className="container-custom">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                  <p className="eyebrow mb-2">Built For Value</p>
                  <h2 className="display-title text-2xl md:text-3xl">
                    {content.valueHeading}
                  </h2>
                  <div className="rust-rule-centered" />
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-[10px] border border-rule shadow-sm">
                      <span className="w-7 h-7 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" />
                      </span>
                      <span className="text-navy font-semibold text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>
                {content.valueNote && (
                  <div className="mt-8 p-4 rounded-md bg-sky-mid border-l-4 border-l-rust text-center">
                    <p className="text-xs sm:text-sm text-ink-muted">
                      {content.valueNote}
                    </p>
                  </div>
                )}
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
          <section className="py-10 bg-white border-t border-rule">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-sm text-ink-muted">
                  {content.importantNote}
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust relative overflow-hidden">
            <div className="pointer-events-none absolute bottom-0 right-6 text-white opacity-[0.08]">
              <MountainSilhouetteSVG className="w-[340px] h-[82px]" />
            </div>
            <div className="container-custom text-center max-w-2xl mx-auto relative z-10">
              <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
                Customize Online In 3D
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
