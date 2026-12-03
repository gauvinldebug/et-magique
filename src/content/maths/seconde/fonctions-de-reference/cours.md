---
titre: Les fonctions de référence
court: Fonctions de référence
description: Fonctions affines, carré, inverse, racine carrée et cube, leurs courbes, leurs variations et leurs propriétés, expliquées comme des silhouettes à reconnaître au premier coup d'oeil, avec des exercices corrigés pas à pas. Seconde maths.
ordre: 5
publie: 2026-11-22T22:04:00
video:
  youtube: ""
piege: >-
  **La fonction carré n'est pas croissante partout.** Elle descend sur $]-\infty\,;0]$ puis monte. Donc $-3 < -2$ mais $(-3)^2 > (-2)^2$. Avant de comparer des carrés, regarde le **signe** des nombres.
pdf:
  cours: /pdf/maths/seconde/fonctions-de-reference-cours.pdf
  fiche: /pdf/maths/seconde/fonctions-de-reference-fiche.pdf
  exercices: /pdf/maths/seconde/fonctions-de-reference-exercices.pdf
suivant: vecteurs
---

## Le problème

Sans calculatrice, qui est le plus grand : $2{,}7^2$ ou $2{,}71^2$ ? $\frac{1}{0{,}3}$ ou $\frac{1}{0{,}31}$ ? Et $0{,}4^2$ ou $\sqrt{0{,}4}$ ?

Il suffit de connaître la **forme** de quelques courbes. Toutes les fonctions du lycée sont construites à partir d'elles.

## L'idée : des silhouettes à reconnaître

Comme on reconnaît une silhouette familière de loin, il faut reconnaître chaque fonction de référence **au premier coup d'oeil** :

- la **droite** : une rampe régulière ;
- le **carré** : un bol ;
- l'**inverse** : deux toboggans qui fuient le zéro ;
- la **racine carrée** : une rampe qui démarre fort puis s'aplatit ;
- le **cube** : une marche qui ondule et monte toujours.

Une fois la silhouette en tête, les variations se lisent toutes seules.

## Les fonctions affines

<div class="encadre">

$\cbleu{f}(\corange{x}) = m\corange{x} + p$. Sa courbe est une **droite**, de coefficient directeur $m$ et d'ordonnée à l'origine $p$.

- Si $m > 0$ : $\cbleu{f}$ est croissante. Si $m < 0$ : décroissante. Si $m = 0$ : constante.
- $\cbleu{f}$ s'annule en $\corange{x} = -\frac{p}{m}$, et change de signe à cet endroit : signe de $m$ à droite, signe contraire à gauche.

</div>

Cas particulier, $p = 0$ : $\cbleu{f}(\corange{x}) = m\corange{x}$ est **linéaire**, sa droite passe par l'origine (proportionnalité).

## La fonction carré

<div class="encadre">

$\cbleu{f}(\corange{x}) = \corange{x}^2$, définie sur $\mathbb{R}$. Sa courbe est une **parabole** de sommet $O$, symétrique par rapport à l'axe des ordonnées.

- Décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$.
- $\corange{x}^2 \ge 0$ pour tout $\corange{x}$, minimum 0 en 0.

</div>

## La fonction inverse

<div class="encadre">

$\cbleu{f}(\corange{x}) = \dfrac{1}{\corange{x}}$, définie sur $\mathbb{R}^* = \mathbb{R} \setminus \{0\}$. Sa courbe est une **hyperbole**, symétrique par rapport à l'origine.

