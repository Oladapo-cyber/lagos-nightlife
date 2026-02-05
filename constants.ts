import { MenuItem } from './types';

// Import local images
import smokedOldFashioned from './assets/Smoked old fashioned.webp';
import tipsyMartini from './assets/Tipsy Martini.webp';
import lagosGold from './assets/Lagos Gold.webp';
import hennessyVsop from './assets/Hennessy VSOP.jpg';
import donJulio from './assets/DonJulio-1942.webp';
import truffleFries from './assets/truffle fries.jpg';
import suyaSliders from './assets/Suya sliders.webp';
import pepperCalamari from './assets/Peppered Calamari.jpg';
import classicShisha from './assets/Classic Shisha.jpg';
import pineappleHead from './assets/Pineapple Head.jpg';

export const MENU_ITEMS: MenuItem[] = [
  // Cocktails
  {
    id: 'c1',
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, maple syrup, angostura bitters, hickory smoke.',
    price: 18000,
    category: 'cocktails',
    popular: true,
    image: smokedOldFashioned
  },
  {
    id: 'c2',
    name: 'Tipsy Martini',
    description: 'Vodka, blackberry liqueur, pineapple juice, lime.',
    price: 16000,
    category: 'cocktails',
    image: tipsyMartini
  },
  {
    id: 'c3',
    name: 'Lagos Gold',
    description: 'Bourbon, honey syrup, fresh lemon juice.',
    price: 15000,
    category: 'cocktails',
    image: lagosGold
  },
  // Spirits
  {
    id: 's1',
    name: 'Hennessy V.S.O.P',
    description: 'Bottle service. Includes 3 mixers of choice.',
    price: 250000,
    category: 'spirits',
    image: hennessyVsop
  },
  {
    id: 's2',
    name: 'Don Julio 1942',
    description: 'Premium Añejo Tequila. Bottle service.',
    price: 600000,
    category: 'spirits',
    popular: true,
    image: donJulio
  },
  // Food
  {
    id: 'f1',
    name: 'Truffle Fries',
    description: 'Hand-cut fries, parmesan, white truffle oil.',
    price: 12000,
    category: 'food',
    image: truffleFries
  },
  {
    id: 'f2',
    name: 'Suya Sliders',
    description: 'Three sliders, spicy suya beef, brioche bun, onions, tomatoes.',
    price: 24000,
    category: 'food',
    popular: true,
    image: suyaSliders
  },
  {
    id: 'f3',
    name: 'Peppered Calamari',
    description: 'Served with spicy marinara and lemon aioli.',
    price: 18000,
    category: 'food',
    image: pepperCalamari
  },
  // Hookah
  {
    id: 'h1',
    name: 'Classic Shisha',
    description: 'Choice of: Mint, Double Apple, Grape, Watermelon.',
    price: 40000,
    category: 'hookah',
    image: classicShisha
  },
  {
    id: 'h2',
    name: 'Pineapple Head',
    description: 'Fresh pineapple head for smoother, longer lasting flavor.',
    price: 15000,
    category: 'hookah',
    image: pineappleHead
  }
];

export const BANK_DETAILS = {
  bankName: "Guaranty Trust Bank (GTBank)",
  accountName: "Lagos NightLife Ltd",
  accountNumber: "0123456789",
  routingNumber: "GTB-NG"
};