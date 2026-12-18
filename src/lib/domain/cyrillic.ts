/**
 * Clavier cyrillique : alphabet russe dans l'ordre où on l'apprend, et accent tonique (U+0301) posé sur la
 * voyelle qui précède le curseur. « й » et « ё » sont des lettres à part entière, pas des accents.
 */
export const RUSSIAN_ROWS = ['абвгдеёжзий', 'клмнопрстуф', 'хцчшщъыьэюя'] as const;

const STRESS = '\u0301';
const VOWELS = /[аеёиоуыэюя]/i;

/** Ajoute l'accent tonique sur la dernière lettre si c'est une voyelle, le retire s'il y est déjà. */
export function toggleStress(before: string): string {
  const text = before.normalize('NFC');
  if (text.endsWith(STRESS)) return text.slice(0, -1);
  return VOWELS.test(text.slice(-1)) ? text + STRESS : before;
}
