---
titre: Calcul littéral, équations et inéquations
court: Calcul littéral et équations
description: Développer, factoriser, les identités remarquables, les équations produit nul et quotient, et les inéquations, expliqués avec un cadeau qu'on emballe et une balance, avec des exercices corrigés pas à pas. Seconde maths.
ordre: 2
publie: 2026-11-22T22:01:00
video:
  youtube: ""
piege: >-
  **Multiplier ou diviser une inéquation par un nombre négatif change le sens.** $-2x < 6$ donne $x > -3$, pas $x < -3$. La balance se retourne.
pdf:
  cours: /pdf/maths/seconde/calcul-litteral-cours.pdf
  fiche: /pdf/maths/seconde/calcul-litteral-fiche.pdf
  exercices: /pdf/maths/seconde/calcul-litteral-exercices.pdf
suivant: proportions-et-evolutions
---

## Le problème

Résoudre $(2\corange{x} - 1)^2 = 9$. Développer donne une équation avec du $\corange{x}^2$ qu'on ne sait pas résoudre directement. Pourtant, en Seconde, on y arrive en trois lignes. Le secret : choisir entre **développer** et **factoriser**.

## L'idée : le cadeau qu'on emballe

Une expression, c'est comme un cadeau.

- **Développer**, c'est **déballer** : $3(\corange{x} + 2)$ devient $3\corange{x} + 6$. On voit chaque morceau, c'est pratique pour additionner et simplifier.
- **Factoriser**, c'est **emballer** : $3\corange{x} + 6$ redevient $3(\corange{x} + 2)$. On obtient un seul paquet, un **produit**, et c'est la forme qui permet de résoudre une équation.

Et une équation, c'est une **balance** en équilibre : tout ce qu'on fait d'un côté, on le fait de l'autre.

## Développer

<div class="encadre">

- $k(a + b) = ka + kb$
- $(a + b)(c + d) = ac + ad + bc + bd$

**Les identités remarquables** :

- $\cbleu{(a + b)^2 = a^2 + 2ab + b^2}$
- $\corange{(a - b)^2 = a^2 - 2ab + b^2}$
- $\cvert{(a + b)(a - b) = a^2 - b^2}$

</div>

Exemple : $(2\corange{x} + 3)^2 = 4\corange{x}^2 + 12\corange{x} + 9$. Le double produit $2 \times 2\corange{x} \times 3$ est celui qu'on oublie le plus souvent.

## Factoriser

Pour emballer, on cherche :

1. un **facteur commun** : $5\corange{x}^2 - 10\corange{x} = 5\corange{x}(\corange{x} - 2)$ ;
2. sinon, une **identité remarquable** lue à l'envers : $\corange{x}^2 - 49 = (\corange{x} - 7)(\corange{x} + 7)$.

Le facteur commun peut être une parenthèse entière : $(\corange{x} + 1)(2\corange{x} - 3) + (\corange{x} + 1)(\corange{x} + 4) = (\corange{x} + 1)(3\corange{x} + 1)$.

## Les équations

<div class="encadre">

**Équation du premier degré.** On isole $\corange{x}$ en faisant la même opération des deux côtés de la balance.

**Équation produit nul.** Un produit est nul si et seulement si l'un de ses facteurs est nul :
$$A \times B = 0 \iff A = 0 \ \text{ou}\ B = 0$$

**Équation quotient.** $\dfrac{A}{B} = 0 \iff A = 0$ et $B \ne 0$.

**Équation $\corange{x}^2 = a$.** Si $a > 0$, deux solutions : $\sqrt{a}$ et $-\sqrt{a}$. Si $a = 0$, une seule : 0. Si $a < 0$, aucune.

</div>

La méthode : tout passer du même côté pour avoir « $\dots = 0$ », **factoriser**, puis utiliser le produit nul.

## Les inéquations

<div class="encadre">

On résout comme une équation, avec une règle en plus : quand on **multiplie ou divise par un nombre négatif**, on **change le sens** de l'inégalité.

</div>

Exemple : $3 - 2\corange{x} \ge 7 \iff -2\corange{x} \ge 4 \iff \corange{x} \le -2$. Donc $S = \,]-\infty\,;-2]$ (les intervalles sont dans [Ensembles de nombres](/maths/seconde/ensembles-de-nombres/cours/)).

Pour une inéquation produit, comme $(\corange{x} - 1)(\corange{x} + 3) > 0$, on fait un **tableau de signes** : une ligne par facteur, et la règle des signes.

## Dans la vraie vie : les identités remarquables pour calculer de tête

Les identités remarquables ne servent pas qu'aux exercices : ce sont des raccourcis de calcul mental, utilisés bien avant les calculatrices.

- **$31 \times 29$** : c'est $(30 + 1)(30 - 1) = 30^2 - 1^2 = 900 - 1 = 899$.
- **$52^2$** : c'est $(50 + 2)^2 = 2\,500 + 2 \times 50 \times 2 + 4 = 2\,704$.
- **$98^2$** : c'est $(100 - 2)^2 = 10\,000 - 400 + 4 = 9\,604$.

Le principe est toujours le même : on écrit le nombre difficile comme un nombre rond plus ou moins un petit écart, et la formule fait le reste.

Le calcul littéral sert aussi à **prouver** une astuce au lieu de la croire sur parole. Pour mettre au carré un nombre qui finit par 5, on dit souvent : « multiplie le nombre de dizaines par le suivant, et colle 25 au bout » ($35^2$ : $3 \times 4 = 12$, donc $1\,225$). Pourquoi ça marche ? Un tel nombre s'écrit $10n + 5$, et $(10n + 5)^2 = 100n^2 + 100n + 25 = 100\,n(n + 1) + 25$. Le calcul littéral transforme un « truc » en résultat démontré, valable pour tous les nombres.

## Exemple guidé

Résoudre $(\corange{x} + 1)(\corange{x} - 2) = 2(\corange{x} + 1)$.

1. **Tout passer du même côté** : $(x + 1)(x - 2) - 2(x + 1) = 0$.
2. **Repérer le facteur commun** $(x + 1)$ et factoriser : $(x + 1)\big[(x - 2) - 2\big] = 0$, soit $(x + 1)(x - 4) = 0$.
3. **Produit nul** : un produit est nul si et seulement si l'un des facteurs est nul. $x + 1 = 0$ ou $x - 4 = 0$.
4. <mark>Les solutions sont $-1$ et $4$.</mark>

Le réflexe à éviter : diviser les deux membres par $(x + 1)$. On obtient $x - 2 = 2$, donc $x = 4$, et on perd la solution $-1$, pour laquelle on aurait divisé par zéro.

## Retour au problème

$(2\corange{x} - 1)^2 = 9 \iff (2\corange{x} - 1)^2 - 3^2 = 0$. C'est $a^2 - b^2$, on emballe :

$$
\begin{aligned}
(2\corange{x} - 1 - 3)(2\corange{x} - 1 + 3) &= 0 \\
(2\corange{x} - 4)(2\corange{x} + 2) &= 0 \\
2\corange{x} - 4 = 0 \ &\text{ou}\ 2\corange{x} + 2 = 0
\end{aligned}
$$

<mark>$S = \{-1\,;2\}$</mark>. Plus tard, en Première, le [second degré](/maths/premiere/second-degre/cours/) donnera une méthode pour toutes les équations de ce type.
