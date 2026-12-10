"use client";

/**
 * AnimalSheltersEditable - Animal Shelters Admin Component
 * ADMIN ONLY - Lazy-loaded for authenticated admins
 * SPECIAL LAYOUT - Has 3 sub-products (Animal Shelter, Dog Kennel, Chicken Coop)
 */

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ProductHero from '@/components/ProductHero';
import { MountainSilhouetteSVG } from '@/components/MountainBand';

// Admin imports
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import InlineEditableImage from '@/components/admin/InlineEditableImage';

import { AnimalSheltersContent } from '@/data/defaults/animalSheltersDefaults';
import { SimpleColorSwatch } from '@/components/ui/GlobalColorSwatch';

interface AnimalSheltersEditableProps {
  initialContent: AnimalSheltersContent;
}

export default function AnimalSheltersEditable({ initialContent }: AnimalSheltersEditableProps) {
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
    <EditablePageWrapper<AnimalSheltersContent>
      slug="animal-shelters"
      defaultContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => (
          <div className="bg-white">
              {/* Hero Section */}
              <div className="relative">
                <ProductHero
                  backPath={content.backPath}
                  title={content.title || 'ANIMAL'}
                  titleHighlight={content.titleHighlight || 'SHELTERS'}
                  description={content.description}
                  subtitle={content.subtitle}
                  image={content.heroImage}
                  imageAlt={content.heroImageAlt}
                  isEditMode={isEditMode}
                  onUpdateField={(field, value) => updateField(field as keyof AnimalSheltersContent, value as string)}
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
                          text={content.heroButton1Text || 'Design Your Shelter'}
                          href={content.heroButton1Link || 'https://summitbuildings.shedpro.co/'}
                          isExternal={content.heroButton1OpenInNewTab ?? true}
                          onTextChange={(val) => updateField('heroButton1Text', val)}
                          onHrefChange={(val) => updateField('heroButton1Link', val)}
                          onExternalChange={(val) => updateField('heroButton1OpenInNewTab', val)}
                          isEditMode={isEditMode}
                        >
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            {content.heroButton1Text || 'Design Your Shelter'}
                          </Button>
                        </InlineEditableButton>
                        <InlineEditableButton
                          text={content.heroButton2Text || 'Browse Inventory'}
                          href={content.heroButton2Link || 'https://summitportablebuildings.shedsuite.com/821'}
                          isExternal={content.heroButton2OpenInNewTab ?? false}
                          onTextChange={(val) => updateField('heroButton2Text', val)}
                          onHrefChange={(val) => updateField('heroButton2Link', val)}
                          onExternalChange={(val) => updateField('heroButton2OpenInNewTab', val)}
                          isEditMode={isEditMode}
                        >
                          <Button variant="outline" size="sm" className="w-full justify-start">
                            {content.heroButton2Text || 'Browse Inventory'}
                          </Button>
                        </InlineEditableButton>
                      </div>
                    </div>
                  </div>
                )}
              </div>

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
              {content.shelters.map((shelter, index) => {
                const updateShelter = (field: keyof typeof shelter, value: unknown) => {
                  const updatedShelters = [...content.shelters];
                  updatedShelters[index] = { ...updatedShelters[index], [field]: value };
                  updateField('shelters', updatedShelters as unknown as string);
                };

                const updateShelterFeature = (featureIndex: number, value: string) => {
                  const updatedFeatures = [...shelter.features];
                  updatedFeatures[featureIndex] = value;
                  updateShelter('features', updatedFeatures);
                };

                return (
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
                              <InlineEditable
                                value={shelter.tagline}
                                fieldName={`shelter${index}Tagline`}
                                onChange={(val) => updateShelter('tagline', val)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </p>
                            <h2 className="display-title text-3xl md:text-4xl">
                              <InlineEditable
                                value={shelter.name}
                                fieldName={`shelter${index}Name`}
                                onChange={(val) => updateShelter('name', val)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </h2>
                            <div className="rust-rule" />
                            <p className="text-ink-muted mb-6 leading-relaxed">
                              <InlineEditable
                                value={shelter.description}
                                fieldName={`shelter${index}Description`}
                                type="textarea"
                                onChange={(val) => updateShelter('description', val)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </p>

                            <div className="bg-white rounded-[12px] p-7 sm:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md mb-6">
                              <h3 className="font-heading font-black uppercase tracking-[0.03em] text-xl text-navy mb-5 pb-3 border-b border-rule">
                                Standard Features
                              </h3>
                              <div className="space-y-3">
                                {shelter.features.map((feature, featureIdx) => (
                                  <div key={featureIdx} className="flex items-start gap-3 text-ink text-[15px]">
                                    <span className="w-5 h-5 rounded-full bg-rust/10 text-rust flex items-center justify-center shrink-0 mt-0.5">
                                      <Check className="w-3.5 h-3.5" />
                                    </span>
                                    <span>
                                      <InlineEditable
                                        value={feature}
                                        fieldName={`shelter${index}Feature${featureIdx}`}
                                        onChange={(val) => updateShelterFeature(featureIdx, val)}
                                        isEditMode={isEditMode}
                                        as="span"
                                      />
                                    </span>
                                  </div>
                                ))}
                              </div>
                              {(shelter.note !== undefined || isEditMode) && (
                                <div className="mt-5 p-3.5 rounded-md bg-sky-mid border-l-4 border-l-rust text-xs sm:text-sm text-ink-muted">
                                  <InlineEditable
                                    value={shelter.note || ''}
                                    fieldName={`shelter${index}Note`}
                                    type="textarea"
                                    onChange={(val) => updateShelter('note', val)}
                                    isEditMode={isEditMode}
                                    as="span"
                                  />
                                </div>
                              )}
                            </div>

                            <InlineEditableButton
                              text={shelter.buttonText}
                              href={shelter.buttonLink}
                              isExternal={shelter.buttonOpenInNewTab}
                              onTextChange={(val) => updateShelter('buttonText', val)}
                              onHrefChange={(val) => updateShelter('buttonLink', val)}
                              onExternalChange={(val) => updateShelter('buttonOpenInNewTab', val)}
                              isEditMode={isEditMode}
                            >
                              <a
                                href={shelter.buttonLink}
                                target={shelter.buttonOpenInNewTab ? '_blank' : undefined}
                                rel={shelter.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                                className="btn-brochure-rust"
                              >
                                {shelter.buttonText}
                                <ArrowRight className="w-4 h-4" />
                              </a>
                            </InlineEditableButton>
                          </div>

                          <div className={`grid grid-cols-2 gap-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                            <div>
                              <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                                <InlineEditableImage
                                  src={shelter.image1}
                                  alt={shelter.image1Alt}
                                  onImageChange={(url) => updateShelter('image1', url)}
                                  isEditMode={isEditMode}
                                  className="w-full h-full object-contain object-center"
                                />
                              </div>
                              {isEditMode && (
                                <div className="mt-2">
                                  <InlineEditable
                                    value={shelter.image1Alt}
                                    fieldName={`shelter${index}Image1Alt`}
                                    onChange={(val) => updateShelter('image1Alt', val)}
                                    isEditMode={isEditMode}
                                    as="span"
                                    className="text-xs text-ink-muted"
                                  />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
                                <InlineEditableImage
                                  src={shelter.image2}
                                  alt={shelter.image2Alt}
                                  onImageChange={(url) => updateShelter('image2', url)}
                                  isEditMode={isEditMode}
                                  className="w-full h-full object-contain object-center"
                                />
                              </div>
                              {isEditMode && (
                                <div className="mt-2">
                                  <InlineEditable
                                    value={shelter.image2Alt}
                                    fieldName={`shelter${index}Image2Alt`}
                                    onChange={(val) => updateShelter('image2Alt', val)}
                                    isEditMode={isEditMode}
                                    as="span"
                                    className="text-xs text-ink-muted"
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                );
              })}

              {/* Color & Material Options */}
              {content.sidingCategories.length > 0 && (
                <section className="section-padding section-sky border-y border-rule">
                  <div className="container-custom">
                    <div className="flex items-start justify-between gap-4 mb-8">
                      <div>
                        <p className="eyebrow mb-2">Finish &amp; Color Palette</p>
                        <h2 className="display-title text-3xl md:text-4xl">
                          <InlineEditable
                            value={content.colorHeading || 'COLOR AND MATERIAL OPTIONS'}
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
                          Siding colors edited via database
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
                      value={content.ctaHeading || 'Ready to House Your Animals?'}
                      fieldName="ctaHeading"
                      onChange={(val) => updateField('ctaHeading', val)}
                      isEditMode={isEditMode}
                      as="span"
                    />
                  </h2>
                  <div className="rust-rule-centered" />
                  <p className="text-white/85 text-lg mb-8 leading-relaxed">
                    <InlineEditable
                      value={content.ctaDescription || 'Design your perfect animal shelter today or call us to discuss your needs.'}
                      fieldName="ctaDescription"
                      type="textarea"
                      onChange={(val) => updateField('ctaDescription', val)}
                      isEditMode={isEditMode}
                      as="span"
                    />
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <InlineEditableButton
                      text={content.ctaPrimaryButton || 'Design Your Shelter'}
                      href={content.ctaPrimaryButtonLink || 'https://summitbuildings.shedpro.co/'}
                      isExternal={content.ctaPrimaryButtonOpenInNewTab ?? true}
                      onTextChange={(val) => updateField('ctaPrimaryButton', val)}
                      onHrefChange={(val) => updateField('ctaPrimaryButtonLink', val)}
                      onExternalChange={(val) => updateField('ctaPrimaryButtonOpenInNewTab', val)}
                      isEditMode={isEditMode}
                    >
                      <a
                        href={content.ctaPrimaryButtonLink || 'https://summitbuildings.shedpro.co/'}
                        target={content.ctaPrimaryButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.ctaPrimaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust px-8 py-4"
                      >
                        {content.ctaPrimaryButton || 'Design Your Shelter'}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={content.ctaSecondaryButton || 'Call 573-747-4700'}
                      href={content.ctaSecondaryButtonLink || 'tel:5737474700'}
                      isExternal={content.ctaSecondaryButtonOpenInNewTab ?? false}
                      onTextChange={(val) => updateField('ctaSecondaryButton', val)}
                      onHrefChange={(val) => updateField('ctaSecondaryButtonLink', val)}
                      onExternalChange={(val) => updateField('ctaSecondaryButtonOpenInNewTab', val)}
                      isEditMode={isEditMode}
                    >
                      <a
                        href={content.ctaSecondaryButtonLink || 'tel:5737474700'}
                        target={content.ctaSecondaryButtonOpenInNewTab ? '_blank' : undefined}
                        rel={content.ctaSecondaryButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline-white px-8 py-4"
                      >
                        {content.ctaSecondaryButton || 'Call 573-747-4700'}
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
