/**
 * Mise en forme des dates, en français.
 *
 * Une seule source de vérité : si le journal change de convention d'affichage,
 * il n'y a qu'ici à toucher.
 */

const LOCALE = 'fr-FR';

/** « 7 août 2026 » — forme longue, sous les titres d'article. */
export function dateLongue(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** « 7 août » — forme courte, dans les listes de brèves. */
export function dateCourte(date: Date): string {
  return new Intl.DateTimeFormat(LOCALE, {
    day: 'numeric',
    month: 'short',
  }).format(date);
}

/** « 2026-08-07 » — pour l'attribut `datetime` de <time>, lu par les machines. */
export function dateMachine(date: Date): string {
  return date.toISOString().split('T')[0]!;
}
