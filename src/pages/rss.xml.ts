import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { JOURNAL } from '../config/journal';
import { rubriqueParSlug } from '../config/rubriques';
import { articlesPublies, urlArticle } from '../lib/articles';

/**
 * Flux RSS du journal.
 *
 * Alimenté par `articlesPublies()`, donc les brouillons en sont exclus
 * exactement comme du site — une seule règle de publication, un seul endroit.
 */
export async function GET(context: APIContext) {
  const articles = await articlesPublies();

  return rss({
    title: JOURNAL.nom,
    description: JOURNAL.baseline,
    site: context.site!,
    trailingSlash: false,
    customData: `<language>fr</language>`,
    items: articles.map((article) => ({
      title: article.data.titre,
      description: article.data.extrait,
      pubDate: article.data.date,
      link: urlArticle(article),
      author: article.data.auteur,
      categories: [rubriqueParSlug(article.data.rubrique).nom, ...article.data.tags],
    })),
  });
}
