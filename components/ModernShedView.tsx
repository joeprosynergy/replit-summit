"use client";

/**
 * ModernShedView - Modern Shed View Component
 * Pure presentation component - NO admin code
 * SPECIAL LAYOUT - Has unique "Why" cards and uses with descriptions
 */

import { Check, Home, Wrench, Briefcase, Palette, ExternalLink } from 'lucide-react';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import BrochureColorsSection from '@/components/BrochureColorsSection';
import { MountainSilhouetteSVG } from '@/components/MountainBand';
import { useBackPath } from '@/hooks/useBackPath';
import { ModernShedContent, WhyReason } from '@/data/defaults/modernShedDefaults';
import { filterValidGalleryImages } from '@/lib/resolveImageSrc';
import { getCatalogHeroImage } from '@/lib/catalogImages';

// Icon mapping for "Why" reasons
const WhyIcon = ({ type }: { type: WhyReason['iconType'] }) => {
  const iconProps = { className: 'w-6 h-6 text-rust' };
  switch (type) {
    case 'home':
      return <Home {...iconProps} />;
    case 'wrench':
      return <Wrench {...iconProps} />;
    case 'briefcase':
      return <Briefcase {...iconProps} />;
    case 'palette':
      return <Palette {...iconProps} />;
    default:
      return <Check {...iconProps} />;
  }
};

interface ModernShedViewProps {
  content: ModernShedContent;
}

export function ModernShedView({ content }: ModernShedViewProps) {
  const backPath = useBackPath(content.backPath);
  const galleryImages = filterValidGalleryImages(content.galleryImages);

  return (
    <div className="bg-white">
        {/* Hero Section */}
        <ProductHero
          backPath={backPath}
          title={content.title || 'MODERN'}
          titleHighlight={content.titleHighlight || 'SHED'}
          description={content.description}
          image={getCatalogHeroImage('modern-shed', content.heroImage)}
          imageAlt={content.heroImageAlt}
          isEditMode={false}
          onUpdateField={() => {}}
          ctaButtons={[
            {
              text: content.heroButton1Text || 'Design Your Building',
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

              <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                <div className="grid sm:grid-cols-2 gap-4">
                  {content.features.map((feature, index) => (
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
        </section>

        {/* Why Modern Style Section */}
        <section className="section-padding section-paper border-y border-rule">
          <div className="container-custom">
            <div className="text-center mb-10">
              <p className="eyebrow mb-2">Architectural Advantages</p>
              <h2 className="display-title text-3xl md:text-4xl">
                {content.whyHeading}
              </h2>
              <div className="rust-rule-centered" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {content.whyReasons.map((reason) => (
                <div
                  key={reason.id}
                  className="bg-white rounded-[12px] p-6 border border-rule border-t-[3px] border-t-rust shadow-sm"
                >
                  <div className="w-12 h-12 bg-rust/10 rounded-[10px] flex items-center justify-center mb-4">
                    <WhyIcon type={reason.iconType} />
                  </div>
                  <h3 className="font-heading text-base font-black uppercase tracking-[0.03em] text-navy mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ideal Uses Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <p className="eyebrow mb-2">Built For Your Needs</p>
              <h2 className="display-title text-3xl md:text-4xl">
                {content.usesHeading}
              </h2>
              <div className="rust-rule-centered" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {content.useCases.map((useCase) => (
                <div
                  key={useCase.id}
                  className="bg-white rounded-[12px] p-6 border border-rule border-t-[3px] border-t-rust shadow-sm"
                >
                  <h3 className="font-heading text-base font-black uppercase tracking-[0.03em] text-navy mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Color & Material Options */}
        <BrochureColorsSection
          heading={content.colorHeading}
          description={content.colorDescription}
          sidingCategories={content.sidingCategories}
        />

        {/* Upgrades Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <p className="eyebrow mb-2">Customize Your Building</p>
              <h2 className="display-title text-3xl md:text-4xl">
                {content.upgradeHeading}
              </h2>
              <div className="rust-rule-centered" />
              <p className="text-ink-muted max-w-2xl mx-auto">
                {content.upgradeDescription}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
              {content.ctaHeading || 'Ready to Design Your Modern Shed?'}
            </h2>
            <div className="rust-rule-centered" />
            <p className="text-white/85 text-lg mb-8 leading-relaxed">
              {content.ctaDescription || 'Use our online configurator to customize your perfect Modern Shed, or contact us for personalized assistance.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={content.ctaPrimaryButtonLink || 'https://summitbuildings.shedpro.co/'}
                target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                className="btn-brochure-rust px-8 py-4"
              >
                {content.ctaPrimaryButton || 'Design Your Building'}
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={content.ctaSecondaryButtonLink || '/contact-us'}
                target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                className="btn-brochure-outline-white px-8 py-4"
              >
                {content.ctaSecondaryButton || 'Contact Us'}
              </a>
            </div>
          </div>
        </section>
    </div>
  );
}

export default ModernShedView;
