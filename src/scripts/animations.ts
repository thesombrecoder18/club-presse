/**
 * Animations du journal.
 *
 * Trois effets, pas un de plus (voir docs/DECISIONS.md · D-07 et D-11) :
 *   1. apparition des blocs au défilement ;
 *   2. décalage léger entre éléments d'une même liste ;
 *   3. filet de progression de lecture — entièrement en CSS, voir la page article.
 *
 * Aucune bibliothèque : les patterns retenus chez Motion (déclenchement unique,
 * courtes distances, cascade brève, timeline de défilement native) tiennent en
 * un IntersectionObserver et une transition CSS. Mesuré sur ce site, la
 * bibliothèque coûtait 68 ko pour ce que fait ce fichier en moins de 2 ko.
 *
 * Deux règles tenues strictement :
 *   — sous `prefers-reduced-motion: reduce`, le module sort avant d'agir ;
 *   — les états initiaux (opacité 0) sont posés **en JavaScript**, jamais en CSS.
 *     Si ce script échoue ou n'est pas exécuté, le contenu reste visible.
 *     L'inverse — masquer en CSS puis révéler en JS — rend le journal illisible
 *     au moindre incident.
 */

const MOUVEMENT_REDUIT = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Distance de l'apparition. Courte : cela se lit comme une mise en page,
    pas comme un effet. */
const MONTEE = '8px';
const DUREE = 420;
const COURBE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
/** Décalage entre éléments d'une liste. Au-delà, la cascade se remarque. */
const CASCADE = 45;

function preparer(element: HTMLElement, retard = 0): void {
  element.style.opacity = '0';
  element.style.transform = `translateY(${MONTEE})`;
  element.style.transition = `opacity ${DUREE}ms ${COURBE} ${retard}ms, transform ${DUREE}ms ${COURBE} ${retard}ms`;
  /* Prévient le navigateur de ce qui va changer, sans laisser la promotion en
     couche active après l'animation. */
  element.style.willChange = 'opacity, transform';
}

function reveler(element: HTMLElement): void {
  element.style.opacity = '1';
  element.style.transform = 'translateY(0)';
  element.addEventListener(
    'transitionend',
    () => {
      element.style.willChange = '';
      element.style.transition = '';
    },
    { once: true },
  );
}

function demarrer(): void {
  if (MOUVEMENT_REDUIT.matches) return;

  /* `once: true` par élément : une animation qui se rejoue à chaque passage
     devient un tic. On attend aussi que le bloc soit franchement entré. */
  const observateur = new IntersectionObserver(
    (entrees) => {
      for (const entree of entrees) {
        if (!entree.isIntersecting) continue;
        reveler(entree.target as HTMLElement);
        observateur.unobserve(entree.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
  );

  /* 1. Blocs isolés. */
  for (const bloc of document.querySelectorAll<HTMLElement>('[data-anim="apparition"]')) {
    /* Un bloc déjà visible au chargement n'a pas à apparaître : il est là. */
    if (bloc.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
    preparer(bloc);
    observateur.observe(bloc);
  }

  /* 2. Listes : cascade courte, réservée aux listes d'au moins trois éléments —
     sur deux cartes, le décalage se lit comme une latence. */
  for (const liste of document.querySelectorAll<HTMLElement>('[data-anim-liste]')) {
    const enfants = [...liste.children] as HTMLElement[];
    if (enfants.length < 3) continue;
    if (liste.getBoundingClientRect().top < window.innerHeight * 0.9) continue;

    enfants.forEach((enfant, index) => {
      preparer(enfant, index * CASCADE);
      observateur.observe(enfant);
    });
  }
}

demarrer();
