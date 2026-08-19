import { getCollection, type CollectionEntry } from 'astro:content';
import { RUBRIQUES, type SlugRubrique } from '../config/rubriques';

export type Article = CollectionEntry<'articles'>;

/**
 * Accès au contenu du journal.
 *
 * Toutes les pages passent par ces fonctions : le filtrage des brouillons y est
 * fait une fois pour toutes. Aucune page ne doit appeler `getCollection('articles')`
 * directement, au risque de publier un brouillon par inadvertance.
 */

/**
 * Tous les articles publiés, du plus récent au plus ancien.
 * `brouillon: true` est exclu du site, du sitemap, du flux RSS et de la recherche.
 */
export async function articlesPublies(): Promise<Article[]> {
  const articles = await getCollection('articles', ({ data }) => data.brouillon !== true);
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * L'article à la une : celui marqué `aLaUne: true`, le plus récent s'il y en a
 * plusieurs. À défaut, le dernier article publié — l'accueil n'est jamais vide.
 */
export async function articleALaUne(): Promise<Article | undefined> {
  const articles = await articlesPublies();
  return articles.find((article) => article.data.aLaUne) ?? articles[0];
}

/** Les articles publiés d'une rubrique donnée. */
export async function articlesParRubrique(rubrique: SlugRubrique): Promise<Article[]> {
  const articles = await articlesPublies();
  return articles.filter((article) => article.data.rubrique === rubrique);
}

/**
 * Les rubriques accompagnées de leurs articles, dans l'ordre du menu.
 * Les rubriques encore vides sont écartées : l'accueil ne montre pas de trous.
 */
export async function rubriquesGarnies() {
  const articles = await articlesPublies();
  return RUBRIQUES.map((rubrique) => ({
    rubrique,
    articles: articles.filter((article) => article.data.rubrique === rubrique.slug),
  })).filter((bloc) => bloc.articles.length > 0);
}

/** Tous les tags utilisés, avec leur nombre d'articles, du plus fourni au moins. */
export async function tousLesTags(): Promise<{ tag: string; total: number }[]> {
  const articles = await articlesPublies();
  const compte = new Map<string, number>();

  for (const article of articles) {
    for (const tag of article.data.tags) {
      compte.set(tag, (compte.get(tag) ?? 0) + 1);
    }
  }

  return [...compte.entries()]
    .map(([tag, total]) => ({ tag, total }))
    .sort((a, b) => b.total - a.total || a.tag.localeCompare(b.tag, 'fr'));
}

/** Les articles portant un tag donné. */
export async function articlesParTag(tag: string): Promise<Article[]> {
  const articles = await articlesPublies();
  return articles.filter((article) => article.data.tags.includes(tag));
}

/**
 * Articles à lire ensuite, sous un article.
 * On privilégie la même rubrique, puis on complète avec les plus récents —
 * ainsi le bloc est toujours plein, même dans une rubrique peu fournie.
 */
export async function aLireEnsuite(article: Article, combien = 3): Promise<Article[]> {
  const articles = (await articlesPublies()).filter((autre) => autre.id !== article.id);

  const memeRubrique = articles.filter(
    (autre) => autre.data.rubrique === article.data.rubrique,
  );
  const reste = articles.filter((autre) => autre.data.rubrique !== article.data.rubrique);

  return [...memeRubrique, ...reste].slice(0, combien);
}

/** URL canonique d'un article. Centralisée : le schéma d'URL peut évoluer. */
export function urlArticle(article: Article): string {
  return `/articles/${article.id}`;
}
