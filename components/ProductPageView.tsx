"use client";

/**
 * ProductPageView - Generic Product Page View Component
 * Pure presentation component - NO admin code
 * Used by public users and as preview/fallback for admins
 */

import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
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
import { useGlobalColors } from '@/hooks/useGlobalColors';
import {
  ProductPageContent,
  ProductPageConfig,
  extractGalleryImages,
  extractFeatures,
  extractUses,
} from '@/data/defaults/productPageTypes';
import {
  BROCHURE_PHOTO_ADDONS,
  UPGRADE_CATEGORY_LINEART,
} from '@/data/brochureVisuals';

const WEB_ONLY_SLUGS = new Set(['modern-shed', 'greenhouse']);
const BUDGET_PRO_SLUGS = new Set(['budget-pro-utility', 'budget-pro-lofted-barn']);
const METAL_ONLY_SLUGS = new Set(['metal-utility', 'metal-lofted-barn', 'metal-garage', 'economy-shed']);

function getWarrantyBadgesForSlug(slug: string) {
  const isBudgetPro = BUDGET_PRO_SLUGS.has(slug);
  const isMetalOnly = METAL_ONLY_SLUGS.has(slug);

  const craftsmanship = isBudgetPro
    ? {
        src: null as string | null,
        badgeText: '2-YR',
        title: '2-Year Craftsmanship',
        desc: 'Painted Budget Pro+ workmanship backed by Summit.',
      }
    : {
        src: '/images/redesign/warranty-5yr.png' as string | null,
        badgeText: '5-YR',
        title: '5-Year Craftsmanship',
        desc: 'Workmanship & structural integrity backed by Summit.',
      };

  const metalRoof = {
    src: '/images/redesign/warranty-40yr.png' as string | null,
    badgeText: '40-YR',
    title: isMetalOnly ? '40-Year Metal Panels' : '40-Year Metal Roof',
    desc: 'Limited warranty on 29-gauge metal roofing & siding.',
  };

  if (isMetalOnly) {
    return [craftsmanship, metalRoof];
  }

  return [
    craftsmanship,
    metalRoof,
    {
      src: '/images/redesign/warranty-50yr.png' as string | null,
      badgeText: '50-YR',
      title: '50-Year LP SmartSide',
      desc: 'Pro-rated limited warranty against fungal decay & termites.',
    },
    {
      src: '/images/redesign/warranty-25yr.png' as string | null,
      badgeText: '25-YR',
      title: '25-Year Paint Finish',
      desc: 'Factory-applied exterior finish built for Midwest weather.',
    },
  ];
}

// Interactive brochure color swatch
const ColorSwatch = ({
  color,
  selected,
  onSelect,
}: {
  color: { name: string; color: string; image?: string };
  selected?: boolean;
  onSelect?: () => void;
}) => (
  <button
    type="button"
    onClick={onSelect}
    className={`flex flex-col items-center gap-2 p-2.5 rounded-[10px] border transition-all duration-150 ${
      selected
        ? 'border-rust bg-sky-mid shadow-sm ring-2 ring-rust/20'
        : 'border-rule bg-white hover:border-navy'
    }`}
  >
    {color.image ? (
      <div className="w-14 h-14 rounded-lg border-2 border-white shadow-sm overflow-hidden">
        <img src={color.image} alt={color.name} className="w-full h-full object-cover" />
      </div>
    ) : (
      <div
        className="w-14 h-14 rounded-lg border border-black/10 shadow-sm"
        style={{ backgroundColor: color.color }}
      />
    )}
    <span className="text-xs font-medium text-navy text-center leading-tight max-w-[96px]">
      {color.name}
    </span>
  </button>
);

// ============================================================================
// Main Component
// ============================================================================

interface ProductPageViewProps {
  content: ProductPageContent;
  config: ProductPageConfig;
}

