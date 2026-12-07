/**
 * StylesBarn Page Defaults
 * CMS-first architecture defaults
 */

import { cloudinaryImages } from '@/lib/cloudinary';
const barnCabin1 = '/assets/barn-cabin-1.jpg';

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

export interface StylesBarnContent {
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
  otherStylesHeader: string;
  otherStylesDescription: string;

  // Storage options
  storageOptions: OptionItem[];

  // Cabin options
  cabinOptions: OptionItem[];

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

export const stylesBarnDefaults: StylesBarnContent = {
  // Meta
  metaTitle: 'Barn Style Buildings | Summit Portable Buildings',
  metaDescription: 'Explore our Barn style buildings with gambrel roofs. Choose from Economy, Budget Pro, Pro, Cabin, or Garage options.',

  // Hero section
  heroTagline: '← Back to Styles',
  heroHeading: 'Barn Style',
  heroSubheading: 'Gambrel Roof — Maximum overhead storage with iconic barn appeal',

  // Section headers
  storageHeader: 'Storage',
  cabinsHeader: 'Cabins & Tiny Homes',
  otherStylesHeader: 'Looking for Something Different?',
  otherStylesDescription: 'Explore our other building styles to find the perfect fit for your needs.',

  // Storage options
  storageOptions: [
    {
      id: 'economy',
      name: 'Economy',
      description: 'Our most economical storage building. Lowest cost per square foot.',
      features: ['Horizontal metal siding only', '5\' walls', '2 lofts & ladder included'],
      image: cloudinaryImages.economyShed3,
      link: '/styles/economy-shed',
      openInNewTab: false,
    },
    {
      id: 'budget-pro-lofted-barn',
      name: 'Painted Budget Pro+ Lofted Barn',
      description: 'Classic barn styling at an affordable price.',
      features: ['6\' 4.5" walls', 'Overhead storage loft', '5/8" T&G subfloor'],
      image: cloudinaryImages.budgetProLoftedBarn,
      link: '/styles/budget-pro-lofted-barn',
      openInNewTab: false,
    },
    {
      id: 'pro-lofted-barn',
      name: 'Pro',
      description: 'Our best seller — most versatile for all purposes.',
      features: ['6\' 7.5" walls', 'Overhead storage loft', '3/4" T&G Advantech flooring'],
      image: cloudinaryImages.proLoftedBarn,
      link: '/styles/pro-lofted-barn',
      openInNewTab: false,
    },
    {
      id: 'metal-lofted-barn',
      name: 'Metal Lofted Barn',
      description: 'Vertical-rib 40-year metal roofing and siding with overhead storage loft(s).',
      features: ['Vertical-rib 40-year metal & 6\' 7.5" walls', '24" O.C. framing & 3/4" T&G subfloor', '40-year metal + 5-year craftsmanship warranty'],
      image: '/images/brochure/model-metal-lofted-barn.png',
      link: '/styles/metal-lofted-barn',
      openInNewTab: false,
    },
    {
      id: 'lofted-garage',
      name: 'Painted Pro Series Lofted Garage',
      description: 'Heavy-duty vehicle garage with gambrel roof and overhead loft.',
      features: ['9\'x7\' insulated overhead door', '6\' 7.5" walls & 12" O.C. floor joists', '16" O.C. framing & overhead loft'],
      image: '/images/brochure/model-lofted-garage.png',
      link: '/styles/lofted-garage',
      openInNewTab: false,
    },
  ],

  // Cabin options
  cabinOptions: [
    {
      id: 'barn-cabin',
      name: 'Painted Pro Series Lofted Barn Cabin',
      description: 'Classic barn styling with Painted LP SmartSide, 4\' front porch, and overhead loft.',
      features: ['Gambrel roof', '4\' front porch', '3 single-pane windows & overhead loft'],
      image: barnCabin1,
      link: '/styles/barn-cabin',
      openInNewTab: false,
    },
  ],

  // Other styles
  otherStyles: [
    { id: 'utility', name: 'Utility', subtitle: 'Traditional A-Frame Roof', image: cloudinaryImages.utilityShed3, link: '/styles/utility', openInNewTab: false },
    { id: 'modern', name: 'Modern', subtitle: 'Single Slope Roof', image: cloudinaryImages.modernShed, link: '/styles/modern', openInNewTab: false },
    { id: 'greenhouse', name: 'Greenhouse', subtitle: 'Grow Year-Round', image: cloudinaryImages.greenhouse1, link: '/styles/greenhouse', openInNewTab: false },
    { id: 'animal-shelters', name: 'Animal Shelters', subtitle: 'Kennels & Coops', image: cloudinaryImages.animalShelter1, link: '/styles/animal-shelters', openInNewTab: false },
  ],

  // CTA section
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your perfect barn style building online in minutes',
  ctaButtonText: 'Design Your Building',
  ctaButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaButtonOpenInNewTab: true,
};
