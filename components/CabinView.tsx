"use client";

/**
 * CabinView - Summit Cabin View Component
 * Pure presentation component - NO admin code
 * INDIVIDUAL TREATMENT for Cabin page
 */

import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GallerySection from '@/components/GallerySection';
import ProductHero from '@/components/ProductHero';
import { useBackPath } from '@/hooks/useBackPath';
import { CabinContent } from '@/data/defaults/cabinDefaults';
import {
  BROCHURE_PHOTO_ADDONS,
  UPGRADE_CATEGORY_LINEART,
} from '@/data/brochureVisuals';
import { useGlobalColors } from '@/hooks/useGlobalColors';

const ColorSwatch = ({ color }: { color: { name: string; color: string; image?: string } }) => (
  <div className="flex flex-col items-center gap-2">
    {color.image ? (
      <div className="w-16 h-16 rounded-full border-4 border-card shadow-md overflow-hidden">
        <img src={color.image} alt={color.name} className="w-full h-full object-cover" />
      </div>
    ) : (
      <div
        className="w-16 h-16 rounded-full border-4 border-card shadow-md"
        style={{ backgroundColor: color.color }}
      />
    )}
    <span className="text-xs text-muted-foreground text-center leading-tight max-w-[70px]">
      {color.name}
    </span>
  </div>
);

interface CabinViewProps {
  content: CabinContent;
}

export function CabinView({ content }: CabinViewProps) {
  const backPath = useBackPath(content.backPath);
  const { getColorsByCategory } = useGlobalColors();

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
            secondaryDescription={content.secondaryDescription}
            subtitle={content.subtitle}
            image={content.heroImage}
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
          {content.galleryImages.length > 0 && (
            <section className="section-padding bg-background">
              <div className="container-custom">
                <GallerySection images={content.galleryImages} />
              </div>
            </section>
          )}

          {/* Features Section */}
          <section className="section-padding bg-muted/30">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
                  {content.featuresHeading}
                </h2>
                <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                  {content.featuresDescription}
                </p>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="relative">
                    <img
                      src={content.featuresImage}
                      alt={content.featuresImageAlt}
                      className="rounded-xl shadow-lg w-full"
                    />
                    <div className="absolute -bottom-3 -right-3 bg-secondary text-primary-foreground px-4 py-2 rounded-lg font-heading text-sm">
                      {content.featuresBadge}
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-8 border border-border shadow-lg">
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-6">
                      {content.featuresCardTitle}
                    </h3>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {content.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 text-foreground">
                          <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <a
                        href={content.designButtonLink}
                        target={content.designButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.designButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                      >
                        <Button variant="hero" className="w-full">
                          {content.designButtonText}
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Uses Section */}
          <section className="section-padding bg-background">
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
                {content.usesNote && (
                  <p className="text-center text-muted-foreground mt-8 text-sm">
                    {content.usesNote}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Color & Siding Options Section */}
          {content.sidingCategories.length > 0 && (
            <section className="section-padding bg-muted/30">
              <div className="container-custom">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-secondary mb-8">
                  {content.colorHeading}
                </h2>

                <div className="bg-card rounded-lg border border-border overflow-hidden">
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
                            ? 'border-b border-border'
                            : 'border-none'
                        }
                      >
                        <AccordionTrigger className="px-6 py-4 hover:no-underline">
                          <span className="font-heading text-lg font-bold text-secondary uppercase">
                            {category.title}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <div className="flex flex-wrap gap-6 pt-4">
                            {getColorsByCategory(category.id).map((color) => (
                              <ColorSwatch key={color.id} color={color} />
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
            <section className="section-padding bg-background">
              <div className="container-custom">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
                  {content.upgradesHeading}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {BROCHURE_PHOTO_ADDONS.map((addon) => (
                    <div
                      key={addon.src}
                      className="bg-card rounded-xl overflow-hidden border border-border/50"
                    >
                      <img
                        src={addon.src}
                        alt={addon.alt}
                        loading="lazy"
                        className="w-full h-36 object-cover"
                      />
                      <div className="p-3">
                        <p className="font-heading text-sm font-bold text-foreground">
                          {addon.label}
                        </p>
                        {addon.sublabel && (
                          <p className="text-xs text-muted-foreground mt-0.5">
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
                        className="bg-card rounded-xl p-6 border border-border/50"
                      >
                        {lineArt && (
                          <div className="mb-4 rounded-lg bg-white/95 p-3 border border-border/40 flex items-center justify-center">
                            <img
                              src={lineArt.src}
                              alt={lineArt.alt}
                              loading="lazy"
                              className="h-24 w-auto object-contain"
                            />
                          </div>
                        )}
                        <h3 className="font-heading text-lg font-bold text-foreground mb-4">
                          {category.category}
                        </h3>
                        <ul className="space-y-2">
                          {category.items.map((item, index) => (
                            <li
                              key={index}
                              className="text-sm text-muted-foreground flex items-start gap-2"
                            >
                              <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                              {item}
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
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={content.ctaPrimaryButtonLink}
                  target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                  rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                >
                  <Button
                    variant="heroOutline"
                    size="xl"
                    className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90"
                  >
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

export default CabinView;
