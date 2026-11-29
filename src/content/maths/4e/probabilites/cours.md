---
titre: Premières notions de probabilités
court: Probabilités
description: Expérience aléatoire, issues, événements, probabilité d'un événement, événement certain, impossible, contraire, fréquence et probabilité, expliqués avec un bocal de bonbons, avec des exercices corrigés pas à pas. 4e maths.
ordre: 13
publie: 2026-11-23T01:15:00
video:
  youtube: ""
piege: >-
  **Le hasard n'a pas de mémoire.** Si une pièce est tombée cinq fois sur pile, la probabilité d'obtenir pile au sixième lancer reste $\frac{1}{2}$. La pièce ne « se rattrape » pas.
pdf:
  cours: /pdf/maths/4e/probabilites-cours.pdf
  fiche: /pdf/maths/4e/probabilites-fiche.pdf
  exercices: /pdf/maths/4e/probabilites-exercices.pdf
---

## Le problème

Un bocal contient 6 bonbons à la fraise, 4 au citron et 10 à la menthe. Les yeux fermés, tu en prends un. Quelle saveur a le plus de chances de sortir ? Et quelles sont exactement ces chances ?

## L'idée : le bocal de bonbons

Le bocal, c'est le hasard en miniature :

- tu sais **quelles saveurs** peuvent sortir ;
- tu ne sais **pas laquelle** va sortir cette fois ;
- mais plus il y a de bonbons d'une saveur, **plus elle a de chances** de sortir.

La **probabilité**, c'est mesurer ces chances par un nombre : la **part** des bonbons de cette saveur dans le bocal.

## Le vocabulaire

<div class="encadre">

- Une **expérience aléatoire** : on connaît les résultats possibles, mais on ne peut pas prévoir lequel arrivera.
- Une **issue** : un résultat possible de l'expérience.
- Un **événement** : une condition qui peut être réalisée par une ou plusieurs issues. Exemple : « le bonbon est fruité ».

</div>

## La probabilité d'un événement

<div class="encadre">

La probabilité d'un événement est un nombre compris entre **0** et **1** :

- un événement **impossible** a une probabilité de 0 ;
- un événement **certain** a une probabilité de 1.

Quand toutes les issues ont la **même chance** de se produire :
$$P(\corange{A}) = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}.$$

</div>

Une probabilité s'écrit en fraction, en décimal ou en pourcentage : $\frac{1}{4} = 0{,}25 = 25\,\%$.

## L'événement contraire

<div class="encadre">

L'événement **contraire** de $\corange{A}$ se réalise quand $\corange{A}$ ne se réalise pas. Les deux probabilités se complètent :
$$P(\text{non } \corange{A}) = 1 - P(\corange{A}).$$

</div>

## Fréquence et probabilité

Si on répète l'expérience (en remettant le bonbon dans le bocal), la **fréquence** d'une saveur, c'est le nombre de fois où elle est sortie divisé par le nombre d'essais.

Sur 10 essais, elle peut être loin de la probabilité. Sur 1 000 essais, elle s'en rapproche beaucoup.


## Compter les issues avec un tableau

Quand on lance **deux dés**, on ne peut pas se contenter des sommes de 2 à 12 : elles n'ont pas toutes la même chance. On fait un **tableau à double entrée** où chaque case est une issue équiprobable.

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

Il y a 36 cases. La somme 7 apparaît 6 fois : $P(7) = \frac{6}{36} = \frac{1}{6}$. La somme 2 n'apparaît qu'une fois : $P(2) = \frac{1}{36}$. Voilà pourquoi le 7 sort si souvent dans les jeux de dés.

## Simuler pour estimer

Quand on ne sait pas calculer une probabilité, on peut **simuler** l'expérience un grand nombre de fois, avec un tableur ou Scratch (bloc « nombre aléatoire entre 1 et 6 »), et regarder la **fréquence**. Plus le nombre d'essais est grand, plus la fréquence est une bonne estimation de la probabilité.

## Exemple guidé

On tire une carte dans un jeu de 32 cartes (8 cœurs, 8 carreaux, 8 piques, 8 trèfles ; dans chaque couleur, 4 figures : valet, dame, roi, as). On considère $A$ : « la carte est un cœur » et $B$ : « la carte est une figure ».

1. **Issues** : 32 cartes, toutes ont la même chance.
2. **$P(A)$** : 8 cœurs, donc $P(A) = \frac{8}{32} = \frac{1}{4}$.
3. **$P(B)$** : 4 figures par couleur, donc 16 figures et $P(B) = \frac{16}{32} = \frac{1}{2}$.
4. **Contraire de $A$** : $P(\text{non } A) = 1 - \frac{1}{4} = \frac{3}{4}$.
5. **« Cœur et figure »** : 4 cartes, <mark>probabilité $\frac{4}{32} = \frac{1}{8}$</mark>.

## Retour au problème

Il y a $6 + 4 + 10 = 20$ bonbons, tous avec la même chance d'être pris.

- $P(\text{fraise}) = \frac{6}{20} = 0{,}3$ ;
- $P(\text{citron}) = \frac{4}{20} = 0{,}2$ ;
- $P(\text{menthe}) = \frac{10}{20} = 0{,}5$.

<mark>La menthe a le plus de chances : une sur deux</mark>. Et la somme $0{,}3 + 0{,}2 + 0{,}5$ fait bien 1.

En 3e, on étudiera les expériences à deux épreuves avec des arbres, dans le chapitre [Probabilités de 3e](/maths/3e/probabilites/cours/).

## Les pièges

- **Croire que toutes les issues se valent** : avec deux dés, la somme 7 est six fois plus probable que la somme 2.
- **Trouver une probabilité plus grande que 1** : c'est une erreur de calcul à coup sûr.
- **Croire que le hasard a de la mémoire** : après cinq piles, face n'a pas plus de chances.
- **Confondre fréquence et probabilité** : la fréquence change d'une série à l'autre, la probabilité ne change pas.
