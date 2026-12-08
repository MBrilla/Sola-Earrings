export type MetalKey = 'gold' | 'silver' | 'rosegold';

export type CategoryKey = 'all' | 'hoops' | 'drops' | 'cuffs' | 'studs';

export type EarSlotKey = 'lobe1' | 'lobe2' | 'helix' | 'conch';

export interface MetalOption {
  key: MetalKey;
  label: string;
  shortLabel: string;
  swatch: string;
  accent: string;
  priceDelta: number;
}

export const METALS: Record<MetalKey, MetalOption> = {
  gold: {
    key: 'gold',
    label: '18k Gold',
    shortLabel: '18K GOLD',
    swatch: '#D4AF5A',
    accent: '#F5DF9D',
    priceDelta: 0,
  },
  silver: {
    key: 'silver',
    label: 'Sterling Silver',
    shortLabel: 'SILVER',
    swatch: '#D5D8DC',
    accent: '#FFFFFF',
    priceDelta: -20,
  },
  rosegold: {
    key: 'rosegold',
    label: 'Rose Gold',
    shortLabel: 'ROSE GOLD',
    swatch: '#D8A28F',
    accent: '#F3CFC1',
    priceDelta: 10,
  },
};

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryKey, 'all'>;
  price: number;
  image: string;
  badge?: string;
  weightGrams: number;
  heightMm: number;
  widthMm: number;
  comfortScore: number;
  availableMetals: MetalKey[];
  defaultMetal: MetalKey;
  compatibleSlots: EarSlotKey[];
  stackVisual: 'teardrop' | 'pearl' | 'cuff' | 'emerald' | 'disc' | 'threader';
  description: string;
  craftNote: string;
  materials: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'molten-teardrop-hoop',
    name: 'Teardrop Gold Hoop',
    subtitle: 'Lightweight hollow teardrop hoop',
    category: 'hoops',
    price: 185,
    image: '/images/earring-hoop-gold.jpg',
    weightGrams: 4.2,
    heightMm: 32,
    widthMm: 18,
    comfortScore: 96,
    availableMetals: ['gold', 'silver', 'rosegold'],
    defaultMetal: 'gold',
    compatibleSlots: ['lobe1'],
    stackVisual: 'teardrop',
    description:
      'A bold, chunky teardrop hoop that stays super lightweight thanks to its hollow center. Easy to wear from morning to night.',
    craftNote: 'Hollow core makes it 65% lighter than solid hoops.',
    materials: ['Thick 18k gold plating over sterling silver', 'Hypoallergenic titanium posts', 'Click-top closure'],
  },
  {
    id: 'baroque-luna-drop',
    name: 'Pearl Drop Earring',
    subtitle: 'Natural freshwater pearl on a twisted hoop',
    category: 'drops',
    price: 220,
    image: '/images/earring-pearl-drop.jpg',
    weightGrams: 5.1,
    heightMm: 44,
    widthMm: 16,
    comfortScore: 91,
    availableMetals: ['gold', 'rosegold'],
    defaultMetal: 'gold',
    compatibleSlots: ['lobe1', 'lobe2'],
    stackVisual: 'pearl',
    description:
      'Real freshwater pearls paired with a small twisted gold hoop. Every pearl has its own natural shape and shine.',
    craftNote: 'Each pair is hand-matched for size and shine.',
    materials: ['Real freshwater pearls', '18k gold over sterling silver', 'Secure hinged clasp'],
  },
  {
    id: 'ribbed-architect-cuff',
    name: 'Ribbed Ear Cuff',
    subtitle: 'Slip-on cuff, no piercing needed',
    category: 'cuffs',
    price: 135,
    image: '/images/earring-cuff-silver.jpg',
    weightGrams: 2.8,
    heightMm: 19,
    widthMm: 14,
    comfortScore: 98,
    availableMetals: ['silver', 'gold', 'rosegold'],
    defaultMetal: 'silver',
    compatibleSlots: ['conch', 'helix'],
    stackVisual: 'cuff',
    description:
      'A sleek double-ribbed ear cuff that slides right on and stays put comfortably — no piercing required.',
    craftNote: 'Smooth rounded inside edge so it never pinches.',
    materials: ['Solid 925 sterling silver', 'No piercing needed', 'Tarnish-resistant finish'],
  },
  {
    id: 'veridian-prism-drop',
    name: 'Emerald Bar Drop',
    subtitle: 'Clean gold drop with deep green emerald',
    category: 'drops',
    price: 265,
    image: '/images/earring-emerald-drop.jpg',
    weightGrams: 3.9,
    heightMm: 48,
    widthMm: 10,
    comfortScore: 94,
    availableMetals: ['gold', 'silver'],
    defaultMetal: 'gold',
    compatibleSlots: ['lobe1'],
    stackVisual: 'emerald',
    description:
      'A slim gold drop finished with a deep green lab-grown emerald that catches the light whenever you move.',
    craftNote: 'Set securely in a smooth gold bezel.',
    materials: ['Lab-grown emerald', '18k gold over sterling silver', 'Hypoallergenic titanium posts'],
  },
  {
    id: 'solis-concave-stud',
    name: 'Hammered Disc Stud',
    subtitle: 'Textured gold everyday stud',
    category: 'studs',
    price: 145,
    image: '/images/earring-stud-disc.jpg',
    weightGrams: 2.1,
    heightMm: 16,
    widthMm: 16,
    comfortScore: 99,
    availableMetals: ['gold', 'silver', 'rosegold'],
    defaultMetal: 'gold',
    compatibleSlots: ['lobe1', 'lobe2', 'helix'],
    stackVisual: 'disc',
    description:
      'A slightly curved, lightly hammered gold disc that sits flat against the ear and gives off a warm glow.',
    craftNote: 'Flat-back post for all-day comfort.',
    materials: ['18k gold over sterling silver', 'Hand-textured finish', 'Comfort flat-back clutch'],
  },
  {
    id: 'aether-arc-threader',
    name: 'Gold Chain Threader',
    subtitle: 'Minimal gold arc with fine chain',
    category: 'drops',
    price: 160,
    image: '/images/earring-chain-arc.jpg',
    weightGrams: 1.9,
    heightMm: 62,
    widthMm: 12,
    comfortScore: 99,
    availableMetals: ['gold', 'silver', 'rosegold'],
    defaultMetal: 'gold',
    compatibleSlots: ['lobe1', 'lobe2', 'helix'],
    stackVisual: 'threader',
    description:
      'Barely-there weight with a clean, fluid drape. Pull the fine snake chain through as short or long as you like.',
    craftNote: 'Adjustable drop length.',
    materials: ['18k gold over sterling silver', 'Fine 0.9mm snake chain', 'Lightweight balanced arc'],
  },
];

export const EAR_SLOT_META: Record<
  EarSlotKey,
  { label: string; x: number; y: number; hint: string }
> = {
  helix: { label: 'Upper Helix', x: 56, y: 25, hint: 'Cuffs, studs & threaders' },
  conch: { label: 'Mid Conch', x: 61, y: 50, hint: 'No-piercing cuffs' },
  lobe2: { label: 'Second Lobe', x: 52, y: 71, hint: 'Studs, pearls & chains' },
  lobe1: { label: 'First Lobe', x: 42, y: 79, hint: 'Hoops & statement drops' },
};
