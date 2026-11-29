# Club Presse ESP — contexte pour agents IA
> Lis ce fichier puis STATUS.md. Décisions : docs/DECISIONS.md · Charte : docs/CHARTE.md · Profil : ~/ai-hub/PROFIL.md

## Projet
- But : journal étudiant statique de l'ESP ; un article = un fichier Markdown publié par pull request.
- Pour qui : Club presse ESP — repo thesombrecoder18/club-presse — contexte « club » (passation à la rédaction)
- Prod : Vercel (https://club-presse.vercel.app)

## Stack
Astro 7 · CSS natif + tokens · Pagefind (recherche) · RSS + sitemap · Web3Forms (contact) · ≈1 Ko de JS initial

## Commandes
```bash
npm install && npm run dev   # port 4321
npm run build                # build + index Pagefind
npm run verifier             # astro check
```

## Structure
```
src/content/articles/   articles en Markdown
src/pages/              index, articles/[slug], rubrique, tags, recherche, rss
src/config/journal.ts, rubriques.ts   configuration du journal
docs/DECISIONS.md, docs/CHARTE.md
```

## Règles du projet
- Zéro JS côté client sauf nécessité ; Lighthouse ≥ 95.
- Suivre DECISIONS.md et CHARTE.md.
