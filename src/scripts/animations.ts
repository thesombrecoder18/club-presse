/**
 * Animations du journal.
 *
 * Trois effets, pas un de plus (voir docs/DECISIONS.md · D-07) :
 *   1. apparition des blocs au défilement ;
 *   2. décalage léger entre éléments d'une même liste ;
 *   3. filet de progression de lecture sur les articles.
 *
 * Deux règles tenues strictement :
 *   — sous `prefers-reduced-motion: reduce`, le module sort avant d'agir ;
 *   — les états initiaux (opacité 0) sont posés **en JavaScript**, jamais en CSS.
 *     Si ce script échoue ou n'est pas exécuté, le contenu reste visible.
 *     L'inverse — masquer en CSS puis révéler en JS — rend le journal illisible
 *     au moindre incident.
 */

const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');

async function demarrer(): Promise<void> {
  if (mouvementReduit.matches) return;

  const { animate, inView, stagger } = await import('motion');

  /* --- 1 & 2. Apparitions au défilement ---------------------------------- */

  const cibles = document.querySelectorAll<HTMLElement>('[data-anim="apparition"]');

  if (cibles.length > 0) {
    for (const cible of cibles) {
      cible.style.opacity = '0';
      cible.style.transform = 'translateY(8px)';
    }

    /* `inView` ne se déclenche qu'une fois par élément : une animation qui se
       rejoue à chaque passage devient un tic. La marge négative attend que le
       bloc soit franchement entré avant de l'animer. */
    inView(
      cibles,
      (element) => {
        animate(
          element,
          { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] },
          { duration: 0.45, easing: [0.22, 0.61, 0.36, 1] },
        );
      },
      { margin: '0px 0px -10% 0px' },
    );
  }

  /* Listes : les enfants entrent en cascade courte. Au-delà de trois éléments
     seulement — sur deux cartes, le décalage se lit comme une latence. */
  const listes = document.querySelectorAll<HTMLElement>('[data-anim-liste]');

  for (const liste of listes) {
    const enfants = Array.from(liste.children) as HTMLElement[];
    if (enfants.length < 3) continue;

    for (const enfant of enfants) {
      enfant.style.opacity = '0';
    }

    inView(
      liste,
      () => {
        animate(
          enfants,
          { opacity: [0, 1], transform: ['translateY(10px)', 'translateY(0px)'] },
          { duration: 0.4, delay: stagger(0.04), easing: [0.22, 0.61, 0.36, 1] },
        );
      },
      { margin: '0px 0px -8% 0px' },
    );
  }

  /* --- 3. Progression de lecture ------------------------------------------
     Piloté par `scroll()`, qui s'appuie sur la ScrollTimeline native quand le
     navigateur la propose : la barre avance hors du thread principal. */

  const barre = document.querySelector<HTMLElement>('[data-progression]');
  const corps = document.querySelector<HTMLElement>('[data-corps-article]');

  if (barre && corps) {
    const { scroll } = await import('motion');
    barre.style.transformOrigin = 'left';
    scroll(animate(barre, { scaleX: [0, 1] }, { ease: 'linear' }), {
      target: corps,
      offset: ['start start', 'end end'],
    });
  }
}

/* Le DOM est déjà prêt : ce module est chargé en fin de <body>, donc après le
   contenu. On lance sans attendre d'événement supplémentaire. */
void demarrer();
