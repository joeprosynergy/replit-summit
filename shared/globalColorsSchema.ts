/**
 * Global Colors Schema
 * Centralized color palette that can be referenced across all pages
 */

export interface GlobalColor {
  id: string;
  name: string;
  color: string; // Hex color code
  image?: string; // Optional image URL
  category: string; // e.g., "paint", "metal", "shingles"
}

export interface GlobalColorsConfig {
  colors: GlobalColor[];
}

export const defaultGlobalColors: GlobalColorsConfig = {
  colors: [
    // Paint Colors (20 Brochure Paint Colors — Painted LP SmartSide)
    { id: 'paint-barn-red', name: 'Barn Red', color: '#613C34', category: 'paint' },
    { id: 'paint-black', name: 'Black', color: '#3F3F3F', category: 'paint' },
    { id: 'paint-buckskin', name: 'Buckskin', color: '#B2987A', category: 'paint' },
    { id: 'paint-burnished-slate', name: 'Burnished Slate', color: '#494B48', category: 'paint' },
    { id: 'paint-clay', name: 'Clay', color: '#908B81', category: 'paint' },
    { id: 'paint-dark-brown', name: 'Dark Brown', color: '#56453D', category: 'paint' },
    { id: 'paint-gp-gray', name: 'GP Gray', color: '#BEC0BD', category: 'paint' },
    { id: 'paint-gp-tan', name: 'GP Tan', color: '#B8AE9F', category: 'paint' },
    { id: 'paint-gray', name: 'Gray', color: '#62676A', category: 'paint' },
    { id: 'paint-mountain-red', name: 'Mountain Red', color: '#733329', category: 'paint' },
    { id: 'paint-navy-blue', name: 'Navy Blue', color: '#424B5D', category: 'paint' },
    { id: 'paint-nurture-green', name: 'Nurture Green', color: '#98B092', category: 'paint' },
    { id: 'paint-pequea-green', name: 'Pequea Green', color: '#697162', category: 'paint' },
    { id: 'paint-quaker-tan', name: 'Quaker Tan', color: '#7F6B59', category: 'paint' },
    { id: 'paint-riehl-blue', name: 'Riehl Blue', color: '#617781', category: 'paint' },
    { id: 'paint-riehl-green', name: 'Riehl Green', color: '#42584F', category: 'paint' },
    { id: 'paint-shadow', name: 'Shadow', color: '#878D91', category: 'paint' },
    { id: 'paint-timberbark', name: 'Timberbark', color: '#696057', category: 'paint' },
    { id: 'paint-white', name: 'White', color: '#ECEDE7', category: 'paint' },
    { id: 'paint-wild-grasses', name: 'Wild Grasses', color: '#8E866D', category: 'paint' },

    // Metal Colors (21 Brochure Metal Colors — 40-Year Metal Panels)
    { id: 'metal-alamo-white', name: 'Alamo White', color: '#EFEEEA', category: 'metal' },
    { id: 'metal-ash-gray', name: 'Ash Gray', color: '#D8D4C3', category: 'metal' },
    { id: 'metal-brilliant-white', name: 'Brilliant White', color: '#F1F0EC', category: 'metal' },
    { id: 'metal-black', name: 'Black', color: '#1A1A1A', category: 'metal' },
    { id: 'metal-brite-red', name: 'Brite Red', color: '#842424', category: 'metal' },
    { id: 'metal-brown', name: 'Brown', color: '#493421', category: 'metal' },
    { id: 'metal-buckskin-desert', name: 'Buckskin Desert', color: '#9D966D', category: 'metal' },
    { id: 'metal-burgundy', name: 'Burgundy', color: '#361B21', category: 'metal' },
    { id: 'metal-burnished-slate', name: 'Burnished Slate', color: '#3C3D2D', category: 'metal' },
    { id: 'metal-charcoal', name: 'Charcoal', color: '#706B61', category: 'metal' },
    { id: 'metal-forest-green', name: 'Forest Green', color: '#163E21', category: 'metal' },
    { id: 'metal-galvalume', name: 'Galvalume', color: '#C2C1BF', category: 'metal' },
    { id: 'metal-gallery-blue', name: 'Gallery Blue', color: '#083651', category: 'metal' },
    { id: 'metal-hunter-green', name: 'Hunter Green', color: '#355736', category: 'metal' },
    { id: 'metal-ivory', name: 'Ivory', color: '#EFEAD8', category: 'metal' },
    { id: 'metal-light-stone', name: 'Light Stone', color: '#CEC4AE', category: 'metal' },
    { id: 'metal-ocean', name: 'Ocean', color: '#3B6676', category: 'metal' },
    { id: 'metal-rustic', name: 'Rustic', color: '#923E3B', category: 'metal' },
    { id: 'metal-pewter', name: 'Pewter', color: '#B2AEA4', category: 'metal' },
    { id: 'metal-tan', name: 'Tan', color: '#B99167', category: 'metal' },
    { id: 'metal-taupe', name: 'Taupe', color: '#A09B7F', category: 'metal' },
    
    // Urethane Stains
    { id: 'urethane-golden-oak', name: 'Golden Oak', color: '#C19A6B', category: 'urethane' },
    { id: 'urethane-natural-cedar', name: 'Natural Cedar', color: '#A87B5B', category: 'urethane' },
    { id: 'urethane-chestnut', name: 'Chestnut', color: '#954535', category: 'urethane' },
    { id: 'urethane-mesquite', name: 'Mesquite', color: '#8B6F47', category: 'urethane' },
    { id: 'urethane-red-mahogany', name: 'Red Mahogany', color: '#6B3434', category: 'urethane' },
    { id: 'urethane-coffee', name: 'Coffee', color: '#4A3426', category: 'urethane' },
    { id: 'urethane-dark-walnut', name: 'Dark Walnut', color: '#3E2A23', category: 'urethane' },
    
    // Vinyl Colors
    { id: 'vinyl-white', name: 'White', color: '#FFFFFF', category: 'vinyl' },
    { id: 'vinyl-almond', name: 'Almond', color: '#EFDECD', category: 'vinyl' },
    { id: 'vinyl-clay', name: 'Clay', color: '#C4A586', category: 'vinyl' },
    { id: 'vinyl-gray', name: 'Gray', color: '#808080', category: 'vinyl' },
    { id: 'vinyl-pewter', name: 'Pewter', color: '#8B8680', category: 'vinyl' },
    { id: 'vinyl-brown', name: 'Brown', color: '#6B4423', category: 'vinyl' },
    { id: 'vinyl-black', name: 'Black', color: '#1A1A1A', category: 'vinyl' },
  ]
};
