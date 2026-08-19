/**
 * Les six rubriques du journal, dans l'ordre du menu.
 *
 * Cette liste est la source unique : elle alimente le menu, les pages de
 * rubrique, le schéma Zod des articles (une rubrique inconnue casse le build)
 * et les fils d'Ariane.
 *
 * Ajouter une rubrique = ajouter une entrée ici. Rien d'autre à toucher.
 */
export const RUBRIQUES = [
  {
    slug: 'actualites',
    nom: "Actualités de l'École",
    /** Version courte, pour le menu et les kickers. */
    nomCourt: 'Actualités',
    description:
      "Ce qui fait l'actualité de l'ESP : nominations, distinctions, partenariats et grands rendez-vous de l'école.",
  },
  {
    slug: 'vie-etudiante',
    nom: 'Vie Étudiante',
    nomCourt: 'Vie Étudiante',
    description:
      "Le campus vu par celles et ceux qui l'habitent : associations, amicales, initiatives et quotidien des promotions.",
  },
  {
    slug: 'sciences-technologies',
    nom: 'Sciences & Technologies',
    nomCourt: 'Sciences',
    description:
      "Recherche, laboratoires, innovations et projets techniques nés dans les départements de l'école.",
  },
  {
    slug: 'carriere-insertion',
    nom: 'Carrière & Insertion Pro',
    nomCourt: 'Carrière',
    description:
      'Concours, formations continues, stages, entrepreneuriat : ce qui prépare la suite du parcours.',
  },
  {
    slug: 'portraits',
    nom: 'Portraits',
    nomCourt: 'Portraits',
    description:
      "Enseignant·e·s, personnel, étudiant·e·s, alumni : les visages qui font l'École Supérieure Polytechnique.",
  },
  {
    slug: 'culture-loisirs',
    nom: 'Culture & Loisirs',
    nomCourt: 'Culture',
    description:
      'Sport, musique, lectures, sorties et créations : ce qui se vit à côté des amphis.',
  },
] as const;

export type Rubrique = (typeof RUBRIQUES)[number];
export type SlugRubrique = Rubrique['slug'];

/** Les slugs seuls — sert à valider le frontmatter des articles. */
export const SLUGS_RUBRIQUES = RUBRIQUES.map((r) => r.slug) as [
  SlugRubrique,
  ...SlugRubrique[],
];

/** Retrouve une rubrique par son slug. Lève si le slug est inconnu. */
export function rubriqueParSlug(slug: string): Rubrique {
  const rubrique = RUBRIQUES.find((r) => r.slug === slug);
  if (!rubrique) {
    throw new Error(
      `Rubrique inconnue : « ${slug} ». Rubriques valides : ${SLUGS_RUBRIQUES.join(', ')}.`,
    );
  }
  return rubrique;
}
