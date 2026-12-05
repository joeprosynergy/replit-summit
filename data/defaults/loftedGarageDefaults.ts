/**
 * Painted Pro Series Lofted Garage Page Defaults
 * CMS-first architecture defaults for the Painted Pro Series Lofted Garage product page (Brochure p.11).
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalSidingCategories,
  DEFAULT_UPGRADE_CATEGORIES,
} from './productPageTypes';

export const loftedGarageConfig: ProductPageConfig = {
  slug: 'lofted-garage',
  productName: 'Painted Pro Series Lofted Garage',
  showGallerySection: true,
  showFeaturesSection: true,
  showUsesSection: true,
  showSidingSection: true,
  showUpgradesSection: true,
  showImportantNote: true,
  galleryColumns: 4,
  ctaVariant: 'gradient',
  maxFeatures: 14,
  maxUses: 12,
  maxGalleryImages: 8,
};

export const loftedGarageDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Painted Pro Series Lofted Garage | Summit Portable Buildings',
  metaDescription:
    'Summit Painted Pro Series Lofted Garage combines full vehicle storage with an overhead storage loft. Features 9\'x7\' insulated overhead garage door, 36" pre-hung entry door, 6\' 7.5" walls, 12" O.C. floor joists, 16" O.C. studs & rafters, and 3/4" T&G subfloor. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/lofted-garage',

  // === HERO SECTION ===
  title: 'PRO SERIES',
  titleHighlight: 'LOFTED GARAGE',
  titlePosition: 'before',
  description:
    'Get heavy-duty vehicle and equipment storage on the main floor plus generous overhead loft storage above. Built on our Painted Pro Series platform with LP SmartSide siding, 16" O.C. studs and rafters, and 12" O.C. floor joists.',
  secondaryDescription:
    'With a 9\'x7\' insulated overhead garage door, a 36" pre-hung walk-in entry door, and classic gambrel barn styling, the Lofted Garage gives you room for your vehicle, mower, tools, and seasonal gear all under one roof.',
  heroImage: '/images/brochure/model-lofted-garage.png',
  heroImageAlt: 'Summit Painted Pro Series Lofted Garage',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: '/images/brochure/model-lofted-garage.png', alt: 'Summit Painted Pro Series Lofted Garage - Gambrel roof with overhead door and ramp' },
    { src: cloudinaryImages.garage1, alt: 'Summit Lofted Garage - Painted exterior with overhead door' },
    { src: cloudinaryImages.garage3, alt: 'Summit Lofted Garage - White with insulated garage door' },
    { src: cloudinaryImages.garage4, alt: 'Summit Lofted Garage - Side entry and window' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Vehicle Storage Plus',
  featuresHighlight: 'Overhead Loft',
  featuresDescription:
    'Engineered with 12" O.C. floor joists and 3/4" T&G subfloor to handle vehicles, tractors, and heavy equipment, while the gambrel roof adds valuable overhead loft space.',
  featureImage: '/images/brochure/model-lofted-garage.png',
  featureImageAlt: 'Painted Pro Series Lofted Garage - Gambrel Roof & Vehicle Access',
  featureBadge: 'Pro Series + Loft',
  featuresCardTitle: 'Painted Pro Series Lofted Garage Features',
  features: [
    '9\'x7\' Insulated Overhead Garage Door w/ Lock',
    '36" Pre-Hung Entry Door',
    '1 – 2\'x3\' Single-Pane Window',
    'Overhead Storage Loft',
    '6\' 7.5" (79.5") Interior Wall Height',
    'Heavy Duty Floor w/ Joists 12" O.C.',
    '3/4" T&G Subfloor',
    '16" O.C. Wall Studs & Roof Rafters',
    'Gable Vents + Full Length Ridge Vent',
    'Drip Edge w/ Moisture Barrier',
    '5-Year Craftsmanship Warranty',
    'Optional 6" Gable Overhang & 9\'x4.5\' Treated Wood Ramp',
  ],
  featureNote:
    '*Painted Pro Series includes Painted LP SmartSide (50-Yr Siding / 25-Yr Paint) and 40-Yr Metal Roof. Popular upgrades include 6" gable overhang, 9\'x4.5\' treated wood ramp, double-pane windows, partition wall, shelving, workbench, and electrical package.',
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For',
  uses: [
    'Vehicle & Tractor Storage',
    'Overhead Seasonal Storage',
    'Workshop & Woodworking Shop',
    'Mower & Lawn Equipment',
    'ATV, UTV & Motorcycle Storage',
    'Tool & Parts Organization',
    'Home Project Space',
    'Hail & Weather Protection',
    'Hobby & Restoration Garage',
  ],
  usesNote:
    'Add a 9\'x4.5\' treated wood ramp, built-in 3-tier shelving, workbench, or electrical package to turn your Lofted Garage into a complete backyard shop.',

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: 'COLOR AND MATERIAL OPTIONS',
  sidingCategories: createGlobalSidingCategories(),

  // === UPGRADES SECTION ===
  showUpgradesSection: true,
  upgradeHeading: 'Available Upgrades',
  upgradeCategories: DEFAULT_UPGRADE_CATEGORIES,

  // === IMPORTANT NOTES ===
  showImportantNote: true,
  importantNote:
    '*Free delivery within 50 miles. Ramps and optional 6" gable overhang available at additional cost. Prices subject to change without notice.',

  // === CTA SECTION ===
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your Painted Pro Series Lofted Garage online or contact us for a free quote.',
  ctaVariant: 'gradient',
  ctaPrimaryButton: 'Build Your Own',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'See More Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/garages-carports#lofted-garage',
    defaultLabel: '← Back to Garages & Carports',
    stylesPath: '/styles/barn',
    stylesLabel: '← Back to Barn Styles',
  },
};
