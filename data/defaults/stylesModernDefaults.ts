/**
 * StylesModern Page Defaults
 * CMS-first architecture defaults
 */

const modernShed1 = '/assets/modern-shed-1.jpg';

export interface OptionItem {
  id: string;
  name: string;
  description: string;
  features: string[];
  image: string;
  link: string;
  openInNewTab: boolean;
}

export interface StylesModernContent {
  // Meta
  metaTitle: string;
  metaDescription: string;

  // Hero section
  heroTagline: string;
  heroHeading: string;
  heroSubheading: string;

  // Section header
  sectionTitle: string;

  // Options
  options: OptionItem[];

  // CTA section
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  ctaButtonOpenInNewTab: boolean;

  // Allow dynamic fields
  [key: string]: unknown;
}

export const stylesModernDefaults: StylesModernContent = {
  // Meta
  metaTitle: 'Modern Style Buildings | Summit Portable Buildings',
  metaDescription: 'Explore our Modern style shed with a single slope roof, LP SmartSide siding, and clean contemporary lines.',

  // Hero section
  heroTagline: '← Back to Styles',
  heroHeading: 'Modern Style',
  heroSubheading: 'Single Slope Roof — Contemporary design with clean, sleek lines',

  // Section header
  sectionTitle: 'Modern Style Shed',

  // Options (Modern style shed only — standalone garages live under Garages & Carports)
  options: [
    {
      id: 'pro',
      name: 'Pro Modern Shed',
      description: 'Premium quality with single slope roof and contemporary design.',
      features: ['LP SmartSide siding', '2x6 floor joists 12" OC', '6" Overhangs', 'Single slope roof'],
      image: modernShed1,
      link: '/styles/modern-shed',
      openInNewTab: false,
    },
  ],

  // CTA section
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your perfect modern building online in minutes',
  ctaButtonText: 'Design Your Building',
  ctaButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaButtonOpenInNewTab: true,
};
