"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ArrowRight, Truck, CreditCard, Shield } from 'lucide-react';
import { InlineEditable } from '@/components/admin/InlineEditable';
import { normalizeProductHeroTitle } from '@/lib/seo-overrides';
import MountainBand from '@/components/MountainBand';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';

interface CTAButton {
  text: string;
  href: string;
  variant: 'hero' | 'heroOutline';
  external?: boolean;
}

interface BackPathConfig {
  path: string;
  label: string;
}

interface ProductHeroProps {
  backPath: BackPathConfig | {
    defaultPath: string;
    defaultLabel: string;
  };
  title: string;
  titleHighlight: string;
  titlePosition?: 'before' | 'after' | 'only'; // 'only' for when highlight is the entire title
  description: string | React.ReactNode;
  secondaryDescription?: string | React.ReactNode;
  subtitle?: string; // e.g., "Sizes: 8×8 to 14×40" or "Starting at $29,717.89"
  image: string;
  imageAlt: string;
  badge?: string; // e.g., "Our Best Seller" or "Infinitely Customizable"
  showDeliveryBadge?: boolean;
  ctaButtons?: CTAButton[]; // Custom CTA buttons
  extraContent?: React.ReactNode; // For things like the badges in Carports
  warrantyLabel?: string; // e.g., "2-Year Warranty" for Budget Pro+, "5-Year Warranty" for Pro/Metal
  // Edit mode props
  isEditMode?: boolean;
  onUpdateField?: (field: string, value: string) => void;
}

const defaultCTAButtons: CTAButton[] = [
  {
    text: 'Build Your Own',
    href: 'https://summitbuildings.shedpro.co/',
    variant: 'hero',
    external: true,
  },
  {
    text: 'Browse Our Inventory',
    href: 'https://summitportablebuildings.shedsuite.com/821',
    variant: 'heroOutline',
    external: true,
  },
];

