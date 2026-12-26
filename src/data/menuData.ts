import { MenuItem } from '../types';

export interface DefaultCategory {
  id: string;
  name: string;
  icon: string;
  sort_order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export const defaultCategories: DefaultCategory[] = [
  { id: 'australian-beef', name: 'Australian Beef', icon: '🇦🇺', sort_order: 1, active: true, created_at: '', updated_at: '' },
  { id: 'australian-striploin', name: 'Australian Marbled Striploin', icon: '🥩', sort_order: 2, active: true, created_at: '', updated_at: '' },
  { id: 'australian-ribeye', name: 'Australian Ribeye', icon: '🇦🇺', sort_order: 3, active: true, created_at: '', updated_at: '' },
  { id: 'japanese-wagyu', name: 'Japanese Wagyu', icon: '🇯🇵', sort_order: 4, active: true, created_at: '', updated_at: '' },
  { id: 'usda-ribeye', name: 'USDA / USA Ribeye', icon: '🇺🇸', sort_order: 5, active: true, created_at: '', updated_at: '' },
];

export const addOnCategories = ['Butter', 'Sauces', 'Sides', 'Extras'];

export const menuData: MenuItem[] = [
  {
    id: 'aus-marbled-ribeye-beef',
    name: 'AUS Marbled Ribeye',
    description: 'Meltique. Premium Australian marbled ribeye steak with excellent fat distribution. Rich, buttery flavor perfect for grilling. Sold per kilo.',
    basePrice: 1560,
    category: 'australian-beef',
    popular: false,
    available: true,
    image: '/s4.jpg'
  },
  {
    id: 'aus-tbone-steak',
    name: 'AUS T-bone Steak',
    description: '4 pcs per kilo. T-bone Steak. Buttery, beefy, juicy.',
    basePrice: 1499,
    category: 'australian-beef',
    popular: false,
    available: true,
    image: '/s6.jpg'
  },
  {
    id: 'aus-golden-premium-ribeye',
    name: 'AUS Golden Premium Ribeye',
    description: 'Premium Meltique-beef. Very beefy taste and tender!',
    basePrice: 2499,
    category: 'australian-beef',
    popular: false,
    available: true,
    image: '/s8.jpg'
  },
  {
    id: 'aus-marbled-striploin',
    name: 'AUS Marbled Striploin',
    description: 'Meltique. Premium Australian marbled striploin cut. Tender and flavorful with beautiful marbling throughout. Sold per kilo.',
    basePrice: 1450,
    category: 'australian-striploin',
    popular: true,
    available: true,
    image: '/s1.jpg'
  },
  {
    id: 'aus-giant-marbled-ribeye',
    name: 'AUS Giant Marbled Ribeye',
    description: 'Meltique. Extra-large Australian marbled ribeye cut. Perfect for sharing or special occasions. Premium quality with exceptional marbling. Sold per kilo.',
    basePrice: 1560,
    category: 'australian-ribeye',
    popular: true,
    available: true,
    image: '/s6.jpg'
  },
  {
    id: 'aus-artisan-ribeye',
    name: 'AUS Artisan Ribeye',
    description: 'Artisan-grade Australian ribeye, hand-selected for superior quality. Exceptional tenderness and rich beef flavor. Sold per kilo.',
    basePrice: 1650,
    category: 'australian-ribeye',
    popular: false,
    available: false,
    image: '/s2.jpg'
  },
  {
    id: 'japanese-wagyu-cubes',
    name: 'Japanese Wagyu Cubes',
    description: 'Authentic Japanese Wagyu beef cubes. Incredibly marbled with signature buttery texture. Perfect for sukiyaki, yakiniku, or pan-searing. Sold per kilo.',
    basePrice: 1360,
    category: 'japanese-wagyu',
    popular: true,
    available: true,
    image: '/s3.jpg'
  },
  {
    id: 'usda-giant-tender-ribeye',
    name: 'USDA Giant Tender Ribeye',
    description: 'High quality USDA ribeye with excellent fat content. Rich, beefy flavor with perfect marbling. Sold per kilo.',
    basePrice: 1588,
    category: 'usda-ribeye',
    popular: true,
    available: true,
    image: '/s7.jpg'
  },
  {
    id: 'usda-tender-ribeye',
    name: 'USDA Tender Ribeye',
    description: 'USDA certified tender ribeye, known for its exceptional tenderness and juicy flavor. A customer favorite. Sold per kilo.',
    basePrice: 1588,
    category: 'usda-ribeye',
    popular: true,
    available: true,
    image: '/s7.jpg'
  },
  {
    id: 'usda-perfect-ribeye-angus',
    name: 'USDA the perfect ribeye ANGUS',
    description: 'Our signature ribeye. Best of the best. Sold per 500g per pack.',
    basePrice: 1900,
    category: 'usda-ribeye',
    popular: true,
    available: true,
    image: '/s8.jpg'
  }
];