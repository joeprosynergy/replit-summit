/**
 * Summit Cabin Page Defaults
 * CMS-first architecture defaults for the Summit Cabin product page.
 * INDIVIDUAL TREATMENT - Has unique features structure
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  SidingCategory,
  UpgradeCategory,
  getGlobalPaintSwatches,
  getGlobalMetalSwatches,
  getGlobalUrethaneSwatches,
  getGlobalVinylSwatches,
} from './productPageTypes';

// Cabin siding options (Painted LP SmartSide standard per brochure p.9)
const CABIN_SIDING_CATEGORIES: SidingCategory[] = [
  { id: 'paint', title: 'Paint Siding Options (LP SmartSide)', colors: getGlobalPaintSwatches() },
  { id: 'metal', title: 'Metal Roof & Trim Options', colors: getGlobalMetalSwatches() },
  { id: 'urethane', title: 'Urethane Siding Options', colors: getGlobalUrethaneSwatches() },
  { id: 'vinyl', title: 'Vinyl Siding Options', colors: getGlobalVinylSwatches() },
];

// Cabin-specific upgrades
const CABIN_UPGRADES: UpgradeCategory[] = [
  {
    id: 'doors',
    category: 'Doors',
    items: [
      'Single 36" Wood Door',
      'Double 36" Wood Doors',
      'Single/Double 36" 6 Panel Fiberglass Door',
      'Single/Double 36" Solid Pre-Hung Door',
      'Single/Double 36" 9 Lite Pre-Hung Door',
      'Dead Bolt for Steel Door(s)',
      'Custom Colored Doors',
    ],
  },
  {
    id: 'windows',
    category: 'Windows',
    items: [
      '24"x36" Window (Single Pane)',
      '36"x36" Window (Single Pane)',
      '24"x36" Vinyl Insulated Double-Pane Window w/ grid',
      '36"x36" Vinyl Insulated Double-Pane Window w/ grid',
      '9" Vinyl Shutters (set)',
      '12" Vinyl Shutters (set)',
      'Flower Boxes',
    ],
  },
  {
    id: 'flooring-ramps',
    category: 'Flooring & Ramps',
    items: [
      'Pressure Treated Floor',
      '12"x48" Adjustable Ramp (Aluminum)',
      'Brackets & 2 – 12"x48" Ramps',
      '4\'x4.5\' Treated Wood Ramp',
      '6\'x4.5\' Treated Wood Ramp',
      '9\'x4.5\' Treated Wood Ramp',
    ],
  },
  {
    id: 'porch',
    category: 'Porch Options',
    items: [
      'Porch Railing (per foot)',
      'Porch Placement on Side of Building',
      '4\' Treated Wood Fold Up Lean To Porch',
      '6\' Treated Wood Fold Up Lean To Porch',
      'Porch Steps',
    ],
  },
  {
    id: 'extras',
    category: 'Extras',
    items: [
      'Electrical Package (100 Amp Box, 2 receptacles, 2 lights/switch)',
      'Additional Light or Receptacle (each)',
      'Spray Foam Insulation (Floor, Walls & Ceiling)',
      'Optional Interior Partition Wall',
      'Optional 7/12 Roof Pitch',
      'D-Log Siding Upgrade',
      'Wainscott (metal siding) (per foot)',
      'Ridge Vent (per foot)',
      'Moisture Barrier / Single Bubble Insulation',
      'Build on Site Available',
    ],
  },
];

// Cabin-specific content interface
export interface CabinContent {
  // === META & SEO ===
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;

  // === HERO SECTION ===
  title: string;
  titleHighlight: string;
  description: string;
  secondaryDescription: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  heroButton1Text: string;
  heroButton1Link: string;
  heroButton1OpenInNewTab: boolean;
  heroButton2Text: string;
  heroButton2Link: string;
  heroButton2OpenInNewTab: boolean;

  // === GALLERY SECTION ===
  galleryImages: Array<{ src: string; alt: string }>;

  // === FEATURES SECTION ===
  featuresHeading: string;
  featuresDescription: string;
  featuresCardTitle: string;
  featuresImage: string;
  featuresImageAlt: string;
  featuresBadge: string;
  features: string[];
  designButtonText: string;
  designButtonLink: string;
  designButtonOpenInNewTab: boolean;

  // === USES SECTION ===
  usesHeading: string;
  uses: string[];
  usesNote: string;

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: string;
  sidingCategories: SidingCategory[];

  // === UPGRADES SECTION ===
  upgradesHeading: string;
  upgradeCategories: UpgradeCategory[];

  // === IMPORTANT NOTES ===
  importantNote: string;

  // === CTA SECTION ===
  ctaHeading: string;
  ctaDescription: string;
  ctaPrimaryButton: string;
  ctaPrimaryButtonLink: string;
  ctaPrimaryButtonOpenInNewTab: boolean;
  ctaSecondaryButton: string;
  ctaSecondaryButtonLink: string;
  ctaSecondaryButtonOpenInNewTab: boolean;

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: string;
    defaultLabel: string;
    stylesPath?: string;
    stylesLabel?: string;
  };

  // Allow dynamic fields
  [key: string]: unknown;
}

export const cabinDefaults: CabinContent = {
  // === META & SEO ===
  metaTitle: 'Painted Pro Series Cabin | Summit Portable Buildings',
  metaDescription: 'The Painted Pro Series Cabin is perfect for your lake lot, hunting cabin, or backyard retreat. Includes Painted LP SmartSide, 4\' porch, 36" 9-lite door, 3 windows, overhead lofts, and 5-Year Craftsmanship Warranty. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/cabin',

  // === HERO SECTION ===
  title: 'Painted Pro Series',
  titleHighlight: 'Cabin',
  description: 'The Painted Pro Series Cabin is a great building for your lake lot, hunting cabin, or backyard retreat. Includes a 4\' front porch, 36" 9-lite pre-hung door, 3 single-pane windows, and overhead lofts.',
  secondaryDescription: 'Built with Painted LP SmartSide siding, 16" O.C. framing, and a 3/4" T&G subfloor. Upgrade with double-pane windows, porch railing, spray foam insulation, or an electrical package to fit your exact plans.',
  subtitle: 'Painted Pro Series • 4\' Porch & Overhead Lofts',
  heroImage: cloudinaryImages.cabin1,
  heroImageAlt: 'Summit Cabin - Exterior view with porch',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Our Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: cloudinaryImages.cabin1, alt: 'Summit Cabin - Exterior view with porch' },
    { src: cloudinaryImages.cabin2, alt: 'Summit Cabin - Interior finished view' },
    { src: cloudinaryImages.cabin3, alt: 'Summit Cabin - Side view' },
    { src: cloudinaryImages.cabin4, alt: 'Summit Cabin - Interior details' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Built for Living & Relaxation',
  featuresDescription: 'The possibilities are endless with a Summit Cabin. Whether it\'s a tiny home, hunting cabin, or lake retreat — every inch of space can be utilized to perfection. Fully customizable to your needs.',
  featuresCardTitle: 'Painted Pro Series Cabin Standard Features',
  featuresImage: cloudinaryImages.cabin2,
  featuresImageAlt: 'Summit Cabin - Interior',
  featuresBadge: '5-Year Craftsmanship Warranty',
  features: [
    'Painted LP SmartSide Siding (50-Yr Siding / 25-Yr Paint Warranty)',
    '36" 9-Lite Pre-Hung Entry Door',
    "4' Front Porch",
    "3 – 2'x3' Single-Pane Windows",
    'Overhead Lofts',
    '7\' 9.5" (93.5") Wall Height',
    '16" O.C. Wall Studs & Roof Rafters',
    '3/4" T&G Advantech Subfloor',
    'Gable Vents + Full Length Ridge Vents',
    'Drip Edge w/ Moisture Barrier',
    '40-Year Metal Roof',
    '5-Year Craftsmanship Warranty',
  ],
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For',
  uses: [
    'Lake Lot Cabin',
    'Hunting Cabin',
    'Tiny Home',
    'Guest House',
    'Kids Play House',
    'Home Office',
    'Art Studio',
    'She Shed / Man Cave',
    'Backyard Retreat',
  ],
  usesNote: 'The built-in porch provides the perfect spot to relax and enjoy the outdoors. Large windows bring in natural light, reducing the need for electricity during the day.',

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: 'COLOR AND MATERIAL OPTIONS',
  sidingCategories: CABIN_SIDING_CATEGORIES,

  // === UPGRADES SECTION ===
  upgradesHeading: 'Available Upgrades',
  upgradeCategories: CABIN_UPGRADES,

  // === IMPORTANT NOTES ===
  importantNote: '*Free delivery within 50 miles. Double-pane windows, porch railing, spray foam insulation, and electrical package are popular upgrades. Prices subject to change without notice.',

  // === CTA SECTION ===
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your perfect cabin online or contact us for a free quote.',
  ctaPrimaryButton: 'Build Your Own',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'See More Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/deluxe-storage-cabins#cabins-tiny-home',
    defaultLabel: '← Back to Deluxe Storage & Cabins',
    stylesPath: '/styles/utility',
    stylesLabel: '← Back to Styles',
  },
};
