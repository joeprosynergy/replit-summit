/**
 * Location Page Defaults
 * Reusable type and defaults for location-specific landing pages.
 * Each location gets its own defaults object with city-specific content.
 */

import { cloudinaryImages, IMAGES } from '@/lib/cloudinary';

/**
 * Exact city names with dedicated local landing pages.
 * Used strictly by service-area city lists (never headings or body copy).
 */
export const LOCATION_CITY_LINKS: Record<string, string> = {
  Farmington: '/farmington-mo',
  'Bonne Terre': '/bonne-terre-mo',
  Desloge: '/desloge-mo',
  Festus: '/festus-mo',
  Perryville: '/perryville-mo',
  Potosi: '/potosi-mo',
};

export interface LocationContent {
  // === META & SEO ===
  metaTitle: string;
  metaDescription: string;

  // === HERO SECTION ===
  heroTagline: string;
  heroHeading: string;
  heroSubheading: string;
  heroCtaDescription: string;
  heroButton1Text: string;
  heroButton1Link: string;
  heroButton1OpenInNewTab: boolean;
  heroButton2Text: string;
  heroButton2Link: string;
  heroButton2OpenInNewTab: boolean;
  heroServiceText: string;
  heroBadges: Array<{ icon: string; label: string }>;

  // === SERVICE AREA SECTION ===
  serviceAreaTagline: string;
  serviceAreaHeading: string;
  serviceAreaSubheading: string;
  serviceAreaDescription: string;
  serviceAreaCities: string[];
  serviceAreaRadius: string;
  serviceAreaNote: string;

  // === GUIDE SECTION ===
  guideTagline: string;
  guideHeading: string;
  guideParagraph1: string;
  guideParagraph2: string;
  guideParagraph3: string;
  guideStats: Array<{ value: string; label: string }>;
  guideCredentials: Array<{ icon: string; label: string; sublabel: string }>;

  // === HOW IT WORKS SECTION ===
  howItWorksTagline: string;
  howItWorksHeading: string;
  howItWorksSubheading: string;
  howItWorksSteps: Array<{ title: string; description: string }>;
  howItWorksButtonText: string;
  howItWorksButtonLink: string;
  howItWorksButtonOpenInNewTab: boolean;

  // === PRODUCTS SECTION ===
  productsTagline: string;
  productsHeading: string;
  productsSubheading: string;
  productsSectionTitle: string;
  productsStyles: Array<{
    id: string;
    name: string;
    subtitle: string;
    image: string;
    link: string;
    openInNewTab: boolean;
  }>;

  // === CTA BANNER SECTION ===
  ctaBannerBadge: string;
  ctaBannerHeading: string;
  ctaBannerDescription1: string;
  ctaBannerDescription2: string;
  ctaBannerButton: string;
  ctaBannerButtonLink: string;
  ctaBannerButtonOpenInNewTab: boolean;
  ctaBannerPhoneNumber: string;

  // === CONTACT SECTION ===
  contactTagline: string;
  contactHeading: string;
  contactSubheading: string;
  contactCallTitle: string;
  contactPhoneNumber: string;
  contactLocationTitle: string;
  contactAddress1: string;
  contactAddress2: string;
  contactHoursTitle: string;
  contactHours1: string;
  contactHours2: string;

  // Allow dynamic fields
  [key: string]: unknown;
}

