// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeTypographie from './src/lib/rehype-typographie.mjs';

/**
 * Configuration du journal en ligne du Club Presse ESP.
 *
 * `site` est la seule adresse du site écrite en dur dans le projet : sitemap,
 * flux RSS et balises Open Graph la reprennent. Brancher un nom de domaine
 * revient à modifier cette ligne (voir docs/DECISIONS.md · D-08).
 */
export default defineConfig({
  site: 'https://club-presse-esp.pages.dev',
  trailingSlash: 'ignore',

  integrations: [
    sitemap({
      // Les brouillons ne sont jamais générés : rien à filtrer ici.
      // On écarte seulement les pages sans valeur d'indexation.
      filter: (page) => !page.includes('/recherche'),
    }),
  ],

  // Polices auto-hébergées : Astro les télécharge au build et les sert depuis
  // notre domaine. Aucun appel à Google, aucun FOUT dû à un tiers.
  // Les `fallbacks` sont choisis pour leurs métriques proches, ce qui limite
  // le décalage de mise en page au chargement (CLS).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--police-titre',
      weights: [400, 600, 700, 900],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Newsreader',
      cssVariable: '--police-corps',
      weights: [400, 500, 600],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Space Mono',
      cssVariable: '--police-meta',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    },
  ],

  image: {
    // Sharp : AVIF et WebP générés au build, tailles responsives.
    responsiveStyles: true,
    layout: 'constrained',
  },

  build: {
    // Une feuille par page plutôt qu'un bundle global : chaque page ne charge
    // que le CSS de ses composants.
    inlineStylesheets: 'auto',
  },

  vite: {
    build: {
      // Le site n'embarque qu'un script d'un kilooctet : le helper de
      // préchargement de modules de Vite n'a rien à précharger. Pire, il
      // enveloppe l'import dynamique de Pagefind dans un marqueur qui n'est
      // plus résolu quand tout le JavaScript finit inliné — et la recherche
      // cesse alors de se charger.
      modulePreload: false,
    },
  },

  markdown: {
    // La ponctuation typographique (apostrophes courbes, tirets cadratins) est
    // gérée par défaut par le processeur Markdown d'Astro 7 : rien à activer.
    // On ajoute la règle française des signes doubles, que le processeur ne
    // connaît pas : espace fine insécable avant « ; : ! ? ».
    rehypePlugins: [rehypeTypographie],
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
