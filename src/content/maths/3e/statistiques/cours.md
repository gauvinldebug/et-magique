---
titre: "Statistiques"
court: "Statistiques"
description: "Moyenne, médiane, étendue, effectifs cumulés, lire un histogramme et un diagramme, comparer des séries, interpréter les indicateurs pour le brevet, expliqués avec les temps d'une course du cross du collège. Exercices corrigés. 3e maths."
ordre: 9
publie: 2026-11-28T15:47:00
video:
  youtube: ""
piege: "**La médiane n'est pas la moyenne entre la plus petite et la plus grande valeur.** C'est la valeur du milieu de la série rangée : elle tient compte de toutes les valeurs, pas seulement des extrêmes."
pdf:
  cours: /pdf/maths/3e/statistiques-cours.pdf
  fiche: /pdf/maths/3e/statistiques-fiche.pdf
  exercices: /pdf/maths/3e/statistiques-exercices.pdf
suivant: homotheties-et-rotations
---

## Le problème

Au cross du collège, deux classes ont couru le même parcours. Temps en minutes. 3eA : 12, 13, 13, 14, 15, 15, 16, 18, 22. 3eB : 11, 12, 14, 14, 15, 16, 17, 17. Laquelle a été la plus rapide ? Faut-il comparer les moyennes, les meilleurs temps, les médianes ?

## L'idée : l'arrivée du cross

Imagine les coureurs alignés dans l'ordre d'arrivée. Le coureur du milieu de la file donne la **médiane** : la moitié de la classe est arrivée avant lui. Le temps total divisé par le nombre de coureurs donne la **moyenne**. L'écart entre le premier et le dernier, c'est l'**étendue**.

## Les indicateurs

<div class="encadre">

**Moyenne** : somme des valeurs divisée par l'effectif total. C'est un indicateur de **position**.
**Médiane** : valeur qui partage la série ordonnée en deux groupes de même effectif. Autre indicateur de position.
**Étendue** : plus grande valeur moins plus petite valeur. C'est un indicateur de **dispersion**.

</div>

<div class="etape o">

- **Moyenne** : tient compte de toutes les valeurs, mais une valeur extrême la tire fortement.
- **Médiane** : insensible aux valeurs extrêmes, mais ne tient compte que de l'ordre.
- **Étendue** : dit si les valeurs sont resserrées ou éparpillées, mais ne dépend que de deux valeurs.

</div>

## Calculer la médiane

1. Range les valeurs dans l'ordre croissant.
2. Si l'effectif $N$ est impair, la médiane est la valeur de rang $\dfrac{N + 1}{2}$.
3. Si $N$ est pair, c'est la moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.

## Avec un tableau d'effectifs

| Note | 8 | 10 | 12 | 15 |
|---|---|---|---|---|
| Effectif | 3 | 5 | 8 | 4 |

- Effectif total : 20.
- Moyenne : $\dfrac{8 \times 3 + 10 \times 5 + 12 \times 8 + 15 \times 4}{20} = \dfrac{230}{20} = 11{,}5$.
- Médiane : rangs 10 et 11. Les 3 premiers ont 8, les rangs 4 à 8 ont 10, les rangs 9 à 16 ont 12. Les rangs 10 et 11 valent 12 : la médiane est 12.
- Les **effectifs cumulés** (3, 8, 16, 20) aident à repérer les rangs.

## Lire un graphique

Diagramme en barres, histogramme, diagramme circulaire : lis toujours le **titre**, les **axes** et l'**unité**. Dans un diagramme circulaire, l'angle d'un secteur est proportionnel à l'effectif : une fréquence de 25 % correspond à 90°.

## Comparer deux séries

On compare d'abord les **indicateurs de position** (moyenne, médiane), puis la **dispersion** (étendue). Deux séries de même moyenne peuvent être très différentes.


## Exemple guidé

Voici les notes d'un groupe : 8 ; 12 ; 15 ; 9 ; 12 ; 17 ; 11 ; 14 ; 6 ; 12. Calcule la moyenne, la médiane et l'étendue.

1. **Ranger** : 6 ; 8 ; 9 ; 11 ; 12 ; 12 ; 12 ; 14 ; 15 ; 17. L'effectif est 10.
2. **Moyenne** : la somme vaut 116, donc la moyenne est $116 \div 10 = 11{,}6$.
3. **Médiane** : 10 est pair, on prend la moyenne des 5e et 6e valeurs, $\frac{12 + 12}{2} = 12$.
4. **Étendue** : $17 - 6 = 11$.
5. **Interpréter** : <mark>au moins la moitié du groupe a 12 ou plus</mark>, la moyenne est un peu tirée vers le bas par le 6.

## Retour au problème

**3eA** (9 élèves) : moyenne $\dfrac{138}{9} \approx 15{,}3$ min ; médiane (5e valeur) 15 min ; étendue $22 - 12 = 10$ min.
**3eB** (8 élèves) : moyenne $\dfrac{116}{8} = 14{,}5$ min ; médiane $\dfrac{14 + 15}{2} = 14{,}5$ min ; étendue $17 - 11 = 6$ min.

<mark>La 3eB a été plus rapide</mark> : moyenne et médiane plus basses, et des temps plus resserrés. Le 22 de la 3eA tire sa moyenne vers le haut.

## Les pièges

- Pour la médiane, on range les valeurs d'abord.
- La médiane n'est pas forcément une valeur de la série (cas pair).
- Une moyenne seule ne dit rien de la dispersion.
