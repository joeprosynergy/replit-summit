"use client";

/**
 * Contact Us Editable - ADMIN ONLY
 * Lazy-loaded only for authenticated admins
 * Contains full inline editing functionality
 * 
 * Bundle: admin-bundle.js (separate chunk)
 */

import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

// ADMIN IMPORTS - Only loaded for admins
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { InlineEditable } from '@/components/admin/InlineEditable';
import { ContactUsContent } from '@/data/defaults/contactUsDefaults';

interface ContactUsEditableProps {
  initialContent: ContactUsContent;
}

export default function ContactUsEditable({ initialContent }: ContactUsEditableProps) {
  return (
    <EditablePageWrapper<ContactUsContent>
      slug="contact-us"
      defaultContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => {
        // Build FAQ array from content
        const faqs = [];
        for (let i = 1; i <= 10; i++) {
          const question = content[`faq${i}Question` as keyof ContactUsContent];
          const answer = content[`faq${i}Answer` as keyof ContactUsContent];
          if (question && answer) {
            faqs.push({ 
              question: String(question), 
              answer: String(answer),
              index: i 
            });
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
                    <InlineEditable
                      value={content.heroHeading}
                      fieldName="heroHeading"
                      onChange={(value) => updateField('heroHeading', value)}
                      isEditMode={isEditMode}
                      as="span"
                    />{' '}
                    <span className="text-rust">
                      <InlineEditable
                        value={content.heroHeadingHighlight}
                        fieldName="heroHeadingHighlight"
                        onChange={(value) => updateField('heroHeadingHighlight', value)}
                        isEditMode={isEditMode}
                        as="span"
                      />
                    </span>
                  </h1>
                  <div className="rust-rule-centered !my-3" />
                  <InlineEditable
                    value={content.heroSubheading}
                    fieldName="heroSubheading"
                    type="textarea"
                    onChange={(value) => updateField('heroSubheading', value)}
                    isEditMode={isEditMode}
                    as="p"
                    className="text-base md:text-lg text-ink-muted"
                  />
                </div>
              </div>
            </section>

            {/* Contact Form & Info Section */}
            <section className="py-10 md:py-14 section-sky-contact border-b border-rule">
              <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
                  {/* Contact Form */}
                  <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy border-t-4 border-t-rust shadow-md">
                    <InlineEditable
                      value={content.formHeading}
                      fieldName="formHeading"
                      onChange={(value) => updateField('formHeading', value)}
                      isEditMode={isEditMode}
                      as="h2"
                      className="display-title text-2xl md:text-[1.65rem]"
                    />
                    <div className="rust-rule !mt-2.5 !mb-6" />
                    <ContactForm />
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-[12px] p-7 md:p-8 border-[1.25px] border-navy shadow-sm">
                      <InlineEditable
                        value={content.contactInfoHeading}
                        fieldName="contactInfoHeading"
                        onChange={(value) => updateField('contactInfoHeading', value)}
                        isEditMode={isEditMode}
                        as="h2"
                        className="display-title text-2xl md:text-[1.65rem]"
                      />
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
                            <InlineEditable
                              value={content.phoneDisplay}
                              fieldName="phoneDisplay"
                              onChange={(value) => updateField('phoneDisplay', value)}
                              isEditMode={isEditMode}
                              as="p"
                              className="text-ink-muted"
                            />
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
                            <InlineEditable
                              value={content.email}
                              fieldName="email"
                              onChange={(value) => updateField('email', value)}
                              isEditMode={isEditMode}
                              as="p"
                              className="text-ink-muted"
                            />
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
                              <InlineEditable
                                value={content.addressLine1}
                                fieldName="addressLine1"
                                onChange={(value) => updateField('addressLine1', value)}
                                isEditMode={isEditMode}
                                as="span"
                              /><br />
                              <InlineEditable
                                value={content.addressLine2}
                                fieldName="addressLine2"
                                onChange={(value) => updateField('addressLine2', value)}
                                isEditMode={isEditMode}
                                as="span"
                              /><br />
                              <InlineEditable
                                value={content.addressLine3}
                                fieldName="addressLine3"
                                onChange={(value) => updateField('addressLine3', value)}
                                isEditMode={isEditMode}
                                as="span"
                              />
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
                              <InlineEditable
                                value={content.hoursLine1}
                                fieldName="hoursLine1"
                                onChange={(value) => updateField('hoursLine1', value)}
                                isEditMode={isEditMode}
                                as="span"
                              /><br />
                              <InlineEditable
                                value={content.hoursLine2}
                                fieldName="hoursLine2"
                                onChange={(value) => updateField('hoursLine2', value)}
                                isEditMode={isEditMode}
                                as="span"
                              /><br />
                              <InlineEditable
                                value={content.hoursLine3}
                                fieldName="hoursLine3"
                                onChange={(value) => updateField('hoursLine3', value)}
                                isEditMode={isEditMode}
                                as="span"
                              />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="bg-white rounded-[12px] p-6 md:p-7 border border-rule border-t-[3px] border-t-rust shadow-sm">
                      <InlineEditable
                        value={content.socialHeading}
                        fieldName="socialHeading"
                        onChange={(value) => updateField('socialHeading', value)}
                        isEditMode={isEditMode}
                        as="h3"
                        className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-navy mb-4"
                      />
                      <a
                        href={content.facebookLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-ink-muted hover:text-rust transition-colors group"
                      >
                        <div className="w-10 h-10 bg-navy/5 border border-navy/15 rounded-[8px] flex items-center justify-center text-navy group-hover:bg-rust group-hover:border-rust group-hover:text-white transition-colors">
                          <Facebook className="w-5 h-5" />
                        </div>
                        <InlineEditable
                          value={content.facebookText}
                          fieldName="facebookText"
                          onChange={(value) => updateField('facebookText', value)}
                          isEditMode={isEditMode}
                          as="span"
                          className="font-semibold text-navy group-hover:text-rust transition-colors"
                        />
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
                    <InlineEditable
                      value={content.faqHeading}
                      fieldName="faqHeading"
                      onChange={(value) => updateField('faqHeading', value)}
                      isEditMode={isEditMode}
                      as="span"
                    />{' '}
                    <span className="text-rust">
                      <InlineEditable
                        value={content.faqHeadingHighlight}
                        fieldName="faqHeadingHighlight"
                        onChange={(value) => updateField('faqHeadingHighlight', value)}
                        isEditMode={isEditMode}
                        as="span"
                      />
                    </span>
                  </h2>
                  <div className="rust-rule-centered" />
                  <InlineEditable
                    value={content.faqSubheading}
                    fieldName="faqSubheading"
                    type="textarea"
                    onChange={(value) => updateField('faqSubheading', value)}
                    isEditMode={isEditMode}
                    as="p"
                    className="text-lg text-ink-muted max-w-2xl mx-auto"
                  />
                </div>

                <div className="max-w-4xl mx-auto space-y-5">
                  {faqs.map((faq) => (
                    <div
                      key={faq.index}
                      className="bg-white rounded-[12px] p-6 border border-rule border-l-[3px] border-l-rust shadow-sm hover:border-navy transition-colors"
                    >
                      <h3 className="font-heading text-lg font-extrabold uppercase tracking-[0.01em] text-navy mb-2.5 flex items-start gap-3">
                        <span className="text-rust font-black">Q:</span>
                        <InlineEditable
                          value={faq.question}
                          fieldName={`faq${faq.index}Question`}
                          onChange={(value) => updateField(`faq${faq.index}Question` as keyof ContactUsContent, value)}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </h3>
                      <div className="text-ink-muted leading-relaxed pl-7">
                        <span className="text-navy font-extrabold">A:</span>{' '}
                        <InlineEditable
                          value={faq.answer}
                          fieldName={`faq${faq.index}Answer`}
                          type="textarea"
                          onChange={(value) => updateField(`faq${faq.index}Answer` as keyof ContactUsContent, value)}
                          isEditMode={isEditMode}
                          as="span"
                        />
                      </div>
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
      }}
    </EditablePageWrapper>
  );
}
