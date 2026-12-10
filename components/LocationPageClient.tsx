"use client";

/**
 * Location Page Client - Reusable for all location landing pages
 * Full inline CMS editing support matching homepage brochure design system.
 */

import React from 'react';
import Link from "next/link";
import { ArrowRight, Truck, CreditCard, Shield, Package, Home, Hammer, Heart, Monitor, Car, TrendingUp, Lock, Clock, Phone, MapPin, Check } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { cloudinaryImages, getMobileHeroImage, IMAGES } from '@/lib/cloudinary';
import { getCatalogTileImage } from '@/lib/catalogImages';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableLink from '@/components/admin/InlineEditableLink';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { LocationCityText } from '@/components/LocationCityText';
import { farmingtonDefaults, LocationContent } from '@/data/defaults/locationDefaults';
import { resolveFarmingtonHeroHeading } from '@/lib/seo-overrides';

// Icon mapping for CMS content
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'truck': Truck,
  'credit-card': CreditCard,
  'shield': Shield,
  'package': Package,
  'home': Home,
  'hammer': Hammer,
  'heart': Heart,
  'monitor': Monitor,
  'car': Car,
  'trending-up': TrendingUp,
  'lock': Lock,
  'clock': Clock,
};

const getIcon = (iconName: string, fallback: React.ComponentType<{ className?: string }> = Package) => {
  return iconMap[iconName] || fallback;
};

const howItWorksIcons = [Monitor, Hammer, Truck];

interface LocationPageClientProps {
  slug: string;
  defaults: LocationContent;
}

