// Fiche « Les 10 erreurs qui coûtent des points en spé maths » (vidéo hors-série de la chaîne).
// Page : src/pages/10-erreurs.astro, PDF : public/pdf/10-erreurs-spe-maths.pdf (scripts/pdf-10-erreurs.mjs).
// Le texte entre $…$ est rendu par KaTeX.

export type Erreur = {
  titre: string;
  faux: string; // ce qu'on écrit à tort
  pourquoi: string;
  reflexe: string; // le bon réflexe
  chapitre: { slug: string; nom: string }; // chapitre à revoir (Terminale, sinon « niveau/slug »)
  exercice: { enonce: string; corrige: string[] };
};

export const ERREURS: Erreur[] = [
  {
    titre: "L'infini moins l'infini",
    faux: '$+\\infty - (+\\infty) = 0$',
    pourquoi: "C'est une forme indéterminée. $n^2 - n$ tend vers $+\\infty$ alors que $n - n$ vaut $0$ : deux « $\\infty - \\infty$ », deux résultats différents.",
    reflexe: 'Factoriser par le terme le plus fort, puis conclure.',
    chapitre: { slug: 'limites-de-suites', nom: 'Limites de suites' },
    exercice: {
      enonce: 'Déterminer la limite de $u_n = n^2 - 3n + 1$.',
      corrige: [
        'Forme indéterminée $\\infty - \\infty$ : on factorise par $n^2$.',
        '$u_n = n^2\\left(1 - \\dfrac{3}{n} + \\dfrac{1}{n^2}\\right)$, et la parenthèse tend vers $1$.',
        'Donc $\\lim u_n = +\\infty$.',
      ],
    },
  },
  {
    titre: "La récurrence sans initialisation",
    faux: "Faire l'hérédité, puis conclure.",
    pourquoi: "Des dominos qui se font tomber l'un l'autre ne tombent pas si personne ne pousse le premier. Et une hérédité qui n'utilise pas l'hypothèse de récurrence cache une erreur.",
    reflexe: 'Trois étapes, toujours : initialisation, hérédité, conclusion.',
    chapitre: { slug: 'suites-et-recurrence', nom: 'Suites et récurrence' },
    exercice: {
      enonce: 'On pose $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. Montrer que $u_n = 2^{n+1} - 1$ pour tout $n \\in \\mathbb{N}$.',
      corrige: [
        'Initialisation : $u_0 = 1$ et $2^{1} - 1 = 1$. La propriété est vraie au rang $0$.',
        'Hérédité : on suppose $u_k = 2^{k+1} - 1$. Alors $u_{k+1} = 2(2^{k+1} - 1) + 1 = 2^{k+2} - 1$.',
        'Conclusion : la propriété est vraie au rang $0$ et héréditaire, donc vraie pour tout $n$.',
      ],
    },
  },
  {
    titre: 'Majorée par 3, donc limite 3',
    faux: 'Croissante et majorée par $3$, donc $\\lim u_n = 3$.',
    pourquoi: 'Croissante et majorée, la suite converge. Mais $3$ est seulement une barrière : la limite peut être plus petite.',
    reflexe: 'Écrire « elle converge vers une limite $\\ell \\le 3$ », puis trouver $\\ell$ autrement, souvent avec $\\ell = f(\\ell)$.',
    chapitre: { slug: 'limites-de-suites', nom: 'Limites de suites' },
    exercice: {
      enonce: 'On pose $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 2}$. On admet que $(u_n)$ est croissante et majorée par $3$. Déterminer sa limite.',
      corrige: [
        "Croissante et majorée, $(u_n)$ converge vers une limite $\\ell$ avec $0 \\le \\ell \\le 3$.",
        "La fonction $x \\mapsto \\sqrt{x + 2}$ est continue, donc $\\ell = \\sqrt{\\ell + 2}$, d'où $\\ell^2 = \\ell + 2$.",
        "$\\ell^2 - \\ell - 2 = 0$ donne $\\ell = 2$ ou $\\ell = -1$. Comme $\\ell \\ge 0$, la limite est $2$, pas $3$.",
      ],
    },
  },
  {
    titre: "Le ln d'une somme",
    faux: '$\\ln(a + b) = \\ln a + \\ln b$',
    pourquoi: 'La règle vaut pour un produit. Avec $a = b = 1$ : $\\ln 2 \\ne 0$.',
    reflexe: '$\\ln(ab) = \\ln a + \\ln b$ : le logarithme change les produits en sommes.',
    chapitre: { slug: 'logarithme-neperien', nom: 'Logarithme népérien' },
    exercice: {
      enonce: 'Simplifier $A = \\ln 6 - \\ln 2 - \\ln 3$.',
      corrige: [
        '$A = \\ln\\left(\\dfrac{6}{2 \\times 3}\\right)$.',
        '$A = \\ln 1 = 0$.',
      ],
    },
  },
  {
    titre: "L'exponentielle d'une somme",
    faux: '$e^{a + b} = e^a + e^b$',
    pourquoi: "C'est l'erreur 4 en miroir. Avec $a = b = 0$ : $e^0 = 1$, mais $e^0 + e^0 = 2$.",
    reflexe: "$e^{a + b} = e^a \\times e^b$ : l'exponentielle change les sommes en produits.",
    chapitre: { slug: 'premiere/fonction-exponentielle', nom: 'Fonction exponentielle (1re)' },
    exercice: {
      enonce: 'Simplifier $B = \\dfrac{e^{x + 2}}{e^{x}}$.',
      corrige: [
        '$e^{x + 2} = e^{x} \\times e^{2}$.',
        'Donc $B = e^{2}$, pour tout réel $x$.',
      ],
    },
  },
  {
    titre: "La dérivée d'un produit",
    faux: "$(uv)' = u'v'$",
    pourquoi: "Avec $f(x) = x e^x$, on obtiendrait $1 \\times e^x$ : c'est faux.",
    reflexe: "$(uv)' = u'v + uv'$.",
    chapitre: { slug: 'derivation-et-convexite', nom: 'Dérivation et convexité' },
    exercice: {
      enonce: 'Dériver $f(x) = x^2 e^{x}$.',
      corrige: [
        "$u = x^2$, $u' = 2x$ ; $v = e^x$, $v' = e^x$.",
        "$f'(x) = 2x e^{x} + x^2 e^{x} = x(x + 2)e^{x}$.",
      ],
    },
  },
  {
    titre: "Le u' oublié",
    faux: "$(e^{u})' = e^{u}$",
    pourquoi: "Il manque la dérivée de ce qu'il y a dedans.",
    reflexe: "$(e^{u})' = u'e^{u}$ et $(\\ln u)' = \\dfrac{u'}{u}$.",
    chapitre: { slug: 'derivation-et-convexite', nom: 'Dérivation et convexité' },
    exercice: {
      enonce: 'Dériver $g(x) = e^{-2x + 1}$ et $h(x) = \\ln(x^2 + 1)$.',
      corrige: [
        "$g'(x) = -2e^{-2x + 1}$.",
        "$h'(x) = \\dfrac{2x}{x^2 + 1}$.",
      ],
    },
  },
  {
    titre: 'Les croissances comparées à l’envers',
    faux: '$x^3$ l’emporte sur $e^x$ en $+\\infty$.',
    pourquoi: "Au début, $x^3$ est plus grand. Mais en $+\\infty$, l'exponentielle gagne toujours.",
    reflexe: '$\\lim\\limits_{x \\to +\\infty} \\dfrac{e^x}{x^3} = +\\infty$ et $\\lim\\limits_{x \\to +\\infty} \\dfrac{x^3}{e^x} = 0$.',
    chapitre: { slug: 'limites-de-fonctions', nom: 'Limites de fonctions' },
    exercice: {
      enonce: 'Déterminer la limite en $+\\infty$ de $f(x) = e^{x} - x^3$.',
      corrige: [
        'Forme indéterminée : on factorise par $e^x$, le terme le plus fort.',
        '$f(x) = e^{x}\\left(1 - \\dfrac{x^3}{e^{x}}\\right)$, et $\\dfrac{x^3}{e^x} \\to 0$ par croissances comparées.',
        'Donc $\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$.',
      ],
    },
  },
  {
    titre: 'Le TVI incomplet',
    faux: '« $f(0) < 0 < f(1)$, donc $f(x) = 0$ a une unique solution. »',
    pourquoi: "Sans continuité, rien ne garantit une solution. Continue seulement, il y en a au moins une, peut-être plusieurs.",
    reflexe: 'Continue et strictement monotone sur l’intervalle : une seule solution.',
    chapitre: { slug: 'continuite', nom: 'Continuité' },
    exercice: {
      enonce: "Montrer que $x^3 + x - 1 = 0$ a une unique solution $\\alpha$ dans $[0 ; 1]$.",
      corrige: [
        "$f(x) = x^3 + x - 1$ est continue sur $[0 ; 1]$ (polynôme).",
        "$f'(x) = 3x^2 + 1 > 0$ : $f$ est strictement croissante sur $[0 ; 1]$.",
        "$f(0) = -1 < 0$ et $f(1) = 1 > 0$. D'après le corollaire du TVI, l'équation a une unique solution $\\alpha$ dans $[0 ; 1]$.",
      ],
    },
  },
  {
    titre: '« Au moins un » succès',
    faux: '$P(X \\ge 1) = 1 - P(X = 1)$',
    pourquoi: "Le contraire de « au moins un succès », c'est « aucun succès ».",
    reflexe: '$P(X \\ge 1) = 1 - P(X = 0)$.',
    chapitre: { slug: 'loi-binomiale', nom: 'Loi binomiale' },
    exercice: {
      enonce: '$X$ suit la loi binomiale $\\mathcal{B}(5 ; 0{,}2)$. Calculer $P(X \\ge 1)$.',
      corrige: [
        '$P(X = 0) = 0{,}8^5 = 0{,}32768$.',
        '$P(X \\ge 1) = 1 - 0{,}32768 = 0{,}67232 \\approx 0{,}672$.',
      ],
    },
  },
];