export function ProductPageView({ content, config }: ProductPageViewProps) {
  const backPath = useBackPath(content.backPath);
  const { getColorsByCategory } = useGlobalColors();
  const [selectedColor, setSelectedColor] = useState<{ name: string; color: string } | null>(null);

  // Extract dynamic content
  const galleryImages = content.galleryImages || extractGalleryImages(content as Record<string, unknown>);
  const features = content.features?.length ? content.features : extractFeatures(content as Record<string, unknown>);
  const uses = content.uses?.length ? content.uses : extractUses(content as Record<string, unknown>);
  
  // Get global colors for each siding category
  // The sidingCategories from content tells us WHICH categories to show
  // But the actual colors come from the global palette
  const getSidingColors = (categoryId: string) => {
    return getColorsByCategory(categoryId);
  };

  return (
    <>
      <div className="min-h-screen">
        <main>
          {/* Hero Section */}
          <ProductHero
            backPath={backPath}
            title={content.title}
            titleHighlight={content.titleHighlight}
            titlePosition={content.titlePosition}
            description={content.description}
            secondaryDescription={content.secondaryDescription}
            subtitle={content.subtitle}
            image={content.heroImage}
            imageAlt={content.heroImageAlt}
            warrantyLabel={BUDGET_PRO_SLUGS.has(config.slug) ? '2-Year Warranty' : '5-Year Warranty'}
            isEditMode={false}
            onUpdateField={() => {}}
            ctaButtons={[
              {
                text: content.heroButton1Text || 'Build Your Own',
                href: content.heroButton1Link || 'https://summitbuildings.shedpro.co/',
                variant: 'hero',
                external: content.heroButton1OpenInNewTab ?? true,
              },
              {
                text: content.heroButton2Text || 'Browse Our Inventory',
                href: content.heroButton2Link || 'https://summitportablebuildings.shedsuite.com/821',
                variant: 'heroOutline',
                external: content.heroButton2OpenInNewTab ?? true,
              },
            ]}
          />

          {/* Gallery Section */}
          {config.showGallerySection && galleryImages.length > 0 && (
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
          {config.showFeaturesSection && (
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="max-w-5xl mx-auto">
                  <div className="text-center mb-10">
                    <p className="eyebrow mb-2">Standard Specifications</p>
                    <h2 className="display-title text-3xl md:text-4xl">
                      {content.featuresHeading}
                      {content.featuresHighlight && (
                        <>
                          {' '}
                          <span className="text-rust">{content.featuresHighlight}</span>
                        </>
                      )}
                    </h2>
                    <div className="rust-rule-centered" />
                    <p className="text-ink-muted max-w-2xl mx-auto">
                      {content.featuresDescription}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="relative">
                      <div className="rounded-[12px] overflow-hidden border-[1.25px] border-navy shadow-md bg-white">
                        <img
                          src={content.featureImage}
                          alt={content.featureImageAlt}
                          className="w-full object-cover"
                        />
                      </div>
                      {content.featureBadge && (
                        <div className="brochure-stamp absolute -bottom-3 -right-2">
                          <span className="font-heading font-extrabold uppercase text-xs tracking-[0.06em] text-navy">
                            {content.featureBadge}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                      <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                        {content.featuresCardTitle || `${config.productName} Features`}
                      </h3>
                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                        {features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-3 text-ink text-[15px]">
                            <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      {content.featureNote && (
                        <div className="mt-5 p-3.5 rounded-md bg-sky-mid border-l-4 border-l-rust text-xs text-ink-muted">
                          {content.featureNote}
                        </div>
                      )}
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
          )}

          {/* Uses & Official Warranties Section */}
          {config.showUsesSection && uses.length > 0 && (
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
                    {uses.map((use, index) => (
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

                  {/* Official Brochure Warranty Strip */}
                  {!WEB_ONLY_SLUGS.has(config.slug) && (() => {
                    const badges = getWarrantyBadgesForSlug(config.slug);
                    return (
                      <div className="mt-14">
                        <div className="flanked-heading mb-8">
                          <span className="font-heading font-black text-base sm:text-lg uppercase tracking-[0.06em] text-navy">
                            Backed By Official Limited Warranties
                          </span>
                        </div>
                        <div className="bg-white rounded-[12px] border-[1.25px] border-navy p-6 sm:p-8 shadow-sm">
                          <div className={`grid gap-6 text-center ${badges.length === 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-xl mx-auto' : 'grid-cols-2 lg:grid-cols-4'}`}>
                            {badges.map((w) => (
                              <div key={w.title} className="flex flex-col items-center">
                                {w.src ? (
                                  <img
                                    src={w.src}
                                    alt={w.title}
                                    loading="lazy"
                                    className="w-24 h-24 object-contain mb-3"
                                  />
                                ) : (
                                  <div className="w-24 h-24 rounded-full border-4 border-navy bg-sky-top flex flex-col items-center justify-center mb-3 shadow-sm">
                                    <span className="font-heading font-black text-2xl text-rust leading-none">
                                      {w.badgeText}
                                    </span>
                                    <span className="font-heading font-extrabold text-[10px] uppercase tracking-wider text-navy mt-1">
                                      Warranty
                                    </span>
                                  </div>
                                )}
                                <h3 className="font-heading font-extrabold uppercase text-sm text-navy mb-1">
                                  {w.title}
                                </h3>
                                <p className="text-xs text-ink-muted leading-snug">
                                  {w.desc}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </section>
          )}

          {/* Color & Siding Options Section */}
          {config.showSidingSection && content.sidingCategories?.length > 0 && (
            <section className="section-padding section-sky">
              <div className="container-custom">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="eyebrow mb-2">Colors &amp; Materials</p>
                    <h2 className="display-title text-3xl md:text-4xl">
                      {content.colorHeading}
                    </h2>
                    <div className="rust-rule mb-0" />
                  </div>
                  {selectedColor && (
                    <div className="inline-flex items-center gap-2.5 bg-white border border-navy rounded-full px-4 py-2 shadow-sm">
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: selectedColor.color }}
                      />
                      <span className="text-xs font-heading font-extrabold uppercase tracking-wide text-navy">
                        Selected: {selectedColor.name}
                      </span>
                    </div>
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
                        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-sky-mid/50">
                          <span className="font-heading text-base sm:text-lg font-extrabold text-navy uppercase tracking-[0.04em]">
                            {category.title}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3 pt-4">
                            {getSidingColors(category.id).map((color) => (
                              <ColorSwatch
                                key={color.id}
                                color={color}
                                selected={selectedColor?.name === color.name}
                                onSelect={() => setSelectedColor({ name: color.name, color: color.color })}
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
          {config.showUpgradesSection && content.showUpgradesSection && content.upgradeCategories?.length > 0 && (
            <section className="section-padding bg-white">
              <div className="container-custom">
                <div className="mb-10">
                  <p className="eyebrow mb-2">Customize Your Building</p>
                  <h2 className="display-title text-3xl md:text-4xl">
                    {content.upgradeHeading || 'Available Upgrades'}
                  </h2>
                  <div className="rust-rule mb-0" />
                </div>

                {!WEB_ONLY_SLUGS.has(config.slug) && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {BROCHURE_PHOTO_ADDONS.map((addon) => (
                      <div
                        key={addon.src}
                        className="bg-white rounded-[10px] overflow-hidden border-[1.25px] border-navy shadow-sm"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={addon.src}
                            alt={addon.alt}
                            loading="lazy"
                            className="w-full h-full object-cover"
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
                )}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {content.upgradeCategories.map((category) => {
                    const lineArt = !WEB_ONLY_SLUGS.has(config.slug)
                      ? UPGRADE_CATEGORY_LINEART[category.id]
                      : undefined;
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
                              className="h-24 w-auto object-contain"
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

          {/* Important Notes Section */}
          {content.showImportantNote && content.importantNote && (
            <section className="py-8 section-paper border-t border-rule">
              <div className="container-custom">
                <div className="max-w-3xl mx-auto p-4 rounded-md bg-sky-mid border-l-4 border-l-rust text-center">
                  <p className="text-sm text-ink-muted">{content.importantNote}</p>
                </div>
              </div>
            </section>
          )}

          {/* CTA Section (Brochure Navy Band) */}
          <section className="section-padding bg-navy border-y-4 border-rust text-white relative overflow-hidden">
            <div className="pointer-events-none absolute bottom-0 right-6 text-white opacity-[0.08]">
              <MountainSilhouetteSVG className="w-[340px] h-[82px]" />
            </div>
            <div className="container-custom text-center relative z-10">
              <p className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2">
                Get Started Today
              </p>
              <h2 className="font-heading font-black uppercase tracking-[-0.015em] text-3xl md:text-4xl text-white mb-4">
                {content.ctaHeading}
              </h2>
              <div className="rust-rule-centered" />
              <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto">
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
        </main>
      </div>
    </>
  );
}

export default ProductPageView;