const ProductHero = ({
  backPath,
  title,
  titleHighlight,
  titlePosition = 'after',
  description,
  secondaryDescription,
  subtitle,
  image,
  imageAlt,
  badge,
  showDeliveryBadge = true,
  ctaButtons = defaultCTAButtons,
  extraContent,
  warrantyLabel = 'Up to 5-Year Warranty',
  isEditMode = false,
  onUpdateField,
}: ProductHeroProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  // Check if user navigated from a styles page via ?from=styles query param
  const cameFromStyles = searchParams.get('from') === 'styles' || pathname.startsWith('/styles/');
  
  // Resolve back path - support dynamic navigation based on where user came from
  const resolveBackPath = (): BackPathConfig => {
    // If backPath has path/label directly (already resolved by useBackPath), use it
    if ('path' in backPath && 'label' in backPath) {
      return backPath as BackPathConfig;
    }
    
    // Dynamic resolution with extended config support
    const config = backPath as { 
      defaultPath: string; 
      defaultLabel: string;
      stylesPath?: string;
      stylesLabel?: string;
    };
    
    // Check if user came from a styles page (via referrer or current path)
    if (cameFromStyles) {
      if (config.stylesPath && config.stylesLabel) {
        return {
          path: config.stylesPath,
          label: config.stylesLabel,
        };
      }
      return {
        path: '/styles',
        label: '← Back to Styles',
      };
    }
    
    // Default fallback for /types/* routes
    return {
      path: config.defaultPath,
      label: config.defaultLabel,
    };
  };
  
  const resolvedBackPath = resolveBackPath();
  
  const renderEditableTitle = () => {
    if (!isEditMode || !onUpdateField) {
      // Non-edit mode - normalize legacy garbled CMS titles while keeping styling identical
      const resolved = normalizeProductHeroTitle({
        title,
        titleHighlight,
        titlePosition,
      });
      if (resolved.titlePosition === 'only') {
        return <span className="text-rust">{resolved.titleHighlight}</span>;
      }
      if (resolved.titlePosition === 'before') {
        return (
          <>
            <span className="text-rust">{resolved.titleHighlight}</span> {resolved.title}
          </>
        );
      }
      return (
        <>
          {resolved.title} <span className="text-rust">{resolved.titleHighlight}</span>
        </>
      );
    }
    
    // Edit mode - make title parts editable
    if (titlePosition === 'only') {
      return (
        <InlineEditable
          value={titleHighlight}
          fieldName="titleHighlight"
          onChange={(val) => onUpdateField('titleHighlight', val)}
          isEditMode={isEditMode}
          className="text-secondary"
          as="span"
        />
      );
    }
    if (titlePosition === 'before') {
      return (
        <>
          <InlineEditable
            value={titleHighlight}
            fieldName="titleHighlight"
            onChange={(val) => onUpdateField('titleHighlight', val)}
            isEditMode={isEditMode}
            className="text-secondary"
            as="span"
          />{' '}
          <InlineEditable
            value={title}
            fieldName="title"
            onChange={(val) => onUpdateField('title', val)}
            isEditMode={isEditMode}
            as="span"
          />
        </>
      );
    }
    return (
      <>
        <InlineEditable
          value={title}
          fieldName="title"
          onChange={(val) => onUpdateField('title', val)}
          isEditMode={isEditMode}
          as="span"
        />{' '}
        <InlineEditable
          value={titleHighlight}
          fieldName="titleHighlight"
          onChange={(val) => onUpdateField('titleHighlight', val)}
          isEditMode={isEditMode}
          className="text-secondary"
          as="span"
        />
      </>
    );
  };

  return (
    <>
      {/* Brochure Breadcrumb Bar */}
      <div className="bg-paper border-b border-rule py-2.5">
        <div className="container-custom flex items-center justify-between gap-4 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2 text-ink-muted font-medium">
            <Link href="/" className="hover:text-rust transition-colors">
              Home
            </Link>
            <span className="text-rust font-bold">/</span>
            <Link href="/styles" className="hover:text-rust transition-colors">
              Building Styles
            </Link>
            <span className="text-rust font-bold">/</span>
            <span className="text-navy font-semibold">
              {titleHighlight || title}
            </span>
          </div>
          <Link
            href={resolvedBackPath.path}
            className="font-heading font-extrabold uppercase tracking-[0.06em] text-rust hover:text-rust-dark transition-colors shrink-0"
          >
            {resolvedBackPath.label}
          </Link>
        </div>
      </div>

      {/* Daylight Brochure Product Hero */}
      <section className="hero-daylight py-10 lg:py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-2.5">
                <span className="w-8 h-[2.5px] bg-rust shrink-0" />
                <span className="eyebrow">Summit Portable Buildings</span>
              </div>

              <h1 className="display-title text-[2.3rem] sm:text-[2.9rem] lg:text-[3.45rem] leading-[1.03]">
                {renderEditableTitle()}
              </h1>

              <div className="rust-rule" />

              {subtitle && (
                <div className="inline-block bg-white border border-rule border-t-[2.5px] border-t-navy rounded-md px-4 py-2 mb-5 shadow-sm">
                  <p className="font-heading font-extrabold uppercase text-sm tracking-[0.05em] text-navy">
                    {isEditMode && onUpdateField ? (
                      <InlineEditable
                        value={subtitle}
                        fieldName="subtitle"
                        onChange={(val) => onUpdateField('subtitle', val)}
                        isEditMode={isEditMode}
                        as="span"
                      />
                    ) : (
                      subtitle
                    )}
                  </p>
                </div>
              )}

              <div className="text-base sm:text-lg text-ink leading-relaxed mb-4">
                {isEditMode && onUpdateField && typeof description === 'string' ? (
                  <InlineEditable
                    value={description}
                    fieldName="description"
                    type="textarea"
                    onChange={(val) => onUpdateField('description', val)}
                    isEditMode={isEditMode}
                    as="p"
                  />
                ) : (
                  description
                )}
              </div>

              {secondaryDescription && (
                <div className="text-ink-muted text-[15px] leading-relaxed mb-6">
                  {isEditMode && onUpdateField && typeof secondaryDescription === 'string' ? (
                    <InlineEditable
                      value={secondaryDescription}
                      fieldName="secondaryDescription"
                      type="textarea"
                      onChange={(val) => onUpdateField('secondaryDescription', val)}
                      isEditMode={isEditMode}
                      as="p"
                    />
                  ) : (
                    secondaryDescription
                  )}
                </div>
              )}

              {extraContent}

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 mt-6 mb-6">
                {ctaButtons.map((button, index) => {
                  const btnClass =
                    button.variant === 'hero'
                      ? 'btn-brochure-rust'
                      : 'btn-brochure-outline';
                  return button.external ? (
                    <a
                      key={index}
                      href={button.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnClass}
                    >
                      {button.text}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link key={index} href={button.href} className={btnClass}>
                      {button.text}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  );
                })}
              </div>

              {/* 3 Brochure Trust Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="hero-badge-pill">
                  <Truck className="w-4 h-4 text-rust shrink-0" />
                  <span className="text-xs font-semibold text-navy leading-tight">
                    Free Delivery 50mi
                  </span>
                </div>
                <div className="hero-badge-pill">
                  <CreditCard className="w-4 h-4 text-rust shrink-0" />
                  <span className="text-xs font-semibold text-navy leading-tight">
                    No Credit Check RTO
                  </span>
                </div>
                <div className="hero-badge-pill">
                  <Shield className="w-4 h-4 text-rust shrink-0" />
                  <span className="text-xs font-semibold text-navy leading-tight">
                    {warrantyLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-lg">
                <img
                  src={sanitizeImageSrc(image, '/images/redesign/utility-hero.jpg')}
                  alt={imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="brochure-stamp hidden sm:block absolute -top-4 -right-3 z-10 text-center">
                <p className="font-heading font-black text-xs uppercase tracking-[0.1em] text-navy leading-tight">
                  {badge || 'Hand-Crafted'}
                </p>
                <p className="font-heading font-extrabold text-[11px] uppercase tracking-[0.08em] text-rust mt-0.5">
                  USA Built • Est. 2016
                </p>
              </div>

              {showDeliveryBadge && (
                <div className="callout-tag hidden sm:flex items-center gap-3 absolute -bottom-4 left-4 z-10 max-w-xs">
                  <div className="w-2.5 h-2.5 rounded-full bg-rust ring-4 ring-rust/20 shrink-0" />
                  <div>
                    <p className="font-heading font-extrabold text-xs uppercase tracking-[0.06em] text-navy">
                      FREE DELIVERY &amp; SETUP*
                    </p>
                    <p className="text-[11px] text-ink-muted leading-snug">
                      Within 50 miles of Farmington, MO
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <MountainBand />
    </>
  );
};

export default ProductHero;
