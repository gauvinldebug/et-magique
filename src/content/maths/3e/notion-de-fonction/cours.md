---
titre: "Notion de fonction"
court: "Notion de fonction"
description: "Une fonction comme une machine, notation f(x), image et antécédent, tableau de valeurs, courbe représentative, lecture graphique, calculer une image par une formule, expliqués avec un distributeur de boissons. Exercices corrigés. 3e maths."
ordre: 8
publie: 2026-11-28T15:46:00
video:
  youtube: ""
piege: "**Un nombre a une seule image, mais peut avoir plusieurs antécédents.** Avec $f(x) = x^2$, l'image de 3 est 9, et 9 a deux antécédents : 3 et $-3$."
pdf:
  cours: /pdf/maths/3e/notion-de-fonction-cours.pdf
  fiche: /pdf/maths/3e/notion-de-fonction-fiche.pdf
  exercices: /pdf/maths/3e/notion-de-fonction-exercices.pdf
suivant: statistiques
---

## Le problème

On lance une balle vers le haut. Sa hauteur, en mètres, après $t$ secondes, est donnée par $h(t) = -5t^2 + 10t$. Quelle hauteur atteint-elle après 1 seconde ? Quand retombe-t-elle au sol ? Comment le voir sur un graphique ?

## L'idée : le distributeur de boissons

Tu tapes un numéro sur un distributeur, il te donne une boisson. Un numéro donne toujours **une seule** boisson. Mais une même boisson peut être derrière plusieurs numéros. Une fonction est une machine de ce genre : on entre un nombre, elle en sort un seul.

## Définition et notation

<div class="encadre">

Une **fonction** $f$ est un procédé qui, à un nombre $x$, associe **un unique** nombre noté $f(x)$.
On écrit $f : x \mapsto f(x)$, qu'on lit « $f$ qui à $x$ associe $f(x)$ ».
$f(x)$ est l'**image** de $x$ par $f$. Si $f(x) = y$, on dit que $x$ est **un antécédent** de $y$.

</div>

Un nombre a **une seule** image, mais peut avoir **zéro, un ou plusieurs** antécédents.

## Trois façons de donner une fonction

<div class="etape o">

- **Par une formule** : $f(x) = x^2 - 3$.
- **Par un tableau de valeurs** : on y lit des images et des antécédents.
- **Par une courbe** : chaque point $(x\,;\,f(x))$ de la courbe relie un nombre à son image.

</div>

## Calculer une image

On **remplace** $x$ par le nombre, en respectant les priorités. Avec $f(x) = x^2 - 3$ :

- $f(2) = 2^2 - 3 = 1$ ;
- $f(-2) = (-2)^2 - 3 = 1$ ;
- $f(0) = -3$.

Ici, 1 a deux antécédents : 2 et $-2$.

## Le tableau de valeurs

| $x$ | $-2$ | $0$ | $2$ | $3$ |
|---|---|---|---|---|
| $f(x)$ | $1$ | $-3$ | $1$ | $6$ |

Un tableur peut le remplir automatiquement : on écrit la formule une fois, puis on l'étire.

## La courbe représentative

<div class="encadre">

La **courbe** de $f$ est l'ensemble des points de coordonnées $(x\,;\,f(x))$. L'abscisse est le nombre de départ, l'ordonnée son image.

</div>

- **Lire une image** : on part de $x$ sur l'axe horizontal, on monte jusqu'à la courbe, on lit l'ordonnée.
- **Lire des antécédents** : on part de $y$ sur l'axe vertical, on va horizontalement jusqu'à la courbe (elle peut être coupée plusieurs fois), on lit les abscisses.


## Antécédent : la question inverse

- L'**image** de 3 par $f$, c'est $f(3)$ : on part de 3 et on calcule.
- Un **antécédent** de 5 par $f$, c'est un nombre $x$ tel que $f(x) = 5$ : on connaît le résultat et on cherche le nombre de départ.

Un nombre a **une seule image**, mais il peut avoir **plusieurs antécédents**, ou aucun. Avec $f(x) = x^2$, le nombre 9 a deux antécédents, 3 et $-3$, et $-4$ n'en a aucun.

## Lire un graphique

Sur la courbe d'une fonction, chaque point a pour coordonnées $(x ; f(x))$.

- Pour lire l'**image** de 2 : on part de 2 sur l'axe horizontal, on monte jusqu'à la courbe, puis on lit l'ordonnée.
- Pour lire les **antécédents** de 4 : on part de 4 sur l'axe vertical, on trace une ligne horizontale, et on lit les abscisses des points où elle coupe la courbe.

## Le vocabulaire en un tableau

<div class="encadre">

| Écriture | Se lit | Sens |
|---|---|---|
| $f(2) = 7$ | « $f$ de 2 égale 7 » | l'image de 2 est 7 |
| $f : x \mapsto 3x + 1$ | « $f$ qui à $x$ associe $3x + 1$ » | la formule de la fonction |
| point $A(2 ; 7)$ sur la courbe | | 7 est l'image de 2, 2 un antécédent de 7 |

</div>

## Avec un tableur

Dans une feuille de calcul, on écrit les valeurs de $x$ dans la colonne A, puis la formule `=3*A2+1` dans la cellule B2, qu'on étire vers le bas. On obtient d'un coup le **tableau de valeurs** de la fonction.

## Exemple guidé

Avec $f(x) = 3x - 4$, cherche l'antécédent de 11.

1. On cherche $x$ tel que $3x - 4 = 11$.
2. $3x = 15$, donc $x = 5$.
3. Vérification : $f(5) = 15 - 4 = 11$.

## Retour au problème

- $h(1) = -5 \times 1^2 + 10 \times 1 = 5$ : <mark>la balle est à 5 m après 1 s</mark>.
- $h(2) = -5 \times 4 + 20 = 0$ : elle retombe au sol après 2 s.
- La courbe est une arche : elle monte de 0 à 1 s, puis redescend. Son point le plus haut est $(1\,;\,5)$.

## Les pièges

- $f(x)$ est un **nombre** (l'image), $f$ est la fonction.
- Pour une image, on lit sur l'axe vertical ; pour un antécédent, sur l'axe horizontal.
- « L'antécédent » est souvent faux : il peut y en avoir plusieurs, dis « un antécédent ».
