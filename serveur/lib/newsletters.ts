// Les textes des e-mails envoyés aux inscrits au planning.
//
//   - bienvenue : envoyé automatiquement quand l'inscrit clique sur le lien de confirmation ;
//   - ANNONCES  : nouvelle vidéo / nouveau chapitre ;
//   - PLANNINGS : le planning de la semaine, par niveau.
//
// Les annonces et les plannings ne partent JAMAIS tout seuls : dans /admin, onglet « E-mails »,
// on s'envoie d'abord un test, puis on clique « Envoyer aux inscrits ». Un même e-mail
// n'est jamais envoyé deux fois à la même personne.
//
// Règles d'écriture : tutoiement, phrases courtes, pas d'emoji, un seul bouton principal.
import { VIDEOS_BAC_BLANC } from '../../src/data/videos-bac-blanc';
import { C, esc, gabarit, p, titre, liste, etape, piege, bouton, lien, matieres, videos, surligne, lienDesinscription, type Affiche } from './emails';

export type Inscrit = { cle: string; email: string; prenom: string; niveau: string; age: string };
export type Email = { sujet: string; html: string };

const bonjour = (i: Inscrit) => p(i.prenom ? `Bonjour ${esc(i.prenom)},` : 'Bonjour,');
const parent = (i: Inscrit) => i.age === 'moins15';
const raison = 'Tu reçois cet e-mail parce que cette adresse est inscrite aux e-mails d’Astrolab Cours.';

/** Chapitres déjà en ligne, par niveau (à compléter à chaque nouveau chapitre). */
export const EN_LIGNE: Record<string, { titre: string; chemin: string }[]> = {
  terminale: [
    { titre: 'Maths (spécialité), avec les vidéos', chemin: '/maths/terminale/' },
    { titre: 'Physique-chimie', chemin: '/physique/terminale/' },
    { titre: 'SVT', chemin: '/svt/terminale/' },
    { titre: 'NSI', chemin: '/nsi/terminale/' },
    { titre: 'SES', chemin: '/ses/terminale/' },
    { titre: 'HGGSP', chemin: '/hggsp/terminale/' },
    { titre: 'Philosophie', chemin: '/philosophie/terminale/' },
    { titre: 'Histoire-géo', chemin: '/histoire/terminale/' },
    { titre: 'Anglais', chemin: '/anglais/terminale/' },
  ],
};

/** Vidéos de Tle spé maths, dans l'ordre du programme. `sortie` = heure de mise en ligne sur YouTube :
 *  avant cette heure, la vidéo n'apparaît dans aucun e-mail (les e-mails sont rendus au moment de l'envoi). */
const TLE_VIDEOS: { slug: string; titre: string; youtube: string; duree: string; sortie: string }[] = [
  { slug: 'suites-et-recurrence', titre: 'Raisonnement par récurrence', youtube: 'HrNc7dBiWTQ', duree: '7 min', sortie: '2026-11-22T17:00:00Z' },
  { slug: 'limites-de-suites', titre: 'Limites de suites', youtube: 'bEQsALZIYrY', duree: '10 min', sortie: '2026-11-22T17:00:00Z' },
  { slug: 'limites-de-fonctions', titre: 'Limites de fonctions', youtube: 'OcgItt1ebY8', duree: '10 min', sortie: '2026-11-28T17:00:00Z' },
  { slug: 'derivation-et-convexite', titre: 'Convexité et points d’inflexion', youtube: '-8mE5yO2Rt8', duree: '11 min', sortie: '2026-12-09T17:00:00Z' },
  { slug: 'logarithme-neperien', titre: 'Logarithme népérien', youtube: 'eZyGtUgfCpM', duree: '10 min', sortie: '2026-12-11T17:00:00Z' },
  { slug: 'fonctions-trigonometriques', titre: 'Fonctions trigonométriques', youtube: 'BmTTpJs6D8k', duree: '10 min', sortie: '2026-12-13T17:00:00Z' },
  { slug: 'primitives-et-equations-differentielles', titre: 'Primitives et équations différentielles', youtube: '6aOwH4_n4Fk', duree: '10 min', sortie: '2026-12-22T17:00:00Z' },
  { slug: 'integration', titre: 'Intégration', youtube: 'i6OViV4Bp1Q', duree: '9 min', sortie: '2026-12-14T17:00:00Z' },
  { slug: 'geometrie-dans-l-espace', titre: 'Géométrie dans l’espace', youtube: '9ILLMFpSLsM', duree: '10 min', sortie: '2026-12-15T17:00:00Z' },
  { slug: 'denombrement', titre: 'Dénombrement', youtube: 'Arz5j-SnKI4', duree: '9 min', sortie: '2026-12-17T17:00:00Z' },
  { slug: 'loi-binomiale', titre: 'Loi binomiale', youtube: '9-RqzKRFBOU', duree: '10 min', sortie: '2026-12-18T17:00:00Z' },
  { slug: 'loi-des-grands-nombres', titre: 'Loi des grands nombres', youtube: 'tB12Z2IOkLg', duree: '9 min', sortie: '2026-12-19T17:00:00Z' },
];
const sortie = (iso: string) => Date.now() >= new Date(iso).getTime();
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** En-tête d'une annonce : la miniature de la vidéo (public/mails/video-<slug>.jpg), cliquable. */
const afficheVideo = (slug: string, alt: string, href: string): Affiche => ({ image: `video-${slug}.jpg`, alt, fond: C.bleu, href });

