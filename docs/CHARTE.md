# Charte graphique — Club Presse ESP

Ce document décrit le système visuel du journal : ce qu'il contient, et surtout
**ce qu'il interdit**. Il s'adresse à qui reprend le site pour le faire évoluer.

Le vocabulaire complet est dans [`src/styles/tokens.css`](../src/styles/tokens.css).
Aucun composant n'écrit une couleur, une taille de police ou une marge en dur :
tout passe par un token. Si vous avez besoin d'une valeur qui n'existe pas,
ajoutez-la aux tokens plutôt que de l'écrire dans un composant.

> **Principe directeur** (cahier des charges § 4)
> Papier blanc. Encre noire. Un filet d'or, rare. Les photos, seule couleur.

---

## 1. Couleurs

| Token | Valeur | Rôle |
|---|---|---|
| `--papier` | `#FFFFFF` | Fond de toutes les pages |
| `--encre` | `#1A1A1A` | Corps de texte — 16,1:1 sur papier |
| `--encre-titre` | `#0A0A0A` | Titres, masthead, bordures appuyées |
| `--gris-meta` | `#6B6B6B` | Métadonnées, légendes — 5,3:1 sur papier |
| `--filet` | `#E5E5E5` | Séparateurs de 1 px |
| `--filet-appuye` | `#CFCFCF` | Séparateurs de section |
| `--papier-teinte` | `#FAFAF8` | Fonds de bloc très légers, jamais colorés |

### L'or a trois valeurs et trois rôles disjoints

