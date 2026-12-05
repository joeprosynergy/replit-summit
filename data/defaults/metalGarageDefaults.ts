/**
 * Metal Garage Page Defaults
 * CMS-first architecture defaults for the Metal Building Series: Garage product page (Brochure p.12).
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalMetalOnlySiding,
  DEFAULT_UPGRADE_CATEGORIES,
} from './productPageTypes';

export const metalGarageConfig: ProductPageConfig = {
  slug: 'metal-garage',
  productName: 'Metal Garage',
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

export const metalGarageDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Metal Garage | Summit Portable Buildings',
  metaDescription:
    'Summit Metal Building Series Garage features 40-year metal roofing and siding, 9\'x7\' roll-up door standard (insulated overhead door optional), 36" solid entry door, 12" O.C. floor joists, 3/4" T&G subfloor, and 24" O.C. studs & rafters. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/metal-garage',

  // === HERO SECTION ===
  title: 'METAL BUILDING SERIES',
  titleHighlight: 'METAL GARAGE',
  titlePosition: 'before',
  description:
    'Low-maintenance 40-year metal roofing and siding paired with a heavy-duty vehicle floor. Built with 12" O.C. floor joists, 3/4" T&G subfloor, and a 9\'x7\' roll-up door standard (insulated overhead garage door available as an upgrade).',
  secondaryDescription:
    'Ideal for protecting vehicles, mowers, ATVs, and shop equipment with durable steel panels, moisture barrier underlayment, and our 5-Year Craftsmanship plus 40-Year Metal Material Warranties.',
  heroImage: '/images/brochure/model-metal-garage.png',
  heroImageAlt: 'Summit Metal Building Series Garage',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: '/images/brochure/model-metal-garage.png', alt: 'Summit Metal Garage - Charcoal and Alamo White 40-year metal panels' },
    { src: cloudinaryImages.garage1, alt: 'Summit Metal Garage - Front garage access' },
    { src: cloudinaryImages.garage3, alt: 'Summit Metal Garage - Side entry and window' },
    { src: cloudinaryImages.garage4, alt: 'Summit Metal Garage - Optional insulated overhead door upgrade' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Low-Maintenance',
  featuresHighlight: 'Metal Garage',
  featuresDescription:
    'Built for dependable vehicle and equipment storage with 12" O.C. heavy-duty floor joists, 24" O.C. wall studs and rafters, and 40-year metal panels in 21 colors.',
  featureImage: '/images/brochure/model-metal-garage.png',
  featureImageAlt: 'Summit Metal Garage - 40-Year Metal Siding and Roof',
  featureBadge: '40-Year Metal Series',
  featuresCardTitle: 'Metal Garage Features',
  features: [
    '9\'x7\' Roll-Up Garage Door Standard (Insulated Overhead Door Optional)',
    '36" Solid Main Entry Door w/ Keys',
    '1 – 2\'x3\' Single-Pane Window',
    'Heavy Duty Floor Joists 12" O.C. & 3/4" T&G Subfloor',
    '7\' 9" (93") Wall Height',
    '24" O.C. Wall Studs & Roof Rafters',
    'Ridge Vent & Moisture Barrier Underlayment',
    '40-Year Material Warranty on Metal Roofing & Siding',
    '5-Year Craftsmanship Warranty',
    '9\'x4.5\' Treated Wood Ramp Available',
  ],
  featureNote:
    '*Metal Building Series Garage includes a 9\'x7\' Roll-Up Door standard; Insulated Overhead Garage Door is available as an upgrade. Looking for Painted LP SmartSide with 16" O.C. framing? See our Painted Pro Series Garage.',
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For',
  uses: [
    'Vehicle & Truck Protection',
    'Tractor & Mower Storage',
    'ATV, UTV & Boat Storage',
    'Low-Maintenance Equipment Bay',
    'Backyard Workshop',
    'Tool & Supply Storage',
    'Hail & Weather Shelter',
    'Farm & Ranch Utility Garage',
    'Hobby & Project Space',
  ],
  usesNote:
    'Upgrade with an insulated overhead garage door, 9\'x4.5\' treated wood ramp, workbench, 3-tier shelving, or electrical package.',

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
    '*Free delivery within 50 miles. Metal Garage is built with 40-year metal panels in 21 colors. Ramps and insulated overhead door upgrades available at additional cost.',

  // === CTA SECTION ===
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your Metal Garage online or contact us for a free quote.',
  ctaVariant: 'gradient',
  ctaPrimaryButton: 'Build Your Own',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'See More Models',
  ctaSecondaryButtonLink: '/types',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/garages-carports#metal-garage',
    defaultLabel: '← Back to Garages & Carports',
    stylesPath: '/styles/utility',
    stylesLabel: '← Back to Utility Styles',
  },
};
