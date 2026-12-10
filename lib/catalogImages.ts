/**
 * Authoritative crisp building photos extracted from the Summit Product Catalog
 * (`public/downloads/summit-product-catalog.pdf`) and high-res redesign assets.
 *
 * Used for product page heroes and style/category tiles across the site so
 * every model displays sharp, consistent catalog photography even when CMS
 * records hold legacy low-res Cloudinary URLs.
 */

export const CATALOG_HERO_BY_SLUG: Record<string, string> = {
  'budget-pro-utility': '/images/redesign/catalog-budget-pro-utility.jpg',
  'budget-pro-lofted-barn': '/images/redesign/catalog-budget-pro-lofted-barn.jpg',
  'pro-utility-shed': '/images/redesign/utility-hero.jpg',
  'pro-lofted-barn': '/images/redesign/catalog-pro-lofted-barn.jpg',
  'metal-utility': '/images/redesign/catalog-metal-utility.jpg',
  'metal-lofted-barn': '/images/redesign/catalog-metal-lofted-barn.jpg',
  'economy-shed': '/images/redesign/catalog-economy-shed.jpg',
  'cabin': '/images/redesign/catalog-cabin.jpg',
  'barn-cabin': '/images/redesign/catalog-barn-cabin.jpg',
  'garage': '/images/redesign/catalog-pro-garage.jpg',
  'lofted-garage': '/images/redesign/catalog-lofted-garage.jpg',
  'metal-garage': '/images/redesign/catalog-metal-garage.jpg',
  'animal-shelters': '/images/redesign/catalog-animal-shelter.jpg',
  'modern-shed': '/images/redesign/style-modern.jpg',
  'greenhouse': '/images/redesign/style-greenhouse.jpg',
  'carports': '/assets/carport-1.png',
};

const TILE_BY_KEY: Record<string, string> = {
  // Style categories
  'utility': '/images/redesign/catalog-budget-pro-utility.jpg',
  'barn': '/images/redesign/catalog-pro-lofted-barn.jpg',
  'modern': '/images/redesign/style-modern.jpg',
  'greenhouse': '/images/redesign/style-greenhouse.jpg',
  'animal-shelters': '/images/redesign/catalog-animal-shelter.jpg',
  'animal-shelter': '/images/redesign/catalog-animal-shelter.jpg',

  // Specific models
  ...CATALOG_HERO_BY_SLUG,
  'economy': '/images/redesign/catalog-economy-shed.jpg',
  'budget-pro': '/images/redesign/catalog-budget-pro-utility.jpg',
  'pro': '/images/redesign/utility-hero.jpg',
  'pro-utility': '/images/redesign/utility-hero.jpg',
  'utility-shed': '/images/redesign/utility-hero.jpg',
  'lofted-barn': '/images/redesign/catalog-pro-lofted-barn.jpg',
  'cabin-utility': '/images/redesign/catalog-cabin.jpg',
  'carport': '/assets/carport-1.png',
  'rv-covers': '/assets/carport-1.png',
};

/**
 * Resolve the crisp catalog hero image for a product slug.
 */
export function getCatalogHeroImage(slug: string, fallback: string): string {
  const key = (slug || '').toLowerCase().trim();
  return CATALOG_HERO_BY_SLUG[key] || fallback;
}

/**
 * Resolve the crisp catalog tile image from a card's link URL or id.
 * Link matching runs first because IDs like "pro" or "budget-pro" are reused
 * across Utility, Barn, and Modern pages.
 */
export function getCatalogTileImage(
  opts: { id?: string; link?: string; name?: string },
  fallback: string
): string {
  const link = (opts.link || '').split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase();
  const lastSeg = link.split('/').filter(Boolean).pop() || '';
  if (lastSeg && TILE_BY_KEY[lastSeg]) {
    return TILE_BY_KEY[lastSeg];
  }

  const id = (opts.id || '').toLowerCase().trim();
  if (id && TILE_BY_KEY[id]) {
    return TILE_BY_KEY[id];
  }

  const name = (opts.name || '').toLowerCase();
  if (name.includes('metal') && name.includes('barn')) return CATALOG_HERO_BY_SLUG['metal-lofted-barn'];
  if (name.includes('metal') && name.includes('utility')) return CATALOG_HERO_BY_SLUG['metal-utility'];
  if (name.includes('metal') && name.includes('garage')) return CATALOG_HERO_BY_SLUG['metal-garage'];
  if (name.includes('lofted') && name.includes('garage')) return CATALOG_HERO_BY_SLUG['lofted-garage'];
  if (name.includes('budget') && name.includes('barn')) return CATALOG_HERO_BY_SLUG['budget-pro-lofted-barn'];
  if (name.includes('budget')) return CATALOG_HERO_BY_SLUG['budget-pro-utility'];
  if (name.includes('economy')) return CATALOG_HERO_BY_SLUG['economy-shed'];
  if (name.includes('barn') && name.includes('cabin')) return CATALOG_HERO_BY_SLUG['barn-cabin'];
  if (name.includes('cabin')) return CATALOG_HERO_BY_SLUG['cabin'];
  if (name.includes('garage')) return CATALOG_HERO_BY_SLUG['garage'];
  if (name.includes('carport')) return CATALOG_HERO_BY_SLUG['carports'];
  if (name.includes('modern')) return CATALOG_HERO_BY_SLUG['modern-shed'];
  if (name.includes('greenhouse')) return CATALOG_HERO_BY_SLUG['greenhouse'];
  if (name.includes('animal')) return CATALOG_HERO_BY_SLUG['animal-shelters'];

  return fallback;
}
