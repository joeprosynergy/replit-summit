/**
 * Metal Utility Page Defaults
 * CMS-first architecture defaults for the Metal Building Series: Utility product page (Brochure p.14).
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalMetalOnlySiding,
  DEFAULT_UPGRADE_CATEGORIES,
} from './productPageTypes';

export const metalUtilityConfig: ProductPageConfig = {
  slug: 'metal-utility',
  productName: 'Metal Utility',
  showGallerySection: true,
  showFeaturesSection: true,
  showUsesSection: true,
  showSidingSection: true,
  showUpgradesSection: true,
  showImportantNote: true,
  galleryColumns: 3,
  ctaVariant: 'gradient',
  maxFeatures: 14,
  maxUses: 12,
  maxGalleryImages: 8,
};

export const metalUtilityDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Metal Utility Shed | Summit Portable Buildings',
  metaDescription:
    'Summit Metal Building Series Utility Shed offers durable 40-year metal panels, 7\' 9" walls, 3/4" T&G subfloor, 24" O.C. wall studs & rafters, ridge vent & moisture barrier, and 5-year craftsmanship + 40-year metal warranties. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/metal-utility',

  // === HERO SECTION ===
  title: 'METAL BUILDING SERIES',
  titleHighlight: 'METAL UTILITY',
  titlePosition: 'before',
  description:
    'A strong, low-maintenance A-frame utility shed clad in 40-year metal roofing and siding. Features tall 7\' 9" walls, a 3/4" T&G subfloor, and ridge vent with moisture barrier underlayment.',
  secondaryDescription:
    'Backed by our 5-Year Craftsmanship Warranty and 40-Year Metal Roofing & Siding Material Warranty, the Metal Utility is ready for yard gear, tools, and everyday workshop use.',
  heroImage: '/images/brochure/model-metal-utility.png',
  heroImageAlt: 'Summit Metal Building Series Utility Shed',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: '/images/brochure/model-metal-utility.png', alt: 'Summit Metal Utility - Ash Gray and Black 40-year metal panels' },
    { src: cloudinaryImages.economyShed6, alt: 'Summit Metal Utility - Gray metal with dark trim' },
    { src: cloudinaryImages.economyShed1, alt: 'Summit Metal Utility - Red metal with white trim' },
    { src: cloudinaryImages.economyShed2, alt: 'Summit Metal Utility - Dark brown metal siding' },
    { src: cloudinaryImages.economyShed7, alt: 'Summit Metal Utility - Tan with white trim' },
    { src: cloudinaryImages.economyShed8, alt: 'Summit Metal Utility - Side profile' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Durable 40-Year',
  featuresHighlight: 'Metal Utility',
  featuresDescription:
    'Step up from our Economy Utility to taller 7\' 9" walls, a heavier 3/4" T&G subfloor, ridge vent with moisture barrier underlayment, and full upgrade flexibility.',
  featureImage: '/images/brochure/model-metal-utility.png',
  featureImageAlt: 'Summit Metal Utility - Tall Walls and 40-Year Metal Panels',
  featureBadge: '40-Year Metal Series',
  featuresCardTitle: 'Metal Utility Features',
  features: [
    'Double 36" Doors (8\' wide features Single 48" Door)',
    '7\' 9" (93") Wall Height',
    '3/4" T&G Subfloor',
    '24" O.C. Wall Studs & Roof Rafters',
    'Ridge Vent & Moisture Barrier Underlayment',
    '40-Year Material Warranty on Metal Roofing & Siding',
    '5-Year Craftsmanship Warranty',
    'Popular Upgrades: 3\'x3\' Single-Pane Window, 3/4" Top Workbench w/ 1 Shelf (22" Deep @ 20"/40"), 6\'x4.5\' Treated Wood Ramp, Anchors & Electrical Package',
  ],
  featureNote:
    '*8\' wide models feature a single 48" door. Looking for Painted LP SmartSide with 16" O.C. studs & rafters and 6" gable overhang? See our Painted Pro Series Utility.',
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For',
  uses: [
    'Lawn & Garden Equipment',
    'Zero-Turn Mower Storage',
    'Backyard Workshop',
    'Tool & Supply Storage',
    'Farm & Ranch Utility Building',
    'ATV & UTV Storage',
    'Low-Maintenance Storage Shed',
    'Seasonal Gear & Holiday Decor',
    'Tack & Feed Storage',
  ],
  usesNote:
    'Customize your Metal Utility with a 3\'x3\' single-pane window, 3/4" top workbench with shelf, 6\'x4.5\' treated wood ramp, anchors, or electrical package.',

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: '40-YEAR METAL COLOR OPTIONS',
  sidingCategories: createGlobalMetalOnlySiding(),

  // === UPGRADES SECTION ===
  showUpgradesSection: true,
  upgradeHeading: 'Available Upgrades',
  upgradeCategories: DEFAULT_UPGRADE_CATEGORIES,

  // === IMPORTANT NOTES ===
  showImportantNote: true,
  importantNote:
    '*Free delivery within 50 miles. Metal Utility is built with 40-year metal panels in 21 colors. Prices subject to change without notice.',

  // === CTA SECTION ===
  ctaHeading: 'Ready to Build Your Metal Utility?',
  ctaDescription: 'Design your Metal Utility online in minutes or browse our in-stock inventory.',
  ctaVariant: 'gradient',
  ctaPrimaryButton: 'Build Your Own',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'See More Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/basic-storage#metal-utility',
    defaultLabel: '← Back to Basic Storage',
    stylesPath: '/styles/utility',
    stylesLabel: '← Back to Utility Styles',
  },
};
