---
titre: Statistiques, effectifs, fréquences et moyenne
court: Statistiques
description: Recueillir et organiser des données, effectifs, fréquences, pourcentages, diagrammes en barres et circulaires, et calcul d'une moyenne, expliqués avec le résumé d'un match de basket, avec des exercices corrigés pas à pas. 5e maths.
ordre: 7
suivant: proportionnalite-et-pourcentages
publie: 2026-11-23T01:25:00
video:
  youtube: ""
piege: >-
  **La moyenne n'est pas forcément une des valeurs.** Une moyenne de 2,4 enfants par famille ne veut pas dire qu'une famille a 2,4 enfants. Et pour un tableau d'effectifs, on divise par l'**effectif total**, pas par le nombre de colonnes.
pdf:
  cours: /pdf/maths/5e/statistiques-cours.pdf
  fiche: /pdf/maths/5e/statistiques-fiche.pdf
  exercices: /pdf/maths/5e/statistiques-exercices.pdf
---

## Le problème

On a demandé aux 25 élèves d'une classe combien de livres ils ont lus pendant les vacances. Résultats : 0 livre pour 4 élèves, 1 livre pour 9 élèves, 2 livres pour 7 élèves, 3 livres pour 5 élèves. Combien de livres un élève a-t-il lus en moyenne ? Et quelle part de la classe n'a lu aucun livre ?

## L'idée : le résumé du match

À la fin d'un match de basket, personne ne relit les 200 actions une par une. On regarde le **résumé** : le nombre de paniers de chaque joueur, le pourcentage de réussite, la moyenne de points.

Les statistiques, c'est ça : **résumer** une longue liste de données en quelques nombres et un graphique, pour comprendre d'un coup d'oeil.

## Effectifs et fréquences

<div class="encadre">

- L'**effectif** d'une valeur est le nombre de fois où elle apparaît.
- L'**effectif total** est le nombre total de données.
- La **fréquence** d'une valeur est
$$\text{fréquence} = \frac{\text{effectif de la valeur}}{\text{effectif total}}.$$
Elle est comprise entre 0 et 1, et peut s'écrire en **pourcentage**.

La somme de toutes les fréquences est égale à 1 (soit 100 %).

</div>

## Les diagrammes

- Le **diagramme en barres** : une barre par valeur, de hauteur proportionnelle à l'effectif.
- Le **diagramme circulaire** : chaque valeur occupe une part du disque proportionnelle à sa fréquence. L'angle se calcule par $\text{fréquence} \times 360°$.

## La moyenne

<div class="encadre">

La **moyenne** d'une série est la somme de toutes les valeurs, divisée par l'effectif total.

Avec un tableau d'effectifs, on multiplie chaque valeur par son effectif :
$$\cbleu{\text{moyenne}} = \frac{\text{valeur}_1 \times \text{effectif}_1 + \text{valeur}_2 \times \text{effectif}_2 + \dots}{\text{effectif total}}.$$

</div>

C'est la valeur qu'aurait **chaque élève** si tout le monde avait lu autant (comme si on partageait tous les livres équitablement).


## Construire un tableau d'effectifs

Les données brutes arrivent souvent en vrac : 2 ; 1 ; 3 ; 1 ; 0 ; 2 ; 1… Pour les organiser, on liste les **valeurs possibles** dans un tableau et on compte combien de fois chacune apparaît, en barrant les données au fur et à mesure pour n'en oublier aucune. On vérifie à la fin que le total des effectifs est bien égal au nombre de données.

| Valeur | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Effectif | 4 | 9 | 7 | 5 |
| Fréquence | 0,16 | 0,36 | 0,28 | 0,20 |

## Regrouper en classes

Quand les valeurs sont très nombreuses (les tailles des élèves, au centimètre près), on les regroupe en **classes** : de 140 cm à 150 cm, de 150 cm à 160 cm, etc. On compte alors l'effectif de chaque classe, et on représente la série par un **histogramme**, où les rectangles se touchent.

## Exemple guidé

Les notes de Léa sont 12, 15, 9 et 14. Quelle note doit-elle obtenir au prochain contrôle pour avoir 13 de moyenne ?

1. **Somme voulue** : pour 13 de moyenne sur 5 notes, il faut un total de $13 \times 5 = 65$.
2. **Somme actuelle** : $12 + 15 + 9 + 14 = 50$.
3. **Note manquante** : $65 - 50 = 15$.
4. **Conclusion** : <mark>Léa doit obtenir 15</mark>. Vérification : $\frac{50 + 15}{5} = 13$.

## Retour au problème

L'effectif total est $4 + 9 + 7 + 5 = 25$.

$$
\cbleu{\text{moyenne}} = \frac{0 \times 4 + 1 \times 9 + 2 \times 7 + 3 \times 5}{25} = \frac{0 + 9 + 14 + 15}{25} = \frac{38}{25} = 1{,}52
$$

<mark>En moyenne, un élève a lu 1,52 livre</mark>. La fréquence de « 0 livre » est $\frac{4}{25} = 0{,}16$ : <mark>16 % de la classe n'a lu aucun livre</mark>.

Au lycée, on ajoutera la médiane et les indicateurs de dispersion dans les [statistiques de Seconde](/maths/seconde/statistiques/cours/).

## Les pièges

- **Diviser par le nombre de valeurs différentes** au lieu de l'effectif total : ici on divise par 25, pas par 4.
- **Oublier de multiplier chaque valeur par son effectif** dans la moyenne.
- **Croire que la moyenne est forcément une valeur de la série** : 1,52 livre n'est le résultat de personne.
- **Des fréquences dont la somme ne fait pas 1** : c'est le signe d'une erreur de comptage.
