import ouvertures from './ouvertures.json';

// Réglages généraux. Une matière = une chaîne YouTube = une section du site (/maths, /physique…).

export const SITE = {
  // Nom du site : le changer ici suffit pour l'accueil, le pied de page, les titres et les partages.
  nom: 'Astrolab Cours',
  autresNoms: ['Astrolab', 'astrolabcours', 'Maths et Magique', 'Et Magique'],
  // Domaine à venir : tant qu'il n'est pas acheté, le site reste sur l'adresse workers.dev (astro.config.mjs).
  domaine: 'astrolabcours.fr',
  url: 'https://astrolabcours.fr',
  // Même identifiant partout : YouTube, Instagram, TikTok.
  handle: 'astrolabcours',
  // Contact affiché dans les mentions légales.
  contact: 'gauvinl@icloud.com',
};

export type Matiere = {
  slug: string;
  nom: string; // nom de la matière, affiché à côté du logo
  couleur: string; // variable CSS de la matière
  youtube?: string; // URL de la chaîne
  youtubeId?: string; // identifiant de la chaîne (UC…), pour lire son flux RSS
  instagram?: string; // URL du compte Instagram
  tiktok?: string; // URL du compte TikTok
  active: boolean;
  ferme?: boolean; // écrite mais fermée : affichée « Bientôt » avec « Je le veux » (voir FERMEES plus bas)
  nomLong?: string; // « physique-chimie » dans les phrases (sinon nom en minuscules)
  niveaux?: string[]; // niveaux proposés (par défaut : tous)
  sousTitres?: Record<string, string>; // sous-titre d'un niveau propre à la matière
  bac?: boolean; // annales et planning bac disponibles
  voie?: 'techno' | 'pro' | 'agricole'; // matière propre à une voie (rangée dans son dossier, pas dans le lycée général)
  specialite?: boolean; // spécialité de 1re et terminale (pour la personnalisation)
  accroche?: string; // grand titre de l'accueil de la matière : « Le français, expliqué simplement. »
  chapeau?: string; // phrase sous le titre de l'accueil
  exemples?: string; // exemples de recherche : « figures de style, conte… »
  encart?: { titre: string; texte: string; lien: string; bouton: string }; // bandeau sous le sommaire de la matière
};

