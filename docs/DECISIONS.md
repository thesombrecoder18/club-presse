# Journal de décisions — V1

Ce fichier consigne les choix techniques et éditoriaux du projet, **et leurs raisons**.
Quiconque reprend le dépôt doit pouvoir comprendre pourquoi les choses sont ainsi
avant de les changer. Chaque entrée est datée.

Le cahier des charges fait autorité : [`cahier-des-charges/`](./cahier-des-charges/).
Sur ce qu'il verrouille, on ne discute pas. Ce document ne tranche que ses points ouverts.

---

## D-01 · Nom du journal : « Club Presse ESP »

**Date :** 19 août 2026 · **Statut :** arrêté (choix du commanditaire)

Le cahier des charges laissait ouverte l'alternative entre un nom propre
(« La Plume », « La Corniche »…) et la reprise du nom du club. Trois pistes ont été
proposées :

| Piste | Argument | Limite |
|---|---|---|
| **La Corniche** | L'ESP siège sur la Corniche Ouest : nom de lieu, court, sonne comme un vrai titre de presse | Ne dit pas d'emblée qui publie |
| **La Plume** | Écho direct à la plume d'or du logo | Nom très répandu chez les journaux étudiants |
| **Club Presse ESP** ✅ | Cohérence totale avec le logo fourni, zéro ambiguïté d'identité | Masthead plus long, à composer sur deux lignes en mobile |

**Retenu : « Club Presse ESP »**, avec le surtitre « Journal en ligne de l'École ».

Le nom n'est écrit qu'à **un seul endroit** : [`src/config/journal.ts`](../src/config/journal.ts).
Le changer plus tard est une modification d'une ligne, qui se propage au masthead,
aux balises `<title>`, à l'Open Graph, au flux RSS et au pied de page.

---

## D-02 · CSS natif avec tokens, pas de framework utilitaire

**Date :** 19 août 2026 · **Statut :** arrêté (choix du commanditaire)

Tailwind aurait accéléré l'écriture, mais le cahier des charges impose une esthétique
**dessinée**, et le brief interdit explicitement tout design system emprunté. Le CSS natif
gagne sur trois points qui comptent ici :

1. **Zéro risque de « look framework ».** Aucune valeur par défaut à combattre.
2. **Contrôle typographique total.** L'identité repose entièrement sur la typo, les filets
   et le blanc — cela demande des `clamp()`, des `letter-spacing` et des rythmes verticaux
   sur mesure, qui deviennent verbeux en classes utilitaires.
3. **Reprise plus simple.** Le journal sera repris par des étudiant·e·s dont le CSS est
   souvent le premier langage. Une feuille de tokens lisible est plus accueillante
   qu'une configuration de thème.

Mise en œuvre : [`src/styles/tokens.css`](../src/styles/tokens.css) pour les variables,
[`src/styles/base.css`](../src/styles/base.css) pour le socle, puis des styles **scopés
par composant** (Astro le fait nativement). Pas de fichier CSS géant.

---

## D-03 · L'or : trois valeurs, trois rôles

**Date :** 19 août 2026 · **Statut :** arrêté

Le cahier des charges annonce `#C9A24B` comme « or du logo », à caler sur le fichier réel.
Vérification faite : **le logo ne contient pas cette valeur.** Échantillonnage de
`club-presse-esp.png` (2172 × 724) :

| Zone du logo | Valeurs dominantes mesurées |
|---|---|
| Lettrage « CLUB PRESSE ESP » | `#EABF52` (dominante), dégradé haut → bas `#EDC556` → `#E9BE50` |
| Plume et cercle | jusqu'à `#E1A314` (ambre profond), et `#EDC046` |

Surtout, un test de contraste écarte l'usage naïf : **`#C9A24B` sur blanc atteint ≈ 2,3:1**,
loin sous le seuil AA de 4,5:1. Un or utilisé comme couleur de texte rendrait le site
inaccessible — exactement ce que le cahier des charges refuse.

D'où trois tokens aux rôles disjoints :

| Token | Valeur | Usage autorisé |
|---|---|---|
| `--or` | `#C9A24B` | Filets, puces de rubrique, soulignements. **Jamais de texte.** |
| `--or-vif` | `#EABF52` | Dégradé du filet de masthead, logo sur fond sombre |
| `--or-encre` | `#8A6A1F` | **Seule valeur admise quand l'or doit porter du texte** (≥ 4,5:1 sur blanc) |

