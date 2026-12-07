/**
 * StylesUtility Page Defaults
 * CMS-first architecture defaults
 */

import { cloudinaryImages } from '@/lib/cloudinary';

export interface OptionItem {
  id: string;
  name: string;
  description: string;
  features: string[];
  image: string;
  link: string;
  openInNewTab: boolean;
}

export interface OtherStyleItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  link: string;
  openInNewTab: boolean;
}

export interface StylesUtilityContent {
  // Meta
  metaTitle: string;
  metaDescription: string;

  // Hero section
  heroTagline: string;
  heroHeading: string;
  heroSubheading: string;

  // Section headers
  storageHeader: string;
  cabinsHeader: string;
  garagesHeader: string;
  otherStylesHeader: string;
  otherStylesDescription: string;

  // Storage options
  storageOptions: OptionItem[];

  // Cabin options
  cabinOptions: OptionItem[];

  // Garage options
  garageOptions: OptionItem[];

  // Other styles
  otherStyles: OtherStyleItem[];

  // CTA section
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  ctaButtonOpenInNewTab: boolean;

  // Allow dynamic fields
  [key: string]: unknown;
}

export const stylesUtilityDefaults: StylesUtilityContent = {
  // Meta
  metaTitle: 'Utility Style Buildings | Summit Portable Buildings',
  metaDescription: 'Explore our Utility style buildings with traditional A-frame roofs. Choose from Economy, Budget Pro, Pro, Cabin, Garage, or Carport options.',

  // Hero section
  heroTagline: '← Back to Styles',
  heroHeading: 'Utility Style',
  heroSubheading: 'Traditional A-Frame Roof — Classic design with timeless appeal',

  // Section headers
  storageHeader: 'Storage',
  cabinsHeader: 'Cabins & Tiny Homes',
  garagesHeader: 'Garages & Carports',
  otherStylesHeader: 'Looking for Something Different?',
  otherStylesDescription: 'Explore our other building styles to find the perfect fit for your needs.',

  // Storage options
  storageOptions: [
    {
      id: 'economy',
      name: 'Economy',
      description: 'Our most economical storage building. Lowest cost per square foot.',
      features: ['Horizontal metal siding only', '6\'6" walls', 'Double 36" or single 48" door'],
      image: cloudinaryImages.economy,
      link: '/styles/economy-shed',
      openInNewTab: false,
    },
    {
      id: 'budget-pro-utility',
      name: 'Painted Budget Pro+ Utility',
      description: 'Dependable Painted LP SmartSide storage at an affordable price.',
      features: ['6\' 4.5" walls', 'Double 36" doors w/ lock', '5/8" T&G subfloor'],
      image: cloudinaryImages.budgetProUtility,
      link: '/styles/budget-pro-utility',
      openInNewTab: false,
    },
    {
      id: 'pro-utility',
      name: 'Pro',
      description: 'Premium quality with superior workmanship.',
      features: ['7\' 9.5" walls & 5/12 roof pitch', '3/4" T&G Advantech flooring', 'Moisture barrier & drip edge'],
      image: cloudinaryImages.proUtility,
      link: '/styles/pro-utility-shed',
      openInNewTab: false,
    },
    {
      id: 'metal-utility',
      name: 'Metal Utility',
      description: 'Vertical-rib 40-year metal panels with tall walls and a 3/4" T&G subfloor.',
      features: ['Vertical-rib 40-year metal & 7\' 9" walls', '24" O.C. framing & 3/4" T&G subfloor', '40-year metal + 5-year craftsmanship warranty'],
      image: '/images/brochure/model-metal-utility.png',
      link: '/styles/metal-utility',
      openInNewTab: false,
    },
  ],

  // Cabin options
  cabinOptions: [
    {
      id: 'cabin',
      name: 'Painted Pro Series Cabin',
      description: 'Perfect for lake lots, hunting cabins, or backyard retreats.',
      features: ['Painted LP SmartSide', '4\' front porch', '3 – 2\'x3\' single-pane windows & overhead lofts'],
      image: cloudinaryImages.cabinShed,
      link: '/styles/cabin',
      openInNewTab: false,
    },
  ],

  // Garage options
  garageOptions: [
    {
      id: 'garage',
      name: 'Garage',
      description: 'Built to handle vehicle weight with easy access.',
      features: ['9\'x7\' insulated overhead door', '7\' 9.5" walls', 'Floor joists 12" OC'],
      image: cloudinaryImages.garage,
      link: '/styles/garage',
      openInNewTab: false,
    },
    {
      id: 'metal-garage',
      name: 'Metal Garage',
      description: '40-year metal vehicle garage with heavy-duty 12" O.C. floor joists.',
      features: ['9\'x7\' roll-up door standard (overhead optional)', '7\' 9" walls & 24" O.C. framing', '40-year metal + 5-year craftsmanship warranty'],
      image: '/images/brochure/model-metal-garage.png',
      link: '/styles/metal-garage',
      openInNewTab: false,
    },
    {
      id: 'carport',
      name: 'Carport',
      description: 'Steel protection from sun, rain, and wind.',
      features: ['Heavy-duty steel frame', 'Multiple size options', 'Hurricane rated'],
      image: cloudinaryImages.carport,
      link: '/styles/carports',
      openInNewTab: false,
    },
  ],

  // Other styles
  otherStyles: [
    { id: 'barn', name: 'Barn', subtitle: 'Gambrel Roof', image: cloudinaryImages.sideLoftedBarn4, link: '/styles/barn', openInNewTab: false },
    { id: 'modern', name: 'Modern', subtitle: 'Single Slope Roof', image: cloudinaryImages.modernShed, link: '/styles/modern', openInNewTab: false },
    { id: 'greenhouse', name: 'Greenhouse', subtitle: 'Grow Year-Round', image: cloudinaryImages.greenhouse1, link: '/styles/greenhouse', openInNewTab: false },
    { id: 'animal-shelters', name: 'Animal Shelters', subtitle: 'Kennels & Coops', image: cloudinaryImages.animalShelter1, link: '/styles/animal-shelters', openInNewTab: false },
  ],

  // CTA section
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your perfect utility building online in minutes',
  ctaButtonText: 'Design Your Building',
  ctaButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaButtonOpenInNewTab: true,
};