export const farmingtonDefaults: LocationContent = {
  // === META & SEO ===
  metaTitle: 'Storage Sheds & Portable Buildings in Farmington, MO | Summit',
  metaDescription: 'Looking for storage sheds, garages, and portable buildings in Farmington, Missouri? Summit Portable Buildings offers free delivery within 50 miles. Get a free quote today!',

  // === HERO SECTION ===
  heroTagline: 'Farmington, Missouri',
  heroHeading: 'Storage Sheds & Portable Buildings in Farmington, MO',
  heroSubheading: 'Hand-crafted storage sheds, barns, garages, and cabins — built to last and delivered free to your property.',
  heroCtaDescription: 'Design your perfect building online in minutes. We handle the rest — from build to delivery and setup.',
  heroButton1Text: 'Design Your Shed Now',
  heroButton1Link: 'https://summitbuildings.shedpro.co/',
  heroButton1OpenInNewTab: true,
  heroButton2Text: 'Get Free Buying Guide',
  heroButton2Link: '/buyers-guide',
  heroButton2OpenInNewTab: true,
  heroServiceText: 'Located in Farmington — serving St. Francois County and surrounding areas since 2016',
  heroBadges: [
    { icon: 'truck', label: 'Free Delivery (50mi)' },
    { icon: 'credit-card', label: 'No Credit Check RTO' },
    { icon: 'shield', label: 'Up to 5-Year Warranty' },
  ],

  // === SERVICE AREA SECTION ===
  serviceAreaTagline: 'We\'re Local',
  serviceAreaHeading: 'Proudly Serving Farmington & Surrounding Areas',
  serviceAreaSubheading: 'Our home base is right here in Farmington. We know this community and we\'re proud to serve it.',
  serviceAreaDescription: 'Summit Portable Buildings is headquartered in Farmington, Missouri. That means fast delivery, easy site visits, and real people you can talk to — not a faraway call center.',
  serviceAreaCities: [
    'Farmington',
    'Park Hills',
    'Bonne Terre',
    'Desloge',
    'Leadwood',
    'Flat River',
    'Bismarck',
    'Fredericktown',
    'Ironton',
    'Potosi',
    'Ste. Genevieve',
    'Perryville',
    'Festus',
  ],
  serviceAreaRadius: '50 miles',
  serviceAreaNote: 'Don\'t see your town? Give us a call — we likely deliver to your area.',

  // === GUIDE SECTION ===
  guideTagline: 'Your Neighbors',
  guideHeading: 'A Farmington Company You Can Trust',
  guideParagraph1: 'We\'re not a big-box retailer or an out-of-state franchise.',
  guideParagraph2: 'Summit Portable Buildings is a family-owned company right here in Farmington. We\'ve been building storage solutions the right way since 2016, helping over 1,000 families across four states get the space they need.',
  guideParagraph3: 'Every building is hand-crafted by skilled craftsmen using premium LP SmartSide materials — built to last for generations, not just a few years.',
  guideStats: [
    { value: '8+', label: 'Years in Farmington' },
    { value: '1000+', label: 'Buildings Delivered' },
    { value: '4', label: 'States Served' },
    { value: 'Up to 5', label: 'Yr Craftsmanship Warranty' },
  ],
  guideCredentials: [
    { icon: 'home', label: 'Farmington Based', sublabel: 'Since 2016' },
    { icon: 'hammer', label: 'Hand-Crafted', sublabel: 'USA Built' },
    { icon: 'shield', label: '50-Year Warranty', sublabel: 'LP SmartSide' },
    { icon: 'heart', label: 'Faith Based', sublabel: 'Values Driven' },
  ],

  // === HOW IT WORKS SECTION ===
  howItWorksTagline: 'The Plan',
  howItWorksHeading: 'Getting Your Shed is Easy',
  howItWorksSubheading: 'We\'ve simplified the entire process into 3 simple steps.',
  howItWorksSteps: [
    {
      title: 'Design It Online',
      description: 'Use our 3D builder to pick your style, size, colors, and options. Get instant pricing. Takes about 5 minutes.',
    },
    {
      title: 'We Build It',
      description: 'Our craftsmen hand-build your shed using premium materials right here in Farmington. Every building is inspected for quality.',
    },
    {
      title: 'We Deliver & Setup',
      description: 'We deliver to your Farmington-area property and set it up, leveled and ready to use. Free within 50 miles.',
    },
  ],
  howItWorksButtonText: 'Start Designing Your Shed',
  howItWorksButtonLink: 'https://summitbuildings.shedpro.co/',
  howItWorksButtonOpenInNewTab: true,

  // === PRODUCTS SECTION ===
  productsTagline: 'Available in Farmington',
  productsHeading: 'Choose Your Style',
  productsSubheading: 'All of our building styles are available for delivery to Farmington and the surrounding area.',
  productsSectionTitle: 'Building Styles',
  productsStyles: [
    {
      id: 'utility',
      name: 'Utility',
      subtitle: 'Traditional A-Frame Roof',
      image: cloudinaryImages.utilityShed3,
      link: '/styles/utility',
      openInNewTab: false,
    },
    {
      id: 'barn',
      name: 'Barn',
      subtitle: 'Gambrel Roof',
      image: cloudinaryImages.sideLoftedBarn4,
      link: '/styles/barn',
      openInNewTab: false,
    },
    {
      id: 'modern',
      name: 'Modern',
      subtitle: 'Single Slope Roof',
      image: cloudinaryImages.modernShed,
      link: '/styles/modern',
      openInNewTab: false,
    },
    {
      id: 'greenhouse',
      name: 'Greenhouse',
      subtitle: 'Grow Year-Round',
      image: cloudinaryImages.greenhouse1,
      link: '/styles/greenhouse',
      openInNewTab: false,
    },
    {
      id: 'animal-shelters',
      name: 'Animal Shelters',
      subtitle: 'Kennels & Coops',
      image: cloudinaryImages.animalShelter1,
      link: '/styles/animal-shelters',
      openInNewTab: false,
    },
  ],

  // === CTA BANNER SECTION ===
  ctaBannerBadge: 'Ready?',
  ctaBannerHeading: 'Get the Storage Space You Deserve',
  ctaBannerDescription1: 'Stop cramming things in the garage. Stop letting equipment rust outside. You work hard — your property should work for you.',
  ctaBannerDescription2: 'Design your custom building online in minutes or give us a call. We\'re right here in Farmington and happy to help.',
  ctaBannerButton: 'Design Your Shed',
  ctaBannerButtonLink: 'https://summitbuildings.shedpro.co/',
  ctaBannerButtonOpenInNewTab: true,
  ctaBannerPhoneNumber: '573-747-4700',

  // === CONTACT SECTION ===
  contactTagline: 'Get In Touch',
  contactHeading: 'Visit Us in Farmington',
  contactSubheading: 'Stop by our lot to see our buildings in person, or give us a call. We\'re happy to answer any questions.',
  contactCallTitle: 'Call Us',
  contactPhoneNumber: '573-747-4700',
  contactLocationTitle: 'Our Location',
  contactAddress1: '7336 State Highway 32',
  contactAddress2: 'Farmington, MO 63640',
  contactHoursTitle: 'Hours',
  contactHours1: 'Mon - Fri: 8am - 5pm',
  contactHours2: 'Sat: 9am - 3pm',
};

