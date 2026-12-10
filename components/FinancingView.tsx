"use client";

import { CheckCircle2, Calendar, DollarSign, Home, FileText, CreditCard, Key, Truck, ShieldCheck, Percent, Building } from "lucide-react";
import { financingDefaults, type FinancingContent } from "@/data/defaults/financingDefaults";

interface FinancingViewProps {
  content: FinancingContent;
  mode?: "full" | "rent-to-own";
}

export const FinancingView = ({ content, mode = "full" }: FinancingViewProps) => {
  const stepIcons = [Home, FileText, CreditCard, Key];
  const isRentToOwn = mode === "rent-to-own";

  // Defensive fallbacks for nested content sections
  const hero = content.hero || financingDefaults.hero;
  const howItWorks = content.howItWorks || financingDefaults.howItWorks;
  const rentToOwn = content.rentToOwn || financingDefaults.rentToOwn;
  const financing = content.financing || financingDefaults.financing;
  const financingCards = content.financingCards || financingDefaults.financingCards;
  const cta = content.cta || financingDefaults.cta;
  const heroHeading = isRentToOwn ? rentToOwn.heading : hero.heading;
  const heroDescription = isRentToOwn ? rentToOwn.description : hero.description;
  const heroBadge = isRentToOwn ? rentToOwn.badge : hero.badge;
  const heroButton1Text = isRentToOwn ? rentToOwn.buttonText : hero.button1Text;
  const heroButton1Link = isRentToOwn ? rentToOwn.buttonLink : hero.button1Link;
  const heroButton1NewTab = isRentToOwn
    ? rentToOwn.buttonOpenInNewTab
    : hero.button1OpenInNewTab;
  const heroButton2Text = hero.button2Text;
  const heroButton2Link = isRentToOwn ? "/financing#financing" : hero.button2Link;
  const heroButton2NewTab = isRentToOwn ? false : hero.button2OpenInNewTab;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-daylight py-7 md:py-10 border-b border-rule relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
              {heroBadge}
            </span>
            <h1 className="display-title text-3xl md:text-4xl lg:text-[2.85rem]">
              {heroHeading}
            </h1>
            <div className="rust-rule-centered !my-3" />
            <p className="text-ink text-lg md:text-xl mb-2.5">
              {heroDescription}
            </p>
            <p className="font-heading font-extrabold uppercase tracking-[0.04em] text-rust text-base mb-5">
              {hero.highlight}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={heroButton1Link}
                target={heroButton1NewTab ? '_blank' : undefined}
                rel={heroButton1NewTab ? 'noopener noreferrer' : undefined}
                className="btn-brochure-rust px-8 py-4"
              >
                {heroButton1Text}
              </a>
              <a
                href={heroButton2Link}
                target={heroButton2NewTab ? '_blank' : undefined}
                rel={heroButton2NewTab ? 'noopener noreferrer' : undefined}
                className="btn-brochure-outline px-8 py-4"
              >
                {heroButton2Text}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Existing-customer RTO payment helper (data-no-dni keeps payment lookups on main IVR) */}
      <section className="section-paper border-b border-rule py-3.5" data-no-dni>
        <div className="container-custom">
          <p className="text-sm text-ink text-center max-w-4xl mx-auto">
            <strong className="font-bold text-navy">Making a Rent-to-Own payment?</strong>{' '}
            Existing Summit Portable Buildings RTO contracts are serviced through SmartPay — use the online payment link on your rental agreement, or call{' '}
            <a href="tel:5737474700" className="font-bold text-rust underline hover:text-navy transition-colors">
              (573) 747-4700
            </a>{' '}
            and press option 4 for payment info.{' '}
            <span className="text-ink-muted">
              Looking for Summit Management Group? That is a separate company not affiliated with Summit Portable Buildings.
            </span>
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="eyebrow mb-2">Simple Process</p>
            <h2 className="display-title text-3xl md:text-4xl">
              {howItWorks.heading}
            </h2>
            <div className="rust-rule-centered" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {howItWorks.steps.map((item, index) => {
              const IconComponent = stepIcons[index] || Home;
              return (
                <div key={item.id} className="text-center relative">
                  {index < howItWorks.steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-rule" />
                  )}
                  <div className="relative z-10">
                    <div className="w-20 h-20 bg-navy rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <IconComponent className="w-9 h-9 text-white" />
                    </div>
                    <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.08em] text-xs px-3.5 py-1 rounded-full mb-3">
                      Step {item.step}
                    </span>
                    <h3 className="font-heading text-lg font-extrabold uppercase text-navy mb-2">{item.title}</h3>
                    <p className="text-ink-muted text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rent to Own Section */}
      <section id="rent-to-own" className="section-padding section-paper border-y border-rule scroll-mt-24">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            {!isRentToOwn && (
              <div className="text-center mb-12">
                <span className="inline-block bg-rust text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
                  {rentToOwn.badge}
                </span>
                <h2 className="display-title text-3xl md:text-4xl">
                  {rentToOwn.heading}
                </h2>
                <div className="rust-rule-centered" />
                <p className="text-lg text-ink-muted max-w-3xl mx-auto">
                  {rentToOwn.description}
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
              <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                    <Percent className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy">{rentToOwn.card1Title}</h3>
                </div>
                <p className="text-ink-muted leading-relaxed">{rentToOwn.card1Description}</p>
              </div>

              <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy">{rentToOwn.card2Title}</h3>
                </div>
                <p className="text-ink-muted leading-relaxed">{rentToOwn.card2Description}</p>
              </div>

              <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                    <Truck className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy">{rentToOwn.card3Title}</h3>
                </div>
                <p className="text-ink-muted leading-relaxed">{rentToOwn.card3Description}</p>
              </div>

              <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center shrink-0">
                    <Building className="w-6 h-6 text-rust" />
                  </div>
                  <h3 className="font-heading text-lg md:text-xl font-extrabold uppercase text-navy">{rentToOwn.card4Title}</h3>
                </div>
                <p className="text-ink-muted leading-relaxed">{rentToOwn.card4Description}</p>
              </div>
            </div>

            {/* Down Payment Info */}
            <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy shadow-sm mb-12">
              <h3 className="display-title text-2xl mb-6 text-center">
                {rentToOwn.downPaymentHeading}
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="section-sky rounded-[10px] p-6 border border-rule border-t-[3px] border-t-rust">
                  <h3 className="font-heading text-lg font-extrabold uppercase text-rust mb-2">{rentToOwn.term24_36Title}</h3>
                  <p className="text-ink font-medium">{rentToOwn.term24_36Description}</p>
                  <p className="text-sm text-ink-muted mt-1">{rentToOwn.term24_36Note}</p>
                </div>
                <div className="section-sky rounded-[10px] p-6 border border-rule border-t-[3px] border-t-rust">
                  <h3 className="font-heading text-lg font-extrabold uppercase text-rust mb-2">{rentToOwn.term48_60Title}</h3>
                  <p className="text-ink font-medium">{rentToOwn.term48_60Description}</p>
                  <p className="text-sm text-ink-muted mt-1">{rentToOwn.term48_60Note}</p>
                </div>
              </div>
              <p className="text-center text-ink-muted mt-6 text-sm">{rentToOwn.customNote}</p>
            </div>

            {/* All Benefits */}
            <h3 className="display-title text-2xl mb-6 text-center">
              {rentToOwn.benefitsHeading}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {(rentToOwn.benefits || []).map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 bg-white rounded-[10px] p-4 border border-rule shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                  <span className="text-ink font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href={rentToOwn.buttonLink}
                target={rentToOwn.buttonOpenInNewTab ? '_blank' : undefined}
                rel={rentToOwn.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                className="btn-brochure-rust px-8 py-4"
              >
                {rentToOwn.buttonText}
              </a>
            </div>
          </div>
        </div>
      </section>

      {!isRentToOwn && (
        <section id="financing" className="section-padding section-sky border-b border-rule scroll-mt-24">
          <div className="container-custom">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block bg-navy text-white font-heading font-extrabold uppercase tracking-[0.1em] px-4 py-1.5 rounded-full text-xs mb-3">
                  {financing.badge}
                </span>
                <h2 className="display-title text-3xl md:text-4xl">
                  {financing.heading}
                </h2>
                <div className="rust-rule-centered" />
                <p className="text-lg text-ink-muted max-w-3xl mx-auto">
                  {financing.description}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                  <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Percent className="w-7 h-7 text-rust" />
                  </div>
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2">{financingCards.card1Title}</h3>
                  <p className="font-heading text-3xl md:text-4xl font-black text-rust">{financingCards.card1Value}</p>
                  <p className="text-ink-muted text-sm mt-1">{financingCards.card1Subtitle}</p>
                </div>

                <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                  <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-7 h-7 text-rust" />
                  </div>
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2">{financingCards.card2Title}</h3>
                  <p className="font-heading text-3xl md:text-4xl font-black text-rust">{financingCards.card2Value}</p>
                  <p className="text-ink-muted text-sm mt-1">{financingCards.card2Subtitle}</p>
                </div>

                <div className="bg-white rounded-[12px] p-6 md:p-7 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md text-center">
                  <div className="w-14 h-14 bg-rust/10 border border-rust/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-7 h-7 text-rust" />
                  </div>
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-[0.04em] text-navy mb-2">{financingCards.card3Title}</h3>
                  <p className="font-heading text-3xl md:text-4xl font-black text-rust">{financingCards.card3Value}</p>
                  <p className="text-ink-muted text-sm mt-1">{financingCards.card3Subtitle}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                {(financing.benefits || []).map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white rounded-[10px] p-4 border border-rule shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-rust flex-shrink-0 mt-0.5" />
                    <span className="text-ink font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-ink-muted mb-6">{financing.applyText}</p>
                <a
                  href={financing.buttonLink}
                  target={financing.buttonOpenInNewTab ? '_blank' : undefined}
                  rel={financing.buttonOpenInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-brochure-navy px-8 py-4"
                >
                  {financing.buttonText}
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
        <div className="container-custom text-center">
          <p className="eyebrow text-[#F07B5B] mb-2">Ready To Get Started?</p>
          <h2 className="display-title text-3xl md:text-4xl text-white">
            {cta.heading}
          </h2>
          <div className="rust-rule-centered" />
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={cta.button1Link}
              target={cta.button1OpenInNewTab ? '_blank' : undefined}
              rel={cta.button1OpenInNewTab ? 'noopener noreferrer' : undefined}
              className="btn-brochure-rust px-8 py-4"
            >
              {cta.button1Text}
            </a>
            <a
              href={cta.button2Link}
              target={cta.button2OpenInNewTab ? '_blank' : undefined}
              rel={cta.button2OpenInNewTab ? 'noopener noreferrer' : undefined}
              className="btn-brochure-outline-white px-8 py-4"
            >
              {cta.button2Text}
            </a>
            <a
              href={cta.button3Link}
              target={cta.button3OpenInNewTab ? '_blank' : undefined}
              rel={cta.button3OpenInNewTab ? 'noopener noreferrer' : undefined}
              className="btn-brochure-outline-white px-8 py-4"
            >
              {cta.button3Text}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