**Conséquence sur les liens :** ils restent en encre noire, signalés par un **soulignement or**
qui s'épaissit au survol et au focus. La couleur ne porte jamais seule une information —
un lecteur daltonien ou un écran mal calibré ne perdent rien.

---

## D-04 · Pas de maquette d'administration en V1

**Date :** 19 août 2026 · **Statut :** arrêté

Le cahier des charges la déclare optionnelle et prévient qu'elle « ne doit pas mobiliser
d'effort au détriment de l'expérience lecteur ». Une interface non fonctionnelle
risquerait en plus de laisser croire à un back-office qui n'existe pas. Reporté en V2,
où elle sera réelle. La chaîne de publication V1 est documentée dans le
[README](../README.md#-ajouter-un-article) : branche → pull request → relecture → fusion.

---

## D-05 · Temps de lecture calculé par un utilitaire maison

**Date :** 19 août 2026 · **Statut :** arrêté

Les plugins `remark-reading-time` habituels s'accrochent au pipeline Markdown, et Astro 7
a modifié ce pipeline. Plutôt qu'une dépendance sensible aux montées de version, le calcul
se fait dans [`src/lib/tempsDeLecture.ts`](../src/lib/tempsDeLecture.ts) : comptage de mots
sur le corps de l'article, base **200 mots/minute** (rythme de lecture en français sur écran),
arrondi à la minute supérieure, minimum 1.

Le cahier des charges l'exige : **jamais saisi à la main**. La fonction est pure, donc
testable et stable dans le temps.

---

## D-06 · Recherche : Pagefind en CLI + interface maison

**Date :** 19 août 2026 · **Statut :** arrêté

Pagefind indexe le HTML **après** le build et sert tout en statique — aucun serveur, aucune
clé d'API, aucun coût à la requête. C'est la recommandation du cahier des charges et elle
est bonne.

Deux façons de l'intégrer :

- l'UI clé en main (`pagefind-ui`) — rapide, mais elle **apporte son propre CSS**, avec ses
  arrondis, ses ombres et sa palette. Elle entrerait frontalement en conflit avec la charte ;
- la **JS API** (`/pagefind/pagefind.js`), qui renvoie `url`, `meta.title` et `excerpt`
  (les termes trouvés sont déjà entourés de `<mark>`) et nous laisse écrire notre markup.

**Retenu : la JS API**, avec des résultats composés comme des entrées de journal.
L'indexation tourne dans un script `postbuild`, donc `npm run build` reste la seule
commande à connaître. Aucune intégration tierce dans la chaîne : rien à mettre à jour
quand Astro monte de version.

---

## D-07 · Animations : discrètes et interruptibles

> **Révisée par [D-11](#d-11--animations-en-natif-sans-bibliothèque--révise-d-07).**
> Les patterns décrits ici sont conservés ; la bibliothèque, non — elle a été
> mesurée puis retirée. Entrée laissée en place pour garder trace du chemin.


**Date :** 19 août 2026 · **Statut :** arrêté

Motion (motion.dev) est la seule bibliothèque qui exécute les animations liées au scroll
sur la **ScrollTimeline native** du navigateur quand elle est disponible — donc hors du
thread principal — et son `inView` s'appuie sur un IntersectionObserver mutualisé.
Le poids est négligeable : ≈ 2,3 ko pour `animate`, ≈ 0,5 ko pour `inView`.

Ce qui est animé, et rien d'autre :

| Effet | Mise en œuvre |
|---|---|
| Apparition des blocs au scroll | `inView` : opacité 0 → 1 + translation de 8 px, `stagger` 40 ms dans les listes |
| Soulignement des titres au survol | CSS pur (`background-size`), aucun JS |
| Progression de lecture de l'article | `scroll()` sur ScrollTimeline, filet de 2 px |

**Garde-fou non négociable :** sous `prefers-reduced-motion: reduce`, le script sort avant
d'animer quoi que ce soit et le contenu est visible d'emblée. Les états initiaux sont posés
en JS, jamais en CSS — ainsi, si le JS échoue, le contenu reste lisible plutôt que
transparent pour toujours.

---

## D-11 · Animations en natif, sans bibliothèque — révise D-07

**Date :** 19 août 2026 · **Statut :** arrêté, après mesure

Motion a été intégré comme prévu en D-07, puis **mesuré**. Verdict :

| | Avec Motion | En natif |
|---|---|---|
| JavaScript chargé sur l'accueil | **70 ko** (~22 ko compressés) | **0 ko** — 1 ko inliné dans le HTML |
| Poids total de l'accueil en mobile | 594 ko | **526 ko** |
| Effets rendus | fondu + montée, cascade, barre de lecture | strictement les mêmes |

L'import de `motion` tire l'intégralité de la bibliothèque : les 2,3 ko annoncés
pour `animate` correspondent au point d'entrée `motion/mini`, qui n'expose ni
`inView`, ni `scroll`, ni `stagger`.

Les patterns étudiés chez Motion sont conservés à l'identique — déclenchement
unique, montée courte de 8 px, cascade de 45 ms, timeline de défilement native.
Ils tiennent dans un `IntersectionObserver` et une transition CSS
([`src/scripts/animations.ts`](../src/scripts/animations.ts)). La barre de
progression de lecture est même passée **entièrement en CSS**, via
`animation-timeline: scroll()` : aucun écouteur de défilement, calcul hors du
thread principal, et disparition automatique sur les navigateurs sans support.

Le lectorat visé lit majoritairement sur mobile, en réseau inégal. 70 ko de
JavaScript pour trois fondus ne se justifient pas. Une bibliothèque d'animation
vaut son poids dès qu'on a besoin de ressorts, d'animations interruptibles ou
d'orchestration — la V2 pourra la réintroduire à ce moment-là, en remplaçant le
seul fichier `animations.ts`.

---

## D-12 · Le script de recherche est `is:inline`

**Date :** 19 août 2026 · **Statut :** arrêté

Symptôme : la recherche affichait « l'index n'est pas disponible » alors que
`/pagefind/pagefind.js` répondait correctement.

Cause : Vite réécrit **tous** les `import()` dynamiques pour y injecter son
helper de préchargement de modules, et laisse un marqueur `__VITE_PRELOAD__`.
Tant que le JavaScript était émis en fichiers séparés, le helper existait et le
marqueur était résolu. Une fois le site devenu si léger que Vite inline tout le
JavaScript dans le HTML, le marqueur n'était plus résolu — et l'import échouait.
Ni `/* @vite-ignore */`, ni `build.modulePreload: false` n'y changent quoi que
ce soit : la réécriture est syntaxique.

Solution : `<script is:inline>`, qu'Astro laisse **totalement intact**. Le script
est donc écrit en JavaScript simple, sans types. C'est le prix à payer, et il est
modique pour une soixantaine de lignes.

Corollaire : `/pagefind/pagefind.js` n'existe qu'après le build. Vite ne pourrait
de toute façon pas le résoudre à la compilation.

---

## D-17 · Le menu ne se replie pas, il se signale

**Date :** 20 aout 2026 · **Statut :** arrete (demande du commanditaire)

Sur un ecran etroit, les six rubriques ne tiennent pas. La bande defilait deja,
mais un simple degrade sur le bord droit ne se lit pas comme un signal : rien
ne disait qu'il restait des rubriques, ni combien.

Le menu burger reste ecarte. Un journal montre ses rubriques, et replier six
liens derriere un bouton ajoute un clic entre le lecteur et la lecture.

Retenu : deux boutons de defilement, plus un **compteur** qui affiche le nombre
de rubriques hors champ. Un degrade laisse deviner, un chiffre informe. Les
boutons n'apparaissent que lorsqu'ils servent, et disparaissent des qu'on
atteint le bout.

Mesure a l'appui, largeur par largeur :

| Largeur | Rubriques visibles | Repere affiche |
|---|---|---|
| 320 px | 2 sur 6 | « 4 › » |
| 360 a 390 px | 3 sur 6 | « 3 › » |
| 414 px | 4 sur 6 | « 2 › » |
| 500 px | 5 sur 6 | « 1 › » |
| 600 px et plus | 6 sur 6 | aucun |

Trois pieges rencontres, tous mesures plutot que devines :

1. Le navigateur fait defiler la bande de lui-meme pour amener la rubrique
   courante dans le champ. La remise a zero doit attendre la frame suivante.
2. Le `padding-inline` de gouttiere laisse un residu de defilement. `scrollLeft = 0`
   ne suffit pas, il faut viser au-dela du debut.
3. Le chargement des polices change les largeurs, donc la position de depart.
   La remise a zero est rejouee sur `document.fonts.ready`.

Le script echoue proprement : sans lui, les boutons restent masques par leur
attribut `hidden` et la bande reste defilable au doigt comme au clavier. Rien
n'est cache derriere ce JavaScript.

---

## D-15 · La police est choisie pour sa voix, pas pour son squelette

**Date :** 20 août 2026 · **Statut :** arrêté (demande du commanditaire)

Noto Serif Display (D-13) correspondait géométriquement au lettrage du logo.
Le commanditaire l'a rejetée. Il avait raison, et l'erreur méritait d'être
comprise avant d'être corrigée.

Noto est la famille de repli universelle de Google. Son nom vient de « No Tofu »,
les carrés vides affichés quand un glyphe manque. Elle est dessinée pour couvrir
tous les alphabets du monde avec une neutralité maximale. J'avais donc apparié
une géométrie en oubliant qu'un journal a besoin d'une voix, ce qui est
exactement le contraire de ce que Noto cherche à produire.

**Spectral**, de Production Type, la remplace pour les titres comme pour le
corps. Dessinée pour la lecture à l'écran en contexte éditorial : chasse large,
empattements francs, graisse 800 qui porte une une sans crier. Une seule famille
pour tout le texte, un journal se reconnaît mieux quand il parle d'une seule voix.

Les vraies Scotch Roman de presse, Miller et Austin, ne sont pas libres. Playfair
Display, le choix gratuit habituel, est devenu si répandu qu'il signale lui-même
le gabarit. Space Mono reste sur les métadonnées, seul rôle où il ne concurrence
aucun texte de lecture.

Effet mesuré : 7 fichiers de police, 108 ko, contre 140 ko auparavant.

---

## D-16 · Densité plutôt que répétition

**Date :** 20 août 2026 · **Statut :** arrêté (demande du commanditaire)

Demande : corriger tout ce qui a l'air produit par une machine. Analyse du site
faite, puis recherche sur les marqueurs connus. Cinq défauts trouvés, tous de mon
fait, tous corrigés.

**Six sections au gabarit identique.** L'accueil produisait un bloc pleine
largeur par rubrique, structure répétée six fois. Deux de ces blocs ne
contenaient qu'un seul article, flottant dans un vide considérable. Remplacés par
une section unique, « Le fil », en colonnes denses. Une rubrique maigre se range
désormais à côté des autres.

**Fondu à l'apparition sur chaque carte.** Marqueur explicitement cité par la
littérature sur le sujet. Retiré partout. Ne restent que les mouvements qui
portent une information : la barre de progression de lecture, le soulignement au
survol.

**Bouton « Lire l'article → ».** Réflexe de page de vente. Aucun journal n'en
place : le titre est le lien. Supprimé.

**Filets verticaux entre chaque rubrique du menu.** Des bordures identiques
répétées donnent un rythme mécanique. Remplacés par de l'espace.

**Trois cartes de taille égale.** Conservées pour l'instant, la vitrine n'a que
trois articles illustrés. À revoir dès que le volume de contenu le permettra.

---

## D-13 · La typographie est celle du logo — remplace le trio du cahier des charges

**Date :** 19 août 2026 · **Statut :** arrêté (demande du commanditaire)

Le cahier des charges (§ 4.2) fixait *Fraunces* pour les titres, *Newsreader* pour
le corps et *Space Mono* pour les métadonnées. Le commanditaire a jugé le résultat
générique. **Sa demande fait autorité, et elle était juste** — voici pourquoi.

Examen du lettrage du logo, agrandi et comparé à six polices candidates :

| Caractéristique observée sur le logo | Conséquence |
| --- | --- |
| Serifs **plats et fins**, peu bracketés | Écarte les slabs (Zilla, Roboto Slab) |
| Contraste plein/délié **modéré** | Écarte les didones (Bodoni Moda : hairlines trop fines) |
| Fûts **robustes**, proportions larges | Écarte Prata (trop léger) et Playfair (trop élégant) |
| Terminaisons **en bec** sur le `C` | Signature des Scotch Roman de presse |

**Noto Serif Display** reproduit ces quatre traits. Son compagnon de texte,
**Noto Serif**, est dessiné avec elle : titres et corps parlent d'une seule voix,
et cette voix est celle du logo.

| Rôle | Avant | Maintenant |
| --- | --- | --- |
| Masthead et titres | Fraunces | **Noto Serif Display** |
| Corps d'article | Newsreader | **Noto Serif** |
| Métadonnées, kickers, légendes | Space Mono | Space Mono — inchangé |

Fraunces portait des axes `SOFT` et `WONK` qui introduisent des détours
volontairement irréguliers. C'est précisément ce que le commanditaire lisait comme
« générique » : ces particularités sont devenues, ces dernières années, la
signature visuelle de la production automatisée. Toutes les déclarations
`font-variation-settings` associées ont été retirées du projet.

---

## D-14 · Le masthead est le logo, sur son fond noir

**Date :** 19 août 2026 · **Statut :** arrêté (demande du commanditaire)

Demande : *« mets plus le logo en avant, et le site doit se fondre dans le logo »*.

Le journal s'ouvre désormais sur un **bandeau d'encre noire** portant le logo à sa
taille réelle, suivi du filet d'or qui fait la couture avec le papier. Le logo
n'est pas posé sur le site : le site sort de lui.

Deux précisions qui font tenir l'ensemble :

- **Le noir n'occupe que ce bandeau.** Passé le filet d'or, la page redevient du
  papier blanc, conformément au principe directeur du cahier des charges. Le
  bandeau est l'exception qui donne sa valeur à la règle.
- **Sur fond noir, l'or peut porter du texte.** C'est le seul contexte du site où
  `--or-vif` est admis en couleur de texte : le contraste y est largement au-delà
  du seuil AA, alors qu'il échoue sur blanc (voir D-03).

Corollaire : **le logo ne se répète pas en pied de page.** Un bloc noir isolé au
bas d'une page blanche affaiblirait ce que le masthead vient d'installer. Le pied
rappelle simplement le nom du journal, composé dans la police qui reprend le
lettrage du logo.

---

## D-08 · Domaine : sous-domaine `.pages.dev` pour démarrer

**Date :** 19 août 2026 · **Statut :** arrêté, révisable

0 FCFA, HTTPS inclus, disponible immédiatement. Un domaine `.com` (≈ 4 000–5 500 FCFA la
première année, ≈ 8 000 FCFA au renouvellement) se branche plus tard sans rien casser :
il suffira de mettre à jour `site` dans `astro.config.mjs` — d'où le fait que cette valeur
ne soit écrite qu'à un seul endroit. Procédure dans le [README](../README.md#-déploiement).

---

## D-09 · Un article = un dossier

**Date :** 19 août 2026 · **Statut :** arrêté

```
src/content/articles/resultats-concours-dut-2026/
├─ index.md          ← le texte
└─ couverture.jpg    ← son image
```

Plutôt qu'un `.md` isolé et un dossier d'images global. L'image vit **à côté** de son texte :
ajouter, renommer ou supprimer un article devient une opération atomique, et personne ne
laisse traîner d'image orpheline. Le nom du dossier fait le slug de l'URL.

---

## D-10 · Tout élément cliquable est en serif — aucun ornement

**Date :** 19 août 2026 · **Statut :** arrêté (retour du commanditaire)

Une première version de la navigation et du pied de page a été jugée « template » :
liens en sans-serif géométrique, pastilles dorées devant les intitulés, icônes devant
les liens. Retour du commanditaire : *« doit être propre et épuré »*.

Règle adoptée, valable partout :

| Élément | Police |
|---|---|
| Tout texte **cliquable** — navigation, liens de pied de page, boutons, lien d'évitement | **Serif** (Fraunces pour les titres et appels à l'action, Newsreader pour les listes de liens) |
| Métadonnées **non cliquables** — dates, temps de lecture, kickers de rubrique, légendes, crédits | **Space Mono**, comme le prévoit le cahier des charges § 4.2 |

Interdits ajoutés :

- **aucune pastille ni puce décorative** devant un intitulé — le kicker se suffit à lui-même ;
- **aucune icône** accolée à un libellé de lien ;
- **aucun séparateur doré** dans le texte courant : les « · » entre auteur, date et
  durée passent en gris (`--filet-appuye`).

L'or ne subsiste donc que sur trois surfaces : le filet du masthead, le filet du pied
de page, et le soulignement des titres au survol. C'est exactement la parcimonie
qu'annonce le cahier des charges — « la couleur est un privilège, pas un décor ».

---

## Synthèse des recherches préalables

### Mise en avant éditoriale

Ce que font les rédactions en ligne dont la lecture fonctionne, et ce qu'on en retient :

- **Une seule hiérarchie lisible au premier écran.** Le motif dominant reste « une + grille » :
  un sujet phare traité en grand, puis des secondaires. Ce qui distingue les bons des autres,
  c'est le **contraste d'échelle** — une une deux à trois fois plus grosse que le reste,
  pas 20 % plus grosse. Appliqué : la une porte un titre en `clamp(2.4rem … 4.5rem)` quand
  les secondaires plafonnent à `1.35rem`.
- **Séparer par des filets, pas par des cartes.** Les grilles de cartes à ombre portée
  uniformisent tout et effacent la hiérarchie : chaque sujet reçoit visuellement le même poids.
  Les journaux imprimés séparent par des filets et par le blanc — ce qui laisse la taille du
  titre porter seule la hiérarchie. C'est aussi ce qui éloigne le plus sûrement du template.
- **Confort de lecture longue.** Mesure de 60 à 70 signes, interligne généreux (1,7),
  corps ≥ 18 px en mobile. La colonne de texte est plus étroite que la colonne d'image :
  le texte ne doit pas s'étirer sous prétexte que l'écran est large.
- **Découvrabilité.** Open Graph et Twitter Card par article — un lien partagé sur WhatsApp
  ou Facebook sans image est un lien qu'on ne clique pas. JSON-LD `NewsArticle` pour que
  Google identifie auteur et date.

### Animations

Étude des patterns de [motion.dev](https://motion.dev) :

- `inView` déclenche **une seule fois** par défaut : c'est le bon comportement éditorial.
  Une animation qui se rejoue à chaque passage devient un tic.
- Les distances courtes se lisent comme de la mise en page, les longues comme un effet.
  8 px et 400 ms : le lecteur enregistre que le bloc est arrivé, sans attendre.
- `stagger` sur une liste crée une lecture séquentielle — utile sur une colonne de brèves,
  ridicule sur un article unique. Réservé aux listes de trois éléments et plus.
- `scroll()` sur ScrollTimeline native : la progression de lecture ne coûte pas un
  `scroll` listener sur le thread principal.
- Aucune animation d'entrée sur la une. Le sujet phare doit être **là**, immédiatement.

---

## D-17 · Trio typographique de la refonte éditoriale

**Date :** 29 novembre 2026 · **Statut :** appliqué

La direction de refonte demande Fraunces pour les titres, Newsreader pour le texte
courant et Space Mono pour les métadonnées. Cette consigne remplace le choix de
Spectral documenté en D-15 pour le rendu du site. Astro récupère les fontes au build
et les sert depuis le site ; aucun appel à un fournisseur de polices n'est fait par
le navigateur. Les fontes variables limitent le nombre de fichiers nécessaires.

| Rôle | Police |
|---|---|
| Titres et navigation | Fraunces |
| Corps de texte et lecture longue | Newsreader |
| Métadonnées et légendes | Space Mono |

Les décisions antérieures sont conservées comme historique ; la charte actuelle
est décrite dans [`docs/CHARTE.md`](./CHARTE.md).

---

## D-18 · Déploiement et domaine canonique Vercel

**Date :** 29 novembre 2026 · **Statut :** appliqué

Le site est déployé sur Vercel à l'adresse `https://club-presse.vercel.app`.
Cette information remplace le choix initial de sous-domaine Cloudflare Pages de D-08.
Le rendu demeure statique ; Vercel détecte Astro sans adaptateur requis. L'URL de
production est la source de `canonical`, Open Graph, RSS, sitemap et `robots.txt`.
Lors d'un changement de domaine, mettre à jour `site` dans `astro.config.mjs` et
l'URL du sitemap dans `public/robots.txt`.

---

## Points laissés ouverts

- **Rythme de publication** (hebdomadaire / bimensuel) — décision éditoriale du Club,
  sans incidence technique.
- **Domaine personnalisé éventuel** — voir D-18.
- **Clé Web3Forms** du formulaire de contact — à créer par le Club et à renseigner dans
  `.env` (voir `.env.example`). Le formulaire est fonctionnel dès que la clé est là.
- **Photographies** — les images d'illustration reprises de esp.sn sont créditées `© ESP`.
  Le Club gagnerait à produire ses propres photos : c'est ce qui fera la différence
  visuelle du journal, puisque les images sont la seule couleur du site.