const sharedProductsStyles: LocationContent['productsStyles'] = [
  {
    id: 'utility',
    name: 'Utility',
    subtitle: 'Traditional A-Frame Roof',
    image: cloudinaryImages.utilityShed3,
    link: '/styles/utility',
    openInNewTab: false,
  },
  {
    id: 'barn',
    name: 'Barn',
    subtitle: 'Gambrel Roof',
    image: cloudinaryImages.sideLoftedBarn4,
    link: '/styles/barn',
    openInNewTab: false,
  },
  {
    id: 'modern',
    name: 'Modern',
    subtitle: 'Single Slope Roof',
    image: cloudinaryImages.modernShed,
    link: '/styles/modern',
    openInNewTab: false,
  },
  {
    id: 'greenhouse',
    name: 'Greenhouse',
    subtitle: 'Grow Year-Round',
    image: cloudinaryImages.greenhouse1,
    link: '/styles/greenhouse',
    openInNewTab: false,
  },
  {
    id: 'animal-shelters',
    name: 'Animal Shelters',
    subtitle: 'Kennels & Coops',
    image: cloudinaryImages.animalShelter1,
    link: '/styles/animal-shelters',
    openInNewTab: false,
  },
];

function createNearbyTownDefaults(cfg: {
  town: string;
  county: string;
  driveNote: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  serviceAreaDescription: string;
  serviceAreaCities: string[];
}): LocationContent {
  return {
    metaTitle: cfg.metaTitle,
    metaDescription: cfg.metaDescription,
    heroTagline: `${cfg.town}, Missouri`,
    heroHeading: cfg.heroHeading,
    heroSubheading: `Hand-crafted storage sheds, lofted barns, garages, and cabins delivered free to ${cfg.town} and surrounding ${cfg.county} properties.`,
    heroCtaDescription:
      'Design your custom building online in minutes or talk with our nearby Farmington team. We handle the build, delivery, and level setup.',
    heroButton1Text: 'Design Your Shed Now',
    heroButton1Link: 'https://summitbuildings.shedpro.co/',
    heroButton1OpenInNewTab: true,
    heroButton2Text: 'Get Free Buying Guide',
    heroButton2Link: '/buyers-guide',
    heroButton2OpenInNewTab: true,
    heroServiceText: `Serving ${cfg.town} and ${cfg.county} from our nearby Farmington shop (${cfg.driveNote}) since 2016`,
    heroBadges: [
      { icon: 'truck', label: 'Free Delivery (50mi)' },
      { icon: 'credit-card', label: 'No Credit Check RTO' },
      { icon: 'shield', label: 'Up to 5-Year Warranty' },
    ],
    serviceAreaTagline: 'Local Delivery',
    serviceAreaHeading: `Proudly Serving ${cfg.town} & Surrounding Towns`,
    serviceAreaSubheading: `Built in nearby Farmington (${cfg.driveNote}) with free delivery and setup to ${cfg.town}.`,
    serviceAreaDescription: cfg.serviceAreaDescription,
    serviceAreaCities: cfg.serviceAreaCities,
    serviceAreaRadius: '50 miles',
    serviceAreaNote:
      'Don\'t see your town? Give us a call — we deliver throughout Missouri, Illinois, Kentucky, and Arkansas.',
    guideTagline: 'Built The Old Fashioned Way',
    guideHeading: `Quality Craftsmanship Delivered to ${cfg.town}`,
    guideParagraph1:
      'We\'re a family-owned Missouri builder — not a big-box store or out-of-state franchise.',
    guideParagraph2: `Summit Portable Buildings has been hand-building storage sheds, garages, cabins, and animal shelters since 2016 just down the road in Farmington (${cfg.driveNote}). Every building includes a 40-year metal roof standard, with 50-year limited warranty LP SmartSide siding or 40-year metal panels.`,
    guideParagraph3:
      'Whether you need an in-stock shed delivered quickly or a custom-built workshop with extra doors and windows, our crew handles delivery and leveling on your property.',
    guideStats: [
      { value: '8+', label: 'Years Building' },
      { value: '1000+', label: 'Buildings Delivered' },
      { value: '40-Yr', label: 'Metal Roof' },
      { value: '50 mi', label: 'Free Delivery' },
    ],
    guideCredentials: [
      { icon: 'home', label: 'Family Owned', sublabel: 'Since 2016' },
      { icon: 'hammer', label: 'Hand-Crafted', sublabel: 'USA Built' },
      { icon: 'shield', label: 'LP SmartSide', sublabel: '50-Yr Siding Warranty' },
      { icon: 'heart', label: 'Honest Pricing', sublabel: 'RTO & Financing' },
    ],
    howItWorksTagline: 'The Plan',
    howItWorksHeading: `Getting Your Shed in ${cfg.town} Is Easy`,
    howItWorksSubheading: 'Three straightforward steps from design to setup.',
    howItWorksSteps: [
      {
        title: 'Design It Online',
        description:
          'Use our 3D builder to choose your style, size, roof color, and options with instant pricing.',
      },
      {
        title: 'We Build It Locally',
        description:
          'Our craftsmen hand-build your structure at our Farmington shop using commercial truss-plated rafters and 40-year metal roofing.',
      },
      {
        title: `Free ${cfg.town} Delivery`,
        description: `We deliver straight to your ${cfg.town} property and level it ready for use — free within 50 miles of Farmington.`,
      },
    ],
    howItWorksButtonText: 'Start Designing Your Shed',
    howItWorksButtonLink: 'https://summitbuildings.shedpro.co/',
    howItWorksButtonOpenInNewTab: true,
    productsTagline: `Available for ${cfg.town}`,
    productsHeading: 'Choose Your Style',
    productsSubheading: `Every Summit building style is available for free delivery to ${cfg.town} and surrounding ${cfg.county} communities.`,
    productsSectionTitle: 'Building Styles',
    productsStyles: sharedProductsStyles,
    ctaBannerBadge: 'Ready?',
    ctaBannerHeading: `Get the Storage Space You Need in ${cfg.town}`,
    ctaBannerDescription1:
      'Keep your mower, tools, and equipment protected from Missouri weather in a building crafted to last for decades.',
    ctaBannerDescription2: `Design your building online in minutes or call our nearby Farmington team (${cfg.driveNote}) for in-stock availability and rent-to-own numbers.`,
    ctaBannerButton: 'Design Your Shed',
    ctaBannerButtonLink: 'https://summitbuildings.shedpro.co/',
    ctaBannerButtonOpenInNewTab: true,
    ctaBannerPhoneNumber: '573-747-4700',
    contactTagline: 'Get In Touch',
    contactHeading: `Get a Free Quote for ${cfg.town}, MO`,
    contactSubheading: `We build at our Farmington shop on Hwy 32 (${cfg.driveNote}) and deliver free to ${cfg.town}. Request a quote below or give us a call.`,
    contactCallTitle: 'Call Us',
    contactPhoneNumber: '573-747-4700',
    contactLocationTitle: 'Nearby Farmington Showroom',
    contactAddress1: '7336 State Highway 32, Farmington, MO 63640',
    contactAddress2: `Free delivery within 50 miles — including ${cfg.town}, MO`,
    contactHoursTitle: 'Hours',
    contactHours1: 'Mon - Fri: 8am - 5pm',
    contactHours2: 'Sat: 9am - 3pm',
  };
}

