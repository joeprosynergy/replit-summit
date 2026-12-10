"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { useOptionalAdminAuth } from '@/contexts/useOptionalAdminAuth';
import { useNavigationConfig } from '@/hooks/useNavigationConfig';
import type { FooterConfig } from '@/shared/navigationSchema';
import FooterEditable from '@/components/FooterEditable';

interface FooterProps {
  serverConfig?: FooterConfig | null;
}

const Footer = ({ serverConfig }: FooterProps = {}) => {
  const { isAdmin } = useOptionalAdminAuth();
  const { footerConfig, isLoading, saveFooterConfig, isSaving } = useNavigationConfig({
    initialFooterConfig: serverConfig,
  });

  // Show editable version for admins (only after config is loaded)
  if (isAdmin && !isLoading) {
    return (
      <FooterEditable
        config={footerConfig}
        onSave={saveFooterConfig}
        isSaving={isSaving}
      />
    );
  }

  return (
    <footer className="bg-navy-dark border-t-4 border-t-rust text-white">
      {/* Header Banner */}
      <div className="container-custom pt-16 pb-10 border-b border-white/10">
        <h2 className="font-heading font-black text-2xl md:text-3xl text-white text-center uppercase tracking-[-0.01em]">
          {footerConfig.bannerHeading}
        </h2>
        <div className="rust-rule-centered mt-4 mb-0" />
      </div>

      {/* Main Footer Links */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {footerConfig.sections.map((section) => (
            <div key={section.id}>
              <h3 className="font-heading font-extrabold text-[#F07B5B] text-[13px] uppercase mb-4 tracking-[0.1em]">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.id}>
                    {link.disabled ? (
                      <span className="text-white/40 text-sm cursor-not-allowed">
                        {link.label}
                      </span>
                    ) : link.isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/75 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-white/75 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="container-custom pb-14">
        <div className="bg-navy/70 border border-white/10 border-t-[3px] border-t-rust rounded-xl py-10 px-6 text-center space-y-5">
          <p className="text-white/90 text-lg font-medium">
            {footerConfig.ctaHeading}
          </p>
          <a
            href={footerConfig.ctaPhone}
            className="inline-block text-white text-3xl md:text-4xl font-heading font-black tracking-tight hover:text-[#F07B5B] transition-colors"
          >
            {footerConfig.ctaPhoneDisplay}
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button
              variant="outline"
              className="bg-white border-2 border-white text-navy hover:bg-white/90 hover:text-navy font-heading font-extrabold uppercase tracking-[0.07em] px-8 py-3.5 h-auto rounded-[6px]"
              asChild
            >
              <a href={footerConfig.button1Link} target={footerConfig.button1IsExternal ? "_blank" : undefined} rel={footerConfig.button1IsExternal ? "noopener noreferrer" : undefined}>
                {footerConfig.button1Text}
              </a>
            </Button>
            <Button
              className="bg-rust hover:bg-rust-dark text-white border-2 border-rust font-heading font-extrabold uppercase tracking-[0.07em] px-8 py-3.5 h-auto rounded-[6px]"
              asChild
            >
              <a href={footerConfig.button2Link} target={footerConfig.button2IsExternal ? "_blank" : undefined} rel={footerConfig.button2IsExternal ? "noopener noreferrer" : undefined}>
                {footerConfig.button2Text}
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <p className="text-white/55 text-sm text-center">
            {footerConfig.copyrightText}
            {' '}•{' '}
            <Link href="/farmington-mo" className="underline hover:text-white/80 transition-colors">
              Farmington, MO Sales Lot
            </Link>
            {' '}•{' '}
            Website by <a href="https://plyntr.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80 transition-colors">Plyntr, LLC</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
