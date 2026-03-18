import { TajweedRule } from '../types/tajweed';

export const TAJWEED_RULES: TajweedRule[] = [
  {
    id: 'qalqalah',
    name: 'Qalqalah',
    nameArabic: 'القلقلة',
    description: 'These letters bounce! When they are quiet (have sukun), they make a little echo sound.',
    letters: ['qaf', 'ta', 'ba', 'jim', 'dal'], // ق ط ب ج د - Mnemonic: "Qutb Jad"
    audioExample: 'rule_qalqalah_example',
    color: '#4CAF50',
    gameplayMechanic: 'bounce',
  },
  {
    id: 'ghunnah',
    name: 'Ghunnah',
    nameArabic: 'الغنة',
    description: 'A humming sound from the nose! Noon and Meem make this beautiful buzzing sound.',
    letters: ['nun', 'mim'], // ن م
    audioExample: 'rule_ghunnah_example',
    color: '#2196F3',
    gameplayMechanic: 'bridge',
  },
];

export function getRuleById(id: string): TajweedRule | undefined {
  return TAJWEED_RULES.find(r => r.id === id);
}
