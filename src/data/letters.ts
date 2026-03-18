import { ArabicLetter } from '../types/tajweed';

export const ARABIC_LETTERS: ArabicLetter[] = [
  // === Throat letters (Halq) - Zone 1 ===
  { id: 'hamzah', character: 'ء', name: 'Hamzah', nameArabic: 'همزة', makhrajGroup: 'throat', makhrajDescription: 'Deepest part of the throat', audioKey: 'letter_hamzah', color: '#E53935', isQalqalah: false, sortOrder: 1 },
  { id: 'ha_deep', character: 'ه', name: 'Ha', nameArabic: 'هاء', makhrajGroup: 'throat', makhrajDescription: 'Deepest part of the throat', audioKey: 'letter_ha_deep', color: '#D32F2F', isQalqalah: false, sortOrder: 26 },
  { id: 'ain', character: 'ع', name: 'Ain', nameArabic: 'عين', makhrajGroup: 'throat', makhrajDescription: 'Middle of the throat', audioKey: 'letter_ain', color: '#C62828', isQalqalah: false, sortOrder: 18 },
  { id: 'hha', character: 'ح', name: 'Hha', nameArabic: 'حاء', makhrajGroup: 'throat', makhrajDescription: 'Middle of the throat', audioKey: 'letter_hha', color: '#B71C1C', isQalqalah: false, sortOrder: 6 },
  { id: 'ghain', character: 'غ', name: 'Ghain', nameArabic: 'غين', makhrajGroup: 'throat', makhrajDescription: 'Top of the throat', audioKey: 'letter_ghain', color: '#FF5252', isQalqalah: false, sortOrder: 19 },
  { id: 'kha', character: 'خ', name: 'Kha', nameArabic: 'خاء', makhrajGroup: 'throat', makhrajDescription: 'Top of the throat', audioKey: 'letter_kha', color: '#FF1744', isQalqalah: false, sortOrder: 7 },

  // === Tongue letters (Lisan) - Zone 2 ===
  { id: 'qaf', character: 'ق', name: 'Qaf', nameArabic: 'قاف', makhrajGroup: 'tongue', makhrajDescription: 'Back of the tongue touches soft palate', audioKey: 'letter_qaf', color: '#FF9800', isQalqalah: true, sortOrder: 21 },
  { id: 'kaf', character: 'ك', name: 'Kaf', nameArabic: 'كاف', makhrajGroup: 'tongue', makhrajDescription: 'Back of the tongue slightly forward', audioKey: 'letter_kaf', color: '#FB8C00', isQalqalah: false, sortOrder: 22 },
  { id: 'jim', character: 'ج', name: 'Jim', nameArabic: 'جيم', makhrajGroup: 'tongue', makhrajDescription: 'Middle of the tongue touches hard palate', audioKey: 'letter_jim', color: '#F57C00', isQalqalah: true, sortOrder: 5 },
  { id: 'shin', character: 'ش', name: 'Shin', nameArabic: 'شين', makhrajGroup: 'tongue', makhrajDescription: 'Middle of the tongue touches hard palate', audioKey: 'letter_shin', color: '#EF6C00', isQalqalah: false, sortOrder: 13 },
  { id: 'ya', character: 'ي', name: 'Ya', nameArabic: 'ياء', makhrajGroup: 'tongue', makhrajDescription: 'Middle of the tongue touches hard palate', audioKey: 'letter_ya', color: '#E65100', isQalqalah: false, sortOrder: 28 },
  { id: 'dad', character: 'ض', name: 'Dad', nameArabic: 'ضاد', makhrajGroup: 'tongue', makhrajDescription: 'Side edge of the tongue touches upper molars', audioKey: 'letter_dad', color: '#FFB74D', isQalqalah: false, sortOrder: 15 },
  { id: 'lam', character: 'ل', name: 'Lam', nameArabic: 'لام', makhrajGroup: 'tongue', makhrajDescription: 'Tip and sides of the tongue touch gums', audioKey: 'letter_lam', color: '#FFA726', isQalqalah: false, sortOrder: 23 },
  { id: 'nun', character: 'ن', name: 'Nun', nameArabic: 'نون', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue touches gums', audioKey: 'letter_nun', color: '#FF9800', isQalqalah: false, sortOrder: 25 },
  { id: 'ra', character: 'ر', name: 'Ra', nameArabic: 'راء', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue near gums', audioKey: 'letter_ra', color: '#FF8F00', isQalqalah: false, sortOrder: 10 },
  { id: 'ta', character: 'ط', name: 'Ta', nameArabic: 'طاء', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue touches upper teeth base', audioKey: 'letter_ta', color: '#FF6F00', isQalqalah: true, sortOrder: 16 },
  { id: 'dal', character: 'د', name: 'Dal', nameArabic: 'دال', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue touches upper teeth base', audioKey: 'letter_dal', color: '#FFAB40', isQalqalah: true, sortOrder: 8 },
  { id: 'ta_light', character: 'ت', name: 'Ta (light)', nameArabic: 'تاء', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue touches upper teeth base', audioKey: 'letter_ta_light', color: '#FFD180', isQalqalah: false, sortOrder: 3 },
  { id: 'zha', character: 'ظ', name: 'Zha', nameArabic: 'ظاء', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue between teeth', audioKey: 'letter_zha', color: '#FFAB00', isQalqalah: false, sortOrder: 17 },
  { id: 'dhal', character: 'ذ', name: 'Dhal', nameArabic: 'ذال', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue between teeth', audioKey: 'letter_dhal', color: '#FFC107', isQalqalah: false, sortOrder: 9 },
  { id: 'tha', character: 'ث', name: 'Tha', nameArabic: 'ثاء', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue between teeth', audioKey: 'letter_tha', color: '#FFD54F', isQalqalah: false, sortOrder: 4 },
  { id: 'sad', character: 'ص', name: 'Sad', nameArabic: 'صاد', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue near lower teeth', audioKey: 'letter_sad', color: '#FDD835', isQalqalah: false, sortOrder: 14 },
  { id: 'zay', character: 'ز', name: 'Zay', nameArabic: 'زاي', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue near lower teeth', audioKey: 'letter_zay', color: '#FFEE58', isQalqalah: false, sortOrder: 11 },
  { id: 'sin', character: 'س', name: 'Sin', nameArabic: 'سين', makhrajGroup: 'tongue', makhrajDescription: 'Tip of the tongue near lower teeth', audioKey: 'letter_sin', color: '#FFF176', isQalqalah: false, sortOrder: 12 },

  // === Lip letters (Shafatan) - Zone 3 ===
  { id: 'ba', character: 'ب', name: 'Ba', nameArabic: 'باء', makhrajGroup: 'lips', makhrajDescription: 'Both lips pressed together', audioKey: 'letter_ba', color: '#4CAF50', isQalqalah: true, sortOrder: 2 },
  { id: 'mim', character: 'م', name: 'Mim', nameArabic: 'ميم', makhrajGroup: 'lips', makhrajDescription: 'Both lips pressed together', audioKey: 'letter_mim', color: '#388E3C', isQalqalah: false, sortOrder: 24 },
  { id: 'waw', character: 'و', name: 'Waw', nameArabic: 'واو', makhrajGroup: 'lips', makhrajDescription: 'Both lips rounded', audioKey: 'letter_waw', color: '#2E7D32', isQalqalah: false, sortOrder: 27 },
  { id: 'fa', character: 'ف', name: 'Fa', nameArabic: 'فاء', makhrajGroup: 'lips', makhrajDescription: 'Lower lip touches upper teeth edge', audioKey: 'letter_fa', color: '#1B5E20', isQalqalah: false, sortOrder: 20 },

  // === Nasal letters (Khayshum) - Zone 4 ===
  // Nun and Mim are already defined above; Zone 4 focuses on their nasal quality (ghunnah)
  // We reference them from zones rather than duplicating entries

  // === Empty space / Jawf (for madd letters: Alif, Waw, Ya) ===
  { id: 'alif', character: 'ا', name: 'Alif', nameArabic: 'ألف', makhrajGroup: 'empty_space', makhrajDescription: 'Empty space in the mouth and throat', audioKey: 'letter_alif', color: '#2196F3', isQalqalah: false, sortOrder: 0 },
];

export function getLetterById(id: string): ArabicLetter | undefined {
  return ARABIC_LETTERS.find(l => l.id === id);
}

export function getLettersByGroup(group: ArabicLetter['makhrajGroup']): ArabicLetter[] {
  return ARABIC_LETTERS.filter(l => l.makhrajGroup === group);
}

export function getQalqalahLetters(): ArabicLetter[] {
  return ARABIC_LETTERS.filter(l => l.isQalqalah);
}
