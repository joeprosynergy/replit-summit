"use client";

import { EditablePageWrapper } from "@/components/admin/EditablePageWrapper";
import { ArrowRight, Check } from "lucide-react";
import GallerySection from "@/components/GallerySection";

interface DynamicContent {
  [key: string]: any;
}

interface DynamicPageClientProps {
  slug: string;
  initialContent: DynamicContent;
}

const defaultContent: DynamicContent = {};

export default function DynamicPageClient({ slug, initialContent: _initialContent }: DynamicPageClientProps) {
  return (
    <EditablePageWrapper slug={slug} defaultContent={defaultContent}>
      {({ content }) => {
        const galleryImages: { src: string; alt: string }[] = [];
        let i = 1;
        while (content[`galleryImage${i}`]) {
          galleryImages.push({
            src: content[`galleryImage${i}`] as string,
            alt: (content[`galleryImage${i}Alt`] as string) || "",
          });
          i++;
        }

        const title =
          content.title || content.heading || "Page Title";
        const titleHighlight = content.titleHighlight || "";
        const description =
          content.description ||
          content.subheading ||
          "";
        const subtitle =
          content.subtitle || content.tagline || "";
        const heroImage = content.heroImage || "";
        const heroImageAlt = content.heroImageAlt || "";

        const benefits: string[] = [];
        for (let j = 1; j <= 10; j++) {
          const benefit = content[`valueBenefit${j}`];
          if (benefit) benefits.push(benefit as string);
        }

        return (
          <div className="bg-white">
            {heroImage ? (
              <section className="hero-daylight border-b border-rule py-10 lg:py-14">
                <div className="container-custom">
                  <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-[2.5px] bg-rust inline-block" />
                        <span className="eyebrow">Summit Portable Buildings</span>
                      </div>
                      <h1 className="display-title text-4xl md:text-5xl">
                        {titleHighlight && (
                          <span className="text-rust">
                            {titleHighlight}{" "}
                          </span>
                        )}
                        {title}
                      </h1>
                      <div className="rust-rule" />
                      {subtitle && (
                        <p className="text-lg font-medium text-ink mb-3">
                          {subtitle}
                        </p>
                      )}
                      {description && (
                        <p className="text-ink-muted leading-relaxed mb-6">{description}</p>
                      )}
                      {(content.heroButton1Text || content.heroButton2Text) && (
                        <div className="flex flex-wrap gap-3.5 pt-2">
                          {content.heroButton1Text && (
                            <a
                              href={(content.heroButton1Link as string) || "#"}
                              target={
                                content.heroButton1OpenInNewTab
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                content.heroButton1OpenInNewTab
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="btn-brochure-rust"
                            >
                              {content.heroButton1Text}
                              <ArrowRight className="h-4 w-4" />
                            </a>
                          )}
                          {content.heroButton2Text && (
                            <a
                              href={(content.heroButton2Link as string) || "#"}
                              target={
                                content.heroButton2OpenInNewTab
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                content.heroButton2OpenInNewTab
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="btn-brochure-outline"
                            >
                              {content.heroButton2Text}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="relative aspect-[4/3] rounded-[12px] border-[1.25px] border-navy overflow-hidden shadow-md bg-paper">
                      <img
                        src={heroImage}
                        alt={heroImageAlt || title}
                        className="w-full h-full object-contain object-center"
                      />
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <section className="hero-daylight border-b border-rule py-10 lg:py-14">
                <div className="container-custom text-center max-w-3xl">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="w-8 h-[2.5px] bg-rust inline-block" />
                    <span className="eyebrow">Summit Portable Buildings</span>
                    <span className="w-8 h-[2.5px] bg-rust inline-block" />
                  </div>
                  <h1 className="display-title text-4xl md:text-5xl">
                    {titleHighlight && (
                      <span className="text-rust">{titleHighlight} </span>
                    )}
                    {title}
                  </h1>
                  <div className="rust-rule-centered" />
                  {subtitle && (
                    <p className="text-xl font-medium text-ink max-w-2xl mx-auto mb-3">
                      {subtitle}
                    </p>
                  )}
                  {description && (
                    <p className="text-ink-muted max-w-3xl mx-auto leading-relaxed">
                      {description}
                    </p>
                  )}
                </div>
              </section>
            )}

            {galleryImages.length > 0 && (
              <GallerySection images={galleryImages} />
            )}

            {(content.sectionHeading || content.card1Title) && (
              <section className="py-16 md:py-20 bg-white">
                <div className="container-custom">
                  {content.sectionHeading && (
                    <div className="text-center mb-12">
                      <h2 className="display-title text-3xl md:text-4xl">
                        {content.sectionHeading}
                      </h2>
                      <div className="rust-rule-centered" />
                      {content.sectionSubheading && (
                        <p className="text-ink-muted max-w-2xl mx-auto">
                          {content.sectionSubheading}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-8">
                    {content.card1Title && (
                      <div className="bg-white rounded-[12px] border-[1.25px] border-navy overflow-hidden shadow-sm">
                        {content.card1Image && (
                          <div className="aspect-[4/3] overflow-hidden bg-paper border-b border-rule">
                            <img
                              src={content.card1Image as string}
                              alt={
                                (content.card1ImageAlt as string) ||
                                (content.card1Title as string)
                              }
                              className="w-full h-full object-contain object-center"
                            />
                          </div>
                        )}
                        <div className="p-6">
                          <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-2">
                            {content.card1Title}
                          </h3>
                          {content.card1Description && (
                            <p className="text-ink-muted mb-4">
                              {content.card1Description}
                            </p>
                          )}
                          <ul className="space-y-2">
                            {[1, 2, 3, 4].map((n) => {
                              const feature = content[`card1Feature${n}`];
                              return feature ? (
                                <li
                                  key={n}
                                  className="flex items-center gap-2 text-ink"
                                >
                                  <Check className="h-4 w-4 text-rust flex-shrink-0" />
                                  <span className="text-sm">{feature}</span>
                                </li>
                              ) : null;
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                    {content.card2Title && (
                      <div className="bg-white rounded-[12px] border-[1.25px] border-navy overflow-hidden shadow-sm">
                        {content.card2Image && (
                          <div className="aspect-[4/3] overflow-hidden bg-paper border-b border-rule">
                            <img
                              src={content.card2Image as string}
                              alt={
                                (content.card2ImageAlt as string) ||
                                (content.card2Title as string)
                              }
                              className="w-full h-full object-contain object-center"
                            />
                          </div>
                        )}
                        <div className="p-6">
                          <h3 className="font-heading text-xl font-extrabold uppercase text-navy mb-2">
                            {content.card2Title}
                          </h3>
                          {content.card2Description && (
                            <p className="text-ink-muted mb-4">
                              {content.card2Description}
                            </p>
                          )}
                          <ul className="space-y-2">
                            {[1, 2, 3, 4].map((n) => {
                              const feature = content[`card2Feature${n}`];
                              return feature ? (
                                <li
                                  key={n}
                                  className="flex items-center gap-2 text-ink"
                                >
                                  <Check className="h-4 w-4 text-rust flex-shrink-0" />
                                  <span className="text-sm">{feature}</span>
                                </li>
                              ) : null;
                            })}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                  {content.designButtonText && (
                    <div className="text-center mt-10">
                      <a
                        href={(content.designButtonLink as string) || "#"}
                        target={
                          content.designButtonOpenInNewTab
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          content.designButtonOpenInNewTab
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="btn-brochure-rust"
                      >
                        {content.designButtonText}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              </section>
            )}

            {(content.valueHeading || benefits.length > 0) && (
              <section className="section-paper border-y border-rule py-16 md:py-20">
                <div className="container-custom">
                  {content.valueHeading && (
                    <div className="text-center mb-10">
                      <h2 className="display-title text-3xl md:text-4xl">
                        {content.valueHeading}
                      </h2>
                      <div className="rust-rule-centered" />
                    </div>
                  )}
                  {benefits.length > 0 && (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                      {benefits.map((benefit, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 bg-white p-4 rounded-[10px] border border-rule border-l-[3px] border-l-rust shadow-sm"
                        >
                          <Check className="h-5 w-5 text-rust flex-shrink-0" />
                          <span className="text-navy font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {content.valueNote && (
                    <p className="text-sm text-ink-muted text-center mt-8 max-w-2xl mx-auto">
                      {content.valueNote}
                    </p>
                  )}
                </div>
              </section>
            )}

            {(content.ctaHeading ||
              content.cta_heading) && (
              <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
                <div className="container-custom text-center">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                    <span className="font-heading font-extrabold text-[13px] tracking-[0.14em] uppercase text-[#F07B5B]">
                      Get Started Today
                    </span>
                    <span className="w-8 h-[2.5px] bg-[#F07B5B] inline-block" />
                  </div>
                  <h2 className="font-heading font-black uppercase tracking-[-0.015em] text-3xl md:text-4xl text-white">
                    {content.ctaHeading ||
                      content.cta_heading}
                  </h2>
                  <div className="rust-rule-centered" />
                  {(content.ctaDescription ||
                    content.cta_description) && (
                    <p className="text-white/80 mb-8 max-w-2xl mx-auto text-lg">
                      {content.ctaDescription ||
                        content.cta_description}
                    </p>
                  )}
                  <div className="flex flex-wrap justify-center gap-4">
                    {content.ctaPrimaryButton && (
                      <a
                        href={
                          (content.ctaPrimaryButtonLink as string) || "#"
                        }
                        target={
                          content.ctaPrimaryButtonOpenInNewTab
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          content.ctaPrimaryButtonOpenInNewTab
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="btn-brochure-rust"
                      >
                        {content.ctaPrimaryButton}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    )}
                    {content.ctaSecondaryButton && (
                      <a
                        href={
                          (content.ctaSecondaryButtonLink as string) || "#"
                        }
                        target={
                          content.ctaSecondaryButtonOpenInNewTab
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          content.ctaSecondaryButtonOpenInNewTab
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="btn-brochure-outline-white"
                      >
                        {content.ctaSecondaryButton}
                      </a>
                    )}
                  </div>
                </div>
              </section>
            )}

            {content.importantNote && (
              <section className="py-6 bg-paper border-t border-rule">
                <div className="container-custom">
                  <p className="text-sm text-ink-muted text-center">
                    {content.importantNote}
                  </p>
                </div>
              </section>
            )}
          </div>
        );
      }}
    </EditablePageWrapper>
  );
}
