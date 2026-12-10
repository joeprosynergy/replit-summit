"use client";

/**
 * AnimalSheltersView - Animal Shelters View Component
 * Pure presentation component - NO admin code
 * SPECIAL LAYOUT - Has 3 sub-products with different sections
 */

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Check, ArrowRight } from 'lucide-react';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { AnimalSheltersContent } from '@/data/defaults/animalSheltersDefaults';
import { getCatalogHeroImage } from '@/lib/catalogImages';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';

interface AnimalSheltersViewProps {
  content: AnimalSheltersContent;
}

export function AnimalSheltersView({ content }: AnimalSheltersViewProps) {
  const pathname = usePathname();

  // Handle hash navigation
  useEffect(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [pathname]);

  return (
    <div className="bg-white">
          {/* Hero Section */}
          <ProductHero
            backPath={content.backPath}
            title={content.title || 'ANIMAL'}
            titleHighlight={content.titleHighlight || 'SHELTERS'}
            description={content.description}
            subtitle={content.subtitle}
            image={getCatalogHeroImage('animal-shelters', content.heroImage)}
            imageAlt={content.heroImageAlt}
            isEditMode={false}
            onUpdateField={() => {}}
            ctaButtons={[
              {
                text: content.heroButton1Text || 'Design Your Shelter',
                href: content.heroButton1Link || 'https://summitbuildings.shedpro.co/',
                variant: 'hero',
                external: content.heroButton1OpenInNewTab ?? true,
              },
              {
                text: content.heroButton2Text || 'Browse Inventory',
                href: content.heroButton2Link || 'https://summitportablebuildings.shedsuite.com/821',
                variant: 'heroOutline',
                external: content.heroButton2OpenInNewTab ?? false,
              },
            ]}
          />

          {/* Quick Nav */}
          <section className="py-5 bg-paper border-b border-rule">
            <div className="container-custom">
              <div className="flex flex-wrap justify-center gap-3">
                {content.shelters.map((shelter) => (
                  <a
                    key={shelter.id}
                    href={`#${shelter.id}`}
                    className="px-5 py-2.5 bg-chip-bg text-navy border border-rule hover:border-navy hover:bg-sky-mid rounded-[6px] font-heading font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    {shelter.name}
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Shelter Product Sections */}
          {content.shelters.map((shelter, index) => (
            <section
              key={shelter.id}
              id={shelter.id}
              className={`section-padding scroll-mt-24 ${index % 2 === 0 ? 'bg-white' : 'section-paper border-y border-rule'}`}
            >
              <div className="container-custom">
                <div className="max-w-6xl mx-auto">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <p className="eyebrow mb-2">
                        {shelter.tagline}
                      </p>
                      <h2 className="display-title text-3xl md:text-4xl">
                        {shelter.name}
                      </h2>
                      <div className="rust-rule" />
                      <p className="text-ink-muted mb-6 leading-relaxed">
                        {shelter.description}
                      </p>

                      <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md mb-6">
                        <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                          Standard Features
                        </h3>
                        <div className="space-y-3">
                          {shelter.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-3 text-ink text-[15px]">
                              <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        {shelter.note && (
                          <div className="mt-5 p-3.5 rounded-md bg-sky-mid border-l-4 border-l-rust text-xs sm:text-sm text-ink-muted">
                            {shelter.note}
                          </div>
                        )}
                      </div>

                      <a
                        href={shelter.buttonLink}
                        target={shelter.buttonOpenInNewTab ? '_blank' : undefined}
                        rel={shelter.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust"
                      >
                        {shelter.buttonText}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>

                    <div className={`grid grid-cols-2 gap-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                        <img
                          src={sanitizeImageSrc(shelter.image1, '/images/redesign/catalog-animal-shelter.jpg')}
                          alt={shelter.image1Alt}
                          decoding="async"
                          onError={(e) => {
                            const el = e.currentTarget;
                            if (el.dataset.fallbackApplied) return;
                            el.dataset.fallbackApplied = '1';
                            el.src = '/images/redesign/catalog-animal-shelter.jpg';
                          }}
                          className="w-full h-full object-contain object-center"
                        />
                      </div>
                      <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                        <img
                          src={sanitizeImageSrc(shelter.image2, '/images/redesign/catalog-animal-shelter.jpg')}
                          alt={shelter.image2Alt}
                          decoding="async"
                          onError={(e) => {
                            const el = e.currentTarget;
                            if (el.dataset.fallbackApplied) return;
                            el.dataset.fallbackApplied = '1';
                            el.src = '/images/redesign/catalog-animal-shelter.jpg';
                          }}
                          className="w-full h-full object-contain object-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* Color & Material Options */}
          {content.sidingCategories.length > 0 && (
            <BrochureColorsSection
              heading={content.colorHeading}
              sidingCategories={content.sidingCategories}
            />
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
                {content.ctaHeading || 'Ready to House Your Animals?'}
              </h2>
              <div className="rust-rule-centered" />
              <p className="text-white/85 text-lg mb-8 leading-relaxed">
                {content.ctaDescription || 'Design your perfect animal shelter today or call us to discuss your needs.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={content.ctaPrimaryButtonLink || 'https://summitbuildings.shedpro.co/'}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-rust px-8 py-4"
                >
                  {content.ctaPrimaryButton || 'Design Your Shelter'}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={content.ctaSecondaryButtonLink || 'tel:5737474700'}
                  target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-outline-white px-8 py-4"
                >
                  {content.ctaSecondaryButton || 'Call 573-747-4700'}
                </a>
              </div>
            </div>
          </section>
    </div>
  );
}

export default AnimalSheltersView;
