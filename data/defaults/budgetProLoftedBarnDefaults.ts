/**
 * Budget Pro - Lofted Barn Page Defaults
 * CMS-first architecture defaults for the Budget Pro Lofted Barn product page.
 */

import { cloudinaryImages } from '@/lib/cloudinary';
import {
  ProductPageContent,
  ProductPageConfig,
  createGlobalSidingCategories,
  DEFAULT_UPGRADE_CATEGORIES,
} from './productPageTypes';

export const budgetProLoftedBarnConfig: ProductPageConfig = {
  slug: 'budget-pro-lofted-barn',
  productName: 'Painted Budget Pro+ Lofted Barn',
  showGallerySection: true,
  showFeaturesSection: true,
  showUsesSection: true,
  showSidingSection: true,
  showUpgradesSection: true,
  showImportantNote: false,
  galleryColumns: 3,
  ctaVariant: 'solid',
  maxFeatures: 12,
  maxUses: 12,
  maxGalleryImages: 6,
};

export const budgetProLoftedBarnDefaults: ProductPageContent = {
  // === META & SEO ===
  metaTitle: 'Painted Budget Pro+ Lofted Barn | Summit Portable Buildings',
  metaDescription: 'The Painted Budget Pro+ Lofted Barn offers classic barn styling with 6\' 4.5" (76.5") walls, 5/8" T&G subfloor, overhead loft storage, and a 2-Year Craftsmanship Warranty. Free delivery within 50 miles.',
  canonicalUrl: 'https://www.summitbuildings.com/styles/budget-pro-lofted-barn',

  // === HERO SECTION ===
  title: 'Painted Budget Pro+',
  titleHighlight: 'Lofted Barn',
  titlePosition: 'after',
  description: 'Get CLASSIC BARN STYLING at an affordable price. The Painted Budget Pro+ Lofted Barn features a timeless gambrel roof with overhead loft storage, 6\' 4.5" (76.5") walls, Painted LP SmartSide siding, and a 2-Year Craftsmanship Warranty.',
  subtitle: 'Sizes: 8×8 to 14×40',
  heroImage: cloudinaryImages.budgetProLoftedBarn,
  heroImageAlt: 'Summit Budget Pro Lofted Barn',
  heroButton1Text: 'Build Your Own',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Browse Our Inventory',
  heroButton2Link: 'https://summitportablebuildings.shedsuite.com/821',
  heroButton2OpenInNewTab: true,

  // === GALLERY SECTION ===
  galleryImages: [
    { src: cloudinaryImages.budgetProLoftedBarn, alt: 'Budget Pro Lofted Barn - Main image' },
    { src: cloudinaryImages.budgetProLoftedBarn2, alt: 'Budget Pro Lofted Barn - Tan with black trim' },
    { src: cloudinaryImages.budgetProLoftedBarn3, alt: 'Budget Pro Lofted Barn - Green exterior' },
  ],

  // === FEATURES SECTION ===
  featuresHeading: 'Built for',
  featuresHighlight: 'Value & Storage',
  featuresDescription: 'The Painted Budget Pro+ Lofted Barn pairs classic gambrel barn styling with overhead loft storage, Painted LP SmartSide siding, and a durable metal roof with moisture barrier.',
  featureImage: cloudinaryImages.budgetProLoftedBarn,
  featureImageAlt: 'Painted Budget Pro+ Lofted Barn - Classic Barn Style',
  featureBadge: '2-Year Craftsmanship Warranty',
  featuresCardTitle: 'Painted Budget Pro+ Lofted Barn Features',
  features: [
    'Double 36" Doors w/ T-Handle Lock & Key',
    'Overhead Loft for Extra Storage',
    '5/8" T&G Subfloor',
    '6\' 4.5" (76.5") Wall Height',
    '24" O.C. Wall Studs',
    '48" O.C. Rafters w/ 2x4 Lathing',
    'Durable Metal Roof & Trim w/ Moisture Barrier',
    'Gable Vents',
    '1 Paint Color Option (Sides & Door Trim)',
    'Corner Trim Matches Roof Color',
    '2-Year Craftsmanship Warranty',
    'Additional Doors & Windows Available',
  ],
  featureNote: '*6\' and 8\' wide buildings come with a single 48" door.',
  designButtonText: 'Design Yours Now',
  designButtonLink: 'https://summitbuildings.shedpro.co/',
  designButtonOpenInNewTab: true,

  // === USES SECTION ===
  usesHeading: 'Perfect For Any Use',
  uses: [
    'Organized Storage with Loft',
    'Workshop Space',
    'Garden Shed',
    'Tool Storage',
    'Hobby Space',
    'Home Office',
    'Art Studio',
    'Man Cave / She Shed',
    'Backyard Retreat',
  ],
  usesNote: 'If you are on a budget and looking for classic barn styling with a loft, this is the perfect choice!',

  // === COLOR/SIDING OPTIONS SECTION ===
  colorHeading: 'COLOR AND MATERIAL OPTIONS',
  sidingCategories: createGlobalSidingCategories(),

  // === UPGRADES SECTION ===
  showUpgradesSection: true,
  upgradeHeading: 'UPGRADE OPTIONS',
  upgradeCategories: DEFAULT_UPGRADE_CATEGORIES,

  // === IMPORTANT NOTES ===
  showImportantNote: false,

  // === CTA SECTION ===
  ctaHeading: 'Ready to Get Started?',
  ctaDescription: 'Design your perfect Painted Budget Pro+ Lofted Barn online in minutes or give us a call',
  ctaVariant: 'solid',
  ctaPrimaryButton: 'Design Your Building',
  ctaPrimaryButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaPrimaryButtonOpenInNewTab: true,
  ctaSecondaryButton: 'Call 573-747-4700',
  ctaSecondaryButtonLink: 'tel:5737474700',
  ctaSecondaryButtonOpenInNewTab: false,

  // === BACK PATH CONFIGURATION ===
  backPath: {
    defaultPath: '/types/basic-storage#budget-pro',
    defaultLabel: '← Back to Basic Storage',
    stylesPath: '/styles/barn',
    stylesLabel: '← Back to Styles',
  },
};
