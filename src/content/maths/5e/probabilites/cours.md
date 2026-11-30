---
titre: "Premières probabilités"
court: "Probabilités"
description: "Expérience aléatoire, issues, événement, vocabulaire du certain et de l'impossible, fréquence et probabilité, situations d'équiprobabilité, calculer une probabilité simple, expliqués avec un sac de billes de couleur. Exercices corrigés. 5e maths."
ordre: 13
suivant: programmer-avec-scratch
publie: 2026-11-28T15:30:00
video:
  youtube: ""
piege: "**Après trois « pile » de suite, « face » n'est pas plus probable.** La pièce n'a pas de mémoire : à chaque lancer, la probabilité de « face » reste $\\frac{1}{2}$."
pdf:
  cours: /pdf/maths/5e/probabilites-cours.pdf
  fiche: /pdf/maths/5e/probabilites-fiche.pdf
  exercices: /pdf/maths/5e/probabilites-exercices.pdf
---

## Le problème

Dans un sac, il y a 3 billes rouges, 5 billes bleues et 2 billes vertes. Tu en tires une sans regarder. Quelle couleur a le plus de chances de sortir ? Peut-on le dire avec un nombre ? Et quelle est la probabilité de ne pas tirer une bleue ?

## L'idée : le sac de billes

Si tu tires une bille, notes sa couleur, la remets, et recommences des centaines de fois, tu tomberas sur une bleue environ 5 fois sur 10. Ce « 5 sur 10 », c'est la **probabilité** de tirer une bleue. Elle dit à quel point un résultat est attendu, sans jamais garantir le prochain tirage.

## Le vocabulaire

<div class="encadre">

**Expérience aléatoire** : expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir lequel se produira (lancer un dé, tirer une carte).
**Issue** : un résultat possible. Pour un dé : 1, 2, 3, 4, 5, 6.
**Événement** : une condition qui est réalisée par certaines issues. « Obtenir un nombre pair » est réalisé par 2, 4 et 6.

</div>

## L'échelle des probabilités

La probabilité d'un événement est un nombre **entre 0 et 1**.

- **Impossible** (obtenir 7 avec un dé) : probabilité 0.
- **Certain** (obtenir un nombre inférieur à 7) : probabilité 1.
- Entre les deux : **peu probable** près de 0, **très probable** près de 1, **une chance sur deux** à 0,5.

On peut l'écrire en fraction, en décimal ou en pourcentage : $\dfrac{1}{4} = 0{,}25 = 25\,\%$.

## Calculer une probabilité

<div class="encadre">

Quand toutes les issues ont la même chance de se produire (**équiprobabilité**) :
$$P(A) = \frac{\cbleu{\text{issues favorables}}}{\corange{\text{issues possibles}}}$$

</div>

On dit qu'il y a équiprobabilité quand le dé est équilibré, la pièce bien faite, les billes indiscernables au toucher.

## L'événement contraire

Le **contraire** de l'événement A, c'est « A ne se réalise pas ». Les deux probabilités se complètent :
$$P(\text{non A}) = 1 - P(\text{A}).$$
Avec un dé, P(obtenir un 6) $= \dfrac{1}{6}$, donc P(ne pas obtenir de 6) $= 1 - \dfrac{1}{6} = \dfrac{5}{6}$.

## Fréquence et probabilité

Si on répète l'expérience un très grand nombre de fois, la **fréquence** observée d'un événement se rapproche de sa probabilité. Sur 10 lancers de pièce, on peut avoir 7 « pile » ; sur 10 000, on sera très proche de 5 000. Ce rapprochement permet aussi d'**estimer** une probabilité qu'on ne sait pas calculer (une punaise qui tombe sur la pointe ou sur le dos).


## Équiprobable ou pas ?

On dit que les issues sont **équiprobables** quand elles ont toutes la même probabilité. C'est le cas d'un dé équilibré : chaque face a une chance sur six.

Mais ce n'est pas toujours vrai.

<div class="etape o">

- **Une roue** partagée en un secteur rouge d'un demi-tour, un secteur bleu d'un quart et un vert d'un quart : rouge a une probabilité de $\frac{1}{2}$, bleu et vert de $\frac{1}{4}$ chacun.
- **Un sac** de 3 billes rouges et 1 bleue : on a deux couleurs possibles, mais rouge a une probabilité de $\frac{3}{4}$, pas $\frac{1}{2}$.

</div>

La formule « nombre d'issues favorables sur nombre d'issues possibles » ne marche **que si les issues sont équiprobables**. Avec le sac, on compte les **billes** (4 issues équiprobables), pas les couleurs.

## Exemple guidé

On tire une carte dans un jeu de 32 cartes. Quelle est la probabilité de tirer un roi ? Un cœur ?

1. Issues : 32 cartes, toutes équiprobables.
2. Rois : 4 cartes, donc $P = \dfrac{4}{32} = \dfrac{1}{8}$.
3. Cœurs : 8 cartes (un quart du jeu), donc $P = \dfrac{8}{32} = \dfrac{1}{4}$.

## Retour au problème

Il y a 10 billes en tout.

- Rouge : $\dfrac{3}{10}$ ; bleue : $\dfrac{5}{10} = \dfrac{1}{2}$ ; verte : $\dfrac{2}{10} = \dfrac{1}{5}$.
- <mark>Le bleu a le plus de chances de sortir</mark>, une chance sur deux.
- Ne pas tirer une bleue : $1 - \dfrac{1}{2} = \dfrac{1}{2}$.

## Les pièges

- Le hasard n'a pas de mémoire : après cinq « pile », le sixième lancer a toujours une chance sur deux.
- Une probabilité ne dépasse jamais 1 et n'est jamais négative.
- La formule ne marche que si les issues sont équiprobables : avec une roue aux secteurs inégaux, il faut tenir compte de leur taille.
