/**
 * Metal Lofted Barn Page Defaults
 * CMS-first architecture defaults for the Metal Building Series: Lofted Barn product page (Brochure p.15).
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalMetalOnlySiding,
  DEFAULT_UPGRADE_CATEGORIES,
} from './productPageTypes';

export const metalLoftedBarnConfig: ProductPageConfig = {
  slug: 'metal-lofted-barn',
  productName: 'Metal Lofted Barn',
  showGallerySection: true,
  showFeaturesSection: true,
  showUsesSection: true,
  showSidingSection: true,
  showUpgradesSection: true,
  showImportantNote: true,
  galleryColumns: 4,
  ctaVariant: 'solid',
  maxFeatures: 14,
  maxUses: 12,
  maxGalleryImages: 8,
};

export const metalLoftedBarnDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Metal Lofted Barn | Summit Portable Buildings',
  metaDescription:
    'Summit Metal Building Series Lofted Barn combines overhead loft storage with durable vertical-rib 40-year metal panels, 6\' 7.5" walls, 3/4" T&G subfloor, 24" O.C. studs & rafters, ridge vent & moisture barrier, and 5-year craftsmanship + 40-year metal warranties. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/metal-lofted-barn',

  // === HERO SECTION ===
  title: 'METAL BUILDING SERIES',
  titleHighlight: 'METAL LOFTED BARN',
  titlePosition: 'before',
  description:
    'Maximize storage capacity with classic gambrel barn styling and low-maintenance vertical-rib 40-year metal roofing and siding. Includes overhead storage loft(s), 6\' 7.5" walls, and a sturdy 3/4" T&G subfloor.',
  secondaryDescription:
    'Built with 24" O.C. wall studs and rafters, ridge vent and moisture barrier underlayment, and protected by our 5-Year Craftsmanship and 40-Year Metal Material Warranties.',
  heroImage: '/images/brochure/model-metal-lofted-barn.png',
  heroImageAlt: 'Summit Metal Building Series Lofted Barn',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: '/images/brochure/model-metal-lofted-barn.png', alt: 'Summit Metal Lofted Barn - Charcoal and Ash Gray vertical-rib 40-year metal panels' },
    { src: cloudinaryImages.loftedBarn1, alt: 'Summit Metal Lofted Barn - Black vertical-rib metal with white trim' },
    { src: cloudinaryImages.loftedBarn2, alt: 'Summit Metal Lofted Barn - Light stone vertical-rib metal with white trim' },
    { src: cloudinaryImages.loftedBarn4, alt: 'Summit Metal Lofted Barn - Charcoal vertical-rib metal with tan trim' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Overhead Storage Meets',
  featuresHighlight: '40-Year Metal',
  featuresDescription:
    'Keep floor space open for mowers, tools, and equipment while storing totes and seasonal gear overhead — all wrapped in maintenance-free 40-year metal panels.',
  featureImage: '/images/brochure/model-metal-lofted-barn.png',
  featureImageAlt: 'Summit Metal Lofted Barn - Overhead Loft & Metal Siding',
  featureBadge: '40-Year Metal Series',
  featuresCardTitle: 'Metal Lofted Barn Features',
  features: [
    'Double 36" Doors (8\' wide features Single 48" Door)',
    'Overhead Storage Loft(s)',
    '6\' 7.5" (79.5") Wall Height',
    '3/4" T&G Subfloor',
    '24" O.C. Wall Studs & Roof Rafters',
    'Ridge Vent & Moisture Barrier Underlayment',
    '40-Year Material Warranty on Metal Roofing & Siding',
    '5-Year Craftsmanship Warranty',
    'Popular Upgrades: 3\'x3\' Single-Pane Window, 3/4" Top Workbench w/ 1 Shelf, 6\'x4.5\' Treated Wood Ramp, Anchors & Electrical Package',
  ],
  featureNote:
    '*8\' wide models feature a single 48" door. Looking for Painted LP SmartSide with 16" O.C. studs & rafters? See our Painted Pro Series Lofted Barn.',
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For',
  uses: [
    'Organized Loft & Floor Storage',
    'Lawn & Garden Equipment',
    'Workshop & Tool Storage',
    'Farm & Ranch Outbuilding',
    'Tack & Feed Room',
    'ATV & Recreational Gear',
    'Seasonal & Holiday Storage',
    'Low-Maintenance Backyard Barn',
    'Hobby & Project Space',
  ],
  usesNote:
    'Add a 3\'x3\' single-pane window, 3/4" top workbench with shelf, 6\'x4.5\' treated wood ramp, anchors, or electrical package to fit your exact setup.',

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
    '*Free delivery within 50 miles. Metal Lofted Barn is built with vertical-rib 40-year metal panels in 21 colors. Prices subject to change without notice.',

  // === CTA SECTION ===
  ctaHeading: 'Ready to Build Your Metal Lofted Barn?',
  ctaDescription: 'Design your Metal Lofted Barn online in minutes or give us a call.',
  ctaVariant: 'solid',
  ctaPrimaryButton: 'Design Your Building',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'Call 573-747-4700',
  ctaSecondaryButtonLink: 'tel:5737474700',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/basic-storage#metal-lofted-barn',
    defaultLabel: '← Back to Basic Storage',
    stylesPath: '/styles/barn',
    stylesLabel: '← Back to Barn Styles',
  },
};
