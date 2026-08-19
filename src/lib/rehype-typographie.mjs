/**
 * Applique la typographie française au corps des articles rendu depuis Markdown.
 *
 * Même règle que src/lib/typographie.ts, mais côté arbre HTML : on ne touche
 * qu'aux nœuds de texte, et jamais à l'intérieur d'un bloc de code ou d'une URL.
 */

const FINE = ' ';
const INSECABLE = ' ';

const A_IGNORER = new Set(['code', 'pre', 'kbd', 'samp', 'script', 'style']);

function corriger(texte) {
  return texte
    .replace(/\s*([;:!?])/g, `${FINE}$1`)
    .replace(/«\s*/g, `«${INSECABLE}`)
    .replace(/\s*»/g, `${INSECABLE}»`)
    .replace(new RegExp(`(https?)${FINE}:`, 'g'), '$1:')
    .replace(new RegExp(`(\\d)${FINE}:(\\d)`, 'g'), '$1:$2');
}

export default function rehypeTypographie() {
  return (arbre) => {
    const parcourir = (noeud, dansCode) => {
      if (noeud.type === 'text' && !dansCode) {
        noeud.value = corriger(noeud.value);
        return;
      }

      if (!noeud.children) return;

      const codeIci =
        dansCode || (noeud.type === 'element' && A_IGNORER.has(noeud.tagName));

      for (const enfant of noeud.children) {
        parcourir(enfant, codeIci);
      }
    };

    parcourir(arbre, false);
  };
}
