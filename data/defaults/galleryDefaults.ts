/**
 * Gallery Page Defaults
 * CMS-first architecture defaults combining all verified original Summit Cloudinary
 * photos with distinct local Summit photos in public/images/redesign/ (zero duplicates).
 */

import { cloudinaryImages } from '@/lib/cloudinary';

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface GalleryContent {
  // Meta
  metaTitle: string;
  metaDescription: string;

  // Hero section
  heroHeading: string;
  heroDescription: string;

  // Categories
  categories: string[];

  // Gallery images
  images: GalleryImage[];

  // CTA section
  ctaHeading: string;
  ctaDescription: string;
  ctaButton1Text: string;
  ctaButton1Link: string;
  ctaButton1OpenInNewTab: boolean;
  ctaButton2Text: string;
  ctaButton2Link: string;
  ctaButton2OpenInNewTab: boolean;

  // Allow dynamic fields
  [key: string]: unknown;
}

export const galleryDefaults: GalleryContent = {
  // Meta
  metaTitle: 'Photo Gallery | Summit Portable Buildings',
  metaDescription:
    'Browse real photos of Summit Portable Buildings — cabins, lofted barns, garages, utility sheds, economy sheds, specialty buildings, and custom craftsmanship details.',

  // Compact header section
  heroHeading: 'Our Building Gallery',
  heroDescription:
    'Explore real Summit cabins, lofted barns, garages, utility sheds, specialty buildings, and custom finishes crafted in the Midwest.',

  // Categories
  categories: [
    'All',
    'Cabins',
    'Lofted Barns',
    'Garages',
    'Utility Sheds',
    'Economy Sheds',
    'Specialty',
    'Details & Options',
  ],

  // All 52 verified original Summit Cloudinary photos + 16 distinct local redesign photos (68 unique total)
  images: [
    // Cabins
    { id: '1', url: cloudinaryImages.cabin1, title: 'Summit Cabin', category: 'Cabins' },
    { id: '2', url: cloudinaryImages.cabin2, title: 'Cabin Interior', category: 'Cabins' },
    { id: '3', url: cloudinaryImages.cabin3, title: 'Cabin Side View', category: 'Cabins' },
    { id: '4', url: cloudinaryImages.cabin4, title: 'Cabin Details', category: 'Cabins' },
    { id: '5', url: cloudinaryImages.cabinShed, title: 'Cabin Shed', category: 'Cabins' },
    { id: 'c1', url: '/images/redesign/catalog-cabin.jpg', title: 'Classic Summit Cabin', category: 'Cabins' },
    { id: 'c2', url: '/images/redesign/catalog-barn-cabin.jpg', title: 'Lofted Barn Cabin', category: 'Cabins' },
    { id: 'c3', url: '/images/redesign/hero-cover.jpg', title: 'Summit Showcase Cabin', category: 'Cabins' },

    // Lofted Barns
    { id: '6', url: cloudinaryImages.loftedBarn1, title: 'Lofted Barn - Red', category: 'Lofted Barns' },
    { id: '7', url: cloudinaryImages.loftedBarn2, title: 'Lofted Barn - Blue', category: 'Lofted Barns' },
    { id: '8', url: cloudinaryImages.loftedBarn3, title: 'Lofted Barn - Gray', category: 'Lofted Barns' },
    { id: '9', url: cloudinaryImages.loftedBarn4, title: 'Lofted Barn - Classic', category: 'Lofted Barns' },
    { id: '10', url: cloudinaryImages.sideLoftedBarn1, title: 'Side Lofted Barn - Tan', category: 'Lofted Barns' },
    { id: '11', url: cloudinaryImages.sideLoftedBarn2, title: 'Side Lofted Barn - Windows', category: 'Lofted Barns' },
    { id: '12', url: cloudinaryImages.sideLoftedBarn3, title: 'Side Lofted Barn - Red', category: 'Lofted Barns' },
    { id: '13', url: cloudinaryImages.sideLoftedBarn4, title: 'Side Lofted Barn - Brown', category: 'Lofted Barns' },
    { id: '14', url: cloudinaryImages.proLoftedBarn, title: 'Pro Lofted Barn', category: 'Lofted Barns' },
    { id: '15', url: cloudinaryImages.budgetProLoftedBarn, title: 'Budget Pro Lofted Barn', category: 'Lofted Barns' },
    { id: '16', url: cloudinaryImages.budgetProLoftedBarn2, title: 'Budget Pro Lofted Barn 2', category: 'Lofted Barns' },
    { id: '17', url: cloudinaryImages.budgetProLoftedBarn3, title: 'Budget Pro Lofted Barn 3', category: 'Lofted Barns' },
    { id: 'b1', url: '/images/redesign/catalog-pro-lofted-barn.jpg', title: 'Pro Lofted Barn - Green', category: 'Lofted Barns' },
    { id: 'b2', url: '/images/redesign/catalog-budget-pro-lofted-barn.jpg', title: 'Budget Pro Lofted Barn - Tan Metal', category: 'Lofted Barns' },
    { id: 'b3', url: '/images/redesign/catalog-metal-lofted-barn.jpg', title: 'Metal Lofted Barn', category: 'Lofted Barns' },

    // Garages
    { id: '18', url: cloudinaryImages.garage1, title: 'Garage - Red', category: 'Garages' },
    { id: '19', url: cloudinaryImages.garage2, title: 'Garage - Metal', category: 'Garages' },
    { id: '20', url: cloudinaryImages.garage3, title: 'Garage - Tan', category: 'Garages' },
    { id: '21', url: cloudinaryImages.garage4, title: 'Garage - White', category: 'Garages' },
    { id: '22', url: cloudinaryImages.carport1, title: 'Carport', category: 'Garages' },
    { id: '23', url: cloudinaryImages.carport2, title: 'Carport - Side View', category: 'Garages' },
    { id: '24', url: cloudinaryImages.carport3, title: 'Carport - Gray', category: 'Garages' },
    { id: '25', url: cloudinaryImages.rvCover1, title: 'RV Cover', category: 'Garages' },
    { id: '26', url: cloudinaryImages.rvCover2, title: 'RV Cover - Enclosed', category: 'Garages' },
    { id: 'g2', url: '/images/redesign/catalog-lofted-garage.jpg', title: 'Lofted Garage', category: 'Garages' },
    { id: 'g3', url: '/images/redesign/catalog-metal-garage.jpg', title: 'Metal Garage', category: 'Garages' },

    // Utility Sheds
    { id: '27', url: cloudinaryImages.utilityShed1, title: 'Utility Shed - Gray', category: 'Utility Sheds' },
    { id: '28', url: cloudinaryImages.utilityShed2, title: 'Utility Shed - Tan', category: 'Utility Sheds' },
    { id: '29', url: cloudinaryImages.utilityShed3, title: 'Utility Shed - White', category: 'Utility Sheds' },
    { id: '30', url: cloudinaryImages.utilityShed4, title: 'Utility Shed - Brown', category: 'Utility Sheds' },
    { id: '31', url: cloudinaryImages.sideUtility1, title: 'Side Utility - Gray', category: 'Utility Sheds' },
    { id: '32', url: cloudinaryImages.sideUtility2, title: 'Side Utility - White', category: 'Utility Sheds' },
    { id: '33', url: cloudinaryImages.sideUtility3, title: 'Side Utility - Tan', category: 'Utility Sheds' },
    { id: '34', url: cloudinaryImages.sideUtility4, title: 'Side Utility - Dark Brown', category: 'Utility Sheds' },
    { id: '35', url: cloudinaryImages.proUtility, title: 'Pro Utility', category: 'Utility Sheds' },
    { id: '36', url: cloudinaryImages.budgetProUtility, title: 'Budget Pro Utility', category: 'Utility Sheds' },
    { id: '37', url: cloudinaryImages.budgetProUtility2, title: 'Budget Pro Utility 2', category: 'Utility Sheds' },
    { id: '38', url: cloudinaryImages.treatedGardenShed, title: 'Treated Garden Shed', category: 'Utility Sheds' },
    { id: 'u2', url: '/images/redesign/catalog-budget-pro-utility.jpg', title: 'Budget Pro Utility Shed', category: 'Utility Sheds' },
    { id: 'u4', url: '/images/redesign/utility-metal.jpg', title: 'Metal Utility Shed', category: 'Utility Sheds' },

    // Economy Sheds
    { id: '39', url: cloudinaryImages.economy, title: 'Economy Shed', category: 'Economy Sheds' },
    { id: '40', url: cloudinaryImages.economyShed1, title: 'Economy Shed 1', category: 'Economy Sheds' },
    { id: '41', url: cloudinaryImages.economyShed2, title: 'Economy Shed 2', category: 'Economy Sheds' },
    { id: '42', url: cloudinaryImages.economyShed3, title: 'Economy Shed 3', category: 'Economy Sheds' },
    { id: '43', url: cloudinaryImages.economyShed4, title: 'Economy Shed 4', category: 'Economy Sheds' },
    { id: 's1', url: '/images/redesign/catalog-economy-shed.jpg', title: 'Economy Storage Shed - Black Metal', category: 'Economy Sheds' },

    // Specialty
    { id: '44', url: cloudinaryImages.greenhouse1, title: 'Greenhouse', category: 'Specialty' },
    { id: '45', url: cloudinaryImages.greenhouse2, title: 'Greenhouse 2', category: 'Specialty' },
    { id: '46', url: cloudinaryImages.animalShelter1, title: 'Animal Shelter', category: 'Specialty' },
    { id: '47', url: cloudinaryImages.animalShelter2, title: 'Animal Shelter 2', category: 'Specialty' },
    { id: '48', url: cloudinaryImages.dogKennel1, title: 'Dog Kennel', category: 'Specialty' },
    { id: '49', url: cloudinaryImages.chickenCoop1, title: 'Chicken Coop', category: 'Specialty' },
    { id: '50', url: cloudinaryImages.chickenCoop2, title: 'Chicken Coop 2', category: 'Specialty' },
    { id: '51', url: cloudinaryImages.modernShed, title: 'Modern Shed', category: 'Specialty' },
    { id: '52', url: cloudinaryImages.dormer, title: 'Dormer', category: 'Specialty' },
    { id: 's4', url: '/images/redesign/catalog-animal-shelter.jpg', title: 'Animal Shelter with Tack Room', category: 'Specialty' },

    // Details & Options
    { id: 'd1', url: '/images/redesign/detail-workbench.jpg', title: 'Built-In Interior Workbench', category: 'Details & Options' },
    { id: 'd2', url: '/images/redesign/detail-ramp.jpg', title: 'Treated Wood Heavy-Duty Ramp', category: 'Details & Options' },
    { id: 'd3', url: '/images/redesign/detail-window.jpg', title: 'Windows & Decorative Shutters', category: 'Details & Options' },
    { id: 'd4', url: '/images/redesign/detail-flowerbox.jpg', title: 'Custom Window Flower Boxes', category: 'Details & Options' },
  ],

  // CTA section
  ctaHeading: 'Ready to Design Your Custom Building?',
  ctaDescription:
    'Customize your size, roof style, siding colors, doors, and windows in our 3D builder — or request a free quote from our team.',
  ctaButton1Text: 'Design in 3D',
  ctaButton1Link: 'https://summitbuildings.shedpro.co/',
  ctaButton1OpenInNewTab: true,
  ctaButton2Text: 'Request a Quote',
  ctaButton2Link: '/contact-us',
  ctaButton2OpenInNewTab: false,
};
