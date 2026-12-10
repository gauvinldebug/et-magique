---
titre: "Les algorithmes de tri"
court: "Algorithmes de tri"
description: "Tri par sélection et tri par insertion, déroulement pas à pas, écriture en Python, invariant de boucle et preuve de correction, coût quadratique, comparaison avec la fonction sorted, expliqués avec une main de cartes que l'on range. Exercices corrigés. Spécialité NSI de première."
ordre: 12
publie: 2026-11-28T14:12:00
video:
  youtube: ""
piege: "**Le tri par sélection et le tri par insertion ne font pas la même chose à chaque tour.** La sélection cherche le minimum de la partie non triée ; l'insertion place l'élément suivant dans la partie déjà triée."
pdf:
  cours: /pdf/nsi/premiere/algorithmes-de-tri-cours.pdf
  fiche: /pdf/nsi/premiere/algorithmes-de-tri-fiche.pdf
  exercices: /pdf/nsi/premiere/algorithmes-de-tri-exercices.pdf
suivant: recherche-dichotomique
---

## Le problème

Trier 30 copies par note, c'est facile à la main. Mais comment le décrire à une machine, étape par étape, et combien de temps faudra-t-il pour un million de valeurs ?

Trier est l'une des tâches les plus fréquentes en informatique : classer des résultats de recherche, afficher des produits du moins cher au plus cher, préparer un tableau pour pouvoir ensuite y chercher vite par dichotomie. Ce chapitre étudie deux tris simples, qui servent à comprendre comment on écrit, on prouve et on mesure un algorithme.

## L'idée : la main de cartes

Quand tu ramasses tes cartes une à une, tu glisses chaque nouvelle carte à sa place parmi celles déjà rangées dans ta main : c'est le **tri par insertion**. Une autre méthode : chercher la plus petite carte du paquet et la poser à gauche, puis la plus petite des restantes, et ainsi de suite : c'est le **tri par sélection**.

Dans les deux cas, le tableau est coupé en deux : une partie **déjà triée** à gauche, qui grandit d'une case à chaque tour, et une partie **pas encore traitée** à droite. Les deux tris diffèrent par la façon de faire grandir la partie triée.

## Le tri par sélection

<div class="encadre">

Pour chaque position `i` de gauche à droite : chercher le **minimum** de `t[i:]` et l'**échanger** avec `t[i]`.

</div>

Au premier tour, on parcourt tout le tableau pour trouver le plus petit élément, et on le place en case 0. Au deuxième tour, on cherche le plus petit parmi les cases 1 et suivantes, et on le place en case 1. Et ainsi de suite : après le tour `i`, les `i + 1` plus petits éléments sont à leur place définitive.

```python
def tri_selection(t):
    n = len(t)
    for i in range(n - 1):
        imin = i
        for j in range(i + 1, n):
            if t[j] < t[imin]:
                imin = j
        t[i], t[imin] = t[imin], t[i]
```

La boucle intérieure ne fait que **chercher l'indice** `imin` du minimum, sans rien déplacer. L'échange n'a lieu qu'une fois par tour, à la fin. La boucle extérieure s'arrête à `n - 2` : quand tous les éléments sauf un sont placés, le dernier est forcément le plus grand.

## Le tri par insertion

<div class="encadre">

Pour chaque élément à partir du deuxième : le décaler vers la gauche tant que son voisin de gauche est plus grand.

</div>

On prend l'élément `t[i]` et on le met de côté dans une variable `x`. Puis on décale d'une case vers la droite tous les éléments de la partie triée qui sont plus grands que `x`, en partant de la droite. Quand on tombe sur un élément plus petit (ou sur le début du tableau), on a trouvé la place de `x` et on l'y dépose.

```python
def tri_insertion(t):
    for i in range(1, len(t)):
        x = t[i]
        j = i
        while j > 0 and t[j - 1] > x:
            t[j] = t[j - 1]
            j = j - 1
        t[j] = x
```

L'ordre des conditions dans le `while` compte : on teste `j > 0` **avant** `t[j - 1]`, sinon on lirait `t[-1]`, c'est-à-dire la dernière case du tableau, quand `j` vaut 0.

## Pourquoi c'est juste : l'invariant