export const bonneTerreDefaults: LocationContent = createNearbyTownDefaults({
  town: 'Bonne Terre',
  county: 'St. Francois County',
  driveNote: 'about 15 minutes south on US-67',
  metaTitle: 'Storage Sheds & Portable Buildings in Bonne Terre, MO | Summit',
  metaDescription:
    'Shop hand-crafted storage sheds, barns, garages, and cabins delivered free to Bonne Terre, MO. Rent-to-own with no credit check. Get a free quote from Summit.',
  heroHeading: 'Storage Sheds & Portable Buildings in Bonne Terre, MO',
  serviceAreaDescription:
    'Summit Portable Buildings serves Bonne Terre and northern St. Francois County from our nearby Highway 32 shop in Farmington. Enjoy free delivery and setup, in-stock lot options, and straightforward rent-to-own terms.',
  serviceAreaCities: [
    'Bonne Terre',
    'Desloge',
    'Park Hills',
    'Farmington',
    'Leadwood',
    'Terre du Lac',
    'Festus',
    'Potosi',
    'Perryville',
    'De Soto',
    'Ste. Genevieve',
    'Bismarck',
  ],
});

export const deslogeDefaults: LocationContent = createNearbyTownDefaults({
  town: 'Desloge',
  county: 'St. Francois County',
  driveNote: 'about 10 minutes south on US-67',
  metaTitle: 'Storage Sheds & Portable Buildings in Desloge, MO | Summit',
  metaDescription:
    'Custom and in-stock storage sheds, garages, and lofted barns for Desloge, MO homeowners. Free delivery from nearby Farmington and no-credit-check rent-to-own.',
  heroHeading: 'Storage Sheds & Portable Buildings in Desloge, MO',
  serviceAreaDescription:
    'Desloge is right in our backyard — just minutes up US-67 from our Farmington lot on Highway 32. We deliver and set up storage sheds, portable garages, and lofted barns across Desloge and the Parkland at no extra delivery charge.',
  serviceAreaCities: [
    'Desloge',
    'Park Hills',
    'Bonne Terre',
    'Farmington',
    'Leadwood',
    'Bismarck',
    'Festus',
    'Potosi',
    'Perryville',
    'Fredericktown',
    'Ste. Genevieve',
    'Ironton',
  ],
});

