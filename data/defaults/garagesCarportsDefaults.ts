/**
 * GaragesCarports Page Defaults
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
  inventoryButtonText: string;
  inventoryLink: string;
  inventoryLinkOpenInNewTab: boolean;
}

export interface QuickNavItem {
  id: string;
  name: string;
  image: string;
}

export interface GaragesCarportsContent {
  // Meta
  metaTitle: string;
  metaDescription: string;

  // Quick Nav
  quickNavTitle: string;
  quickNavItems: QuickNavItem[];

  // Models
  models: ModelItem[];

  // Carport 3D configurator (Legacy Buildings) - shown on the Carports & RV Covers model cards
  carportDesignButtonText: string;
  carportDesignButtonLink: string;
  carportDesignButtonOpenInNewTab: boolean;
  rvDesignButtonText: string;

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

export const garagesCarportsDefaults: GaragesCarportsContent = {
  // Meta
  metaTitle: 'Garages & Carports | Summit Portable Buildings',
  metaDescription: 'Explore our garages, carports, and RV covers. Heavy-duty steel construction provides superior protection for your vehicles and equipment.',

  // Quick Nav
  quickNavTitle: 'Garages & Carports',
  quickNavItems: [
    { id: 'garage', name: 'Garage', image: cloudinaryImages.garage1 },
    { id: 'lofted-garage', name: 'Lofted Garage', image: '/images/brochure/model-lofted-garage.png' },
    { id: 'metal-garage', name: 'Metal Garage', image: '/images/brochure/model-metal-garage.png' },
    { id: 'carports', name: 'Carports', image: cloudinaryImages.carport1 },
    { id: 'rv-covers', name: 'RV Covers', image: cloudinaryImages.rvCover1 },
  ],

  // Models
  models: [
    {
      id: 'garage',
      name: 'Garage',
      tagline: 'Secure vehicle storage with full enclosure.',
      features: [
        '9\'x7\' insulated overhead door (Pro) or roll-up door (Metal)',
        'Floor joists 12" O.C. & 3/4" T&G subfloor',
        'Multiple size options available',
        'Perfect for vehicles & equipment',
      ],
      image: cloudinaryImages.garage1,
      gallery: [cloudinaryImages.garage1, cloudinaryImages.garage2, cloudinaryImages.garage3, cloudinaryImages.garage4],
      detailLink: '/styles/garage',
      detailLinkOpenInNewTab: false,
      inventoryButtonText: 'Browse Our Inventory',
      inventoryLink: '',
      inventoryLinkOpenInNewTab: false,
    },
    {
      id: 'lofted-garage',
      name: 'Painted Pro Series Lofted Garage',
      tagline: 'Vehicle storage on the floor plus overhead barn loft.',
      features: [
        '9\'x7\' insulated overhead garage door w/ lock & 36" pre-hung entry door',
        '6\' 7.5" walls, overhead loft & 16" O.C. studs & rafters',
        'Heavy-duty floor joists 12" O.C. & 3/4" T&G subfloor',
        '5-year craftsmanship warranty',
      ],
      image: '/images/brochure/model-lofted-garage.png',
      gallery: ['/images/brochure/model-lofted-garage.png', cloudinaryImages.garage1, cloudinaryImages.garage3, cloudinaryImages.garage4],
      detailLink: '/styles/lofted-garage',
      detailLinkOpenInNewTab: false,
      inventoryButtonText: 'Browse Our Inventory',
      inventoryLink: '',
      inventoryLinkOpenInNewTab: false,
    },
    {
      id: 'metal-garage',
      name: 'Metal Garage',
      tagline: '40-year metal siding and roof built for vehicles & equipment.',
      features: [
        '9\'x7\' roll-up door standard (insulated overhead door optional)',
        '36" solid entry door w/ keys & 1 – 2\'x3\' single-pane window',
        'Floor joists 12" O.C., 3/4" T&G subfloor & 24" O.C. studs & rafters',
        '5-year craftsmanship + 40-year metal material warranty',
      ],
      image: '/images/brochure/model-metal-garage.png',
      gallery: ['/images/brochure/model-metal-garage.png', cloudinaryImages.garage1, cloudinaryImages.garage3, cloudinaryImages.garage4],
      detailLink: '/styles/metal-garage',
      detailLinkOpenInNewTab: false,
      inventoryButtonText: 'Browse Our Inventory',
      inventoryLink: '',
      inventoryLinkOpenInNewTab: false,
    },
    {
      id: 'carports',
      name: 'Carports',
      tagline: 'Heavy-duty steel protection for your vehicles.',
      features: [
        'Hurricane & tornado rated',
        'Protection from sun, rain & wind',
        'Commercial or residential use',
        'Multiple roof styles available',
      ],
      image: cloudinaryImages.carport1,
      gallery: [cloudinaryImages.carport1, cloudinaryImages.carport2, cloudinaryImages.carport3],
      detailLink: '/styles/carports',
      detailLinkOpenInNewTab: false,
      inventoryButtonText: 'Browse Our Inventory',
      inventoryLink: '',
      inventoryLinkOpenInNewTab: false,
    },
    {
      id: 'rv-covers',
      name: 'RV Covers',
      tagline: 'Protect your recreational vehicle investment.',
      features: [
        'Extra tall clearance for RVs',
        'Keep your vehicle in tip-top shape',
        'Optional full or partial enclosure',
        'Various widths and lengths available',
      ],
      image: cloudinaryImages.rvCover1,
      gallery: [cloudinaryImages.rvCover1, cloudinaryImages.rvCover2, cloudinaryImages.rvCover3],
      detailLink: '/styles/carports',
      detailLinkOpenInNewTab: false,
      inventoryButtonText: 'Browse Our Inventory',
      inventoryLink: '',
      inventoryLinkOpenInNewTab: false,
    },
  ],

  // Carport 3D configurator (Legacy Buildings) - shown on the Carports & RV Covers model cards
  carportDesignButtonText: 'Design Your Carport in 3D',
  carportDesignButtonLink: 'https://custom3dbuilder.legacybuildings.us/?dealer=SummitPortableBuildings',
  carportDesignButtonOpenInNewTab: true,
  rvDesignButtonText: 'Design Your RV Cover in 3D',

  // CTA section
  ctaHeading: "Can't Decide? We Can Help.",
  ctaDescription: "Call us and we'll help you choose the perfect building for your needs.",
  ctaPhoneText: 'Call 573-747-4700',
  ctaPhoneNumber: 'tel:5737474700',
  ctaSecondaryButtonText: 'View All Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,
};