export const MATIERES: Matiere[] = [
  { slug: 'maths', nom: 'Maths', couleur: 'var(--terme)', specialite: true, youtube: 'https://www.youtube.com/channel/UChNsi3Kbyr6fey6cAJy6I5A', youtubeId: 'UChNsi3Kbyr6fey6cAJy6I5A', instagram: 'https://www.instagram.com/astrolab_cours/', tiktok: 'https://www.tiktok.com/@astrolab.cours', active: true, bac: true },
  {
    slug: 'physique', specialite: true, nom: 'Physique-chimie', nomLong: 'physique-chimie', couleur: 'var(--physique)', active: true,
    niveaux: ['6e', '5e', '4e', '3e', 'seconde', 'premiere', 'terminale', 'ens-scientifique-premiere', 'ens-scientifique-terminale'],
    sousTitres: { '6e': 'sciences et technologie', 'ens-scientifique-premiere': 'partie physique-chimie', 'ens-scientifique-terminale': 'partie physique-chimie' },
  },
  {
    slug: 'svt', specialite: true, nom: 'SVT', nomLong: 'SVT', couleur: 'var(--svt)', active: true,
    niveaux: ['6e', '5e', '4e', '3e', 'seconde', 'premiere', 'terminale', 'ens-scientifique-premiere', 'ens-scientifique-terminale'],
    sousTitres: { '6e': 'sciences et technologie', 'ens-scientifique-premiere': 'partie SVT', 'ens-scientifique-terminale': 'partie SVT' },
  },
  {
    slug: 'nsi', specialite: true, nom: 'NSI', nomLong: 'NSI', couleur: 'var(--nsi)', active: true,
    niveaux: ['seconde', 'premiere', 'terminale'],
    sousTitres: { seconde: 'SNT' },
  },
  {
    slug: 'technologie', nom: 'Technologie', nomLong: 'technologie', couleur: 'var(--rose)', active: true,
    niveaux: ['5e', '4e', '3e'],
  },
  {
    slug: 'francais', nom: 'Français', nomLong: 'français', couleur: 'var(--francais)', active: true,
    niveaux: ['6e', '5e', '4e', '3e', 'seconde', 'premiere', 'oeuvres-bac'],
    sousTitres: { '3e': 'brevet', premiere: 'bac de français' },
    accroche: 'Le français, expliqué simplement.',
    chapeau: 'Grammaire, lecture et méthodes du brevet et du bac, avec des exercices corrigés pour chaque chapitre.',
    exemples: 'figures de style, subjonctif, commentaire…',
    encart: { titre: 'Bac 2027 : les œuvres au programme', texte: 'Rimbaud, Zola, Musset, Sarraute… Une page par œuvre : résumé, thèmes, passages clés, sujets de dissertation et oral.', lien: '/francais/oeuvres-bac/', bouton: 'Voir les œuvres' },
  },
  // Matières à venir : affichées « Bientôt » (pictogramme et couleur dans affiches.ts).
  {
    slug: 'histoire', nom: 'Histoire-géo', nomLong: 'histoire-géo', couleur: 'var(--histoire)', active: true,
    niveaux: ['6e', '5e', '4e', '3e', 'seconde', 'premiere', 'terminale'],
    sousTitres: { '3e': 'brevet', premiere: 'tronc commun', terminale: 'tronc commun' },
    accroche: "L'histoire-géo, expliquée simplement.",
    chapeau: 'Les repères, les notions et les méthodes du brevet et du bac, avec des exercices corrigés pour chaque chapitre.',
    exemples: 'Révolution française, guerre froide, mondialisation…',
  },
  {
    slug: 'anglais', nom: 'Anglais', couleur: '#E0263C', active: true,
    niveaux: ['6e', '5e', '4e', '3e', 'seconde', 'premiere', 'terminale'],
    accroche: "L'anglais, expliqué simplement.",
    chapeau: 'La grammaire et les méthodes de la 6e à la terminale, expliquées en français, avec des exercices corrigés pour chaque chapitre.',
    exemples: 'present perfect, modaux, phrasal verbs…',
  },
  {
    slug: 'espagnol', nom: 'Espagnol', couleur: '#F2E94E', active: true,
    niveaux: ['5e', '4e', '3e', 'seconde', 'premiere', 'terminale'],
    accroche: "L'espagnol, expliqué simplement.",
    chapeau: 'La grammaire et les méthodes de la 5e à la terminale, expliquées en français, avec des exercices corrigés pour chaque chapitre.',
    exemples: 'ser et estar, subjonctif, por et para…',
  },
  {
    slug: 'allemand', nom: 'Allemand', couleur: '#00A6A6', active: true,
    niveaux: ['5e', '4e', '3e', 'seconde', 'premiere', 'terminale'],
    accroche: "L'allemand, expliqué simplement.",
    chapeau: 'La grammaire et les méthodes de la 5e à la terminale, expliquées en français, avec des exercices corrigés pour chaque chapitre.',
    exemples: 'cas, place du verbe, subjonctif II…',
  },
  { slug: 'latin', nom: 'Latin', couleur: '#C9A227', active: true, niveaux: ['5e', '4e', '3e', 'seconde', 'premiere', 'terminale'] },
  { slug: 'philosophie', nom: 'Philosophie', couleur: '#5B6B7F', active: true, niveaux: ['terminale'] },
  { slug: 'ses', nom: 'SES', nomLong: 'SES', couleur: '#8BC34A', active: true, specialite: true, niveaux: ['seconde', 'premiere', 'terminale'] },
  { slug: 'hggsp', nom: 'HGGSP', nomLong: 'HGGSP', couleur: '#004E64', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'hlp', nom: 'HLP', nomLong: 'HLP', couleur: '#E8D3B0', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'si', nom: 'Sciences de l\'ingénieur', nomLong: 'sciences de l\'ingénieur', couleur: '#6D4C41', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'llcer', nom: 'LLCER anglais', nomLong: 'LLCER anglais', couleur: '#D8DCE3', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'llca', nom: 'LLCA', nomLong: 'LLCA', couleur: '#E09F3E', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'biologie-ecologie', nom: 'Biologie-écologie', couleur: '#556B2F', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'eppcs', nom: 'EPPCS', nomLong: 'EPPCS', couleur: '#FFB5A7', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'droit-economie', nom: 'Droit et économie', nomLong: 'droit et économie', couleur: '#2E86AB', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STMG', terminale: 'STMG' } },
  { slug: 'management', nom: 'Management', nomLong: 'management', couleur: '#E07A1F', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STMG', terminale: 'STMG, MSGN' } },
  { slug: 'sciences-de-gestion', nom: 'Sciences de gestion et numérique', nomLong: 'sciences de gestion et numérique', couleur: '#6A4C93', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'STMG' } },
  { slug: 'gestion-finance', nom: 'Gestion et finance', nomLong: 'gestion et finance', couleur: '#2E7D5B', active: true, voie: 'techno', niveaux: ['terminale'], sousTitres: { terminale: 'STMG' } },
  { slug: 'mercatique', nom: 'Mercatique', nomLong: 'mercatique', couleur: '#D1495B', active: true, voie: 'techno', niveaux: ['terminale'], sousTitres: { terminale: 'STMG' } },
  { slug: 'rh-communication', nom: 'Ressources humaines et communication', nomLong: 'ressources humaines et communication', couleur: '#1B998B', active: true, voie: 'techno', niveaux: ['terminale'], sousTitres: { terminale: 'STMG' } },
  { slug: 'systemes-information-gestion', nom: "Systèmes d'information de gestion", nomLong: "systèmes d'information de gestion", couleur: '#3D5A80', active: true, voie: 'techno', niveaux: ['terminale'], sousTitres: { terminale: 'STMG' } },
  { slug: 'biologie-physiopathologie-humaines', nom: 'Biologie et physiopathologie humaines', nomLong: 'biologie et physiopathologie humaines', couleur: '#C0392B', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'ST2S' } },
  { slug: 'physique-chimie-sante', nom: 'Physique-chimie pour la santé', nomLong: 'physique-chimie pour la santé', couleur: '#2B6CB0', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'ST2S' } },
  { slug: 'stss', nom: 'Sciences et techniques sanitaires et sociales', nomLong: 'sciences et techniques sanitaires et sociales', couleur: '#7B4B94', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'ST2S', terminale: 'ST2S' } },
  { slug: 'chimie-biologie-physiopathologie-humaines', nom: 'Chimie, biologie et physiopathologie humaines', nomLong: 'chimie, biologie et physiopathologie humaines', couleur: '#0F7B74', active: true, voie: 'techno', niveaux: ['terminale'], sousTitres: { terminale: 'ST2S' } },
  { slug: 'maths-techno', nom: 'Maths (voie technologique)', nomLong: 'mathématiques de la voie technologique', couleur: '#1F5FA8', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'toutes séries techno', terminale: 'toutes séries techno' } },
  { slug: 'physique-chimie-maths-sti2d', nom: 'Physique-chimie et maths (STI2D)', nomLong: 'physique-chimie et mathématiques de STI2D', couleur: '#C2410C', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STI2D', terminale: 'STI2D' } },
  { slug: 'ingenierie-sti2d', nom: 'Ingénierie (STI2D)', nomLong: 'ingénierie, innovation et développement durable de STI2D', couleur: '#0F766E', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STI2D', terminale: 'STI2D, 2I2D' } },
  { slug: 'physique-chimie-maths-stl', nom: 'Physique-chimie et maths (STL)', nomLong: 'physique-chimie et mathématiques de STL', couleur: '#6D28D9', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STL', terminale: 'STL' } },
  { slug: 'spcl', nom: 'Physique-chimie en laboratoire (SPCL)', nomLong: 'sciences physiques et chimiques en laboratoire', couleur: '#0F766E', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STL', terminale: 'STL' } },
  { slug: 'biochimie-biologie', nom: 'Biochimie-biologie (STL)', nomLong: 'biochimie-biologie de STL', couleur: '#15803D', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'STL' } },
  { slug: 'biotechnologies', nom: 'Biotechnologies (STL)', nomLong: 'biotechnologies de STL', couleur: '#9D174D', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STL', terminale: 'STL' } },
  { slug: 'physique-chimie-std2a', nom: 'Physique-chimie (STD2A)', nomLong: 'physique-chimie de STD2A', couleur: '#B45309', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'STD2A' } },
  { slug: 'design-std2a', nom: 'Design et métiers d\'art (STD2A)', nomLong: 'design et métiers d\'art de STD2A', couleur: '#BE185D', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STD2A', terminale: 'STD2A, analyse et méthodes en design' } },
  { slug: 'economie-gestion-hoteliere', nom: 'Économie et gestion hôtelière (STHR)', nomLong: 'économie et gestion hôtelière de STHR', couleur: '#7C2D12', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STHR', terminale: 'STHR' } },
  { slug: 'sciences-culinaires-et-services', nom: 'Sciences et technologies culinaires et des services (STHR)', nomLong: 'sciences et technologies culinaires et des services de STHR', couleur: '#2F5D50', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STHR', terminale: 'STHR' } },
  { slug: 'enseignement-scientifique-alimentation-environnement', nom: 'Enseignement scientifique alimentation-environnement (STHR)', nomLong: 'enseignement scientifique alimentation-environnement de STHR', couleur: '#155E75', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'STHR', terminale: 'STHR' } },
  { slug: 'economie-droit-spectacle-vivant', nom: 'Économie, droit et environnement du spectacle vivant (S2TMD)', nomLong: 'économie, droit et environnement du spectacle vivant de S2TMD', couleur: '#8B1E3F', active: true, voie: 'techno', niveaux: ['premiere'], sousTitres: { premiere: 'S2TMD' } },
  { slug: 'culture-sciences-choregraphiques', nom: 'Culture et sciences chorégraphiques (S2TMD)', nomLong: 'culture et sciences chorégraphiques de S2TMD', couleur: '#6D28D9', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'S2TMD', terminale: 'S2TMD' } },
  { slug: 'culture-sciences-musique', nom: 'Culture et sciences de la musique (S2TMD)', nomLong: 'culture et sciences de la musique de S2TMD', couleur: '#0E7490', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'S2TMD', terminale: 'S2TMD' } },
  { slug: 'culture-sciences-theatre', nom: 'Culture et sciences du théâtre (S2TMD)', nomLong: 'culture et sciences du théâtre de S2TMD', couleur: '#9F1239', active: true, voie: 'techno', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'S2TMD', terminale: 'S2TMD' } },
  { slug: 'pse', nom: 'Prévention santé environnement', nomLong: 'prévention santé environnement (PSE)', couleur: '#9A3412', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Bac pro', premiere: 'Bac pro', terminale: 'Bac pro' } },
  { slug: 'economie-droit', nom: 'Économie-droit (bac pro)', nomLong: 'économie-droit du bac pro', couleur: '#1D4ED8', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Bac pro tertiaire', premiere: 'Bac pro tertiaire', terminale: 'Bac pro tertiaire' } },
  { slug: 'economie-gestion', nom: 'Économie-gestion (bac pro)', nomLong: 'économie-gestion du bac pro', couleur: '#3F6212', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Bac pro industriel', premiere: 'Bac pro industriel', terminale: 'Bac pro industriel' } },
  { slug: 'francais-pro', nom: 'Français (bac pro)', nomLong: 'français du bac pro', couleur: '#831843', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Seconde professionnelle', premiere: 'Première professionnelle', terminale: 'Terminale professionnelle' } },
  { slug: 'histoire-geo-pro', nom: 'Histoire-géo (bac pro)', nomLong: 'histoire-géographie du bac pro', couleur: '#1E3A8A', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Seconde professionnelle', premiere: 'Première professionnelle', terminale: 'Terminale professionnelle' } },
  { slug: 'ressources-alimentation', nom: 'Ressources et alimentation (STAV)', nomLong: 'gestion des ressources et de l\'alimentation', couleur: '#3A5A40', active: true, voie: 'agricole', niveaux: ['premiere', 'terminale'], sousTitres: { premiere: 'Bac STAV, module S1', terminale: 'Bac STAV, module S1' } },
  { slug: 'maths-pro', nom: 'Maths (bac pro)', nomLong: 'mathématiques du bac pro', couleur: '#4338CA', active: true, voie: 'pro', niveaux: ['seconde', 'premiere', 'terminale'], sousTitres: { seconde: 'Seconde professionnelle', premiere: 'Première professionnelle', terminale: 'Terminale professionnelle' } },
  { slug: 'arts', nom: 'Arts plastiques', couleur: '#FF4FD8', active: true, specialite: true, niveaux: ['6e', '5e', '4e', '3e', 'premiere', 'terminale'] },
  { slug: 'musique', nom: 'Musique', couleur: '#3FA9F5', active: true, specialite: true, niveaux: ['6e', '5e', '4e', '3e', 'premiere', 'terminale'] },
  { slug: 'cinema', nom: 'Cinéma-audiovisuel', couleur: '#B39DFF', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'theatre', nom: 'Théâtre', couleur: '#8E1B3A', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'danse', nom: 'Danse', couleur: '#3DDC97', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'histoire-des-arts', nom: 'Histoire des arts', couleur: '#4B1D6B', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
  { slug: 'cirque', nom: 'Arts du cirque', couleur: '#C1E1FF', active: true, specialite: true, niveaux: ['premiere', 'terminale'] },
];

// Matières fermées pour l'instant : le contenu est écrit et reste dans le dépôt, mais le site ne le publie pas.
// Les élèves les réclament (« Je le veux », /api/reclamer) et on ouvre les plus demandées en premier.
// Pour ouvrir une matière : bouton « Mettre en ligne » dans /admin (onglet « Je le veux »), qui ajoute son id
// à src/data/ouvertures.json par un commit GitHub ; le site se reconstruit tout seul. On peut aussi la retirer d'ici.
export const VOIES_FERMEES = new Set<string>(['techno', 'pro', 'agricole']);
export const FERMEES = new Set<string>([
  'theatre', 'danse', 'cirque', 'cinema', 'histoire-des-arts', 'biologie-ecologie', 'eppcs', 'llca',
  'si', 'llcer', 'hlp', 'latin',
  'espagnol', 'allemand', 'technologie', 'arts', 'musique',
]);
// Options et niveaux fermés à l'intérieur des matières ouvertes : id réclamable -> nom et niveaux (matiere/niveau).
export const OPTIONS_FERMEES: Record<string, { nom: string; niveaux: string[] }> = {
  'maths-expertes': { nom: 'Maths expertes', niveaux: ['maths/maths-expertes'] },
  'maths-complementaires': { nom: 'Maths complémentaires', niveaux: ['maths/maths-complementaires'] },
  'ens-scientifique': { nom: 'Enseignement scientifique', niveaux: ['maths', 'physique', 'svt'].flatMap((m) => [`${m}/ens-scientifique-premiere`, `${m}/ens-scientifique-terminale`]) },
  snt: { nom: 'SNT', niveaux: ['nsi/seconde'] },
};
/** Ce qui a été ouvert depuis l'admin (matières ou options), malgré les listes ci-dessus. */
export const OUVERTES = new Set<string>(ouvertures.ouvertes);
const NIVEAUX_FERMES = new Set(Object.entries(OPTIONS_FERMEES).filter(([k]) => !OUVERTES.has(k)).flatMap(([, o]) => o.niveaux));
/** Un niveau fermé d'une matière ouverte (« maths/maths-expertes »). */
export const niveauFerme = (matiere: string, niveau: string) => NIVEAUX_FERMES.has(`${matiere}/${niveau}`);
/** Tout ce qui peut être fermé puis ouvert depuis l'admin, id -> nom (ouvert ou non). */
export const candidats = (): Record<string, string> => ({
  ...Object.fromEntries(MATIERES.filter((m) => (m.voie && VOIES_FERMEES.has(m.voie)) || FERMEES.has(m.slug)).map((m) => [m.slug, m.nom])),
  ...Object.fromEntries(Object.entries(OPTIONS_FERMEES).map(([k, o]) => [k, o.nom])),
});
/** Tout ce qu'un élève peut réclamer aujourd'hui (fermé), id -> nom. */
export const reclamables = (): Record<string, string> => Object.fromEntries(Object.entries(candidats()).filter(([k]) => !OUVERTES.has(k)));
for (const m of MATIERES) {
  if (((m.voie && VOIES_FERMEES.has(m.voie)) || FERMEES.has(m.slug)) && !OUVERTES.has(m.slug)) { m.ferme = true; m.active = false; }
}

export const matiere = (slug: string) => MATIERES.find((m) => m.slug === slug);

const NOMS_NIVEAUX: Record<string, string> = { '6e': 'la 6e', '5e': 'la 5e', '4e': 'la 4e', '3e': 'la 3e', seconde: 'la seconde', premiere: 'la première', terminale: 'la terminale' };
/** « de la 6e à la terminale », « en terminale », d'après les niveaux de la matière. */
export const etendueTexte = (slug: string) => {
  const ordre = Object.keys(NOMS_NIVEAUX);
  const n = (matiere(slug)?.niveaux ?? ordre).filter((x) => ordre.includes(x));
  if (n.length === 0) return '';
  if (n.length === 1) return `en ${NOMS_NIVEAUX[n[0]].slice(3)}`;
  return `de ${NOMS_NIVEAUX[n[0]]} à ${NOMS_NIVEAUX[n[n.length - 1]]}`;
};

export type Niveau = {
  slug: string;
  court: string; // « Tle »
  nom: string; // « Terminale »
  sousTitre?: string;
  cycle: 'Collège' | 'Lycée' | 'Options' | 'Ens. scientifique';
  examen?: 'bac' | 'brevet';
};

export const NIVEAUX: Niveau[] = [
  { slug: '6e', court: '6e', nom: '6e', cycle: 'Collège' },
  { slug: '5e', court: '5e', nom: '5e', cycle: 'Collège' },
  { slug: '4e', court: '4e', nom: '4e', cycle: 'Collège' },
  { slug: '3e', court: '3e', nom: '3e', cycle: 'Collège', examen: 'brevet' },
  { slug: 'seconde', court: '2de', nom: 'Seconde', cycle: 'Lycée' },
  { slug: 'premiere', court: '1re', nom: 'Première', sousTitre: 'spécialité', cycle: 'Lycée' },
  { slug: 'terminale', court: 'Tle', nom: 'Terminale', sousTitre: 'spécialité', cycle: 'Lycée', examen: 'bac' },
  { slug: 'premiere-tronc-commun', court: '1re TC', nom: 'Maths de 1re (tronc commun)', sousTitre: 'sans la spécialité', cycle: 'Options' },
  { slug: 'maths-complementaires', court: 'Compl.', nom: 'Maths complémentaires', sousTitre: 'option de terminale', cycle: 'Options' },
  { slug: 'maths-expertes', court: 'Expertes', nom: 'Maths expertes', sousTitre: 'option de terminale', cycle: 'Options' },
  { slug: 'oeuvres-bac', court: 'Œuvres', nom: 'Œuvres du bac 2027', sousTitre: 'une page par œuvre', cycle: 'Options', examen: 'bac' },
  { slug: 'ens-scientifique-premiere', court: 'ES 1re', nom: 'Enseignement scientifique 1re', sousTitre: 'partie maths', cycle: 'Ens. scientifique' },
  { slug: 'ens-scientifique-terminale', court: 'ES Tle', nom: 'Enseignement scientifique Tle', sousTitre: 'partie maths', cycle: 'Ens. scientifique' },
];

export const niveau = (slug: string) => NIVEAUX.find((n) => n.slug === slug);

/** Les niveaux d'une matière, avec ses sous-titres propres (6e : « sciences et technologie » en physique-chimie). */
export const niveauxDe = (slug: string): Niveau[] => {
  const m = matiere(slug);
  return NIVEAUX.filter((n) => (m?.niveaux ? m.niveaux.includes(n.slug) : n.slug !== 'oeuvres-bac') && !niveauFerme(slug, n.slug)).map((n) =>
    m?.sousTitres?.[n.slug] ? { ...n, sousTitre: m.sousTitres[n.slug] } : n,
  );
};
export const niveauDe = (matiereSlug: string, niveauSlug: string) => niveauxDe(matiereSlug).find((n) => n.slug === niveauSlug);
/** Le nom du site, le même pour toutes les matières : « Astrolab Cours ». */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const marque = (_slug?: string) => SITE.nom;
/** « maths », « physique-chimie ». */
export const nomDans = (slug: string) => { const m = matiere(slug); return m?.nomLong ?? m?.nom.toLowerCase() ?? 'maths'; };

/** La chaîne YouTube du site (une seule pour toutes les matières) et le lien qui propose l'abonnement. */
export const CHAINE = MATIERES.find((m) => m.youtube)?.youtube ?? '';
export const ABONNEMENT = CHAINE ? `${CHAINE}?sub_confirmation=1` : '';
