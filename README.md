# Club Presse ESP — journal en ligne

Journal étudiant de l'École Supérieure Polytechnique de Dakar.
Site statique, sans base de données, sans back-office : **un article = un fichier texte**
versionné, relu par pull request, publié automatiquement à la fusion.

> **Écrire un article ne demande aucune compétence technique** au-delà de savoir
> créer un fichier. Si c'est votre cas, allez directement à
> [Ajouter un article](#ajouter-un-article).

---

## Sommaire

- [Démarrer](#démarrer)
- [Ajouter un article](#ajouter-un-article)
  - [Le frontmatter, champ par champ](#le-frontmatter-champ-par-champ)
  - [Écrire le corps](#écrire-le-corps)
  - [Les images](#les-images)
- [Publier : le circuit de validation](#publier--le-circuit-de-validation)
- [Structure du dépôt](#structure-du-dépôt)
- [Commandes](#commandes)
- [Déploiement sur Vercel](#déploiement-sur-vercel)
- [Configurer le formulaire de contact](#configurer-le-formulaire-de-contact)
- [Modifier l'identité du journal](#modifier-lidentité-du-journal)
- [Règles de la maison](#règles-de-la-maison)
- [Recette de la V1](#recette-de-la-v1)
- [Dépannage](#dépannage)

---

## Démarrer

**Prérequis :** [Node.js](https://nodejs.org) version 22.12 ou supérieure.
Vérifiez avec `node -v`.

```bash
git clone https://github.com/thesombrecoder18/club-presse.git
cd club-presse
npm install
npm run dev
```

Le site tourne sur **http://localhost:4321**. Chaque fichier enregistré se recharge
tout seul dans le navigateur.

---

## Ajouter un article

Un article vit dans **son propre dossier**, avec ses images à côté du texte :

```
src/content/articles/mon-article/
├─ index.md          ← le texte
└─ couverture.jpg    ← son image
```

Le **nom du dossier devient l'adresse** de l'article :
`mon-article` → `https://…/articles/mon-article`

Choisissez-le en minuscules, sans accent ni espace, avec des tirets :
`resultats-concours-dut-2026`, `portrait-mandicou-ba`.

### Le frontmatter, champ par champ

Le bloc entre `---` en haut du fichier décrit l'article. **Il est vérifié à chaque
build** : si un champ obligatoire manque ou si une valeur est invalide, le site
refuse de se construire et le message d'erreur dit exactement quoi corriger.

```yaml
---
titre: "Le titre de l'article"
rubrique: "vie-etudiante"
auteur: "Prénom Nom"
date: 2026-09-15
image: "./couverture.jpg"
imageAlt: "Ce que montre la photo, décrit en une phrase."
imageCredit: "© Prénom Nom"
extrait: "Deux phrases maximum. C'est ce qui s'affiche sous le titre et dans les listes."
tags: ["campus", "association"]
brouillon: false
---
```

| Champ | Obligatoire | Détail |
| --- | --- | --- |
| `titre` | **oui** | 5 caractères minimum. Court et concret : il est composé en très grand. |
| `rubrique` | **oui** | Une seule valeur parmi la liste ci-dessous. Toute autre valeur casse le build. |
| `auteur` | **oui** | Votre nom, tel qu'il doit apparaître sous le titre. |
| `date` | **oui** | Format `AAAA-MM-JJ`. Sert au tri et au flux RSS. |
| `extrait` | **oui** | Entre 20 et 320 caractères. Le chapô affiché sur l'accueil et les listes. |
| `image` | non | Chemin relatif, toujours préfixé par `./`. |
| `imageAlt` | **si `image`** | Description pour les personnes qui n'y voient pas. Sans elle, le build échoue. |
| `imageCredit` | non | Crédit photo affiché en légende. |
| `tags` | non | Minuscules, sans accent. Génère une page par mot-clé. |
| `brouillon` | non | `true` = invisible sur le site publié. Par défaut `false`. |
| `aLaUne` | non | `true` = article mis en une. Le plus récent gagne s'il y en a plusieurs. |
| `dateModification` | non | À renseigner si vous corrigez un article déjà publié. |
| `provisoire` | non | `true` affiche un bandeau « texte provisoire » sur l'article. |
| `lienSource` | non | Lien sortant mis en avant en fin d'article (voir ci-dessous). |

**Rubriques valides** — la valeur à gauche est celle à écrire :

| Valeur | Rubrique |
| --- | --- |
| `actualites` | Actualités de l'École |
| `vie-etudiante` | Vie Étudiante |
| `sciences-technologies` | Sciences & Technologies |
| `carriere-insertion` | Carrière & Insertion Pro |
| `portraits` | Portraits |
| `culture-loisirs` | Culture & Loisirs |

**Lien source**, quand l'article renvoie à une page officielle :

```yaml
lienSource:
  libelle: "Consulter les listes officielles sur esp.sn"
  url: "https://esp.sn/resultats/…"
```

### Écrire le corps

Sous le second `---`, écrivez en [Markdown](https://www.markdownguide.org/basic-syntax/) :

```markdown
Le premier paragraphe attaque directement. Pas de « Dans cet article, nous allons ».

## Un intertitre

Du texte, avec des mots **en gras** quand ils comptent, et des
[liens](https://esp.sn) quand ils éclairent.

> Une citation, si vous en avez une vraie.

- Une liste
- Quand elle sert
```

Ce qui est automatique, et que vous n'avez pas à faire :

- **le temps de lecture** est calculé à partir du nombre de mots ;
- **la ponctuation française** est corrigée au build — écrivez `donc :` avec une
  espace ordinaire, le site pose l'espace fine insécable qui empêche le `:` de
  passer à la ligne ;
- **les apostrophes et guillemets** sont mis en forme typographique.

### Les images

Déposez le fichier **dans le dossier de l'article**, puis référencez-le avec `./` :

```yaml
image: "./couverture.jpg"
imageAlt: "Trois étudiantes présentent leur maquette devant le jury."
```

Astro s'occupe du reste : conversion en WebP et AVIF, plusieurs tailles selon
l'écran, chargement différé. Vous n'avez pas à compresser quoi que ce soit —
évitez simplement de commiter un fichier de plus de 2 Mo.

**Le texte `imageAlt` est obligatoire.** Décrivez ce que montre l'image, pas ce
qu'elle illustre. « Deux hommes se serrent la main dans un bureau » et non
« Passation de service ».

---

## Publier : le circuit de validation

Il n'y a pas d'interface d'administration. La validation passe par Git, ce qui
la rend traçable : on sait qui a écrit quoi, qui a relu, et quand.

```bash
# 1. Partir de la dernière version
git checkout main
git pull

# 2. Créer sa branche
git checkout -b article/mon-sujet

# 3. Écrire, puis vérifier que le site se construit
npm run build

# 4. Envoyer
git add .
git commit -m "article : mon sujet"
git push -u origin article/mon-sujet
```

Ouvrez ensuite une **pull request** sur GitHub. Le rédacteur en chef relit,
commente, puis fusionne — **la fusion dans `main` met l'article en ligne**.

Tant que vous n'êtes pas prêt, mettez `brouillon: true` : l'article peut être
poussé sur le dépôt sans jamais apparaître sur le site.

---

## Structure du dépôt

```
club-presse/
├─ docs/
│  ├─ DECISIONS.md              Les choix techniques et éditoriaux, et pourquoi
│  ├─ CHARTE.md                 Le système visuel : couleurs, typo, interdits
│  └─ cahier-des-charges/       Les PDF de référence du projet
├─ public/                      Fichiers servis tels quels (favicon, robots.txt)
└─ src/
   ├─ assets/logo/              Le logo du club
   ├─ components/               Masthead, CompositionTypographique, articles…
   ├─ config/
   │  ├─ journal.ts             Nom, baseline, contacts, réseaux
   │  └─ rubriques.ts           Les six rubriques
   ├─ content/
   │  ├─ articles/              LES ARTICLES — un dossier par article
   │  └─ pages/                 À propos, Équipe (en Markdown)
   ├─ content.config.ts         Le schéma qui valide chaque article
   ├─ layouts/                  Gabarits de page
   ├─ lib/                      Temps de lecture, dates, typographie française
   ├─ pages/                    Les routes du site
   └─ styles/
      ├─ tokens.css             Couleurs, échelle typo, rythme — LA CHARTE
      └─ base.css               Socle éditorial et mise en forme des articles
```

**Pour changer l'apparence**, commencez par `src/styles/tokens.css` pour les
couleurs, les tailles et le rythme. Les polices Fraunces, Newsreader et Space Mono
sont déclarées dans `astro.config.mjs` puis servies depuis le site. Les titres
composés et les filets sont en CSS natif ; le mouvement réduit est respecté.

---

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur local sur http://localhost:4321, rechargement automatique |
| `npm run build` | Construit le site dans `dist/` **et** génère l'index de recherche |
| `npm run preview` | Sert `dist/` comme en production — à faire avant chaque mise en ligne |
| `npm run verifier` | Contrôle les types et les liens de composants |
| `npm run indexer` | Régénère seulement l'index de recherche |

> La recherche ne fonctionne **pas** en mode `dev` : son index est produit au
> build. Pour la tester : `npm run build && npm run preview`.

---

## Déploiement sur Vercel

Le site est statique : [Vercel détecte Astro](https://vercel.com/docs/frameworks/frontend/astro)
et le construit sans adaptateur. Les dépôts Git connectés créent un déploiement de
production pour la branche configurée et des aperçus pour les pull requests
([déploiements Git](https://vercel.com/docs/git)).

Pour rattacher le dépôt une première fois :

1. Sur [vercel.com/new](https://vercel.com/new), importez `thesombrecoder18/club-presse` depuis GitHub.
2. Laissez Vercel détecter Astro et vérifiez la configuration de build :

   | Réglage | Valeur |
   | --- | --- |
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Output directory | `dist` |
   | Production branch | `main` |

3. Dans **Project Settings → Environment Variables**, ajoutez :

   | Nom | Valeur | Pourquoi |
   | --- | --- | --- |
   | `PUBLIC_WEB3FORMS_KEY` | votre clé | Active le formulaire de contact |

4. Lancez le premier déploiement.

### Brancher un nom de domaine

Le site est servi sur `https://club-presse.vercel.app`. Pour brancher un domaine personnalisé :

1. ajoutez-le dans **Project Settings → Domains** sur Vercel ;
2. suivez les instructions DNS affichées par Vercel ;
3. **modifiez `site` dans `astro.config.mjs`** pour la nouvelle adresse.

Cette troisième étape est indispensable : le sitemap, le flux RSS et les
aperçus de partage sur les réseaux en dépendent.

---

## Configurer le formulaire de contact

Tant qu'aucune clé n'est renseignée, la page Contact affiche l'adresse e-mail de
la rédaction — jamais un formulaire qui n'enverrait rien.

1. Créez un accès gratuit sur [web3forms.com](https://web3forms.com) avec
   l'adresse qui doit **recevoir** les messages.
2. En local, créez un fichier `.env` à la racine :

   ```bash
   PUBLIC_WEB3FORMS_KEY="votre-clé"
   ```

3. En production, ajoutez la même variable dans les paramètres du projet Vercel.

`.env` est ignoré par Git : la clé ne part jamais sur GitHub.

---

## Modifier l'identité du journal

| Ce que vous voulez changer | Le fichier |
| --- | --- |
| Nom du journal, baseline, contacts, réseaux | `src/config/journal.ts` |
| Rubriques (ajouter, renommer, réordonner) | `src/config/rubriques.ts` |
| Couleurs, tailles de texte, espacements | `src/styles/tokens.css` |
| Adresse du site (sitemap, RSS, partages) | `astro.config.mjs` → `site` |

Chacune de ces valeurs n'existe **qu'à un seul endroit**. Changer le nom du
journal, c'est modifier une ligne : le masthead, les titres d'onglet, le flux RSS
et le pied de page suivent.

---

## Règles de la maison

Le système visuel complet — couleurs, échelle typographique, rythme, et surtout
**ce qui est interdit** — est décrit dans [`docs/CHARTE.md`](docs/CHARTE.md).
À lire avant toute modification de style.

Elles ne sont pas décoratives — c'est ce qui distingue un journal d'un blog.

1. **Rien d'inventé.** Aucun chiffre approximatif présenté comme exact, aucun
   témoignage recomposé, aucun compteur de lecture décoratif. Les statistiques
   de fréquentation viendront d'un vrai outil de mesure, ou ne viendront pas.
2. **Toujours la source.** Une information reprise d'ailleurs renvoie à sa page
   d'origine, via `lienSource`.
3. **Le provisoire est signalé.** Un texte publié en attendant mieux porte
   `provisoire: true`, et le dit au lecteur.
4. **Les corrections sont visibles.** On corrige, et on renseigne
   `dateModification`.
5. **`imageAlt` n'est jamais bâclé.** Le build l'exige ; la lisibilité pour
   les personnes aveugles en dépend.

---

## Recette de la V1

Mesures relevées le 20 août 2026, sur le site construit (`npm run build`
puis `npm run preview`). À refaire avant chaque mise en ligne importante.

### Lighthouse — mobile

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil | 96 | 100 | 100 | 100 |
| Article | 97 | 100 | 100 | 100 |

Métriques de l'accueil : FCP 0,9 s · Speed Index 0,9 s · **CLS 0** ·
**blocage total 0 ms**. Poids de l'accueil en mobile : **283 ko, dont 0 ko de
JavaScript**.

### Garde-fous du contenu

| Vérification | Résultat |
|---|---|
| Article déclarant une image sans `imageAlt` | Le build **échoue**, avec le message d'erreur en français |
| Article en `brouillon: true` | Absent de la page, du flux RSS, du sitemap, de la recherche et de l'accueil |
| Flux RSS | 11 entrées, une par article publié |
| Sitemap | 48 URLs ; `/recherche` et `/404` correctement exclues |
| Open Graph | Titre, description, URL, image 1200 px et locale présents sur chaque article |

### Accessibilité et mobile

| Vérification | Résultat |
|---|---|
| Débordement horizontal à 360 px et 390 px | Aucun, sur les 9 pages types |
| Cibles tactiles sous 24 px | Aucune (hors liens inline dans une phrase, exemptés par WCAG 2.5.8) |
| Focus visible au clavier | Vérifié sur 12 tabulations consécutives |
| Premier `Tab` | Lien d'évitement « Aller au contenu » |
| `prefers-reduced-motion: reduce` | Tout le contenu visible d'emblée, aucune animation |
| Recherche | « UNESCO » → 1 résultat · « DUT » → 3 résultats, termes mis en évidence |

---

## Dépannage

**Le build échoue avec un message sur un article.**
C'est le schéma qui fait son travail. Le message nomme le fichier et le champ
fautif — relisez le [tableau du frontmatter](#le-frontmatter-champ-par-champ).
Causes les plus fréquentes : `rubrique` mal orthographiée, `imageAlt` oublié
alors qu'il y a une image, `extrait` trop court ou trop long.

**Mon article n'apparaît pas sur le site.**
Vérifiez `brouillon: false`, et que le fichier s'appelle bien `index.md` à
l'intérieur de son dossier.

**Mon image ne s'affiche pas.**
Le chemin doit commencer par `./` et le fichier doit être dans le dossier de
l'article, pas ailleurs.

**La recherche ne renvoie rien en local.**
Normal en mode `dev`. Faites `npm run build && npm run preview`.

**Le déploiement Vercel échoue.**
Vérifiez que la version de Node utilisée par le projet respecte le minimum déclaré
dans `package.json` (`>=22.12.0`) et consultez les journaux du build Vercel.
