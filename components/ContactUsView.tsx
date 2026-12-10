"use client";

/**
 * Contact Us View Component
 * Pure presentation - NO admin code
 * Used by both public users and as preview for admins
 */

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { ContactUsContent } from '@/data/defaults/contactUsDefaults';

interface ContactUsViewProps {
  content: ContactUsContent;
}

export function ContactUsView({ content }: ContactUsViewProps) {
  // Build FAQ array from content
  const faqs = [];
  for (let i = 1; i <= 10; i++) {
    const question = content[`faq${i}Question` as keyof ContactUsContent];
    const answer = content[`faq${i}Answer` as keyof ContactUsContent];
    if (question && answer) {
      faqs.push({ question: String(question), answer: String(answer) });
    }
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="hero-daylight py-7 lg:py-9 border-b border-rule">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <p className="eyebrow mb-1.5">Get In Touch</p>
            <h1 className="display-title text-3xl md:text-4xl lg:text-[2.85rem]">
              {content.heroHeading} <span className="text-rust">{content.heroHeadingHighlight}</span>
            </h1>
            <div className="rust-rule-centered !my-3" />
            <p className="text-base md:text-lg text-ink-muted">
              {content.heroSubheading}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-10 md:py-14 section-sky-contact border-b border-rule">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
              <h2 className="display-title text-2xl md:text-[1.65rem]">
                {content.formHeading}
              </h2>
              <div className="rust-rule !mt-2.5 !mb-6" />
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy shadow-sm">
                <h2 className="display-title text-2xl md:text-[1.65rem]">
                  {content.contactInfoHeading}
                </h2>
                <div className="rust-rule !mt-2.5 !mb-6" />
                <div className="space-y-6">
                  <a
                    href={content.phone}
                    className="flex items-start gap-4 group hover:text-rust transition-colors"
                  >
                    <div className="w-11 h-11 bg-rust/10 border border-rust/20 rounded-[10px] flex items-center justify-center flex-shrink-0 group-hover:bg-rust group-hover:border-rust transition-colors">
                      <Phone className="w-5 h-5 text-rust group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-extrabold uppercase tracking-[0.04em] text-navy">Phone</p>
                      <p className="text-ink-muted">{content.phoneDisplay}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${content.email}`}
                    className="flex items-start gap-4 group hover:text-rust transition-colors"
                  >
                    <div className="w-11 h-11 bg-rust/10 border border-rust/20 rounded-[10px] flex items-center justify-center flex-shrink-0 group-hover:bg-rust group-hover:border-rust transition-colors">
                      <Mail className="w-5 h-5 text-rust group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-extrabold uppercase tracking-[0.04em] text-navy">Email</p>
                      <p className="text-ink-muted">{content.email}</p>
                    </div>
                  </a>
                  <a
                    href={content.addressMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group hover:text-rust transition-colors"
                  >
                    <div className="w-11 h-11 bg-rust/10 border border-rust/20 rounded-[10px] flex items-center justify-center flex-shrink-0 group-hover:bg-rust group-hover:border-rust transition-colors">
                      <MapPin className="w-5 h-5 text-rust group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-extrabold uppercase tracking-[0.04em] text-navy">Address</p>
                      <p className="text-ink-muted">
                        {content.addressLine1}<br />
                        {content.addressLine2}<br />
                        {content.addressLine3}
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-rust/10 border border-rust/20 rounded-[10px] flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-rust" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-extrabold uppercase tracking-[0.04em] text-navy">Hours</p>
                      <p className="text-ink-muted">
                        {content.hoursLine1}<br />
                        {content.hoursLine2}<br />
                        {content.hoursLine3}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-[12px] p-6 md:p-7 border border-rule border-t-[3px] border-t-rust shadow-sm">
                <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-navy mb-4">
                  {content.socialHeading}
                </h3>
                <a
                  href={content.facebookLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-ink-muted hover:text-rust transition-colors group"
                >
                  <div className="w-10 h-10 bg-navy/5 border border-navy/15 rounded-[8px] flex items-center justify-center text-navy group-hover:bg-rust group-hover:border-rust group-hover:text-white transition-colors">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-navy group-hover:text-rust transition-colors">{content.facebookText}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding section-paper border-b border-rule scroll-mt-24">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="eyebrow mb-2">Common Questions</p>
            <h2 className="display-title text-3xl md:text-4xl lg:text-[2.6rem]">
              {content.faqHeading} <span className="text-rust">{content.faqHeadingHighlight}</span>
            </h2>
            <div className="rust-rule-centered" />
            <p className="text-lg text-ink-muted max-w-2xl mx-auto">
              {content.faqSubheading}
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-[12px] p-6 border border-rule border-l-[3px] border-l-rust shadow-sm hover:border-navy transition-colors"
              >
                <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.01em] text-navy mb-2.5 flex items-start gap-3">
                  <span className="text-rust font-black">Q:</span>
                  {faq.question}
                </h3>
                <p className="text-ink-muted leading-relaxed pl-7">
                  <span className="text-navy font-extrabold">A:</span> {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
        <div className="container-custom text-center">
          <p className="eyebrow text-[#F07B5B] mb-2">Ready To Design?</p>
          <h2 className="display-title text-3xl md:text-4xl text-white">
            Build Your Custom Storage Building Today
          </h2>
          <div className="rust-rule-centered" />
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Explore styles, sizes, colors, and options in our 3D Configurator or call our team directly for fast answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/3d-configurator" className="btn-brochure-rust px-8 py-4">
              Design in 3D
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href={content.phone} className="btn-brochure-outline-white px-8 py-4">
              Call {content.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
