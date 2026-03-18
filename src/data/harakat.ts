import { Harakat } from '../types/tajweed';

export const HARAKAT: Harakat[] = [
  {
    id: 'fathah',
    character: '\u064E', // َ
    name: 'Fathah',
    nameArabic: 'فتحة',
    position: 'above',
    audioKey: 'harakat_fathah',
    description: 'Opens the mouth upward - the letter sounds with "a"',
    gameplayEffect: 'jump_boost',
  },
  {
    id: 'kasrah',
    character: '\u0650', // ِ
    name: 'Kasrah',
    nameArabic: 'كسرة',
    position: 'below',
    audioKey: 'harakat_kasrah',
    description: 'Drops the jaw downward - the letter sounds with "i"',
    gameplayEffect: 'crouch',
  },
  {
    id: 'dhammah',
    character: '\u064F', // ُ
    name: 'Dhammah',
    nameArabic: 'ضمة',
    position: 'above',
    audioKey: 'harakat_dhammah',
    description: 'Rounds the lips - the letter sounds with "u"',
    gameplayEffect: 'float',
  },
  {
    id: 'sukun',
    character: '\u0652', // ْ
    name: 'Sukun',
    nameArabic: 'سكون',
    position: 'above',
    audioKey: 'harakat_sukun',
    description: 'The letter is silent/still - no vowel sound',
    gameplayEffect: 'stop',
  },
];

export function getHarakatById(id: string): Harakat | undefined {
  return HARAKAT.find(h => h.id === id);
}