export const festusDefaults: LocationContent = createNearbyTownDefaults({
  town: 'Festus',
  county: 'Jefferson County',
  driveNote: 'about 35 minutes south on US-67',
  metaTitle: 'Storage Sheds & Portable Buildings in Festus, MO | Summit',
  metaDescription:
    'Hand-crafted storage sheds, portable garages, and cabins delivered free to Festus & Crystal City, MO. 40-year metal roof standard and rent-to-own available.',
  heroHeading: 'Storage Sheds & Portable Buildings in Festus, MO',
  serviceAreaDescription:
    'Homeowners in Festus, Crystal City, and southern Jefferson County are well within our 50-mile free delivery area from Farmington. Compare in-stock buildings or customize yours online with transparent pricing and rent-to-own options.',
  serviceAreaCities: [
    'Festus',
    'Crystal City',
    'Herculaneum',
    'Pevely',
    'De Soto',
    'Hillsboro',
    'Bonne Terre',
    'Desloge',
    'Farmington',
    'Perryville',
    'Potosi',
    'Ste. Genevieve',
  ],
});

export const perryvilleDefaults: LocationContent = createNearbyTownDefaults({
  town: 'Perryville',
  county: 'Perry County',
  driveNote: 'about 35 minutes west via MO-32 and MO-51',
  metaTitle: 'Storage Sheds & Portable Buildings in Perryville, MO | Summit',
  metaDescription:
    'Durable storage sheds, barns, garages, and animal shelters with free delivery to Perryville, MO. Built with 40-year metal roofs and LP SmartSide siding.',
  heroHeading: 'Storage Sheds & Portable Buildings in Perryville, MO',
  serviceAreaDescription:
    'Summit Portable Buildings delivers throughout Perryville and Perry County from our Farmington shop on Highway 32. Every shed, barn, and garage is built for Midwest weather with free delivery and on-site leveling within 50 miles.',
  serviceAreaCities: [
    'Perryville',
    'Ste. Genevieve',
    'Bloomsdale',
    'Altenburg',
    'Frohna',
    'Jackson',
    'Farmington',
    'Bonne Terre',
    'Desloge',
    'Festus',
    'Potosi',
    'Fredericktown',
  ],
});

export const potosiDefaults: LocationContent = createNearbyTownDefaults({
  town: 'Potosi',
  county: 'Washington County',
  driveNote: 'about 25 minutes east on MO-8 and US-67',
  metaTitle: 'Storage Sheds & Portable Buildings in Potosi, MO | Summit',
  metaDescription:
    'Quality storage sheds, lofted barns, cabins, and garages delivered free to Potosi & Washington County, MO. No-credit-check rent-to-own and financing available.',
  heroHeading: 'Storage Sheds & Portable Buildings in Potosi, MO',
  serviceAreaDescription:
    'We regularly deliver and set up storage sheds, garages, cabins, and animal shelters across Potosi and Washington County. Located just down Highway 8 and US-67 in Farmington, our crew delivers free within 50 miles.',
  serviceAreaCities: [
    'Potosi',
    'Mineral Point',
    'Cadet',
    'Caledonia',
    'Irondale',
    'Bismarck',
    'Farmington',
    'Bonne Terre',
    'Desloge',
    'Festus',
    'Perryville',
    'Park Hills',
  ],
});
