"use client";

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useOptionalAdminAuth } from '@/contexts/useOptionalAdminAuth';
import { useNavigationConfig } from '@/hooks/useNavigationConfig';
import type { HeaderConfig } from '@/shared/navigationSchema';
import { resolveHeaderConfig } from '@/shared/resolveHeaderConfig';
import HeaderEditable from '@/components/HeaderEditable';
import HeaderNavLinks from '@/components/HeaderNavLinks';
import { prefetchForRoute } from '@/lib/prefetchHints';

// Routes with dark full-screen hero sections (kept for reference; brochure header is solid studio white)
const DARK_HERO_ROUTES: string[] = [];

// Landing pages where nav links are hidden to reduce exit points (keep logo + phone + CTA only)
const MINIMAL_NAV_ROUTES = ['/traditional'];

interface HeaderProps {
  serverConfig?: HeaderConfig | null;
  /**
   * Force the dark-hero treatment on/off, ignoring the route-based default.
   * Used by the (public) layout to handle the homepage A/B test: when
   * middleware rewrites / → /v2, the URL bar still reads / so a naive
   * pathname lookup would hit the V1 dark-hero rule and render unreadable
   * white text over V2's light cream hero.
   */
  isDarkHeroOverride?: boolean;
}

const Header = ({ serverConfig, isDarkHeroOverride }: HeaderProps = {}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAdmin } = useOptionalAdminAuth();
  const { headerConfig, isLoading, saveHeaderConfig, isSaving } = useNavigationConfig({
    initialHeaderConfig: serverConfig,
  });

  // Pages with dark hero sections (need light text when not scrolled)
  const hasDarkHero =
    isDarkHeroOverride !== undefined
      ? isDarkHeroOverride
      : DARK_HERO_ROUTES.includes(pathname);
  const isMinimalNav = MINIMAL_NAV_ROUTES.includes(pathname);
  
  // Determine if we should use light text (for dark backgrounds)
  const useLightText = hasDarkHero && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show editable version for admins (only after config is loaded)
  if (isAdmin && !isLoading) {
    return (
      <HeaderEditable
        config={headerConfig}
        onSave={saveHeaderConfig}
        isSaving={isSaving}
      />
    );
  }

  // While CMS is loading, render a transparent placeholder that matches
  // the exact header dimensions. This prevents CLS (no layout shift)
  // and avoids showing a default header that might differ from the CMS version.
  if (isLoading) {
    return (
      <div className="sticky top-0 z-50">
        <div className="bg-navy border-b-[2.5px] border-b-rust text-white text-[12px] font-semibold tracking-[0.06em] uppercase py-2">
          <div className="container-custom flex items-center justify-between gap-4">
            <span className="font-heading font-extrabold tracking-[0.12em]">
              QUALITY <span className="text-rust-light mx-1.5">•</span> DURABILITY <span className="text-rust-light mx-1.5">•</span> SUMMIT
            </span>
          </div>
        </div>
        <header className="bg-white/95 backdrop-blur-md border-b border-rule">
          <div className="container-custom">
            <div className="flex items-center justify-between h-20" />
          </div>
        </header>
      </div>
    );
  }

  const resolvedConfig = resolveHeaderConfig(headerConfig);
  const navLinks = resolvedConfig.navLinks;
  const logoSrc = resolvedConfig.logoImage;

  return (
    <div className="sticky top-0 z-50">
      {/* Top Utility Ribbon (Brochure Header Strip) */}
      <div className="bg-navy border-b-[2.5px] border-b-rust text-white text-[11px] sm:text-[12px] font-semibold tracking-[0.05em] uppercase py-2">
        <div className="container-custom flex flex-wrap items-center justify-between gap-2">
          <div className="font-heading font-extrabold tracking-[0.12em] text-white">
            QUALITY <span className="text-rust-light mx-1">•</span> DURABILITY <span className="text-rust-light mx-1">•</span> SUMMIT
          </div>
          <div className="hidden md:flex items-center gap-2.5 text-white/90">
            <span><strong className="text-[#F28B6E]">FREE DELIVERY &amp; SETUP</strong> WITHIN 50 MILES</span>
            <span className="text-white/35">|</span>
            <span><strong className="text-[#F28B6E]">NO CREDIT CHECK</strong> RTO (90 DAYS SAC)</span>
            <span className="text-white/35">|</span>
            <span><strong className="text-[#F28B6E]">UP TO 5-YEAR</strong> WARRANTY</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`transition-all duration-200 bg-white/97 backdrop-blur-md border-b border-rule ${
          isScrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center">
              <img
                src={logoSrc}
                alt={resolvedConfig.logoAlt}
                width={129}
                height={98}
                fetchPriority="high"
                className="h-14 w-auto transition-all duration-300"
              />
            </Link>

            {/* Desktop Navigation — hidden on minimal-nav landing pages */}
            {!isMinimalNav && (
              <nav className="hidden lg:flex items-center gap-7">
                <HeaderNavLinks navLinks={navLinks} useLightText={false} variant="desktop" />
              </nav>
            )}

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={headerConfig.ctaPhone}
                className="flex items-center gap-2.5 font-heading font-extrabold text-[15px] tracking-wide text-navy hover:text-rust transition-colors"
              >
                <span className="w-[34px] h-[34px] rounded-full border-2 border-rust text-rust flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{headerConfig.ctaPhoneDisplay}</span>
              </a>
              {headerConfig.ctaButtonIsRoute ? (
                <Link href={headerConfig.ctaButtonLink} onMouseEnter={() => prefetchForRoute(headerConfig.ctaButtonLink)}>
                  <Button variant="hero" size="default" className="px-5 py-2.5 h-auto text-[13px] tracking-[0.07em] uppercase font-heading font-extrabold">
                    {headerConfig.ctaButtonText}
                  </Button>
                </Link>
              ) : (
                <a href={headerConfig.ctaButtonLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="hero" size="default" className="px-5 py-2.5 h-auto text-[13px] tracking-[0.07em] uppercase font-heading font-extrabold">
                    {headerConfig.ctaButtonText}
                  </Button>
                </a>
              )}
            </div>

            {/* Mobile Menu Button — hidden on minimal-nav landing pages */}
            {!isMinimalNav && (
              <button
                className="lg:hidden w-[42px] h-[42px] rounded-md border-[1.5px] border-navy text-navy flex items-center justify-center"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            )}
          </div>

          {/* Mobile Menu */}
          {!isMinimalNav && isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-rule animate-fade-in pb-4">
              <nav className="flex flex-col py-2">
                <HeaderNavLinks
                  navLinks={navLinks}
                  useLightText={false}
                  variant="mobile"
                  onNavigate={() => setIsMobileMenuOpen(false)}
                />
                <div className="px-4 pt-4 border-t border-rule mt-3 space-y-3">
                  <a
                    href={headerConfig.ctaPhone}
                    className="flex items-center justify-center gap-2 font-heading font-extrabold text-navy py-2"
                  >
                    <Phone className="w-4 h-4 text-rust" />
                    <span>{headerConfig.ctaPhoneDisplay}</span>
                  </a>
                  {headerConfig.ctaButtonIsRoute ? (
                    <Link href={headerConfig.ctaButtonLink} onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="hero" size="lg" className="w-full font-heading font-extrabold uppercase tracking-[0.07em]">
                        {headerConfig.ctaButtonText}
                      </Button>
                    </Link>
                  ) : (
                    <a href={headerConfig.ctaButtonLink} target="_blank" rel="noopener noreferrer">
                      <Button variant="hero" size="lg" className="w-full font-heading font-extrabold uppercase tracking-[0.07em]">
                        {headerConfig.ctaButtonText}
                      </Button>
                    </a>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </div>
  );
};

export default Header;
