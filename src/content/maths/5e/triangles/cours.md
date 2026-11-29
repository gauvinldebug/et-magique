---
titre: Les triangles
court: Triangles
description: L'inégalité triangulaire, construire un triangle, la somme des angles d'un triangle, les triangles particuliers, la médiatrice et la hauteur, expliqués avec trois baguettes qu'on essaie d'assembler, avec des exercices corrigés pas à pas. 5e maths.
ordre: 5
suivant: symetrie-centrale
publie: 2026-11-23T01:23:00
video:
  youtube: ""
piege: >-
  **Le plus grand côté doit être plus petit que la somme des deux autres.** Avec 3 cm, 4 cm et 8 cm, les deux petites baguettes ne se rejoignent pas : $3 + 4 = 7 < 8$. Pas de triangle. Avec 3, 4 et 7, le triangle est « aplati » : les trois points sont alignés.
pdf:
  cours: /pdf/maths/5e/triangles-cours.pdf
  fiche: /pdf/maths/5e/triangles-fiche.pdf
  exercices: /pdf/maths/5e/triangles-exercices.pdf
---

## Le problème

Zoé a trois baguettes de 4 cm, 5 cm et 10 cm. Peut-elle former un triangle en les mettant bout à bout ? Et dans un triangle dont deux angles mesurent 65° et 40°, combien mesure le troisième ?

## L'idée : les trois baguettes

Pour fabriquer un triangle, on pose trois baguettes bout à bout. Si la plus grande est **trop longue**, les deux autres ont beau s'ouvrir au maximum, elles **ne se rejoignent pas**. Le chemin direct (la grande baguette) est toujours plus court que le détour par les deux autres.

Et si on découpe les trois coins d'un triangle en papier pour les recoller côte à côte, ils forment toujours un **angle plat** : 180°.

## L'inégalité triangulaire

<div class="encadre">

Dans un triangle $ABC$, chaque côté est plus petit que la somme des deux autres :
$$AB < AC + CB.$$

**Pour savoir si on peut construire un triangle**, il suffit de vérifier que le **plus grand côté** est plus petit que la somme des deux autres.

Si $AB = AC + CB$, le point $C$ est **sur le segment** $[AB]$ : le triangle est aplati.

</div>

## Construire un triangle

On peut construire un triangle si on connaît :

- ses **trois longueurs** (au compas) ;
- **deux longueurs et l'angle entre elles** (règle et rapporteur) ;
- **une longueur et les deux angles** qui la touchent.

## La somme des angles

<div class="encadre">

Dans tout triangle, la somme des mesures des trois angles est égale à $\mathbf{180°}$.
$$\widehat{A} + \widehat{B} + \widehat{C} = 180°$$

</div>

Conséquences :

- dans un triangle **équilatéral**, chaque angle mesure $60°$ ;
- dans un triangle **rectangle**, les deux angles aigus font $90°$ à eux deux ;
- dans un triangle **isocèle**, les deux angles à la base sont égaux.

## Droites remarquables

<div class="encadre">

- La **médiatrice** d'un segment est la droite perpendiculaire à ce segment qui passe par son milieu. Tout point de la médiatrice est à **égale distance** des deux extrémités.
- Une **hauteur** d'un triangle est une droite qui passe par un sommet et qui est perpendiculaire au côté opposé.

Les trois médiatrices d'un triangle se coupent en un point : le centre du **cercle circonscrit**, qui passe par les trois sommets.

</div>


## Construire un triangle avec ses trois longueurs

Pour construire $ABC$ avec $AB = 6$ cm, $AC = 4$ cm et $BC = 5$ cm :

1. on vérifie d'abord que c'est possible : $6 < 4 + 5$ ;
2. on trace le plus grand côté, $[AB]$ de 6 cm ;
3. on trace un arc de cercle de centre $A$ et de rayon 4 cm ;
4. on trace un arc de cercle de centre $B$ et de rayon 5 cm ;
5. le point $C$ est à l'intersection des deux arcs.

Les arcs se coupent en deux points, un de chaque côté de $[AB]$ : il y a deux triangles possibles, symétriques l'un de l'autre.

## Pourquoi la somme des angles fait 180°

Trace un triangle $ABC$ et la droite parallèle à $(BC)$ qui passe par $A$. Les angles $\widehat{B}$ et $\widehat{C}$ se retrouvent de part et d'autre de $\widehat{A}$, le long de cette parallèle, grâce aux angles alternes-internes (voir le chapitre [angles et parallélisme](/maths/5e/angles-et-parallelisme/cours/)). Les trois angles forment donc un **angle plat** : 180°.

## Exemple guidé

Dans un triangle $ABC$ isocèle en $A$, l'angle $\widehat{BAC}$ mesure 40°. Combien mesurent les deux autres angles ?

1. **Somme des angles** : $\widehat{B} + \widehat{C} = 180° - 40° = 140°$.
2. **Triangle isocèle** : les angles à la base sont égaux, $\widehat{B} = \widehat{C}$.
3. **Partage** : $140° \div 2 = 70°$.
4. **Conclusion** : <mark>$\widehat{ABC} = \widehat{ACB} = 70°$</mark>. Vérification : $40 + 70 + 70 = 180$.

## Retour au problème

Le plus grand côté mesure 10 cm, et $4 + 5 = 9 < 10$. <mark>Zoé ne peut pas former de triangle</mark>.

Le troisième angle : $180° - 65° - 40° = 75°$. <mark>Il mesure 75°</mark>.

En 4e, le [théorème de Pythagore](/maths/4e/theoreme-de-pythagore/cours/) permettra de calculer des longueurs dans les triangles rectangles.

## Les pièges

- **Tester l'inégalité avec le mauvais côté** : on compare toujours le **plus grand** côté à la somme des deux autres.
- **Penser qu'une égalité donne un triangle** : si $AB = AC + CB$, le triangle est aplati.
- **Oublier que la hauteur peut être à l'extérieur** du triangle quand il a un angle obtus.
- **Se tromper d'angle à la base** dans un triangle isocèle : ce sont les angles qui touchent la base, pas l'angle au sommet.
