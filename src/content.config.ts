import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { SLUGS_RUBRIQUES } from './config/rubriques';
import { typographieFr } from './lib/typographie';

/**
 * Schéma des articles.
 *
 * Il est volontairement strict : un article mal renseigné **casse le build**.
 * C'est le garde-fou éditorial du journal — il remplace la validation qu'aurait
 * offerte un back-office, sans back-office (cahier des charges § 6).
 *
 * Un article vit dans son propre dossier :
 *     src/content/articles/mon-article/index.md   ← le texte
 *     src/content/articles/mon-article/couverture.jpg
 * Le nom du dossier devient l'URL de l'article.
 */
const articles = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/articles',
    // Le slug est le nom du dossier, pas « mon-article/index ».
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),

  schema: ({ image }) =>
    z.object({
      /**
       * Titre de l'article. Court et concret : il est composé en très grand.
       * La ponctuation française est corrigée au build (espaces fines
       * insécables) — les rédacteurs écrivent normalement.
       */
      titre: z
        .string()
        .min(5, 'Le titre doit faire au moins 5 caractères.')
        .transform(typographieFr),

      /** Rubrique. Doit exister dans src/config/rubriques.ts. */
      rubrique: z.enum(SLUGS_RUBRIQUES, {
        errorMap: () => ({
          message: `Rubrique inconnue. Valeurs acceptées : ${SLUGS_RUBRIQUES.join(', ')}.`,
        }),
      }),

      /** Signature affichée sous le titre. */
      auteur: z.string().min(2, "Indiquez l'auteur de l'article."),

      /** Date de publication (AAAA-MM-JJ). */
      date: z.coerce.date(),

      /** Date de dernière modification, si l'article a été corrigé après coup. */
      dateModification: z.coerce.date().optional(),

      /** Image de couleur : la seule couleur du site. Optionnelle. */
      image: image().optional(),

      /**
       * Description de l'image pour les lecteurs d'écran.
       * Obligatoire dès qu'il y a une image — le cahier des charges l'exige,
       * et le raffinement ci-dessous refuse le build si elle manque.
       */
      imageAlt: z.string().optional(),

      /** Crédit photo, affiché en légende avec la mention de l'auteur. */
      imageCredit: z.string().optional(),

      /** Chapô : deux phrases maximum, affichées sur les listes et en tête d'article. */
      extrait: z
        .string()
        .min(20, 'Le chapô doit faire au moins 20 caractères.')
        .max(320, 'Le chapô doit rester court : 320 caractères maximum.')
        .transform(typographieFr),

      /** Mots-clés en minuscules, sans accent de préférence. */
      tags: z.array(z.string().min(2)).default([]),

      /** true = l'article n'est pas publié : ni sur le site, ni au sitemap, ni au RSS. */
      brouillon: z.boolean().default(false),

      /** Un seul article à la une à la fois. Voir src/lib/articles.ts. */
      aLaUne: z.boolean().default(false),

      /**
       * Signale un contenu de remplissage en attendant la vraie matière.
       * Affiche un bandeau visible sur l'article. Aucun texte provisoire ne
       * doit circuler sans être identifié comme tel.
       */
      provisoire: z.boolean().default(false),

      /** Lien sortant mis en avant en fin d'article (ex. page officielle des résultats). */
      lienSource: z
        .object({
          libelle: z.string(),
          url: z.string().url(),
        })
        .optional(),
    })
      .refine((donnees) => !donnees.image || (donnees.imageAlt && donnees.imageAlt.length > 0), {
        message:
          "Toute image doit avoir un `imageAlt` décrivant ce qu'elle montre (accessibilité).",
        path: ['imageAlt'],
      })
      .refine((donnees) => !(donnees.aLaUne && donnees.brouillon), {
        message: "Un brouillon ne peut pas être à la une.",
        path: ['aLaUne'],
      }),
});

/**
 * Pages éditoriales rédigées en Markdown (À propos, Équipe).
 * Séparées des articles : elles n'ont ni rubrique, ni date, ni flux RSS.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string().transform(typographieFr),
    surtitre: z.string().optional(),
    description: z.string().min(20).max(320).transform(typographieFr),
    misAJour: z.coerce.date().optional(),
  }),
});

export const collections = { articles, pages };
