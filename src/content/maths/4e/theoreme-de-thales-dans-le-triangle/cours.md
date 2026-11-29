---
titre: "Le théorème de Thalès dans le triangle"
court: "Thalès dans le triangle"
description: "Le théorème de Thalès en 4e, dans la configuration de deux triangles emboîtés : droites parallèles, longueurs proportionnelles, tableau de proportionnalité, calcul d'une longueur manquante et rédaction, expliqués avec une photo qu'on agrandit sans la déformer. Exercices corrigés. 4e maths."
ordre: 8
suivant: translations
publie: 2026-11-28T19:01:00
video:
  youtube: ""
piege: "**Les rapports se forment toujours avec les côtés du même triangle sur le même côté du sommet.** On compare $\\frac{AM}{AB}$ (petit côté sur grand côté, le long de la même droite), jamais $\\frac{AM}{MB}$. $MB$ n'est le côté d'aucun des deux triangles : il est seulement le morceau qui les sépare."
pdf:
  cours: /pdf/maths/4e/theoreme-de-thales-dans-le-triangle-cours.pdf
  fiche: /pdf/maths/4e/theoreme-de-thales-dans-le-triangle-fiche.pdf
  exercices: /pdf/maths/4e/theoreme-de-thales-dans-le-triangle-exercices.pdf
---

## Le problème

Pour mesurer la hauteur d'un arbre, Noé plante verticalement un bâton de 1,5 m. Il recule jusqu'à voir le haut du bâton et le haut de l'arbre alignés avec son œil, posé au sol. Il est alors à 2 m du bâton et à 12 m de l'arbre. Quelle est la hauteur de l'arbre ?

On ne peut pas grimper pour le mesurer. Mais le bâton et l'arbre forment, avec le sol et la ligne de visée, deux triangles « l'un dans l'autre ». Le théorème de Thalès permet de passer de l'un à l'autre.

## L'idée : agrandir une photo sans la déformer

Quand tu agrandis une photo sur ton téléphone avec deux doigts, toutes les longueurs sont multipliées **par le même nombre**. Si la largeur double, la hauteur double aussi. Sinon, l'image serait étirée.

Deux triangles emboîtés dont les côtés sont parallèles se comportent de la même façon : le grand triangle est un **agrandissement** du petit. Toutes ses longueurs sont multipliées par le même coefficient.

## La configuration

<div class="encadre">

On considère un triangle $ABC$, un point $M$ sur le côté $[AB]$ et un point $N$ sur le côté $[AC]$, tels que la droite $(MN)$ soit **parallèle** à $(BC)$.

Le petit triangle $AMN$ est emboîté dans le grand triangle $ABC$. Ils ont le **sommet $A$ en commun**.

</div>

Les côtés se correspondent deux par deux :

| Petit triangle $AMN$ | $AM$ | $AN$ | $MN$ |
|---|---|---|---|
| Grand triangle $ABC$ | $AB$ | $AC$ | $BC$ |

$AM$ correspond à $AB$ parce qu'ils sont sur la même droite en partant de $A$. $MN$ correspond à $BC$ parce qu'ils sont parallèles.

## Le théorème

<div class="encadre">

Si $M \in [AB]$, $N \in [AC]$ et $(MN) \parallel (BC)$, alors les longueurs des côtés des triangles $AMN$ et $ABC$ sont **proportionnelles** :

$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$

</div>

Ce nombre commun est le **coefficient de réduction** : il est plus petit que 1, car le petit triangle est plus petit. Son inverse est le **coefficient d'agrandissement** du petit vers le grand.

Le tableau ci-dessus est donc un **tableau de proportionnalité**. On calcule une longueur manquante comme en proportionnalité, par **produit en croix** ou avec le coefficient.

## Calculer une longueur

On donne $AM = 3$ cm, $AB = 5$ cm, $AC = 7{,}5$ cm et $BC = 6$ cm, avec $(MN) \parallel (BC)$. On cherche $AN$ et $MN$.

$$\frac{3}{5} = \frac{AN}{7{,}5} = \frac{MN}{6}$$

- $AN = \dfrac{3 \times 7{,}5}{5} = 4{,}5$ cm.
- $MN = \dfrac{3 \times 6}{5} = 3{,}6$ cm.

Vérification : le coefficient de réduction est $\frac{3}{5} = 0{,}6$, et on a bien $7{,}5 \times 0{,}6 = 4{,}5$ et $6 \times 0{,}6 = 3{,}6$.

## Bien rédiger

Comme pour Pythagore, on écrit dans l'ordre : ce qu'on sait, la propriété, le calcul.

> Les points $A$, $M$, $B$ sont alignés, ainsi que $A$, $N$, $C$, et les droites $(MN)$ et $(BC)$ sont parallèles.
> D'après le théorème de Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.

On remplace ensuite par les longueurs connues, on garde les deux rapports utiles, et on calcule.

## Exemple guidé

Sur le schéma d'un toit, la poutre $[MN]$ est parallèle au sol $[BC]$. On sait que $AB = 8$ m, $BC = 10$ m et $MN = 6$ m, avec $M$ sur $[AB]$. Calcule $AM$, puis $MB$.

1. **Configuration** : $M \in [AB]$, $N \in [AC]$, $(MN) \parallel (BC)$.
2. **Théorème** : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$.
3. **Rapports utiles** : $\dfrac{AM}{8} = \dfrac{6}{10}$.
4. **Calcul** : $AM = \dfrac{8 \times 6}{10} = 4{,}8$ m.
5. **Ce qui reste** : <mark>$MB = AB - AM = 8 - 4{,}8 = 3{,}2$ m</mark>. On ne peut pas l'obtenir directement par Thalès, car $MB$ n'est le côté d'aucun des deux triangles.

## Retour au problème

L'œil de Noé est le sommet commun $A$, au sol. Le pied du bâton est $M$, son sommet $N$ ; le pied de l'arbre est $B$, son sommet $C$. Le bâton et l'arbre sont verticaux, donc $(MN) \parallel (BC)$.

$$\frac{AM}{AB} = \frac{MN}{BC} \quad \text{donc} \quad \frac{2}{12} = \frac{1{,}5}{BC}$$

$$BC = \frac{12 \times 1{,}5}{2} = 9$$

<mark>L'arbre mesure 9 m</mark>. L'arbre est 6 fois plus loin que le bâton, il est donc 6 fois plus haut.

En 3e, le chapitre [théorème de Thalès](/maths/3e/theoreme-de-thales/cours/) ajoute la configuration « papillon » et la réciproque, qui sert à prouver que deux droites sont parallèles.

## Les pièges

- **Utiliser Thalès sans droites parallèles** : sans parallélisme, les longueurs ne sont pas proportionnelles.
- **Former $\frac{AM}{MB}$** : on compare un côté du petit triangle au côté **correspondant** du grand, $\frac{AM}{AB}$.
- **Mélanger les rapports** : chaque rapport est « petit triangle sur grand triangle », dans le même sens.
- **Trouver un coefficient de réduction plus grand que 1** : c'est que les rapports sont à l'envers.
