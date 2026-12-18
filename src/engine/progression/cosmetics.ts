import { CosmeticTheme } from '@/types/progression';

export const COSMETIC_THEMES: CosmeticTheme[] = [
  {
    id: 'ink-charcoal',
    name: 'Classic Charcoal',
    description: 'Crisp studio marker ink on warm sketch paper',
    inkColor: '#23202A',
    inkWidth: 6,
    canvasTint: '#FFF9F0',
    unlockStarsRequired: 0,
  },
  {
    id: 'ink-coral',
    name: 'Coral Brush',
    description: 'Vibrant warm coral ink for playful fixes',
    inkColor: '#FF6B4A',
    inkWidth: 6.5,
    canvasTint: '#FFF6F2',
    unlockStarsRequired: 10,
  },
  {
    id: 'ink-teal',
    name: 'Ocean Teal',
    description: 'Smooth coastal teal marker',
    inkColor: '#2A9D8F',
    inkWidth: 6,
    canvasTint: '#F2FAF9',
    unlockStarsRequired: 25,
  },
  {
    id: 'ink-cobalt',
    name: 'Blueprint Blue',
    description: 'Architect drafting pen style',
    inkColor: '#3B66F5',
    inkWidth: 5.5,
    canvasTint: '#F3F7FF',
    unlockStarsRequired: 45,
  },
  {
    id: 'ink-plum',
    name: 'Royal Plum',
    description: 'Rich creative studio ink',
    inkColor: '#7B4AE2',
    inkWidth: 6.5,
    canvasTint: '#F8F4FF',
    unlockStarsRequired: 75,
  },
  {
    id: 'ink-gold',
    name: 'Master Gold',
    description: 'Warm amber-gold ink for master puzzle solvers',
    inkColor: '#D98218',
    inkWidth: 7,
    canvasTint: '#FFFBF0',
    unlockStarsRequired: 120,
  },
];

export function getCosmeticById(id: string): CosmeticTheme {
  return COSMETIC_THEMES.find((c) => c.id === id) ?? COSMETIC_THEMES[0];
}