Ne jamais les intervertir. La raison est détaillée en [D-03](./DECISIONS.md#d-03--lor--trois-valeurs-trois-rôles).

| Token | Valeur | Usage **autorisé** |
|---|---|---|
| `--or` | `#C9A24B` | Filets, puces, soulignements. **Jamais de texte.** |
| `--or-vif` | `#EABF52` | Dégradé du filet de masthead ; texte **sur fond noir uniquement** |
| `--or-profond` | `#E1A314` | Fin du dégradé, survol des soulignements |
| `--or-encre` | `#8A6A1F` | **Seule valeur admise pour du texte or sur papier** (≥ 4,5:1) |

`#C9A24B` sur blanc n'atteint que **2,3:1**. Un or posé en couleur de texte
rendrait le site inaccessible — c'est l'erreur que cette séparation empêche.

### Interdits chromatiques

- Aucun aplat d'or, aucune grande surface dorée.
- Aucun dégradé décoratif. Le seul dégradé du site est le filet de masthead.
- Aucune couleur d'accent en dehors de l'or. Les photos sont la seule couleur.
- Aucune couleur porteuse d'information à elle seule : un lien, un état actif ou
  une erreur se signalent toujours **aussi** par la forme ou le texte.

---

## 2. Typographie

Trois familles, auto-hébergées, sous-ensemble latin, graisses 400 et 700.
Le choix est motivé en [D-13](./DECISIONS.md#d-13--la-typographie-est-celle-du-logo--remplace-le-trio-du-cahier-des-charges) :
**la typographie du site est celle du lettrage du logo.**

| Token | Police | Rôle |
|---|---|---|
| `--f-titre` | Noto Serif Display | Titres, navigation, boutons, tout texte cliquable structurant |
| `--f-corps` | Noto Serif | Corps d'article, chapôs, listes de liens |
| `--f-meta` | Space Mono | Kickers, dates, durées de lecture, légendes |

### La règle qui départage

**Space Mono ne s'applique jamais à un élément cliquable.** Il est réservé aux
métadonnées qui se lisent sans se cliquer. Tout ce qui se clique est en serif.
Cette règle vient d'un retour du commanditaire ([D-10](./DECISIONS.md)) : des
liens en mono capitales espacées donnaient un ton d'interface, pas de journal.

### Échelle

Fluide entre 360 px et ~1200 px, via `clamp()`. Le contraste est **délibérément
large** : une une doit écraser les articles secondaires, pas les dépasser de 20 %.

| Token | Amplitude | Usage |
|---|---|---|
| `--t-une` | 2,1 → 4 rem | Titre de la une |
| `--t-titre-article` | 1,9 → 3,25 rem | Titre de page et d'article |
| `--t-titre-section` | 1,35 → 1,875 rem | Titres de rubrique en accueil |
| `--t-titre-carte` | 1,15 → 1,375 rem | Titres des cartes |
| `--t-chapo` | 1,06 → 1,25 rem | Chapôs |
| `--t-corps` | 1,125 rem | Corps d'article |
| `--t-meta` | 0,75 rem | Kickers et métadonnées |

**Mesure de lecture : 34 rem**, soit environ 68 signes. Une ligne ne s'étire
jamais parce que l'écran est large.

---

## 3. Rythme et filets

L'espacement suit une base de 4 px, de `--e-2xs` (0,25 rem) à `--e-4xl` (7 rem),
plus `--e-section` (fluide, 2,5 → 5 rem) entre les grands blocs éditoriaux.

Ce qui sépare les contenus, ce sont **des filets et du blanc** :

| Token | Épaisseur | Usage |
|---|---|---|
| `--trait` | 1 px | Séparateurs courants |
| `--trait-appuye` | 2 px | Ouverture de section, soulignements actifs |
| `--trait-masthead` | 3 px | Filet d'or sous le masthead d'accueil |

### Interdits de mise en page

- **Aucune ombre portée.** Le journal est du papier, pas des cartes flottantes.
- **Aucun `border-radius` décoratif.** Les angles sont droits.
- **Aucune pastille, aucune icône décorative, aucun emoji.** Un kicker en texte
  se suffit à lui-même.
- **Aucune grille uniforme de cartes encadrées.** La hiérarchie éditoriale se lit
  dans les tailles et les filets, pas dans des boîtes de même dimension.

---

## 4. Mouvement

Animations en CSS natif, sans bibliothèque ([D-11](./DECISIONS.md)).

| Effet | Mise en œuvre |
|---|---|
| Apparition des blocs au défilement | `animation-timeline: view()` |
| Soulignement au survol | `background-size`, aucun JS |
| Progression de lecture | `animation-timeline: scroll()` |

Durées : `--duree-rapide` 140 ms, `--duree` 240 ms, `--duree-lente` 420 ms.

**Garde-fou non négociable :** sous `prefers-reduced-motion: reduce`, les durées
passent à 0 à la racine et tout contenu est visible d'emblée. Un contenu n'est
jamais laissé transparent en attendant une animation.

---

## 5. Images

- **Toujours en couleur.** Elles sont la seule couleur du site.
- Format géré par `astro:assets` : AVIF/WebP, `srcset` responsive, `lazy` partout
  sauf la une (`eager` + `fetchpriority="high"`).
- **`alt` obligatoire**, validé par le schéma : un article qui déclare une image
  sans `imageAlt` casse le build.
- Légende et crédit en Space Mono gris, sous l'image.
- Aucune image de banque générique. À défaut de visuel réel, pas de visuel.

---

## 6. Accessibilité — le socle

Ces points ne se négocient pas lors d'une évolution :

| Exigence | Mise en œuvre |
|---|---|
| Contraste AA dépassé | Encre 16,1:1 · gris méta 5,3:1 · or jamais sur du texte en papier |
| Focus visible | Contour d'encre 2 px + halo d'or, sur tout élément focusable |
| Navigation clavier | Lien d'évitement en premier ; une seule tabulation par carte |
| Cibles tactiles | 44 px de haut minimum sur la navigation et les formulaires |
| Mouvement réductible | `prefers-reduced-motion` respecté sans exception |
| `alt` systématique | Imposé par le schéma de contenu |

Un audit automatisé couvre ces points ; voir la section « Vérifier » du
[README](../README.md).