Pour prouver qu'un algorithme est **correct**, on cherche une propriété qui reste vraie à chaque tour de boucle : un **invariant de boucle**.

- Tri par insertion : <mark>au début du tour `i`, la partie `t[0:i]` est triée.</mark> C'est vrai au départ (un seul élément est toujours trié), chaque tour le conserve en insérant `t[i]` à sa place, et à la fin la partie triée est tout le tableau.
- Tri par sélection : au début du tour `i`, la partie `t[0:i]` est triée **et** contient les `i` plus petits éléments du tableau. C'est cette deuxième moitié de la phrase qui garantit qu'on n'aura plus jamais à y toucher.

Il faut aussi prouver que l'algorithme **se termine**. Ici c'est facile pour les boucles `for`. Pour le `while` du tri par insertion, `j` diminue de 1 à chaque tour et ne peut pas descendre sous 0 : la boucle s'arrête forcément. Une quantité entière positive qui diminue strictement s'appelle un **variant**.

## Combien ça coûte

On mesure le coût d'un tri par le nombre de **comparaisons** entre éléments, car c'est l'opération la plus répétée.

Le tri par sélection fait toujours le même travail : $n - 1$ comparaisons au premier tour, $n - 2$ au deuxième, et ainsi de suite jusqu'à 1. Au total $\frac{n(n-1)}{2}$, soit environ $\frac{n^2}{2}$, que le tableau soit trié ou non.

Le tri par insertion dépend des données. Dans le **pire cas** (tableau trié à l'envers), chaque élément remonte jusqu'au début : environ $\frac{n^2}{2}$ comparaisons aussi. Dans le **meilleur cas** (tableau déjà trié), une seule comparaison par élément suffit : $n - 1$ en tout. Sur un tableau **presque trié**, il est donc très rapide.

Dans les deux cas, le pire coût est **quadratique** : doubler la taille du tableau multiplie le temps par 4, la multiplier par 10 multiplie le temps par 100. Pour 1 000 valeurs : environ 500 000 comparaisons, c'est instantané. Pour un million : environ $5 \times 10^{11}$, ce qui prendrait des minutes, voire des heures. Python utilise `sorted` et `sort`, des tris en $n \log n$ bien plus rapides (environ $2 \times 10^7$ comparaisons pour un million de valeurs).

## Exemple guidé

Trie `[7, 3, 9, 1]` par sélection, puis par insertion, en comptant les comparaisons.

**Par sélection.**

| Partie non triée | Minimum | Après échange |
|---|---|---|
| 7, 3, 9, 1 | 1 | 1, 3, 9, 7 |
| 3, 9, 7 | 3 | 1, 3, 9, 7 |
| 9, 7 | 7 | 1, 3, 7, 9 |

On fait 3 comparaisons, puis 2, puis 1 : $3 + 2 + 1 = 6$, soit bien $\frac{n(n-1)}{2}$ pour $n = 4$.

**Par insertion.**

1. On insère 3 : on le compare à 7, plus grand, qu'on décale. Tableau `[3, 7, 9, 1]`, 1 comparaison.
2. On insère 9 : on le compare à 7, plus petit, on s'arrête. Rien ne bouge, 1 comparaison.
3. On insère 1 : on le compare à 9, 7 puis 3, tous plus grands et décalés, et on arrive au début. Tableau `[1, 3, 7, 9]`, 3 comparaisons.

Total : 5 comparaisons au lieu de 6. Le 9, déjà bien placé, n'a coûté qu'une comparaison : c'est l'avantage de l'insertion sur les données presque triées.

## Retour au problème

Pour un million de valeurs, $\frac{n(n-1)}{2}$ dépasse $5 \times 10^{11}$ comparaisons. <mark>Les tris par sélection et par insertion sont quadratiques</mark> : parfaits pour 30 copies, trop lents pour un million. C'est pour ça que `sort` en Python utilise un algorithme plus rapide, que tu verras en Terminale avec le **tri fusion**.

## Les pièges

- Ces fonctions modifient le tableau reçu et ne renvoient rien.
- Dans le tri par sélection, on échange une fois par tour, après avoir trouvé le minimum.
- Coût quadratique : 10 fois plus de données, 100 fois plus de temps.
