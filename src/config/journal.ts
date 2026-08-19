/**
 * Identité du journal.
 *
 * Tout ce qui nomme ou situe le journal est ici, et nulle part ailleurs :
 * masthead, balises <title>, Open Graph, flux RSS, pied de page.
 * Changer le nom du journal = changer `nom` ci-dessous (voir docs/DECISIONS.md · D-01).
 */
export const JOURNAL = {
  nom: 'Club Presse ESP',
  /** Affiché en surtitre du masthead, au-dessus du filet d'or. */
  surtitre: "Journal en ligne de l'École",
  /** Une phrase, utilisée en description SEO par défaut et dans le flux RSS. */
  baseline:
    "Le journal des étudiant·e·s de l'École Supérieure Polytechnique de Dakar : actualités du campus, sciences, portraits et vie étudiante.",
  langue: 'fr-SN',
  /** Année de lancement du journal, pour le copyright du pied de page. */
  anneeLancement: 2026,
} as const;

/**
 * L'école dont parle le journal.
 * Le Club Presse écrit *sur* l'ESP : ce n'est pas le site officiel de l'école.
 * Faits repris de esp.sn (consultés le 19 août 2026).
 */
export const ECOLE = {
  nom: 'École Supérieure Polytechnique',
  sigle: 'ESP',
  universite: 'Université Cheikh Anta Diop de Dakar',
  siteOfficiel: 'https://esp.sn',
  adresse: 'Corniche Ouest, BP 5085',
  ville: 'Dakar-Fann, Sénégal',
  telephone: '+221 33 824 05 40',
  telephoneLien: '+221338240540',
  courriel: 'esp@esp.sn',
  horaires: '08h – 12h et 15h – 18h',
} as const;

/**
 * Comptes officiels de l'école. Le Club n'a pas encore de comptes propres :
 * le jour où ce sera le cas, ils remplaceront ceux-ci.
 */
export const RESEAUX = [
  { nom: 'Facebook', url: 'https://www.facebook.com/espdakar', pseudo: 'espdakar' },
  { nom: 'Instagram', url: 'https://www.instagram.com/espdakar', pseudo: 'espdakar' },
] as const;

/**
 * Clé publique Web3Forms du formulaire de contact.
 * À créer sur https://web3forms.com (gratuit) et à poser dans `.env` :
 *     PUBLIC_WEB3FORMS_KEY="votre-clé"
 * Sans clé, le formulaire affiche un repli honnête avec l'adresse courriel.
 */
export const CLE_FORMULAIRE = import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '';

/**
 * Navigation secondaire (pied de page et fin du menu).
 */
export const PAGES_INSTITUTIONNELLES = [
  { titre: 'À propos du journal', url: '/a-propos' },
  { titre: 'Équipe / Rédaction', url: '/equipe' },
  { titre: 'Contact', url: '/contact' },
] as const;
