/**
 * Gallery Page Defaults
 * CMS-first architecture defaults using verified local Summit photos in public/images/redesign/
 */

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
    'Browse real photos of Summit Portable Buildings — utility sheds, lofted barns, garages, cabins, greenhouses, animal shelters, and custom craftsmanship details.',

  // Compact header section
  heroHeading: 'Our Building Gallery',
  heroDescription:
    'Explore real Summit sheds, lofted barns, garages, cabins, and custom finishes crafted in the Midwest.',

  // Categories
  categories: [
    'All',
    'Utility Sheds',
    'Lofted Barns',
    'Garages',
    'Cabins',
    'Economy & Specialty',
    'Details & Options',
  ],

  // Verified local Summit photos in public/images/redesign/
  images: [
    // Utility Sheds
    { id: 'u1', url: '/images/redesign/utility-hero.jpg', title: 'Pro Utility Shed', category: 'Utility Sheds' },
    { id: 'u2', url: '/images/redesign/catalog-budget-pro-utility.jpg', title: 'Budget Pro Utility Shed', category: 'Utility Sheds' },
    { id: 'u3', url: '/images/redesign/catalog-metal-utility.jpg', title: 'Metal Utility Shed', category: 'Utility Sheds' },
    { id: 'u4', url: '/images/redesign/utility-metal.jpg', title: 'Metal Utility — Exterior Finish', category: 'Utility Sheds' },
    { id: 'u5', url: '/images/redesign/style-utility.jpg', title: 'Classic Utility Style', category: 'Utility Sheds' },
    { id: 'u6', url: '/images/redesign/utility-gallery-1.jpg', title: 'Utility Shed — Custom Siding', category: 'Utility Sheds' },
    { id: 'u7', url: '/images/redesign/utility-gallery-2.jpg', title: 'Side Utility Shed', category: 'Utility Sheds' },
    { id: 'u8', url: '/images/redesign/utility-gallery-3.jpg', title: 'Utility Shed — Windows & Entry', category: 'Utility Sheds' },
    { id: 'u9', url: '/images/redesign/utility-gallery-4.jpg', title: 'Utility Shed — Installed On Site', category: 'Utility Sheds' },
    { id: 'u10', url: '/images/redesign/guide-metal-shed.jpg', title: '40-Year Metal Storage Shed', category: 'Utility Sheds' },

    // Lofted Barns
    { id: 'b1', url: '/images/redesign/catalog-pro-lofted-barn.jpg', title: 'Pro Lofted Barn', category: 'Lofted Barns' },
    { id: 'b2', url: '/images/redesign/catalog-budget-pro-lofted-barn.jpg', title: 'Budget Pro Lofted Barn', category: 'Lofted Barns' },
    { id: 'b3', url: '/images/redesign/catalog-metal-lofted-barn.jpg', title: 'Metal Lofted Barn', category: 'Lofted Barns' },
    { id: 'b4', url: '/images/redesign/style-barn.jpg', title: 'Classic Gambrel Roof Barn', category: 'Lofted Barns' },

    // Garages
    { id: 'g1', url: '/images/redesign/catalog-pro-garage.jpg', title: 'Pro Series Garage', category: 'Garages' },
    { id: 'g2', url: '/images/redesign/catalog-lofted-garage.jpg', title: 'Lofted Garage', category: 'Garages' },
    { id: 'g3', url: '/images/redesign/catalog-metal-garage.jpg', title: 'Metal Garage', category: 'Garages' },

    // Cabins
    { id: 'c1', url: '/images/redesign/catalog-cabin.jpg', title: 'Summit Cabin', category: 'Cabins' },
    { id: 'c2', url: '/images/redesign/catalog-barn-cabin.jpg', title: 'Lofted Barn Cabin', category: 'Cabins' },
    { id: 'c3', url: '/images/redesign/hero-cover.jpg', title: 'Summit Showcase Cabin', category: 'Cabins' },

    // Economy & Specialty
    { id: 's1', url: '/images/redesign/catalog-economy-shed.jpg', title: 'Economy Storage Shed', category: 'Economy & Specialty' },
    { id: 's2', url: '/images/redesign/style-modern.jpg', title: 'Modern Studio Shed', category: 'Economy & Specialty' },
    { id: 's3', url: '/images/redesign/style-greenhouse.jpg', title: 'Summit Greenhouse', category: 'Economy & Specialty' },
    { id: 's4', url: '/images/redesign/catalog-animal-shelter.jpg', title: 'Animal Shelter', category: 'Economy & Specialty' },
    { id: 's5', url: '/images/redesign/style-animal-shelter.jpg', title: 'Livestock Run-In Shelter', category: 'Economy & Specialty' },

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
