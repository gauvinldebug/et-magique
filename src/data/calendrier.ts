// Le calendrier des révisions : une case par jour du 1er au 24 décembre.
// Chaque case contient un piège classique, expliqué en quelques lignes, et un lien vers le chapitre.
// Après le 24 décembre, la page garde une « case du jour » qui reprend ces pièges dans l'ordre.
// Texte en Markdown + LaTeX (mêmes règles que les QCM). `lien` : matiere/niveau/chapitre.
export type Piege = { matiere: string; niveau: string; titre: string; texte: string; lien: string };

export const PIEGES: Piege[] = [
  {
    matiere: 'Maths', niveau: '5e', lien: 'maths/5e/priorites-operatoires',
    titre: '2 + 3 × 4 ne fait pas 20',
    texte: `On ne calcule pas de gauche à droite : la multiplication passe avant l'addition.

$2 + 3 \\times 4 = 2 + 12 = 14$.

Pour obtenir 20, il faut des parenthèses : $(2 + 3) \\times 4 = 20$. Ta calculatrice le sait, c'est pour ça qu'elle répond 14.`,
  },
  {
    matiere: 'Français', niveau: '5e', lien: 'francais/5e/accord-du-participe-passe',
    titre: 'Les pommes que j\'ai mangées',
    texte: `Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet. Il s'accorde avec le COD, mais seulement si ce COD est placé avant le verbe.

« J'ai mangé les pommes » : le COD vient après, pas d'accord.

« Les pommes que j'ai mangées » : le COD (que, mis pour les pommes) vient avant, donc accord au féminin pluriel.`,
  },
  {
    matiere: 'Anglais', niveau: '6e', lien: 'anglais/6e/present-simple',
    titre: 'Does he plays ? Non.',
    texte: `Au présent simple, on ajoute un -s à la 3e personne du singulier : *he plays*, *she watches*.

Mais dès que l'auxiliaire *does* apparaît (question ou négation), c'est lui qui porte le -s. Le verbe revient à la base verbale.

*Does he play?* et *He doesn't play.* Jamais deux -s dans la même phrase.`,
  },
  {
    matiere: 'Physique', niveau: '3e', lien: 'physique/3e/gravitation-et-poids',
    titre: 'Sur la Lune, tu ne perds pas de masse',
    texte: `La masse, c'est la quantité de matière. Elle se mesure en kilogrammes et elle est la même partout.

Le poids, c'est la force avec laquelle un astre t'attire. Il se mesure en newtons : $P = m \\times g$.

Sur la Lune, $g$ est environ six fois plus petit que sur Terre. Ton poids est donc six fois plus faible, mais ta masse n'a pas bougé.`,
  },
  {
    matiere: 'Maths', niveau: '3e', lien: 'maths/3e/developper-et-factoriser',
    titre: '(a + b)² n\'est pas a² + b²',
    texte: `Élever au carré, c'est multiplier par soi-même : $(a+b)^2 = (a+b)(a+b)$.

En développant, on obtient quatre produits, dont deux fois $ab$ :

$(a+b)^2 = a^2 + 2ab + b^2$.

Vérifie avec des nombres : $(3+4)^2 = 49$, alors que $3^2 + 4^2 = 25$. Il manque bien $2 \\times 3 \\times 4 = 24$.`,
  },
  {
    matiere: 'Histoire', niveau: '4e', lien: 'histoire/4e/revolution-francaise',
    titre: 'Le 14 juillet ne fête pas que la Bastille',
    texte: `Le 14 juillet 1789, les Parisiens prennent la Bastille, une prison qui symbolise le pouvoir du roi.

Un an plus tard, le 14 juillet 1790, la fête de la Fédération célèbre l'unité de la nation autour de la Révolution.

En 1880, quand la République choisit le 14 juillet comme fête nationale, elle ne précise pas laquelle des deux dates elle fête. Les deux comptent.`,
  },
  {
    matiere: 'SVT', niveau: '3e', lien: 'svt/3e/immunite-et-vaccination',
    titre: 'Un antibiotique contre la grippe ? Inutile.',
    texte: `Les antibiotiques détruisent les bactéries ou les empêchent de se multiplier.

La grippe, le rhume ou le Covid sont causés par des virus. Les antibiotiques n'ont aucun effet sur eux.

En prendre sans raison aide surtout les bactéries à devenir résistantes. D'où le slogan : « Les antibiotiques, c'est pas automatique. »`,
  },
  {
    matiere: 'Français', niveau: '3e', lien: 'francais/3e/homophones-grammaticaux',
    titre: 'a ou à : le test qui marche à tous les coups',
    texte: `Remplace le mot par *avait*.

Si la phrase garde son sens, c'est le verbe avoir : « Il **a** froid » devient « Il avait froid ». Pas d'accent.

Si la phrase ne veut plus rien dire, c'est la préposition : « Il va **à** Paris » devient « Il va avait Paris ». Accent grave.`,
  },
  {
    matiere: 'Maths', niveau: '2de', lien: 'maths/seconde/proportions-et-evolutions',
    titre: '+20 % puis −20 % : tu ne reviens pas au départ',
    texte: `Un article à 100 € augmente de 20 % : il passe à $100 \\times 1{,}2 = 120$ €.

Puis il baisse de 20 %. Mais 20 % de 120, ce n'est plus 20 € : $120 \\times 0{,}8 = 96$ €.

Les pourcentages se multiplient, ils ne s'additionnent pas : $1{,}2 \\times 0{,}8 = 0{,}96$, soit une baisse globale de 4 %.`,
  },
  {
    matiere: 'Physique', niveau: '4e', lien: 'physique/4e/le-son',
    titre: 'Dans l\'espace, personne ne t\'entend',
    texte: `Le son est une vibration qui se transmet de proche en proche dans un milieu matériel : l'air, l'eau, un mur.

Dans le vide, il n'y a rien pour transmettre cette vibration. Le son ne se propage pas.

La lumière, elle, n'a besoin d'aucun milieu. C'est pour ça qu'on voit le Soleil sans l'entendre.`,
  },
  {
    matiere: 'Anglais', niveau: '2de', lien: 'anglais/seconde/present-perfect-ou-preterit',
    titre: 'I have seen him yesterday : faux',
    texte: `Dès qu'un moment passé et terminé est précisé (*yesterday*, *last week*, *in 2010*, *ago*), on utilise le prétérit.

*I saw him yesterday.*

Le present perfect sert quand le moment n'est pas donné ou que l'action a un lien avec le présent : *I have already seen this film.*`,
  },
  {
    matiere: 'Maths', niveau: '4e', lien: 'maths/4e/theoreme-de-pythagore',
    titre: 'Pythagore ne marche pas sur n\'importe quel triangle',
    texte: `Le théorème de Pythagore ne s'applique qu'à un triangle rectangle.

Et l'égalité commence toujours par l'hypoténuse, le côté opposé à l'angle droit, qui est aussi le plus long :

$BC^2 = AB^2 + AC^2$ si le triangle est rectangle en $A$.

Si tu mets l'hypoténuse du mauvais côté, ton calcul donne une longueur plus grande que le plus grand côté. Signe que quelque chose cloche.`,
  },
  {
    matiere: 'Histoire', niveau: '3e', lien: 'histoire/3e/guerre-froide',
    titre: 'Une guerre froide, mais pas sans morts',
    texte: `On parle de guerre froide (1947-1991) parce que les États-Unis et l'URSS ne se sont jamais affrontés directement.

Ils avaient tous deux l'arme nucléaire : une guerre ouverte aurait pu tout détruire.

Mais leur rivalité a provoqué de vraies guerres ailleurs, où chaque camp soutenait un côté : en Corée (1950-1953), au Vietnam, en Afghanistan.`,
  },
  {
    matiere: 'Français', niveau: '3e', lien: 'francais/3e/figures-de-style',
    titre: 'Comparaison ou métaphore ? Cherche le « comme »',
    texte: `La comparaison rapproche deux éléments avec un outil : *comme*, *tel*, *pareil à*, *ressembler à*. « Ses yeux brillent comme des étoiles. »

La métaphore fait le même rapprochement, mais sans outil. « Ses yeux sont des étoiles. »

Pas d'outil de comparaison dans la phrase ? Ce n'est pas une comparaison.`,
  },
  {
    matiere: 'Maths', niveau: '1re', lien: 'maths/premiere/derivation',
    titre: 'La dérivée d\'un produit n\'est pas le produit des dérivées',
    texte: `On a envie d'écrire $(uv)' = u'v'$. C'est faux.

La bonne formule : $(uv)' = u'v + uv'$.

Exemple avec $f(x) = x \\times x = x^2$. On sait que $f'(x) = 2x$. La fausse formule donnerait $1 \\times 1 = 1$. La bonne donne $1 \\times x + x \\times 1 = 2x$.`,
  },
  {
    matiere: 'SVT', niveau: '1re', lien: 'svt/premiere/expression-du-genome',
    titre: 'Un neurone et une cellule de peau ont le même ADN',
    texte: `Presque toutes les cellules de ton corps contiennent le même ADN, celui de la cellule-œuf dont tu viens.

Ce qui les rend différentes, ce n'est pas leurs gènes, c'est ceux qu'elles utilisent. Une cellule du pancréas exprime le gène de l'insuline, un neurone non.

On parle d'expression des gènes : même livre de recettes, pages différentes.`,
  },
  {
    matiere: 'Physique', niveau: '5e', lien: 'physique/5e/masse-et-volume',
    titre: '1 litre, c\'est 1 dm³, pas 1 m³',
    texte: `Le litre est une unité de volume pratique : $1 \\text{ L} = 1 \\text{ dm}^3$, un cube de 10 cm de côté.

Un mètre cube, c'est mille fois plus : $1 \\text{ m}^3 = 1\\,000 \\text{ L}$.

Et à l'autre bout : $1 \\text{ mL} = 1 \\text{ cm}^3$. Une seringue de 5 mL contient donc 5 cm³.`,
  },
  {
    matiere: 'Français', niveau: '4e', lien: 'francais/4e/subjonctif-et-conditionnel',
    titre: 'Après que + indicatif, bien que + subjonctif',
    texte: `*Bien que*, *avant que*, *pour que* sont suivis du subjonctif : « Bien qu'il **soit** tard. »

*Après que* est suivi de l'indicatif, parce que l'action a déjà eu lieu, elle est réelle : « Après qu'il **est** parti. »

« Après qu'il soit parti » s'entend partout, mais à l'écrit, c'est compté comme une faute.`,
  },
  {
    matiere: 'Maths', niveau: 'Tle', lien: 'maths/terminale/limites-de-fonctions',
    titre: '∞ − ∞ ne fait pas 0',
    texte: `Si $f$ et $g$ tendent toutes les deux vers $+\\infty$, on ne peut rien dire directement de $f - g$. C'est une forme indéterminée.

Exemple : $x^2 - x$ tend vers $+\\infty$, alors que $(x+1) - x$ tend vers 1.

Pour lever l'indétermination, on factorise par le terme qui domine : $x^2 - x = x^2\\left(1 - \\dfrac{1}{x}\\right)$.`,
  },
  {
    matiere: 'Histoire', niveau: '1re', lien: 'histoire/premiere/premiere-guerre-mondiale',
    titre: 'Le 11 novembre 1918, la guerre n\'est pas finie',
    texte: `Le 11 novembre 1918, c'est l'armistice : les combats s'arrêtent sur le front de l'Ouest.

La paix, elle, est signée plus tard. Le traité de Versailles est signé le 28 juin 1919 avec l'Allemagne, d'autres traités suivent avec ses alliés.

Armistice = on arrête de se battre. Traité de paix = on règle officiellement la fin de la guerre.`,
  },
  {
    matiere: 'Maths', niveau: '5e', lien: 'maths/5e/probabilites',
    titre: 'Cinq fois pile : face n\'est pas « dû »',
    texte: `Une pièce n'a pas de mémoire. Elle ne sait pas qu'elle vient de tomber cinq fois sur pile.

Au lancer suivant, la probabilité d'obtenir face reste $\\dfrac{1}{2}$.

Ce qui est vrai, c'est que sur un très grand nombre de lancers, la proportion de face se rapproche de la moitié. Mais ça ne dit rien du prochain lancer.`,
  },
  {
    matiere: 'Physique', niveau: '3e', lien: 'physique/3e/puissance-et-energie-electriques',
    titre: 'Le kWh n\'est pas une puissance',
    texte: `Le watt (W) mesure une puissance : ce qu'un appareil consomme à chaque instant.

Le kilowattheure (kWh) mesure une énergie : $E = P \\times t$. Un radiateur de 2 kW allumé pendant 3 h consomme $2 \\times 3 = 6$ kWh.

Sur ta facture, c'est l'énergie que tu paies, donc des kWh.`,
  },
  {
    matiere: 'Anglais', niveau: '1re', lien: 'anglais/premiere/gerondif-ou-infinitif',
    titre: 'Stop smoking ou stop to smoke ?',
    texte: `Les deux existent, mais ne disent pas la même chose.

*I stopped smoking* : j'ai arrêté de fumer.

*I stopped to smoke* : je me suis arrêté pour fumer.

Même chose avec *remember* : *remember to call* (pense à appeler, c'est à faire) et *remember calling* (tu te souviens d'avoir appelé, c'est fait).`,
  },
  {
    matiere: 'Français', niveau: '1re', lien: 'francais/premiere/dissertation',
    titre: 'Une dissertation n\'est pas une liste d\'exemples',
    texte: `Le correcteur ne cherche pas à savoir combien d'œuvres tu connais. Il veut voir si tu réponds à la question posée.

Commence par définir les mots du sujet et par repérer ce qui pose problème : c'est ta problématique.

Chaque partie avance un argument, et l'exemple vient le prouver. Un exemple sans argument ne rapporte presque rien.`,
  },
];
