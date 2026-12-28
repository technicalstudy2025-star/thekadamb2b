export interface SubCategory {
  id: string;
  label: string;
}

export interface CategoryGroup {
  id: string;
  label: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  description: string;
  image: string;
  subcategories: SubCategory[];
}

export interface SliderCategoryCard {
  id: string;
  targetCategoryId: string;
  targetSubcategoryId?: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface CatalogueProduct {
  id: string;
  name: string;
  categoryId: string;
  subcategoryId: string;
  subcategoryLabel: string;
  collection: string;
  material: string;
  image: string;
}

export const CATEGORY_TREE: CategoryGroup[] = [
  {
    id: 'tables',
    label: 'Tables',
    shortTitle: 'Tables',
    eyebrow: 'Division 01 — Woodcraft Surfaces',
    tagline: 'Bedside, Dining, Coffee, Console & Study Tables',
    description:
      'Architectural solid Sheesham, mango wood, and travertine tables tailored for luxury hotel suites, executive studios, and flagship dining spaces.',
    image: '/images/prod-dining-table.jpg',
    subcategories: [
      { id: 'bedside-table', label: 'Bedside Table' },
      { id: 'dining-table', label: 'Dining Table' },
      { id: 'coffee-table', label: 'Coffee Table' },
      { id: 'console-table', label: 'Console Table' },
      { id: 'study-table', label: 'Study Table' },
    ],
  },
  {
    id: 'chairs',
    label: 'Chairs & Seating',
    shortTitle: 'Chairs',
    eyebrow: 'Division 02 — Handcrafted Seating',
    tagline: 'Dining Chairs, Lounge Chairs, Accent & Study Seating',
    description:
      'Ergonomic solid timber frames paired with woven natural cane, oatmeal bouclé, and raw cotton upholstery for hospitality lounges and dining rooms.',
    image: '/images/cat-chairs.jpg',
    subcategories: [
      { id: 'dining-chair', label: 'Dining Chair' },
      { id: 'lounge-chair', label: 'Lounge Chair' },
      { id: 'accent-chair', label: 'Accent Armchair' },
      { id: 'study-chair', label: 'Study & Executive Chair' },
    ],
  },
  {
    id: 'beds',
    label: 'Beds & Suites',
    shortTitle: 'Beds',
    eyebrow: 'Division 03 — Hospitality & Master Bedrooms',
    tagline: 'King Size, Queen Size, Poster & Storage Beds',
    description:
      'Heavy-duty kiln-dried hardwood bed frames engineered for long-life hotel operations and serene residential suites, customizable across finishes.',
    image: '/images/cat-beds.jpg',
    subcategories: [
      { id: 'king-size-bed', label: 'King Size Bed' },
      { id: 'queen-size-bed', label: 'Queen Size Bed' },
      { id: 'poster-bed', label: 'Poster & Canopy Bed' },
      { id: 'storage-bed', label: 'Hydraulic Storage Bed' },
    ],
  },
  {
    id: 'almirahs',
    label: 'Almirahs & Wardrobes',
    shortTitle: 'Almirahs',
    eyebrow: 'Division 04 — Heritage Storage',
    tagline: 'Solid Wood Almirahs, Armoires & Fluted Display Cabinets',
    description:
      'Shekhawati-inspired tall armoires, fluted glass crockery cabinets, and double-door wardrobes finished with hand-forged antique brass hardware.',
    image: '/images/cat-almirah.jpg',
    subcategories: [
      { id: 'wooden-almirah', label: 'Solid Wood Almirah' },
      { id: 'carved-wardrobe', label: 'Carved Heritage Wardrobe' },
      { id: 'display-cabinet', label: 'Fluted Glass Display Cabinet' },
    ],
  },
  {
    id: 'lamps',
    label: 'Lamps & Lighting',
    shortTitle: 'Lamps & Lighting',
    eyebrow: 'Division 05 — Luminous Atelier',
    tagline: 'Chandeliers, Alabaster Table Lamps, Floor Lamps & Sconces',
    description:
      'Sculptural brushed-brass chandeliers, frosted opal glass pendants, and alabaster table lamps crafted for boutique lobbies and private residences.',
    image: '/images/cat-lamps.jpg',
    subcategories: [
      { id: 'chandelier-pendant', label: 'Chandeliers & Pendants' },
      { id: 'table-lamp', label: 'Table & Bedside Lamps' },
      { id: 'floor-sconce', label: 'Floor Lamps & Wall Sconces' },
    ],
  },
];

// 9 distinct cards for the 5 / 3 / 2 responsive auto-slider (advances 1 card at a time)
export const SLIDER_CATEGORIES: SliderCategoryCard[] = [
  {
    id: 'slide-tables',
    targetCategoryId: 'tables',
    kicker: '05 Sub-Lines',
    title: 'Tables',
    subtitle: 'Bedside, Dining, Coffee, Console & Study',
    image: '/images/cat-tables.jpg',
  },
  {
    id: 'slide-chairs',
    targetCategoryId: 'chairs',
    kicker: '04 Sub-Lines',
    title: 'Chairs & Seating',
    subtitle: 'Dining, Lounge, Accent & Study Chairs',
    image: '/images/cat-chairs.jpg',
  },
  {
    id: 'slide-beds',
    targetCategoryId: 'beds',
    kicker: '04 Sub-Lines',
    title: 'King & Queen Beds',
    subtitle: 'King, Queen, Poster & Storage Frames',
    image: '/images/cat-beds.jpg',
  },
  {
    id: 'slide-almirahs',
    targetCategoryId: 'almirahs',
    kicker: '03 Sub-Lines',
    title: 'Heritage Almirahs',
    subtitle: 'Double Wardrobes & Fluted Cabinets',
    image: '/images/cat-almirah.jpg',
  },
  {
    id: 'slide-lamps',
    targetCategoryId: 'lamps',
    kicker: '03 Sub-Lines',
    title: 'Lamps & Lighting',
    subtitle: 'Chandeliers, Table & Floor Lamps',
    image: '/images/prod-chandelier.jpg',
  },
  {
    id: 'slide-dining',
    targetCategoryId: 'tables',
    targetSubcategoryId: 'dining-table',
    kicker: 'Hospitality Dining',
    title: 'Dining Suites',
    subtitle: '6 to 10-Seater Solid Teak Dining Tables',
    image: '/images/prod-dining-table.jpg',
  },
  {
    id: 'slide-consoles',
    targetCategoryId: 'tables',
    targetSubcategoryId: 'console-table',
    kicker: 'Foyer & Gallery',
    title: 'Console Tables',
    subtitle: 'Fluted Mango Wood & Brass Inlay',
    image: '/images/prod-console-table.jpg',
  },
  {
    id: 'slide-bedside',
    targetCategoryId: 'tables',
    targetSubcategoryId: 'bedside-table',
    kicker: 'Suite Essentials',
    title: 'Bedside Tables',
    subtitle: 'Sheesham Nightstands & Lamp Tables',
    image: '/images/prod-bedside-table.jpg',
  },
  {
    id: 'slide-table-lamps',
    targetCategoryId: 'lamps',
    targetSubcategoryId: 'table-lamp',
    kicker: 'Ambient Glow',
    title: 'Alabaster Lamps',
    subtitle: 'Bedside, Console & Study Lighting',
    image: '/images/prod-table-lamp.jpg',
  },
];

// Clean informative showcase items — NO prices, NO shopping cart, NO cluttered specs
export const CATALOGUE_PRODUCTS: CatalogueProduct[] = [
  // Tables (5 distinct sub-categories, 5 distinct photos)
  {
    id: 'tbl-bedside-1',
    name: 'Mandawa Sheesham Bedside Table',
    categoryId: 'tables',
    subcategoryId: 'bedside-table',
    subcategoryLabel: 'Bedside Table',
    collection: 'Comfort & Splendor',
    material: 'Solid Sheesham Wood & Brushed Brass Pulls',
    image: '/images/prod-bedside-table.jpg',
  },
  {
    id: 'tbl-dining-1',
    name: 'Jodhpur Eight-Seater Dining Table',
    categoryId: 'tables',
    subcategoryId: 'dining-table',
    subcategoryLabel: 'Dining Table',
    collection: 'Heritage Dining',
    material: 'Kiln-Dried Teak & Natural Matte Finish',
    image: '/images/prod-dining-table.jpg',
  },
  {
    id: 'tbl-coffee-1',
    name: 'Surya Solid Teak Coffee Table',
    categoryId: 'tables',
    subcategoryId: 'coffee-table',
    subcategoryLabel: 'Coffee Table',
    collection: 'Comfort & Splendor',
    material: 'Seasoned Teak Slab & Architectural Joinery',
    image: '/images/prod-coffee-table.jpg',
  },
  {
    id: 'tbl-console-1',
    name: 'Nawalgarh Fluted Console Table',
    categoryId: 'tables',
    subcategoryId: 'console-table',
    subcategoryLabel: 'Console Table',
    collection: 'Foyer & Corridor',
    material: 'Mango Wood & Antique Gold Brass Inlay',
    image: '/images/prod-console-table.jpg',
  },
  {
    id: 'tbl-study-1',
    name: 'Aravalli Executive Study Table',
    categoryId: 'tables',
    subcategoryId: 'study-table',
    subcategoryLabel: 'Study Table',
    collection: 'Workspace Edit',
    material: 'Solid Sheesham & Brushed Brass Details',
    image: '/images/prod-study-table.jpg',
  },

  // Chairs (4 distinct photos)
  {
    id: 'chr-dining-1',
    name: 'Kishangarh Cane-Back Dining Chair',
    categoryId: 'chairs',
    subcategoryId: 'dining-chair',
    subcategoryLabel: 'Dining Chair',
    collection: 'Heritage Dining',
    material: 'Teak Frame & Handwoven Natural Rattan',
    image: '/images/prod-dining-chair.jpg',
  },
  {
    id: 'chr-lounge-1',
    name: 'Alabaster Bouclé Lounge Chair',
    categoryId: 'chairs',
    subcategoryId: 'lounge-chair',
    subcategoryLabel: 'Lounge Chair',
    collection: 'Comfort & Splendor',
    material: 'Walnut-Stained Ash & Ivory Upholstery',
    image: '/images/prod-lounge-chair.jpg',
  },
  {
    id: 'chr-accent-1',
    name: 'Amer Colonial Barrel Armchair',
    categoryId: 'chairs',
    subcategoryId: 'accent-chair',
    subcategoryLabel: 'Accent Armchair',
    collection: 'Shekhawati Classic',
    material: 'Sculpted Teak Base & Raw Oatmeal Linen',
    image: '/images/prod-accent-chair.jpg',
  },
  {
    id: 'chr-study-1',
    name: 'Atelier Sculpted Study Chair',
    categoryId: 'chairs',
    subcategoryId: 'study-chair',
    subcategoryLabel: 'Study & Executive Chair',
    collection: 'Workspace Edit',
    material: 'Solid Timber Frame & Ergonomic Seat',
    image: '/images/cat-chairs.jpg',
  },

  // Beds (4 distinct showcase entries)
  {
    id: 'bed-king-1',
    name: 'Mehrangarh Paneled King Size Bed',
    categoryId: 'beds',
    subcategoryId: 'king-size-bed',
    subcategoryLabel: 'King Size Bed',
    collection: 'Comfort & Splendor',
    material: 'Solid Teak & Hand-Carved Headboard',
    image: '/images/prod-king-bed.jpg',
  },
  {
    id: 'bed-queen-1',
    name: 'Bikaner Fluted Queen Size Bed',
    categoryId: 'beds',
    subcategoryId: 'queen-size-bed',
    subcategoryLabel: 'Queen Size Bed',
    collection: 'Hospitality Suites',
    material: 'Seasoned Sheesham & Natural Wax Finish',
    image: '/images/prod-queen-bed.jpg',
  },
  {
    id: 'bed-poster-1',
    name: 'Haveli Grand Suite King Bed',
    categoryId: 'beds',
    subcategoryId: 'poster-bed',
    subcategoryLabel: 'Poster & Canopy Bed',
    collection: 'Resort Signature',
    material: 'Turned Solid Teak & Heritage Paneling',
    image: '/images/cat-beds.jpg',
  },
  {
    id: 'bed-storage-1',
    name: 'Udaipur Hydraulic Storage Bed',
    categoryId: 'beds',
    subcategoryId: 'storage-bed',
    subcategoryLabel: 'Hydraulic Storage Bed',
    collection: 'Urban Residences',
    material: 'Solid Timber Box & Soft-Lift Frame',
    image: '/images/prod-queen-bed.jpg',
  },

  // Almirahs & Cabinets
  {
    id: 'alm-wood-1',
    name: 'Shekhawati Heritage Double Almirah',
    categoryId: 'almirahs',
    subcategoryId: 'wooden-almirah',
    subcategoryLabel: 'Solid Wood Almirah',
    collection: 'Comfort & Splendor',
    material: 'Solid Mango Wood & Hand-Forged Brass',
    image: '/images/cat-almirah.jpg',
  },
  {
    id: 'alm-wardrobe-1',
    name: 'Churu Carved Armoire Wardrobe',
    categoryId: 'almirahs',
    subcategoryId: 'carved-wardrobe',
    subcategoryLabel: 'Carved Heritage Wardrobe',
    collection: 'Heritage Storage',
    material: 'Aged Sheesham & Arched Fluted Glass',
    image: '/images/cat-almirah.jpg',
  },
  {
    id: 'alm-display-1',
    name: 'Vana Fluted Glass Crockery Cabinet',
    categoryId: 'almirahs',
    subcategoryId: 'display-cabinet',
    subcategoryLabel: 'Fluted Glass Display Cabinet',
    collection: 'Dining & Lounge',
    material: 'Solid Teak & Ribbed Architectural Glass',
    image: '/images/cat-tables.jpg',
  },

  // Lamps & Lighting (4 distinct showcase entries & unique lighting images)
  {
    id: 'lmp-chand-1',
    name: 'Oina Tiered Brass & Frosted Chandelier',
    categoryId: 'lamps',
    subcategoryId: 'chandelier-pendant',
    subcategoryLabel: 'Chandeliers & Pendants',
    collection: 'Luminous Atelier',
    material: 'Brushed Brass & Handblown Fluted Glass',
    image: '/images/prod-chandelier.jpg',
  },
  {
    id: 'lmp-chand-2',
    name: 'Anisora Sculpted Opal Globe Chandelier',
    categoryId: 'lamps',
    subcategoryId: 'chandelier-pendant',
    subcategoryLabel: 'Chandeliers & Pendants',
    collection: 'Grand Lobby Edit',
    material: 'Satin Gold Armature & Frosted Opal Globes',
    image: '/images/prod-chandelier-globe.jpg',
  },
  {
    id: 'lmp-table-1',
    name: 'Kesar Alabaster & Brass Table Lamp',
    categoryId: 'lamps',
    subcategoryId: 'table-lamp',
    subcategoryLabel: 'Table & Bedside Lamps',
    collection: 'Hospitality Lighting',
    material: 'Carved Alabaster Stone & Gold Trim',
    image: '/images/prod-table-lamp.jpg',
  },
  {
    id: 'lmp-floor-1',
    name: 'Sutra Minimalist Brass Floor Lamp',
    categoryId: 'lamps',
    subcategoryId: 'floor-sconce',
    subcategoryLabel: 'Floor Lamps & Wall Sconces',
    collection: 'Luminous Atelier',
    material: 'Satin Brass Stem & Warm Linen Shade',
    image: '/images/prod-floor-lamp.jpg',
  },
];