- Décroissante sur $]-\infty\,;0[$ et décroissante sur $]0\,;+\infty[$.
- Mais **pas** décroissante sur $\mathbb{R}^*$ : $-1 < 1$ et $\frac{1}{-1} < \frac{1}{1}$.

</div>

## Racine carrée et cube

<div class="encadre">

- $\cbleu{f}(\corange{x}) = \sqrt{\corange{x}}$, définie sur $[0\,;+\infty[$, **croissante**.
- $\cbleu{f}(\corange{x}) = \corange{x}^3$, définie sur $\mathbb{R}$, **croissante**, symétrique par rapport à l'origine.

**Position relative sur $[0\,;1]$** : $\corange{x}^2 \le \corange{x} \le \sqrt{\corange{x}}$. Sur $[1\,;+\infty[$, c'est l'inverse : $\sqrt{\corange{x}} \le \corange{x} \le \corange{x}^2$.

</div>

<div class="labo" data-labo="reference"></div>


## Comparer avec les variations

Les variations d'une fonction de référence permettent de **comparer** sans calculer.

- La fonction carré est **croissante** sur $[0 ; +\infty[$ : si $0 \leq a < b$, alors $a^2 < b^2$. Ainsi $2{,}3^2 < 2{,}4^2$.
- Elle est **décroissante** sur $]-\infty ; 0]$ : si $a < b \leq 0$, alors $a^2 > b^2$. Ainsi $(-3)^2 > (-2)^2$.
- La fonction inverse est **décroissante** sur $]0 ; +\infty[$ : si $0 < a < b$, alors $\dfrac{1}{a} > \dfrac{1}{b}$.

## Résoudre $x^2 = k$ et $x^2 < k$

<div class="encadre">

- Si $k > 0$ : $x^2 = k$ a **deux** solutions, $\sqrt{k}$ et $-\sqrt{k}$.
- Si $k = 0$ : une seule solution, $0$.
- Si $k < 0$ : **aucune** solution, car un carré est toujours positif.

</div>

Pour l'inéquation $x^2 < 9$, on lit sur la parabole : les $x$ dont le carré est inférieur à 9 sont ceux compris entre $-3$ et $3$. Solution : $]-3 ; 3[$.

## Positions relatives

Sur $[0 ; +\infty[$ :

- si $0 \leq x \leq 1$ : $x^2 \leq x \leq \sqrt{x}$ ;
- si $x \geq 1$ : $\sqrt{x} \leq x \leq x^2$.

Exemple : pour $x = 0{,}25$, on a $x^2 = 0{,}0625$ et $\sqrt{x} = 0{,}5$. Élever au carré un nombre entre 0 et 1 le **rapetisse**.

## Dans la vraie vie : vitesse, freinage et temps de trajet

Deux fonctions de référence expliquent des règles de la route qu'on retient souvent sans les comprendre.

**La fonction carré et le freinage.** Sur route sèche, une règle simple donne la distance de freinage en mètres : $d(v) = \left(\frac{v}{10}\right)^2$, avec $v$ en km/h. À 50 km/h, $d = 25$ m ; à 100 km/h, $d = 100$ m. La vitesse double, la distance est **multipliée par 4**, car $(2v)^2 = 4v^2$. C'est la silhouette de la parabole : elle grimpe de plus en plus vite.

**La fonction inverse et le temps de trajet.** Pour faire 100 km à la vitesse $v$, il faut $t(v) = \dfrac{100}{v}$ heures.

- De 50 à 60 km/h, on gagne $\frac{100}{50} - \frac{100}{60} \approx 0{,}333$ h, soit **20 minutes**.
- De 120 à 130 km/h, on gagne $\frac{100}{120} - \frac{100}{130} \approx 0{,}064$ h, soit **moins de 4 minutes**.

La courbe de la fonction inverse s'aplatit : plus on roule vite, moins chaque km/h en plus fait gagner de temps. Mais la distance de freinage, elle, continue de grimper de plus en plus vite. Les deux courbes mises côte à côte disent tout : rouler plus vite rapporte de moins en moins, et coûte de plus en plus.

## Exemple guidé

On sait que $2 \leq x \leq 3$. Encadre $x^2$ et $\dfrac{1}{x}$, puis compare $(-3)^2$ et $(-2{,}5)^2$ sans calculer.

1. **Carré sur $[0\,;+\infty[$** : la fonction est croissante, elle garde l'ordre. $2^2 \leq x^2 \leq 3^2$, soit $4 \leq x^2 \leq 9$.
2. **Inverse sur $]0\,;+\infty[$** : la fonction est décroissante, elle inverse l'ordre. $\dfrac{1}{3} \leq \dfrac{1}{x} \leq \dfrac{1}{2}$.
3. **Carré sur $]-\infty\,;0]$** : la fonction est décroissante. Comme $-3 < -2{,}5$, l'ordre s'inverse : <mark>$(-3)^2 > (-2{,}5)^2$</mark>. On vérifie : $9 > 6{,}25$.

La méthode est toujours la même : repérer l'intervalle, se rappeler le sens de variation, puis garder ou inverser l'ordre.

## Retour au problème

- $0 < 2{,}7 < 2{,}71$ et le carré est croissant sur $[0\,;+\infty[$ : <mark>$2{,}7^2 < 2{,}71^2$</mark>.
- $0 < 0{,}3 < 0{,}31$ et l'inverse est décroissante sur $]0\,;+\infty[$ : <mark>$\frac{1}{0{,}3} > \frac{1}{0{,}31}$</mark>.
- $0{,}4 \in [0\,;1]$, donc <mark>$0{,}4^2 < \sqrt{0{,}4}$</mark>.

Pour revoir le vocabulaire (croissante, tableau de variations), retourne aux [Généralités sur les fonctions](/maths/seconde/generalites-sur-les-fonctions/cours/). La parabole reviendra en grand en Première, avec le [second degré](/maths/premiere/second-degre/cours/).
