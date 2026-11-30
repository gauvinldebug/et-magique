// Spécial bac blanc de janvier : les épreuves et les chapitres prioritaires (ceux en général vus
// de septembre à décembre). Page : src/pages/bac-blanc.astro. Mise en avant sur l'accueil jusqu'à FIN.

/** Dernier jour où la page est mise en avant sur l'accueil. */
export const FIN_BAC_BLANC = '2027-01-31';

export type EpreuveBlanc = {
  matiere: string; // slug de la matière
  niveau: 'terminale' | 'premiere';
  epreuve: string; // nom de l'épreuve
  duree: string;
  format: string; // une phrase : ce qui tombe
  conseil: string; // une phrase : l'erreur à éviter
  chapitres: string[]; // slugs, dans l'ordre de priorité
};

export const EPREUVES: EpreuveBlanc[] = [
  {
    matiere: 'maths', niveau: 'terminale', epreuve: 'Spécialité maths', duree: '4 h',
    format: "4 exercices indépendants, souvent un sur les suites, un sur les fonctions, un en géométrie dans l'espace et un en probabilités.",
    conseil: 'Rédige chaque récurrence en entier (initialisation, hérédité, conclusion) : elle rapporte des points à coup sûr.',
    chapitres: ['suites-et-recurrence', 'limites-de-suites', 'limites-de-fonctions', 'continuite', 'derivation-et-convexite', 'logarithme-neperien', 'geometrie-dans-l-espace', 'denombrement'],
  },
  {
    matiere: 'physique', niveau: 'terminale', epreuve: 'Spécialité physique-chimie', duree: '3 h 30',
    format: 'Trois exercices qui mêlent physique et chimie, avec des documents et des calculs à justifier.',
    conseil: "Donne toujours l'expression littérale avant l'application numérique, avec l'unité.",
    chapitres: ['mouvement-et-newton', 'mouvement-dans-un-champ-uniforme', 'acides-et-bases', 'force-des-acides-et-des-bases', 'dosages-et-titrages', 'cinetique-chimique', 'ondes-et-sons', 'synthese-organique'],
  },
  {
    matiere: 'svt', niveau: 'terminale', epreuve: 'Spécialité SVT', duree: '3 h 30',
    format: 'Un exercice de synthèse (texte argumenté) et un exercice à partir de documents.',
    conseil: "Dans l'exercice sur documents, cite chaque document et dis ce qu'il montre avant de conclure.",
    chapitres: ['origine-du-genotype', 'complexification-des-genomes', 'autres-mecanismes-de-diversite', 'evolution-des-populations', 'le-temps-et-les-roches', 'reflexe-et-mouvement', 'contraction-musculaire'],
  },
  {
    matiere: 'nsi', niveau: 'terminale', epreuve: 'Spécialité NSI', duree: '3 h 30',
    format: "Trois exercices de programmation et d'algorithmique, en Python, avec du SQL possible.",
    conseil: "Teste tes fonctions à la main sur un petit exemple avant de passer à la question suivante.",
    chapitres: ['recursivite', 'programmation-objet', 'listes-piles-files', 'arbres-binaires', 'arbres-binaires-de-recherche', 'bases-de-donnees', 'langage-sql', 'modularite-et-mise-au-point'],
  },
  {
    matiere: 'ses', niveau: 'terminale', epreuve: 'Spécialité SES', duree: '4 h',
    format: 'Au choix : une dissertation, ou une épreuve composée (questions de cours, étude de document, raisonnement).',
    conseil: 'Chaque argument se construit en trois temps : affirmation, explication du mécanisme, exemple chiffré.',
    chapitres: ['croissance-economique', 'commerce-international', 'lutter-contre-le-chomage', 'structure-sociale', 'ecole-et-destins', 'mobilite-sociale'],
  },
  {
    matiere: 'hggsp', niveau: 'terminale', epreuve: 'Spécialité HGGSP', duree: '4 h',
    format: 'Une dissertation et une étude critique de documents.',
    conseil: 'Problématise ton introduction en une vraie question, puis annonce un plan qui y répond.',
    chapitres: ['environnement-enjeu-planetaire', 'histoire-et-memoires', 'patrimoine'],
  },
  {
    matiere: 'philosophie', niveau: 'terminale', epreuve: 'Philosophie', duree: '4 h',
    format: "Au choix : une dissertation sur l'un des deux sujets, ou l'explication d'un texte.",
    conseil: "Définis les mots du sujet dès l'introduction : c'est là que se joue la note.",
    chapitres: ['methode-dissertation', 'methode-explication', 'conscience', 'inconscient', 'liberte', 'verite', 'raison', 'etat'],
  },
  {
    matiere: 'francais', niveau: 'premiere', epreuve: 'Français, épreuve anticipée écrite', duree: '4 h',
    format: "Au choix : un commentaire d'un texte, ou une dissertation sur une œuvre au programme.",
    conseil: "Fais un plan détaillé au brouillon avant de rédiger : 30 minutes bien utilisées valent mieux qu'une copie longue.",
    chapitres: ['commentaire', 'dissertation', 'grammaire-du-bac', 'poesie', 'roman-et-recit', 'theatre', 'litterature-d-idees'],
  },
  {
    matiere: 'maths', niveau: 'premiere', epreuve: 'Maths, épreuve anticipée', duree: '2 h',
    format: 'Une partie d\'automatismes (questions rapides, sans calculatrice) puis des exercices sur le programme de première.',
    conseil: 'Les automatismes se gagnent en s\'entraînant un peu chaque jour : 10 questions au hasard suffisent.',
    chapitres: ['second-degre', 'suites-numeriques', 'derivation', 'probabilites-conditionnelles', 'fonction-exponentielle', 'variables-aleatoires'],
  },
];

/** Le planning, de début décembre au bac blanc (mi-janvier en général). */
export const PLANNING: { quand: string; titre: string; faire: string[] }[] = [
  { quand: '1er au 7 décembre', titre: 'Faire le point', faire: ['Liste les chapitres tombables avec ton prof.', 'Fais le QCM de chacun : ceux sous 70 % passent en priorité.'] },
  { quand: '8 au 19 décembre', titre: 'Reprendre les cours', faire: ['Un chapitre prioritaire par jour : la vidéo, puis le cours.', 'Fais les flashcards le soir même, et encore 2 jours après.'] },
  { quand: 'Vacances de Noël', titre: "S'entraîner sur de vrais sujets", faire: ['Deux sujets complets en temps réel, au calme.', 'Corrige-toi avec le corrigé et note tes erreurs.'] },
  { quand: '5 au 11 janvier', titre: 'Viser les points faibles', faire: ['Refais les exercices ratés pendant les vacances.', 'Relis les fiches des chapitres prioritaires.'] },
  { quand: 'La veille', titre: 'Rester léger', faire: ['Flashcards et fiches seulement, pas de nouveau chapitre.', 'Prépare ton matériel et couche-toi tôt.'] },
];
