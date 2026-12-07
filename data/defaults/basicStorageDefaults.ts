/**
 * BasicStorage Page Defaults
 * CMS-first architecture defaults
 */

import { cloudinaryImages } from '@/lib/cloudinary';

export interface ModelItem {
  id: string;
  name: string;
  tagline: string;
  features: string[];
  image: string;
  gallery: string[];
  detailLink: string;
  detailLinkOpenInNewTab: boolean;
  designLink: string;
  designLinkOpenInNewTab: boolean;
}

export interface QuickNavItem {
  id: string;
  name: string;
  image: string;
}

export interface BasicStorageContent {
  // Meta
  metaTitle: string;
  metaDescription: string;

  // Quick Nav
  quickNavTitle: string;
  quickNavItems: QuickNavItem[];

  // Models
  models: ModelItem[];

  // CTA section
  ctaHeading: string;
  ctaDescription: string;
  ctaPhoneText: string;
  ctaPhoneNumber: string;
  ctaSecondaryButtonText: string;
  ctaSecondaryButtonLink: string;
  ctaSecondaryButtonOpenInNewTab: boolean;

  // Allow dynamic fields
  [key: string]: unknown;
}

export const basicStorageDefaults: BasicStorageContent = {
  // Meta
  metaTitle: 'Basic Storage Sheds | Summit Portable Buildings',
  metaDescription: 'Explore our basic storage sheds including Utility Sheds, Side Utility, and Lofted Barns. Affordable, practical storage solutions built to last.',

  // Quick Nav
  quickNavTitle: 'Basic Storage',
  quickNavItems: [
    { id: 'budget-pro-utility', name: 'Painted Budget Pro+ Utility', image: cloudinaryImages.budgetProUtility },
    { id: 'budget-pro-lofted-barn', name: 'Painted Budget Pro+ Lofted Barn', image: cloudinaryImages.budgetProLoftedBarn },
    { id: 'metal-utility', name: 'Metal Utility', image: '/images/brochure/model-metal-utility.png' },
    { id: 'metal-lofted-barn', name: 'Metal Lofted Barn', image: '/images/brochure/model-metal-lofted-barn.png' },
    { id: 'economy', name: 'Economy', image: cloudinaryImages.economy },
  ],

  // Models
  models: [
    {
      id: 'budget-pro-utility',
      name: 'Painted Budget Pro+ Utility',
      tagline: 'Simple, versatile storage for any property.',
      features: [
        'Double doors for easy access',
        'A-frame roof design',
        '6\' 4.5" (76.5") Wall Height',
      ],
      image: cloudinaryImages.budgetProUtility,
      gallery: [cloudinaryImages.budgetProUtility, cloudinaryImages.budgetProUtility2, cloudinaryImages.budgetProUtility3],
      detailLink: '/styles/budget-pro-utility',
      detailLinkOpenInNewTab: false,
      designLink: 'https://summitbuildings.shedpro.co/',
      designLinkOpenInNewTab: true,
    },
    {
      id: 'budget-pro-lofted-barn',
      name: 'Painted Budget Pro+ Lofted Barn',
      tagline: 'Extra storage up top with classic barn styling.',
      features: [
        'Overhead loft for extra storage',
        'Gambrel roof design',
        '6\' 4.5" (76.5") Wall Height',
      ],
      image: cloudinaryImages.budgetProLoftedBarn,
      gallery: [cloudinaryImages.budgetProLoftedBarn, cloudinaryImages.budgetProLoftedBarn2, cloudinaryImages.budgetProLoftedBarn3],
      detailLink: '/styles/budget-pro-lofted-barn',
      detailLinkOpenInNewTab: false,
      designLink: 'https://summitbuildings.shedpro.co/',
      designLinkOpenInNewTab: true,
    },
    {
      id: 'metal-utility',
      name: 'Metal Utility',
      tagline: 'Vertical-rib 40-year metal A-frame utility shed with 7\' 9" walls and 3/4" T&G subfloor.',
      features: [
        'Vertical-rib 40-year metal panels & double 36" doors (single 48" on 8\' wide)',
        '7\' 9" (93") walls & 24" O.C. studs & rafters',
        '3/4" T&G subfloor, ridge vent & moisture barrier',
      ],
      image: '/images/brochure/model-metal-utility.png',
      gallery: ['/images/brochure/model-metal-utility.png', cloudinaryImages.utilityShed4],
      detailLink: '/styles/metal-utility',
      detailLinkOpenInNewTab: false,
      designLink: 'https://summitbuildings.shedpro.co/',
      designLinkOpenInNewTab: true,
    },
    {
      id: 'metal-lofted-barn',
      name: 'Metal Lofted Barn',
      tagline: 'Vertical-rib 40-year metal gambrel barn with overhead loft(s) and 3/4" T&G subfloor.',
      features: [
        'Vertical-rib 40-year metal panels, overhead loft(s) & double 36" doors',
        '6\' 7.5" (79.5") walls & 24" O.C. studs & rafters',
        '3/4" T&G subfloor, ridge vent & moisture barrier',
      ],
      image: '/images/brochure/model-metal-lofted-barn.png',
      gallery: ['/images/brochure/model-metal-lofted-barn.png', cloudinaryImages.loftedBarn1, cloudinaryImages.loftedBarn2, cloudinaryImages.loftedBarn4],
      detailLink: '/styles/metal-lofted-barn',
      detailLinkOpenInNewTab: false,
      designLink: 'https://summitbuildings.shedpro.co/',
      designLinkOpenInNewTab: true,
    },
    {
      id: 'economy',
      name: 'Economy',
      tagline: 'Affordable horizontal-metal storage without compromise.',
      features: [
        'Horizontal metal siding',
        'Budget-friendly option',
        'Quality construction',
      ],
      image: cloudinaryImages.economy,
      gallery: [cloudinaryImages.economy, cloudinaryImages.economyShed6, cloudinaryImages.economyShed7, cloudinaryImages.economyShed8, cloudinaryImages.economyShed9],
      detailLink: '/styles/economy-shed',
      detailLinkOpenInNewTab: false,
      designLink: 'https://summitbuildings.shedpro.co/',
      designLinkOpenInNewTab: true,
    },
  ],

  // CTA section
  ctaHeading: "Can't Decide? We Can Help.",
  ctaDescription: "Call us and we'll help you choose the perfect building for your needs.",
  ctaPhoneText: 'Call 573-747-4700',
  ctaPhoneNumber: 'tel:5737474700',
  ctaSecondaryButtonText: 'View All Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,
};
