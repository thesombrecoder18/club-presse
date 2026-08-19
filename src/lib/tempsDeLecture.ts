/**
 * Temps de lecture, calculé au build à partir du corps de l'article.
 *
 * Le cahier des charges l'exige : jamais saisi à la main (§ 6).
 * Fonction pure, sans dépendance — voir docs/DECISIONS.md · D-05.
 */

/** Rythme de lecture retenu, en mots par minute (français, lecture sur écran). */
const MOTS_PAR_MINUTE = 200;

/**
 * Retire du Markdown ce qui n'est pas lu : blocs de code, URL, syntaxe.
 * Sans ce nettoyage, un article contenant un tableau ou des liens longs
 * afficherait un temps de lecture nettement surévalué.
 */
function texteLisible(markdown: string): string {
  return (
    markdown
      // Blocs de code : on ne les lit pas mot à mot.
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`[^`]*`/g, ' ')
      // Images : la légende compte, pas le chemin du fichier.
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      // Liens : on garde le libellé, on jette l'URL.
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      // Balises HTML éventuelles.
      .replace(/<[^>]+>/g, ' ')
      // Syntaxe Markdown résiduelle.
      .replace(/^[>#\-*+]+\s?/gm, ' ')
      .replace(/[*_~|]/g, ' ')
  );
}

/** Compte les mots réellement lus dans un corps Markdown. */
export function compterMots(markdown: string): number {
  const mots = texteLisible(markdown)
    .split(/\s+/)
    .filter((mot) => /[\p{L}\p{N}]/u.test(mot));
  return mots.length;
}

/**
 * Temps de lecture en minutes, arrondi à la minute supérieure.
 * Toujours au moins 1 : « 0 min de lecture » n'a aucun sens.
 */
export function tempsDeLecture(markdown: string): number {
  return Math.max(1, Math.ceil(compterMots(markdown) / MOTS_PAR_MINUTE));
}

/** Forme affichable, ex. « 4 min de lecture ». */
export function tempsDeLectureTexte(markdown: string): string {
  return `${tempsDeLecture(markdown)} min de lecture`;
}