export default function LocationPageClient({ slug, defaults }: LocationPageClientProps) {
  return (
    <EditablePageWrapper<LocationContent>
      slug={slug}
      defaultContent={defaults}
    >
      {({ content: c, isEditMode, updateField }) => (
        <div className="bg-white text-ink">
          {/* HERO SECTION */}
          <section className="hero-daylight relative overflow-hidden border-b border-rule py-10 lg:py-14">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-center">
                {/* Left: Editorial Copy & CTAs */}
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable
                      value={c.heroTagline}
                      fieldName="heroTagline"
                      onChange={(v) => updateField('heroTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>

                  <InlineEditable
                    value={
                      slug === 'farmington-mo' && !isEditMode
                        ? resolveFarmingtonHeroHeading(c.heroHeading, farmingtonDefaults.heroHeading)
                        : c.heroHeading
                    }
                    fieldName="heroHeading"
                    onChange={(v) => updateField('heroHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-[2.25rem] sm:text-[2.85rem] lg:text-[3.4rem] leading-[1.03] mb-2"
                    as="h1"
                  />

                  <div className="rust-rule" />

                  <InlineEditable
                    value={c.heroSubheading}
                    fieldName="heroSubheading"
                    type="textarea"
                    onChange={(v) => updateField('heroSubheading', v)}
                    isEditMode={isEditMode}
                    className="text-lg sm:text-xl text-ink font-medium leading-relaxed mb-3 max-w-xl"
                    as="p"
                  />

                  <InlineEditable
                    value={c.heroCtaDescription}
                    fieldName="heroCtaDescription"
                    onChange={(v) => updateField('heroCtaDescription', v)}
                    isEditMode={isEditMode}
                    className="text-base text-ink-muted leading-relaxed mb-7 max-w-xl"
                    as="p"
                  />

                  <div className="flex flex-col sm:flex-row gap-3.5 mb-6">
                    <InlineEditableButton
                      text={c.heroButton1Text}
                      href={c.heroButton1Link}
                      onTextChange={(v) => updateField('heroButton1Text', v)}
                      onHrefChange={(v) => updateField('heroButton1Link', v)}
                      isEditMode={isEditMode}
                      isExternal={c.heroButton1OpenInNewTab}
                      onExternalChange={(v) => updateField('heroButton1OpenInNewTab', v)}
                    >
                      <a
                        href={c.heroButton1Link}
                        target={c.heroButton1OpenInNewTab ? '_blank' : undefined}
                        rel={c.heroButton1OpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-rust"
                      >
                        {c.heroButton1Text}
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </InlineEditableButton>
                    <InlineEditableButton
                      text={c.heroButton2Text}
                      href={c.heroButton2Link}
                      onTextChange={(v) => updateField('heroButton2Text', v)}
                      onHrefChange={(v) => updateField('heroButton2Link', v)}
                      isEditMode={isEditMode}
                      isExternal={c.heroButton2OpenInNewTab}
                      onExternalChange={(v) => updateField('heroButton2OpenInNewTab', v)}
                    >
                      <a
                        href={c.heroButton2Link}
                        target={c.heroButton2OpenInNewTab ? '_blank' : undefined}
                        rel={c.heroButton2OpenInNewTab ? 'noopener noreferrer' : undefined}
                        className="btn-brochure-outline"
                      >
                        {c.heroButton2Text}
                      </a>
                    </InlineEditableButton>
                  </div>

                  <InlineEditable
                    value={c.heroServiceText}
                    fieldName="heroServiceText"
                    onChange={(v) => updateField('heroServiceText', v)}
                    isEditMode={isEditMode}
                    className="font-heading font-bold text-xs tracking-[0.1em] uppercase text-ink-muted mb-5"
                    as="p"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {c.heroBadges.map((badge, index) => {
                      const BadgeIcon = getIcon(badge.icon, Truck);
                      return (
                        <div key={index} className="hero-badge-pill">
                          <BadgeIcon className="w-4 h-4 text-rust shrink-0" />
                          <InlineEditable
                            value={badge.label}
                            fieldName={`Hero badge ${index + 1}`}
                            onChange={(v) => {
                              const updated = [...c.heroBadges];
                              updated[index] = { ...updated[index], label: v };
                              updateField('heroBadges', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            className="text-xs font-semibold text-navy leading-tight"
                            as="span"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Framed Brochure Hero Photo */}
                <div className="relative">
                  <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-lg">
                    <picture className="block w-full h-full">
                      <source media="(max-width: 768px)" srcSet={getMobileHeroImage(IMAGES.heroShed)} />
                      <img
                        src={cloudinaryImages.heroShed}
                        alt="Summit Portable Buildings storage shed"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                        width={1600}
                        height={900}
                        className="w-full h-full object-contain object-center"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SERVICE AREA SECTION */}
          <section className="section-padding section-navy border-t-[3px] border-t-rust">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.serviceAreaTagline}
                  fieldName="serviceAreaTagline"
                  onChange={(v) => updateField('serviceAreaTagline', v)}
                  isEditMode={isEditMode}
                  className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.serviceAreaHeading}
                  fieldName="serviceAreaHeading"
                  onChange={(v) => updateField('serviceAreaHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem] text-white"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.serviceAreaSubheading}
                  fieldName="serviceAreaSubheading"
                  type="textarea"
                  onChange={(v) => updateField('serviceAreaSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-white/80 max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
                <div>
                  <InlineEditable
                    value={c.serviceAreaDescription}
                    fieldName="serviceAreaDescription"
                    type="textarea"
                    onChange={(v) => updateField('serviceAreaDescription', v)}
                    isEditMode={isEditMode}
                    className="text-white/80 leading-relaxed mb-8 text-lg"
                    as="p"
                  />
                  <div className="inline-flex items-center gap-3 bg-white/[0.06] border border-white/15 border-l-[3px] border-l-rust rounded-md px-4 py-3 mb-4">
                    <MapPin className="w-5 h-5 text-[#F07B5B] flex-shrink-0" />
                    <InlineEditable
                      value={`Free delivery within ${c.serviceAreaRadius}`}
                      fieldName="serviceAreaRadius"
                      onChange={(v) => updateField('serviceAreaRadius', v.replace('Free delivery within ', ''))}
                      isEditMode={isEditMode}
                      className="text-white font-semibold"
                      as="span"
                    />
                  </div>
                  <InlineEditable
                    value={c.serviceAreaNote}
                    fieldName="serviceAreaNote"
                    onChange={(v) => updateField('serviceAreaNote', v)}
                    isEditMode={isEditMode}
                    className="text-white/65 text-sm italic"
                    as="p"
                  />
                </div>
                <div className="bg-white/[0.055] border border-white/10 border-t-[3px] border-t-rust rounded-[12px] p-7 sm:p-8">
                  <h3 className="font-heading text-xl font-black uppercase tracking-[0.04em] text-white mb-5 text-center">
                    Cities We Serve
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {c.serviceAreaCities.map((city, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#F07B5B] flex-shrink-0" />
                        <LocationCityText
                          city={city}
                          fieldName={`Service area city ${index + 1}`}
                          onChange={(v) => {
                            const updated = [...c.serviceAreaCities];
                            updated[index] = v;
                            updateField('serviceAreaCities', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          currentSlug={slug}
                          className="text-white/85 text-sm"
                          linkClassName="text-white hover:text-[#F07B5B] text-sm underline-offset-4 hover:underline transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* GUIDE SECTION */}
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                    <InlineEditable
                      value={c.guideTagline}
                      fieldName="guideTagline"
                      onChange={(v) => updateField('guideTagline', v)}
                      isEditMode={isEditMode}
                      className="eyebrow"
                      as="p"
                    />
                  </div>
                  <InlineEditable
                    value={c.guideHeading}
                    fieldName="guideHeading"
                    onChange={(v) => updateField('guideHeading', v)}
                    isEditMode={isEditMode}
                    className="display-title text-3xl md:text-4xl lg:text-[2.6rem]"
                    as="h2"
                  />
                  <div className="rust-rule" />
                  <InlineEditable
                    value={c.guideParagraph1}
                    fieldName="guideParagraph1"
                    onChange={(v) => updateField('guideParagraph1', v)}
                    isEditMode={isEditMode}
                    className="text-lg text-ink font-medium leading-relaxed mb-4"
                    as="p"
                  />
                  <InlineEditable
                    value={c.guideParagraph2}
                    fieldName="guideParagraph2"
                    type="textarea"
                    onChange={(v) => updateField('guideParagraph2', v)}
                    isEditMode={isEditMode}
                    className="text-ink-muted leading-relaxed mb-4"
                    as="p"
                  />
                  <InlineEditable
                    value={c.guideParagraph3}
                    fieldName="guideParagraph3"
                    type="textarea"
                    onChange={(v) => updateField('guideParagraph3', v)}
                    isEditMode={isEditMode}
                    className="text-ink-muted leading-relaxed mb-8"
                    as="p"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {c.guideStats.map((stat, index) => (
                      <div key={index} className="bg-paper border border-rule border-t-[3px] border-t-rust rounded-[10px] p-4 text-center">
                        <InlineEditable
                          value={stat.value}
                          fieldName={`Stat ${index + 1} value`}
                          onChange={(v) => {
                            const updated = [...c.guideStats];
                            updated[index] = { ...updated[index], value: v };
                            updateField('guideStats', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-2xl md:text-3xl font-heading text-navy font-black"
                          as="p"
                        />
                        <InlineEditable
                          value={stat.label}
                          fieldName={`Stat ${index + 1} label`}
                          onChange={(v) => {
                            const updated = [...c.guideStats];
                            updated[index] = { ...updated[index], label: v };
                            updateField('guideStats', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-xs text-ink-muted font-semibold mt-1"
                          as="p"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {c.guideCredentials.map((cred, index) => {
                    const CredIcon = getIcon(cred.icon, Home);
                    return (
                      <div key={index} className="bg-white rounded-[12px] p-6 border border-rule border-t-[3px] border-t-rust shadow-sm text-center">
                        <div className="w-12 h-12 mx-auto mb-4 bg-sky-top border border-navy/15 rounded-lg flex items-center justify-center">
                          <CredIcon className="w-6 h-6 text-navy" />
                        </div>
                        <InlineEditable
                          value={cred.label}
                          fieldName={`Credential ${index + 1} label`}
                          onChange={(v) => {
                            const updated = [...c.guideCredentials];
                            updated[index] = { ...updated[index], label: v };
                            updateField('guideCredentials', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="font-heading text-navy font-extrabold uppercase tracking-tight mb-1"
                          as="h3"
                        />
                        <InlineEditable
                          value={cred.sublabel}
                          fieldName={`Credential ${index + 1} sublabel`}
                          onChange={(v) => {
                            const updated = [...c.guideCredentials];
                            updated[index] = { ...updated[index], sublabel: v };
                            updateField('guideCredentials', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-sm text-ink-muted"
                          as="p"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS SECTION */}
          <section id="how-it-works" className="section-padding section-paper border-y border-rule scroll-mt-24">
            <div className="container-custom">
              <div className="text-center mb-14 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.howItWorksTagline}
                  fieldName="howItWorksTagline"
                  onChange={(v) => updateField('howItWorksTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.howItWorksHeading}
                  fieldName="howItWorksHeading"
                  onChange={(v) => updateField('howItWorksHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.howItWorksSubheading}
                  fieldName="howItWorksSubheading"
                  onChange={(v) => updateField('howItWorksSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-lg text-ink-muted max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 mb-12">
                {c.howItWorksSteps.map((step, index) => {
                  const Icon = howItWorksIcons[index] || Monitor;
                  return (
                    <div key={index} className="relative bg-white rounded-[12px] p-7 border border-rule border-t-[3px] border-t-rust shadow-sm text-center h-full">
                      <div className="inline-flex items-center justify-center w-9 h-9 bg-navy text-white rounded-md font-heading font-black text-sm mb-5">
                        0{index + 1}
                      </div>
                      <div className="w-16 h-16 mx-auto mb-5 bg-sky-top border border-navy/15 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-navy" />
                      </div>
                      <InlineEditable
                        value={step.title}
                        fieldName={`Step ${index + 1} title`}
                        onChange={(v) => {
                          const updated = [...c.howItWorksSteps];
                          updated[index] = { ...updated[index], title: v };
                          updateField('howItWorksSteps', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="font-heading text-xl font-extrabold uppercase text-navy mb-3"
                        as="h3"
                      />
                      <InlineEditable
                        value={step.description}
                        fieldName={`Step ${index + 1} description`}
                        type="textarea"
                        onChange={(v) => {
                          const updated = [...c.howItWorksSteps];
                          updated[index] = { ...updated[index], description: v };
                          updateField('howItWorksSteps', updated as unknown as string);
                        }}
                        isEditMode={isEditMode}
                        className="text-ink-muted leading-relaxed text-sm"
                        as="p"
                      />
                    </div>
                  );
                })}
              </div>
              <div className="text-center">
                <InlineEditableButton
                  text={c.howItWorksButtonText}
                  href={c.howItWorksButtonLink}
                  onTextChange={(v) => updateField('howItWorksButtonText', v)}
                  onHrefChange={(v) => updateField('howItWorksButtonLink', v)}
                  isEditMode={isEditMode}
                  isExternal={c.howItWorksButtonOpenInNewTab}
                  onExternalChange={(v) => updateField('howItWorksButtonOpenInNewTab', v)}
                >
                  <a
                    href={c.howItWorksButtonLink}
                    target={c.howItWorksButtonOpenInNewTab ? '_blank' : undefined}
                    rel={c.howItWorksButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust"
                  >
                    {c.howItWorksButtonText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
              </div>
            </div>
          </section>

          {/* PRODUCTS SECTION */}
          <section id="products" className="section-padding bg-white scroll-mt-24">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-14">
                <InlineEditable
                  value={c.productsTagline}
                  fieldName="productsTagline"
                  onChange={(v) => updateField('productsTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.productsHeading}
                  fieldName="productsHeading"
                  onChange={(v) => updateField('productsHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.productsSubheading}
                  fieldName="productsSubheading"
                  onChange={(v) => updateField('productsSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-lg"
                  as="p"
                />
              </div>
              <div className="bg-white rounded-[12px] border-[1.25px] border-navy shadow-md overflow-hidden">
                <div className="bg-navy px-6 py-4 border-b-[3px] border-b-rust text-white">
                  <InlineEditable
                    value={c.productsSectionTitle}
                    fieldName="productsSectionTitle"
                    onChange={(v) => updateField('productsSectionTitle', v)}
                    isEditMode={isEditMode}
                    className="text-xl md:text-2xl font-heading font-black text-white text-center uppercase tracking-[0.04em]"
                    as="h3"
                  />
                </div>
                <div className="p-6 md:p-10">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
                    {c.productsStyles.map((style, index) => (
                      <div key={style.id} className="text-center group">
                        <Link
                          href={style.link}
                          target={style.openInNewTab ? '_blank' : undefined}
                          rel={style.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="block"
                          tabIndex={isEditMode ? -1 : 0}
                          aria-hidden={isEditMode}
                          onClick={isEditMode ? (e) => e.preventDefault() : undefined}
                        >
                          <div className="aspect-[4/3] mb-3.5 overflow-hidden rounded-[8px] border-[1.25px] border-navy bg-sky-top shadow-sm">
                            <InlineEditableImage
                              src={getCatalogTileImage({ link: style.link, name: style.name }, style.image)}
                              alt={`${style.name} storage building style - Summit Portable Buildings`}
                              onImageChange={(url) => {
                                const updated = [...c.productsStyles];
                                updated[index] = { ...updated[index], image: url };
                                updateField('productsStyles', updated as unknown as string);
                              }}
                              isEditMode={isEditMode}
                              imageClassName="w-full h-full transition-transform duration-300 group-hover:scale-105 object-contain object-center"
                            />
                          </div>
                        </Link>
                        {isEditMode ? (
                          <InlineEditableLink
                            text={style.name}
                            href={style.link}
                            onTextChange={(text) => {
                              const updated = [...c.productsStyles];
                              updated[index] = { ...updated[index], name: text };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            onHrefChange={(href) => {
                              const updated = [...c.productsStyles];
                              updated[index] = { ...updated[index], link: href };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                            isEditMode={isEditMode}
                            isExternal={style.openInNewTab}
                            onExternalChange={(ext) => {
                              const updated = [...c.productsStyles];
                              updated[index] = { ...updated[index], openInNewTab: ext };
                              updateField('productsStyles', updated as unknown as string);
                            }}
                          />
                        ) : (
                          <Link href={style.link} className="block">
                            <h3 className="font-heading font-extrabold uppercase text-sm text-navy group-hover:text-rust transition-colors">
                              {style.name}
                            </h3>
                          </Link>
                        )}
                        <InlineEditable
                          value={style.subtitle}
                          fieldName={`Product ${index + 1} subtitle`}
                          onChange={(v) => {
                            const updated = [...c.productsStyles];
                            updated[index] = { ...updated[index], subtitle: v };
                            updateField('productsStyles', updated as unknown as string);
                          }}
                          isEditMode={isEditMode}
                          className="text-xs text-ink-muted mt-1"
                          as="p"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA BANNER SECTION */}
          <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust relative overflow-hidden">
            <div className="container-custom text-center max-w-4xl mx-auto">
              <InlineEditable
                value={c.ctaBannerBadge}
                fieldName="ctaBannerBadge"
                onChange={(v) => updateField('ctaBannerBadge', v)}
                isEditMode={isEditMode}
                className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B] mb-2 block"
                as="span"
              />
              <InlineEditable
                value={c.ctaBannerHeading}
                fieldName="ctaBannerHeading"
                onChange={(v) => updateField('ctaBannerHeading', v)}
                isEditMode={isEditMode}
                className="display-title text-3xl md:text-4xl lg:text-[2.75rem] text-white"
                as="h2"
              />
              <div className="rust-rule-centered" />
              <InlineEditable
                value={c.ctaBannerDescription1}
                fieldName="ctaBannerDescription1"
                type="textarea"
                onChange={(v) => updateField('ctaBannerDescription1', v)}
                isEditMode={isEditMode}
                className="text-lg text-white/80 mb-4 max-w-3xl mx-auto leading-relaxed"
                as="p"
              />
              <InlineEditable
                value={c.ctaBannerDescription2}
                fieldName="ctaBannerDescription2"
                type="textarea"
                onChange={(v) => updateField('ctaBannerDescription2', v)}
                isEditMode={isEditMode}
                className="text-base text-white/75 mb-9 max-w-3xl mx-auto leading-relaxed"
                as="p"
              />
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <InlineEditableButton
                  text={c.ctaBannerButton}
                  href={c.ctaBannerButtonLink}
                  onTextChange={(v) => updateField('ctaBannerButton', v)}
                  onHrefChange={(v) => updateField('ctaBannerButtonLink', v)}
                  isEditMode={isEditMode}
                  isExternal={c.ctaBannerButtonOpenInNewTab}
                  onExternalChange={(v) => updateField('ctaBannerButtonOpenInNewTab', v)}
                >
                  <a
                    href={c.ctaBannerButtonLink}
                    target={c.ctaBannerButtonOpenInNewTab ? '_blank' : undefined}
                    rel={c.ctaBannerButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
                    className="btn-brochure-rust"
                  >
                    {c.ctaBannerButton}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </InlineEditableButton>
                <a
                  href={`tel:${c.ctaBannerPhoneNumber.replace(/\D/g, '')}`}
                  className="btn-brochure-outline-white"
                >
                  <Phone className="w-4 h-4" />
                  <InlineEditable
                    value={c.ctaBannerPhoneNumber}
                    fieldName="ctaBannerPhoneNumber"
                    onChange={(v) => updateField('ctaBannerPhoneNumber', v)}
                    isEditMode={isEditMode}
                    className=""
                    as="span"
                  />
                </a>
              </div>
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="section-padding section-sky-contact border-t border-rule scroll-mt-24">
            <div className="container-custom">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <InlineEditable
                  value={c.contactTagline}
                  fieldName="contactTagline"
                  onChange={(v) => updateField('contactTagline', v)}
                  isEditMode={isEditMode}
                  className="eyebrow mb-2"
                  as="p"
                />
                <InlineEditable
                  value={c.contactHeading}
                  fieldName="contactHeading"
                  onChange={(v) => updateField('contactHeading', v)}
                  isEditMode={isEditMode}
                  className="display-title text-3xl md:text-4xl lg:text-[2.75rem]"
                  as="h2"
                />
                <div className="rust-rule-centered" />
                <InlineEditable
                  value={c.contactSubheading}
                  fieldName="contactSubheading"
                  type="textarea"
                  onChange={(v) => updateField('contactSubheading', v)}
                  isEditMode={isEditMode}
                  className="text-ink-muted text-lg max-w-2xl mx-auto"
                  as="p"
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 items-start">
                <div className="bg-white p-7 sm:p-9 rounded-[12px] border-[1.25px] border-navy shadow-md">
                  <ContactForm />
                </div>
                <div className="bg-navy border-t-4 border-t-rust rounded-[12px] p-7 sm:p-8 text-white shadow-md space-y-6">
                  <div>
                    <h3 className="font-heading font-black uppercase tracking-[0.03em] text-2xl text-white">
                      Contact Us Today
                    </h3>
                    <div className="w-11 h-[2px] bg-white/80 mt-3" />
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable
                        value={c.contactCallTitle}
                        fieldName="contactCallTitle"
                        onChange={(v) => updateField('contactCallTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <a
                        href={`tel:${c.contactPhoneNumber.replace(/\D/g, '')}`}
                        className="font-heading font-black text-2xl text-white hover:text-[#F5977D] transition-colors"
                      >
                        <InlineEditable
                          value={c.contactPhoneNumber}
                          fieldName="contactPhoneNumber"
                          onChange={(v) => updateField('contactPhoneNumber', v)}
                          isEditMode={isEditMode}
                          className=""
                          as="span"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable
                        value={c.contactLocationTitle}
                        fieldName="contactLocationTitle"
                        onChange={(v) => updateField('contactLocationTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={c.contactAddress1}
                          fieldName="contactAddress1"
                          onChange={(v) => updateField('contactAddress1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={c.contactAddress2}
                          fieldName="contactAddress2"
                          onChange={(v) => updateField('contactAddress2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full border-2 border-rust-light bg-rust/15 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-[#F5977D]" />
                    </div>
                    <div>
                      <InlineEditable
                        value={c.contactHoursTitle}
                        fieldName="contactHoursTitle"
                        onChange={(v) => updateField('contactHoursTitle', v)}
                        isEditMode={isEditMode}
                        className="font-heading font-extrabold uppercase text-xs tracking-[0.1em] text-[#F07B5B] mb-1"
                        as="p"
                      />
                      <div className="text-white/85 text-sm leading-relaxed">
                        <InlineEditable
                          value={c.contactHours1}
                          fieldName="contactHours1"
                          onChange={(v) => updateField('contactHours1', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                        <InlineEditable
                          value={c.contactHours2}
                          fieldName="contactHours2"
                          onChange={(v) => updateField('contactHours2', v)}
                          isEditMode={isEditMode}
                          as="p"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </EditablePageWrapper>
  );
}
