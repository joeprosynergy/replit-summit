/**
 * Official Summit Portable Buildings Brochure Visuals
 * Extracted at 300 DPI from the 20-page product brochure into /public/images/brochure/.
 */

export interface BrochureVisualItem {
  src: string;
  alt: string;
  label: string;
  sublabel?: string;
}

export const BROCHURE_PHOTO_ADDONS: BrochureVisualItem[] = [
  {
    src: '/images/brochure/addon-window-shutters.png',
    alt: '2x3 grid window with white trim and decorative charcoal shutters',
    label: 'Windows & Shutters',
    sublabel: 'Single-pane or double-pane vinyl w/ shutters',
  },
  {
    src: '/images/brochure/addon-treated-wood-ramp.png',
    alt: 'Pressure-treated wood ramp leading up to side entry door',
    label: 'Treated Wood Ramps',
    sublabel: "4'x4.5', 6'x4.5', and 9'x4.5' options",
  },
  {
    src: '/images/brochure/addon-flower-box.png',
    alt: 'White decorative flower box mounted beneath a shed window',
    label: 'Flower Boxes',
    sublabel: 'Classic exterior accent under windows',
  },
  {
    src: '/images/brochure/addon-workbench-interior.png',
    alt: 'Heavy-duty 3/4-inch top wooden workbench with lower shelf',
    label: '3/4" Top Workbench',
    sublabel: '22" deep w/ 1 shelf @ 20" & 40" heights',
  },
];

export const UPGRADE_CATEGORY_LINEART: Record<string, { src: string; alt: string }> = {
  doors: {
    src: '/images/brochure/addon-lineart-doors-entry.png',
    alt: 'Single door, double doors, and side entry door elevation drawings',
  },
  windows: {
    src: '/images/brochure/addon-lineart-window-porch.png',
    alt: 'Window with shutters and gable porch elevation drawing',
  },
  porch: {
    src: '/images/brochure/addon-lineart-window-porch.png',
    alt: 'Gable porch and exterior trim elevation drawing',
  },
  'storage-interior': {
    src: '/images/brochure/addon-lineart-loft-shelving.png',
    alt: 'Overhead loft, 3-tier shelving, and loft ladder isometric drawing',
  },
  extras: {
    src: '/images/brochure/addon-lineart-electrical-insulation.png',
    alt: 'Wall insulation and interior electrical panel cutaway drawing',
  },
};

export const BROCHURE_MATERIAL_SWATCHES: BrochureVisualItem[] = [
  {
    src: '/images/brochure/material-swatch-budget-pro-lp.png',
    alt: 'Painted LP SmartSide wood-grain texture for Budget Pro+ series',
    label: 'Budget Pro+ LP SmartSide',
    sublabel: '1 paint color • 2-Yr Craftsmanship',
  },
  {
    src: '/images/brochure/material-swatch-pro-series-lp.png',
    alt: 'Painted LP SmartSide wood-grain texture for Pro Series',
    label: 'Pro Series LP SmartSide',
    sublabel: '20 paint colors • 50-Yr Siding / 25-Yr Paint',
  },
  {
    src: '/images/brochure/material-swatch-40yr-metal.png',
    alt: 'Ribbed profile of 40-year metal roofing and siding panels',
    label: '40-Year Metal Panels',
    sublabel: '21 metal colors • 40-Yr Material Warranty',
  },
];

export const BROCHURE_WARRANTY_BADGES: BrochureVisualItem[] = [
  {
    src: '/images/brochure/warranty-badge-5yr-craftsmanship.png',
    alt: '5-Year Craftsmanship Warranty shield',
    label: '5-Year Craftsmanship',
    sublabel: 'Pro & Metal Series (2-Yr on Budget Pro+)',
  },
  {
    src: '/images/brochure/warranty-badge-40yr-metal.png',
    alt: '40-Year Limited Warranty Metal Roofing and Siding Panel shield',
    label: '40-Year Metal Panels',
    sublabel: 'Limited Warranty on Metal Roof & Siding',
  },
  {
    src: '/images/brochure/warranty-badge-50yr-lp-siding.png',
    alt: '50-Year Limited Warranty LP Siding shield',
    label: '50-Year LP SmartSide',
    sublabel: 'Limited Warranty on LP Siding',
  },
  {
    src: '/images/brochure/warranty-badge-25yr-paint.png',
    alt: '25-Year Limited Warranty Paint Coverage shield',
    label: '25-Year Paint Coverage',
    sublabel: 'Limited Warranty on Painted Finishes',
  },
];

export const BROCHURE_PRO_CUTAWAY = {
  src: '/images/brochure/construction-pro-series-cutaway.png',
  alt: 'Summit Pro Series construction cutaway showing 16 inch O.C. rafters, overhead loft, double doors with T-handle lock, 3/4 inch T&G Advantech floor, moisture barrier, drip edge, and vented ridge',
};