const NOM_NIVEAU: Record<string, string> = { terminale: 'terminale', premiere: 'première', '3e': '3e' };

/* ---------- E-mail 2 : bienvenue (automatique, juste après la confirmation) ---------- */

export function bienvenue(origine: string, i: Inscrit): Email {
  const chapitres = EN_LIGNE[i.niveau] ?? [];
  const pourParent = parent(i)
    ? p(`Le planning arrivera à cette adresse : ${surligne('pense à le transmettre à ton enfant')}, ou mieux, faites le point ensemble une fois par semaine. Cinq minutes suffisent.`)
    : '';
  const commencer = chapitres.length
    ? titre('Pour commencer dès maintenant') +
      p(`Les cours de ${NOM_NIVEAU[i.niveau]} déjà en ligne, matière par matière. Chaque chapitre a le cours complet, des exercices corrigés, un QCM et une fiche à imprimer :`) +
      matieres(origine, chapitres) +
      p(`Une autre matière ou une série technologique ? ${lien(`${origine}/matieres/`, 'Toutes les matières sont ici')}.`)
    : titre('Pour commencer') +
      p(`Les chapitres de ton niveau arrivent au fur et à mesure, et on te prévient par e-mail. En attendant, tu peux demander en priorité le chapitre qui te pose le plus problème :`) +
      bouton('Demander un chapitre', `${origine}/demandes/`, false);

  const corps =
    bonjour(i) +
    p(`C'est confirmé : ton inscription aux e-mails d'Astrolab Cours est ${surligne('validée')}.`) +
    pourParent +
    titre('Ce que tu vas recevoir') +
    liste([
      `<b>Avant chaque grande échéance</b> (bac blanc, bac), un planning de révision : les chapitres à revoir, les vidéos à regarder, les exercices à faire, en séances courtes.`,
      `<b>Quand une vidéo sort</b>, un court e-mail avec le piège à éviter dans le chapitre.`,
    ]) +
    p(`Tout est gratuit, et ça le restera.`) +
    commencer +
    titre('Une astuce') +
    p(`Ajoute cette adresse à tes contacts. Sinon, le planning risque de finir dans les spams, et c'est le seul endroit où il ne sert à rien.`) +
    p(`À bientôt,<br>Astrolab Cours`);

  return {
    sujet: "C'est confirmé : bienvenue sur Astrolab Cours",
    html: gabarit({ preheader: 'Ce que tu vas recevoir, et par quoi commencer dès aujourd’hui.', affiche: { image: 'affiche-bienvenue.png', alt: 'Bienvenue.', fond: C.bleu }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
  };
}

/* ---------- Annonces et plannings : envoyés depuis l'admin ---------- */

export type Newsletter = {
  id: string; // ne jamais changer une fois envoyé (sert à ne pas renvoyer deux fois)
  type: 'annonce' | 'planning';
  nom: string; // ce qu'on voit dans l'admin
  niveaux: string[]; // qui le reçoit (niveau choisi à l'inscription)
  pret: boolean; // false = visible dans l'admin mais impossible à envoyer (ex. vidéo pas encore publiée)
  attente?: string; // ce qui manque quand pret = false
  rendu: (origine: string, i: Inscrit) => Email;
};

const LIMITES_VIDEO = 'https://www.youtube.com/watch?v=bEQsALZIYrY'; // lien YouTube de la vidéo « Limites de suites », publiée le 22/11

/** Tous les niveaux du formulaire d'inscription. */
const TOUS = ['terminale', 'premiere', '3e', 'autre'];
const NOUVEL_AN = '2026-12-31T23:00:00Z'; // minuit à Paris

export const NEWSLETTERS: Newsletter[] = [
  {
    id: 'annonce-terminale-limites-de-suites',
    type: 'annonce',
    nom: 'Nouvelle vidéo : Limites de suites (terminale)',
    niveaux: ['terminale', 'autre'],
    pret: !!LIMITES_VIDEO,
    attente: 'Il manque le lien YouTube de la vidéo (elle doit être publiée).',
    rendu: (origine, i) => {
      const chapitre = `${origine}/maths/terminale/limites-de-suites/`;
      const corps =
        bonjour(i) +
        p(`La vidéo sur les ${surligne('limites de suites')} est en ligne. Tu vas suivre une fourmi qui marche vers un drapeau : c'est exactement ce que veut dire «&nbsp;la suite tend vers ℓ&nbsp;». Une fois que tu as vu la fourmi, la définition ne s'oublie plus.`) +
        titre('En 10 minutes') +
        liste([
          'les limites à connaître par cœur ;',
          'comment lever une forme indéterminée, sans réciter de recette ;',
          'le théorème des gendarmes et la limite monotone ;',
          'un exercice type bac corrigé pas à pas.',
        ]) +
        bouton('Regarder la vidéo', LIMITES_VIDEO || chapitre) +
        piege('Le piège du chapitre', `«&nbsp;Croissante et majorée par 5&nbsp;» ne veut pas dire «&nbsp;tend vers 5&nbsp;». La suite converge, oui, mais vers une limite qui peut être plus petite que 5. <b>La barrière n'est pas le drapeau.</b>`) +
        p(`Sur le site, tu trouves aussi le cours, 8 exercices corrigés, un QCM de 10 questions et la fiche à imprimer.`) +
        bouton('Ouvrir le chapitre', chapitre, false) +
        p(`Bon visionnage,<br>Astrolab Cours`);
      return {
        sujet: 'Nouvelle vidéo : les limites de suites',
        html: gabarit({ preheader: 'Une fourmi, un drapeau, et les formes indéterminées deviennent claires.', affiche: afficheVideo('limites-de-suites', 'Nouvelle vidéo : limites de suites', LIMITES_VIDEO), corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  {
    id: 'planning-terminale-s1',
    type: 'planning',
    nom: 'Planning terminale, semaine 1 (suites)',
    niveaux: ['terminale'],
    pret: true,
    rendu: (origine, i) => {
      const ch = (slug: string, onglet = '') => `${origine}/maths/terminale/${slug}/${onglet}`;
      const corps =
        bonjour(i) +
        p(`Voici ton premier planning. Le principe : ${surligne('1&nbsp;h&nbsp;30 dans la semaine, en trois séances de 30 minutes')}, plutôt qu'un marathon la veille du contrôle. Cette semaine, on consolide les suites, la base de tout le début d'année.`) +
        titre('Ta semaine') +
        etape('1', 'Suites et récurrence (30 min)',
          `Regarde la ${lien(ch('suites-et-recurrence'), 'vidéo')} (6 min), puis relis la ${lien(ch('suites-et-recurrence', 'fiche/'), 'fiche')}. Objectif : savoir rédiger les trois étapes d'une récurrence sans regarder.`) +
        etape('2', 'Limites de suites (30 min)',
          `Regarde la ${lien(ch('limites-de-suites'), 'vidéo')} (10 min), puis fais les ${lien(ch('limites-de-suites', 'exercices/'), 'exercices 1 à 3')} : opérations et formes indéterminées.`) +
        etape('3', 'Le test (30 min)',
          `Fais le QCM ${lien(ch('suites-et-recurrence', 'qcm/'), 'Suites et récurrence')} et le QCM ${lien(ch('limites-de-suites', 'qcm/'), 'Limites de suites')}, puis l'${lien(ch('limites-de-suites', 'exercices/'), 'exercice 5')} (les gendarmes). Chaque question ratée, tu la notes dans la marge de ton cahier : c'est ta liste de la semaine prochaine.`) +
        piege('Le point méthode', `Une forme indéterminée n'est pas une réponse. Si tu écris «&nbsp;∞&nbsp;−&nbsp;∞&nbsp;», c'est le signal pour <b>factoriser par le terme le plus fort</b>, pas pour conclure.`) +
        p(`Bonne semaine,<br>Astrolab Cours`);
      return {
        sujet: 'Ton planning de la semaine : les suites',
        html: gabarit({ preheader: '3 séances de 30 minutes pour consolider les suites.', affiche: { image: 'affiche-planning-semaine.png', alt: 'Cette semaine, les suites.', fond: C.bleu }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  /* ---------- Décembre 2026 : relance des e-mails de terminale (nouveaux inscrits compris) ---------- */
  {
    id: 'terminale-par-ou-commencer',
    type: 'annonce',
    nom: 'Terminale : tout ce qui est en ligne, matière par matière',
    niveaux: ['terminale'],
    pret: true,
    rendu: (origine, i) => {
      const ch = (slug: string, onglet = '') => `${origine}/maths/terminale/${slug}/${onglet}`;
      const dispo = TLE_VIDEOS.filter((v) => sortie(v.sortie));
      const corps =
        bonjour(i) +
        p(`Tous les cours de terminale sont sur le site : ${surligne('chaque spécialité, la philo et le tronc commun')}. Pour chaque chapitre, le cours complet, des exercices corrigés, un QCM et une fiche à imprimer. Voici comment t'en servir sans te noyer.`) +
        titre('Tes matières') +
        matieres(origine, EN_LIGNE.terminale) +
        p(`Tu es en voie technologique (STMG, STI2D, ST2S…) ou tu as une autre spécialité ? ${lien(`${origine}/matieres/`, 'Toutes les matières sont ici')}.`) +
        titre('La règle, dans toutes les matières') +
        p(`Le QCM du chapitre d'abord. Moins de 7 sur 10 : tu reprends le cours, la fiche et les exercices. Sinon, tu passes au chapitre suivant.`) +
        titre('Tu fais spé maths ? Les vidéos') +
        p(`En maths, ${dispo.length} chapitres ont déjà leur vidéo d'une dizaine de minutes, dans l'ordre du programme :`) +
        videos(origine, dispo.map((v) => ({ slug: v.slug, titre: v.titre, href: yt(v.youtube), duree: v.duree, qcm: ch(v.slug, 'qcm/') }))) +
        titre('Un bac blanc en janvier ?') +
        p(`La page spéciale te donne le planning semaine par semaine et, pour chaque spécialité et la philo, les chapitres à revoir en premier.`) +
        bouton('Spécial bac blanc', `${origine}/bac-blanc/`) +
        piege('Le piège de la révision', `Relire son cours, ce n'est pas encore réviser. Ce qui fait rester un chapitre, c'est <b>se tromper au QCM puis comprendre pourquoi</b>. Le QCM d'abord, même si tu as l'impression de ne rien savoir.`) +
        titre('Une question pour toi') +
        p(`Quelles sont tes deux spécialités ? Réponds simplement à cet e-mail : ça nous aide à choisir les prochaines vidéos.`) +
        p(`Bon courage,<br>Astrolab Cours`);
      return {
        sujet: 'Terminale : tout ce qui est en ligne pour toi, matière par matière',
        html: gabarit({ preheader: 'Les cours de chaque spécialité, la règle pour savoir quoi revoir, et les vidéos de maths.', affiche: { image: 'affiche-terminale.png', alt: 'Toute la terminale, au même endroit.', fond: C.rose, clair: true }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  {
    id: 'planning-terminale-vacances-noel-2026',
    type: 'planning',
    nom: 'Planning terminale : vacances de Noël, objectif bac blanc (toutes spécialités)',
    niveaux: ['terminale'],
    pret: true,
    rendu: (origine, i) => {
      const ch = (slug: string, onglet = '') => `${origine}/maths/terminale/${slug}/${onglet}`;
      const bb = VIDEOS_BAC_BLANC.filter((v) => v.numero > 1 && sortie(v.sortie)).sort((a, b) => a.numero - b.numero);
      const corrections = bb.length
        ? ` En spé maths, pour voir une correction complète pas à pas : ${bb.map((v) => lien(yt(v.youtube), `bac blanc ${String(v.numero).padStart(2, '0')}, ${v.titre.toLowerCase()}`)).join(' ; ')}.`
        : '';
      const corps =
        bonjour(i) +
        p(`Le bac blanc de janvier tombe juste après les vacances. Pas besoin d'y passer tes vacances : ${surligne('six séances d’une heure en deux semaines')} suffisent pour arriver prêt dans tes deux spécialités. Le reste du temps, repose-toi, ça compte aussi.`) +
        titre('Semaine 1 (21 au 27 décembre) : faire le point') +
        etape('1', 'Le diagnostic (1 h)',
          `Sur ${lien(`${origine}/bac-blanc/#terminale`, 'la page Spécial bac blanc')}, prends la liste des chapitres qui tombent dans chacune de tes spécialités et fais leurs QCM. Note ton score. Sous 7 sur 10, le chapitre est prioritaire. En spé maths, commence par ${lien(ch('suites-et-recurrence', 'qcm/'), 'suites')}, ${lien(ch('limites-de-fonctions', 'qcm/'), 'limites de fonctions')}, ${lien(ch('derivation-et-convexite', 'qcm/'), 'convexité')} et ${lien(ch('logarithme-neperien', 'qcm/'), 'logarithme')}.`) +
        etape('2', 'Reprendre le chapitre le plus raté (1 h)',
          `Son cours, puis sa fiche, puis les exercices 1 à 3 (en maths, commence par la vidéo). Refais le QCM à la fin : tu dois gagner au moins deux points.`) +
        etape('3', 'Le chapitre le plus raté de ton autre spécialité (1 h)', `Même méthode.`) +
        titre('Semaine 2 (28 décembre au 3 janvier) : un vrai sujet') +
        etape('4', 'La méthode (1 h)',
          `Pour chacune de tes épreuves, lis sur ${lien(`${origine}/bac-blanc/#terminale`, 'la page Spécial bac blanc')} ce qui tombe et l'erreur à éviter. En spé maths, regarde aussi ${lien(yt('axCOnMdEj2w'), 'Bac blanc 01 : la méthode pour gagner des points')} et ${lien(`${origine}/10-erreurs/`, 'la fiche des 10 erreurs')}.`) +
        etape('5', 'Un exercice de bac en conditions réelles (1 h)',
          `Choisis dans les annales de ta spécialité (${lien(`${origine}/maths/annales/`, 'maths')}, ${lien(`${origine}/physique/annales/`, 'physique-chimie')}, ${lien(`${origine}/svt/annales/`, 'SVT')}…) un exercice sur un de tes chapitres prioritaires. Chrono, sans le cours, téléphone dans une autre pièce.`) +
        etape('6', 'La correction (1 h)',
          `Corrige-toi avec le corrigé et note chaque erreur dans la marge de ton cahier. C'est ta liste pour la semaine du bac blanc.${corrections}`) +
        piege('Le point méthode', `Une démarche bien rédigée rapporte des points, même quand le résultat final est faux. Si tu bloques à la fin d'une question, <b>écris ce que tu sais faire</b> et passe à la suivante.`) +
        p(`Et la philo ? La page Spécial bac blanc te dit quoi revoir, avec la méthode de la dissertation et de l'explication de texte. Ton bac blanc est plus tard ? Garde ce plan et décale-le.`) +
        p(`Bonnes vacances,<br>Astrolab Cours`);
      return {
        sujet: 'Vacances de Noël : ton plan pour le bac blanc, en six séances',
        html: gabarit({ preheader: 'Une heure par séance, trois par semaine. Le reste du temps, repos.', affiche: { image: 'affiche-planning-noel.png', alt: 'Six séances pour ton bac blanc.', fond: C.bleu }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  {
    id: 'annonce-terminale-primitives',
    type: 'annonce',
    nom: 'Nouvelle vidéo : Primitives et équations différentielles (terminale)',
    niveaux: ['terminale', 'autre'],
    get pret() { return sortie('2026-12-22T17:00:00Z'); },
    attente: 'La vidéo sort sur YouTube le mardi 22 décembre à 18 h : l’e-mail pourra partir à partir de là.',
    rendu: (origine, i) => {
      const chapitre = `${origine}/maths/terminale/primitives-et-equations-differentielles/`;
      const corps =
        bonjour(i) +
        p(`La vidéo sur les ${surligne('primitives et équations différentielles')} est en ligne. L'idée de départ : un compteur de vitesse. Connaître la vitesse ne suffit pas pour savoir où tu es, il faut aussi savoir d'où tu pars. C'est tout le chapitre, et c'est d'où vient le fameux + C.`) +
        titre('En 10 minutes') +
        liste([
          'le tableau des primitives et les formes composées ;',
          'résoudre y’ = ay et y’ = ay + b avec une condition initiale ;',
          'un exercice type bac : un café à 80 °C dans une pièce à 20 °C, quand passe-t-il sous 40 °C ?',
          'les pièges classiques, et un exercice à faire toi-même avec sa correction.',
        ]) +
        bouton('Regarder la vidéo', yt('6aOwH4_n4Fk')) +
        piege('Le piège du chapitre', `Une primitive de e<sup>3x</sup>, ce n'est pas e<sup>3x</sup>. Dérive pour vérifier : tu obtiens 3e<sup>3x</sup>, trois fois trop. La bonne réponse est <b>(1/3) e<sup>3x</sup></b>. Le réflexe qui sauve : toujours dériver ta primitive avant de passer à la suite.`) +
        p(`Sur le site, tu trouves aussi le cours, les exercices corrigés, le QCM et la fiche à imprimer.`) +
        bouton('Ouvrir le chapitre', chapitre, false) +
        p(`Bon visionnage,<br>Astrolab Cours`);
      return {
        sujet: 'Nouvelle vidéo : primitives et équations différentielles',
        html: gabarit({ preheader: 'Un compteur de vitesse, un café qui refroidit, et le + C ne s’oublie plus.', affiche: afficheVideo('primitives-et-equations-differentielles', 'Nouvelle vidéo : primitives et équations différentielles', yt('6aOwH4_n4Fk')), corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  /* ---------- Vœux, pour tous les niveaux ---------- */
  {
    id: 'voeux-fetes-2026',
    type: 'annonce',
    nom: 'Vœux : belles fêtes de fin d’année (tous les niveaux)',
    niveaux: TOUS,
    get pret() { return !sortie(NOUVEL_AN); },
    attente: 'La nouvelle année a commencé : envoie plutôt « Bonne année 2027 ».',
    rendu: (origine, i) => {
      const corps =
        bonjour(i) +
        p(`L'année se termine, et on voulait te dire ${surligne('merci')}. Merci de nous lire, de regarder les vidéos et de nous faire confiance pour ${parent(i) ? 'accompagner ton enfant' : 'tes révisions'}.`) +
        p(parent(i)
          ? `Pas de devoirs dans cet e-mail. D'ici la rentrée, laisse ton enfant souffler : dormir, voir ses amis, ne penser à rien. Le repos aide aussi à retenir.`
          : `Pas de devoirs dans cet e-mail. Dors, vois tes amis, ferme tes cahiers quelques jours. Le repos aide aussi à retenir.`) +
        p(`Les cours, eux, ne bougent pas : ils t'attendent sur le site, gratuits, pour le jour où tu en auras besoin.`) +
        p(`Passe de belles fêtes, et à l'année prochaine,<br>Astrolab Cours`);
      return {
        sujet: 'Belles fêtes de fin d’année',
        html: gabarit({ preheader: 'Un merci, et pas de devoirs.', affiche: { image: 'affiche-fetes.png', alt: 'Belles fêtes de fin d’année.', fond: C.encre }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
  {
    id: 'voeux-bonne-annee-2027',
    type: 'annonce',
    nom: 'Vœux : bonne année 2027 (tous les niveaux)',
    niveaux: TOUS,
    get pret() { return sortie(NOUVEL_AN); },
    attente: 'À envoyer à partir du 1er janvier.',
    rendu: (origine, i) => {
      const examen = ({ terminale: 'le bac', premiere: 'les épreuves anticipées du bac', '3e': 'le brevet' } as Record<string, string>)[i.niveau];
      const corps =
        bonjour(i) +
        p(`Astrolab Cours te souhaite une ${surligne('très belle année 2027')} : la santé, de bons moments${examen ? `, et ${examen} ${parent(i) ? 'réussi pour ton enfant' : 'dans la poche'}` : ''}.`) +
        titre('Une résolution facile à tenir') +
        p(parent(i)
          ? `Un QCM par semaine, pas plus. Dix questions sur un chapitre vu en classe : ton enfant voit tout de suite ce qui est acquis et ce qu'il faut revoir.`
          : `Un QCM par semaine, pas plus. Dix questions sur un chapitre vu en classe : tu vois tout de suite ce que tu sais et ce qu'il faut revoir.`) +
        bouton('Choisir une matière', `${origine}/matieres/`) +
        p(`Rien ne presse : la résolution peut commencer à la rentrée.`) +
        p(`Bonne année,<br>Astrolab Cours`);
      return {
        sujet: 'Bonne année 2027',
        html: gabarit({ preheader: 'Nos vœux, et une résolution facile à tenir.', affiche: { image: 'affiche-bonne-annee.png', alt: 'Bonne année 2027', fond: C.jaune, clair: true }, corps, origine, desinscription: lienDesinscription(origine, i.cle), raison }),
      };
    },
  },
];

export const newsletter = (id: string) => NEWSLETTERS.find((n) => n.id === id);
