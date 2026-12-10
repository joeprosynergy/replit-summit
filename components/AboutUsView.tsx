"use client";

/**
 * AboutUsView - Pure Presentation Component
 * NO admin code - lightweight for public users
 */

import Link from 'next/link';
import { 
  Heart, 
  Star, 
  Shield, 
  Users, 
  HandHeart,
  Hammer,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { AboutUsContent } from '@/data/defaults/aboutUsDefaults';
import {
  BROCHURE_MATERIAL_SWATCHES,
  BROCHURE_PRO_CUTAWAY,
  BROCHURE_WARRANTY_BADGES,
} from '@/data/brochureVisuals';

const iconMap: Record<string, any> = { Heart, Star, Shield, Users, HandHeart };

interface AboutUsViewProps {
  content: AboutUsContent;
}

export function AboutUsView({ content }: AboutUsViewProps) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-daylight py-7 lg:py-10 border-b border-rule">
        <div className="container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-[2.5px] bg-rust shrink-0" />
              <p className="eyebrow">{content.heroTagline}</p>
            </div>
            <h1 className="display-title text-3xl md:text-4xl lg:text-[2.85rem] leading-[1.04]">
              {content.heroHeading} <span className="text-rust">{content.heroHeadingHighlight}</span>
            </h1>
            <div className="rust-rule !my-3" />
            <p className="text-base md:text-lg text-ink-muted max-w-2xl leading-relaxed">{content.heroSubheading}</p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <p className="eyebrow mb-2">{content.missionTagline}</p>
            <h2 className="display-title text-3xl md:text-4xl">{content.missionHeading}</h2>
            <div className="rust-rule-centered" />
            <p className="text-lg md:text-xl text-ink-muted leading-relaxed">{content.missionDescription}</p>
          </div>
        </div>
      </section>

      {/* Family Owned + Guide Section */}
      <section className="section-padding section-paper border-y border-rule">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-2">{content.familyTagline}</p>
              <h2 className="display-title text-3xl md:text-4xl">{content.familyHeading}</h2>
              <div className="rust-rule" />
              <p className="text-ink-muted leading-relaxed mb-5">{content.familyParagraph1}</p>
              <p className="text-ink-muted leading-relaxed">{content.familyParagraph2}</p>
            </div>
            <div className="bg-white rounded-[12px] p-8 lg:p-10 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-[10px] bg-rust/10 border border-rust/20 flex items-center justify-center shrink-0">
                  <Hammer className="w-6 h-6 text-rust" />
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-extrabold uppercase text-navy">{content.familyBoxTitle}</h3>
              </div>
              <p className="text-ink-muted leading-relaxed">{content.familyBoxDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="eyebrow mb-2">{content.valuesTagline}</p>
            <h2 className="display-title text-3xl md:text-4xl lg:text-[2.6rem]">{content.valuesHeading}</h2>
            <div className="rust-rule-centered" />
            <p className="text-lg text-ink-muted max-w-2xl mx-auto">{content.valuesSubheading}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {(content.values || []).map((value) => {
              const IconComponent = iconMap[value.icon] || Heart;
              return (
                <div
                  key={value.id}
                  className="bg-white rounded-[12px] p-7 border border-rule border-t-[3px] border-t-rust shadow-sm hover:border-navy hover:shadow-md transition-all duration-200"
                >
                  <div className="w-12 h-12 bg-rust/10 rounded-[10px] flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-navy mb-2.5">{value.title}</h3>
                  <p className="text-ink-muted text-sm md:text-base leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Craftsmen & Features */}
      <section id="warranty" className="section-padding section-navy border-t-[3px] border-t-rust scroll-mt-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="eyebrow text-[#F07B5B] mb-2">{content.craftsmenTagline}</p>
            <h2 className="display-title text-3xl md:text-4xl text-white">{content.craftsmenHeading}</h2>
            <div className="rust-rule-centered" />
            <p className="text-white/80 leading-relaxed">{content.craftsmenDescription}</p>
          </div>

          {/* Pro Series Construction Cutaway */}
          <div className="mb-12 rounded-[12px] overflow-hidden bg-white p-4 border-[1.25px] border-white/20 shadow-lg">
            <img
              src={BROCHURE_PRO_CUTAWAY.src}
              alt={BROCHURE_PRO_CUTAWAY.alt}
              loading="lazy"
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(content.features || []).map((feature, index) => (
              <div key={index} className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-[10px] p-4">
                <CheckCircle className="w-5 h-5 text-[#F07B5B] flex-shrink-0 mt-0.5" />
                <span className="text-white/90 text-sm leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>

          {/* Official Material Swatches & Warranty Shields */}
          <div className="mt-14 pt-12 border-t border-white/15">
            <h3 className="font-heading text-2xl font-extrabold uppercase tracking-[0.02em] text-white text-center mb-8">
              Materials &amp; Limited Warranties
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {BROCHURE_WARRANTY_BADGES.map((badge) => (
                <div
                  key={badge.src}
                  className="bg-white/5 border border-white/10 rounded-[12px] p-5 text-center flex flex-col items-center"
                >
                  <img
                    src={badge.src}
                    alt={badge.alt}
                    loading="lazy"
                    className="h-24 w-auto object-contain mb-3"
                  />
                  <p className="font-heading text-sm font-extrabold uppercase text-white">
                    {badge.label}
                  </p>
                  {badge.sublabel && (
                    <p className="text-xs text-white/75 mt-1">
                      {badge.sublabel}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {BROCHURE_MATERIAL_SWATCHES.map((swatch) => (
                <div
                  key={swatch.src}
                  className="bg-white/5 border border-white/10 rounded-[12px] p-4 flex items-center gap-4"
                >
                  <img
                    src={swatch.src}
                    alt={swatch.alt}
                    loading="lazy"
                    className="w-16 h-20 object-cover rounded-lg flex-shrink-0 border border-white/20"
                  />
                  <div>
                    <p className="font-heading text-sm font-extrabold uppercase text-white">
                      {swatch.label}
                    </p>
                    {swatch.sublabel && (
                      <p className="text-xs text-white/75 mt-1">
                        {swatch.sublabel}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding section-sky border-t border-rule">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="eyebrow mb-2">{content.serviceAreasTagline}</p>
            <h2 className="display-title text-3xl md:text-4xl">{content.serviceAreasHeading}</h2>
            <div className="rust-rule-centered" />
            <p className="text-lg text-ink-muted max-w-2xl mx-auto">{content.serviceAreasSubheading}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
              <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">MO</span>
                Missouri
              </h3>
              <p className="text-ink-muted text-sm leading-relaxed">{content.missouriAreas}</p>
            </div>
            <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
              <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">IL</span>
                Illinois
              </h3>
              <p className="text-ink-muted text-sm leading-relaxed">{content.illinoisAreas}</p>
            </div>
            <div className="bg-white rounded-[12px] p-6 border-[1.25px] border-navy shadow-sm">
              <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-4 flex items-center gap-3">
                <span className="w-9 h-9 bg-rust/10 border border-rust/25 rounded-full flex items-center justify-center text-xs font-heading font-extrabold text-rust">KY</span>
                Kentucky
              </h3>
              <p className="text-ink-muted text-sm leading-relaxed">{content.kentuckyAreas}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
        <div className="container-custom text-center">
          <p className="eyebrow text-[#F07B5B] mb-2">Built To Last</p>
          <h2 className="display-title text-3xl md:text-4xl text-white">{content.ctaHeading}</h2>
          <div className="rust-rule-centered" />
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">{content.ctaDescription}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={content.ctaButtonLink}
              target={content.ctaButtonOpenInNewTab ? '_blank' : undefined}
              rel={content.ctaButtonOpenInNewTab ? 'noopener noreferrer' : undefined}
              className="btn-brochure-rust px-8 py-4"
            >
              {content.ctaButtonText}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact-us" className="btn-brochure-outline-white px-8 py-4">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
