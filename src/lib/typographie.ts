/**
 * Typographie française.
 *
 * En français, les signes doubles — `; : ! ?` — et les guillemets « » sont
 * précédés ou suivis d'une espace. Une espace ordinaire laisse le navigateur
 * couper la ligne juste avant le signe, ce qui produit des lignes commençant
 * par « : » ou « ; ». Sur un titre composé en très grand corps, c'est
 * immédiatement visible.
 *
 * On remplace donc ces espaces par une **espace fine insécable** (U+202F),
 * qui empêche la coupure tout en gardant la bonne largeur.
 *
 * Les rédacteurs écrivent normalement, avec une espace ordinaire : la
 * correction est appliquée au build.
 */

/** Espace fine insécable. */
const FINE = ' ';

/** Espace insécable ordinaire, pour les guillemets. */
const INSECABLE = ' ';

export function typographieFr(texte: string): string {
  return (
    texte
      // Signes doubles : espace (ou rien) avant → espace fine insécable.
      .replace(/\s*([;:!?])/g, `${FINE}$1`)
      // Guillemets français : insécable à l'intérieur.
      .replace(/«\s*/g, `«${INSECABLE}`)
      .replace(/\s*»/g, `${INSECABLE}»`)
      // Un « : » dans une URL ou un horaire ne prend pas d'espace.
      .replace(new RegExp(`(https?)${FINE}:`, 'g'), '$1:')
      .replace(new RegExp(`(\\d)${FINE}:(\\d)`, 'g'), '$1:$2')
  );
}
