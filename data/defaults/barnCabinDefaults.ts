/**
 * Barn Cabin (Lofted Cabin) Page Defaults
 * CMS-first architecture defaults for the Lofted Cabin product page.
 */

const barnCabin1 = '/assets/barn-cabin-1.jpg';
const barnCabin2 = '/assets/barn-cabin-2.jpg';
const barnCabin3 = '/assets/barn-cabin-3.jpg';
const barnCabin4 = '/assets/barn-cabin-4.jpg';
const barnCabin5 = '/assets/barn-cabin-5.jpg';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalPaintMetalSiding,
  UpgradeCategory,
} from './productPageTypes';

// Custom upgrades for Barn Cabin
const BARN_CABIN_UPGRADES: UpgradeCategory[] = [
  {
    id: 'doors',
    category: 'Doors',
    items: [
      'Single 36" Wood Door',
      'Double 36" Wood Doors',
      'Single/Double 36" 6 Panel Fiberglass Door',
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
      '4\' Treated Wood Porch',
      '6\' Treated Wood Porch',
      'Porch Steps',
    ],
  },
  {
    id: 'extras',
    category: 'Extras',
    items: [
      'Spray Foam Insulation (Floor, Walls & Ceiling)',
      'Optional Interior Partition Wall',
      'Electrical Package (100 Amp Box, 2 receptacles, 2 lights/switch)',
      'Additional Light or Receptacle (each)',
      'Additional Lofts',
      'Wainscott (metal siding) (per foot)',
      'Ridge Vent (per foot)',
      'Moisture Barrier / Single Bubble Insulation',
      'Build on Site Available',
    ],
  },
];

export const barnCabinConfig: ProductPageConfig = {
  slug: 'barn-cabin',
  productName: 'Painted Pro Series Lofted Barn Cabin',
  showGallerySection: true,
  showFeaturesSection: true,
  showUsesSection: true,
  showSidingSection: true,
  showUpgradesSection: true,
  showImportantNote: false,
  galleryColumns: 4,
  ctaVariant: 'gradient',
  maxFeatures: 16,
  maxUses: 12,
  maxGalleryImages: 8,
};

export const barnCabinDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Painted Pro Series Lofted Barn Cabin | Summit Portable Buildings',
  metaDescription: 'The Painted Pro Series Lofted Barn Cabin features a classic gambrel roof, Painted LP SmartSide, 4\' front porch, 3 single-pane windows, overhead loft, and 5-Year Craftsmanship Warranty. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/barn-cabin',

  // === HERO SECTION ===
  title: 'Painted Pro Series',
  titleHighlight: 'Lofted Barn Cabin',
  titlePosition: 'after',
  description: 'The Painted Pro Series Lofted Barn Cabin combines classic gambrel barn styling with cabin comfort. Includes Painted LP SmartSide siding, a 4\' front porch, 36" 9-lite pre-hung entry door, 3 windows, and overhead loft space.',
  secondaryDescription: 'Perfect for lake lots, hunting properties, or as a backyard guest house. The barn-style roofline gives you more usable space than traditional cabins, and the included porch adds charm and functionality.',
  heroImage: barnCabin1,
  heroImageAlt: 'Lofted Cabin',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: barnCabin1, alt: 'Lofted Cabin - Exterior view with porch' },
    { src: barnCabin2, alt: 'Lofted Cabin - Blue exterior with porch' },
    { src: barnCabin3, alt: 'Lofted Cabin - Interior with loft space' },
    { src: barnCabin4, alt: 'Lofted Cabin - Interior view toward door' },
    { src: barnCabin5, alt: 'Lofted Cabin - Gray exterior front view' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Classic Barn Style',
  featuresHighlight: 'Living Space',
  featuresDescription: 'The gambrel roof design maximizes overhead space with an overhead loft, while the included 4\' front porch creates a welcoming outdoor entryway.',
  featureImage: barnCabin5,
  featureImageAlt: 'Painted Pro Series Lofted Barn Cabin - Details',
  featureBadge: '5-Year Craftsmanship Warranty',
  featuresCardTitle: 'Painted Pro Series Lofted Barn Cabin Features',
  features: [
    'Painted LP SmartSide Siding (50-Yr Siding / 25-Yr Paint Warranty)',
    '36" 9-Lite Pre-Hung Entry Door',
    "4' Front Porch",
    "3 – 2'x3' Single-Pane Windows",
    'Overhead Loft',
    '6\' 7.5" (79.5") Interior Wall Height',
    '16" O.C. Wall Studs & Roof Rafters',
    '3/4" T&G Advantech Subfloor',
    'Gable Vents + Full Length Ridge Vents',
    'Drip Edge w/ Moisture Barrier',
    'Gambrel (Barn) Roof Style w/ 40-Year Metal Roof',
    '5-Year Craftsmanship Warranty',
  ],
  featureNote: '*Shown in select photos with Porch Railing upgrade. Porch railing, double-pane windows, spray foam insulation, and electrical package are popular upgrades.',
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
    'Home Office',
    'She Shed / Man Cave',
    'Backyard Retreat',
    'Art Studio',
    'Workshop with Storage',
  ],
  usesNote: 'The dual lofts provide excellent storage or sleeping space, while the covered porch is perfect for morning coffee or evening relaxation.',

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: 'COLOR OPTIONS',
  sidingCategories: createGlobalPaintMetalSiding(),

  // === UPGRADES SECTION ===
  showUpgradesSection: true,
  upgradeHeading: 'UPGRADE OPTIONS',
  upgradeCategories: BARN_CABIN_UPGRADES,

  // === IMPORTANT NOTES ===
  showImportantNote: false,

  // === CTA SECTION ===
  ctaHeading: 'Ready to Build Your Lofted Cabin?',
  ctaDescription: 'Design your perfect barn-style cabin online in minutes, or browse our in-stock inventory for immediate availability.',
  ctaVariant: 'gradient',
  ctaPrimaryButton: 'Build Your Own',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'Browse Inventory',
  ctaSecondaryButtonLink: 'https://summitportablebuildings.shedsuite.com/821',
  ctaSecondaryButtonOpenInNewTab: true,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/deluxe-storage-cabins#cabins-tiny-home',
    defaultLabel: '← Back to Deluxe Storage & Cabins',
    stylesPath: '/styles/barn',
    stylesLabel: '← Back to Barn Styles',
  },
};
