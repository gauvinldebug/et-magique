---
titre: "Pyramides et cônes"
court: "Pyramides et cônes"
description: "Pyramide et cône de révolution, sommet, base, hauteur, apothème, patrons, volume égal au tiers de l'aire de la base fois la hauteur, comparaison avec le prisme et le cylindre, expliqués avec un cornet de glace et un sablier rempli trois fois. Exercices corrigés. 4e maths."
ordre: 10
suivant: introduction-aux-fonctions
publie: 2026-11-28T15:39:00
video:
  youtube: ""
piege: "**Le volume d'une pyramide ou d'un cône est le tiers de celui du prisme ou du cylindre de même base et même hauteur.** Oublier de diviser par 3 donne un volume trois fois trop grand."
pdf:
  cours: /pdf/maths/4e/pyramides-et-cones-cours.pdf
  fiche: /pdf/maths/4e/pyramides-et-cones-fiche.pdf
  exercices: /pdf/maths/4e/pyramides-et-cones-exercices.pdf
---

## Le problème

Un cornet de glace a la forme d'un cône de 3 cm de rayon et de 12 cm de haut. Combien de glace peut-il contenir, sans compter la boule du dessus ? Et la pyramide du Louvre, à base carrée de 35 m de côté et haute de 21,6 m, quel volume d'air enferme-t-elle ?

## L'idée : le sablier rempli trois fois

Prends un récipient en forme de cône et un cylindre de même base et de même hauteur. Remplis le cône de sable et verse-le dans le cylindre : il faut exactement **trois** cônes pour remplir le cylindre. Le cône contient donc le tiers du cylindre. C'est pareil pour une pyramide et le prisme qui l'entoure.

## La pyramide

<div class="encadre">

Une **pyramide** est un solide qui a :

- une **base** qui est un polygone ;
- des **faces latérales** qui sont des **triangles** ayant un sommet commun, le **sommet** de la pyramide.

La **hauteur** est le segment issu du sommet et perpendiculaire à la base (ou sa longueur).

</div>

Une pyramide est **régulière** si sa base est un polygone régulier (triangle équilatéral, carré…) et si le pied de la hauteur est le centre de la base. Ses faces latérales sont alors des triangles isocèles identiques. Une pyramide dont la base a $n$ côtés a $n + 1$ faces, $n + 1$ sommets et $2n$ arêtes.

## Le cône de révolution

<div class="encadre">

Un **cône de révolution** est obtenu en faisant tourner un triangle rectangle autour d'un des côtés de l'angle droit. Sa **base** est un disque, son **sommet** est relié à chaque point du cercle par une **génératrice**.

</div>

La hauteur relie le sommet au centre du disque de base. La génératrice, la hauteur et le rayon forment un triangle rectangle : on peut donc utiliser le **théorème de Pythagore** pour calculer l'une à partir des deux autres.

## Le patron

- Pyramide : la base, et autour d'elle les triangles des faces latérales, rabattus comme les pétales d'une fleur.
- Cône : un disque et un **secteur de disque** (une part de tarte), dont le rayon est la génératrice.

## Le volume

<div class="encadre">

$$V = \frac{1}{3} \times \cbleu{\mathcal{A}_{\text{base}}} \times \corange{h}$$
Pour un cône : $V = \dfrac{1}{3} \times \cbleu{\pi r^2} \times \corange{h}$.

</div>

C'est exactement le tiers du volume du prisme ou du cylindre de même base et de même hauteur.


## Calculer une hauteur avec Pythagore

Souvent, on connaît le **rayon** et la **génératrice** d'un cône (la longueur de son bord penché), mais pas sa hauteur. La hauteur, le rayon et la génératrice forment un **triangle rectangle** :

$$h^2 + r^2 = g^2$$

Un cône de rayon 3 cm et de génératrice 5 cm a pour hauteur $h = \sqrt{25 - 9} = 4$ cm.

## Le volume en pratique

$$V = \dfrac{\text{aire de la base} \times \text{hauteur}}{3}$$

- Pyramide à base carrée de côté 6 cm et de hauteur 10 cm : $V = \dfrac{36 \times 10}{3} = 120\ \text{cm}^3$.
- Cône de rayon 3 cm et de hauteur 4 cm : $V = \dfrac{\pi \times 9 \times 4}{3} = 12\pi \approx 37{,}7\ \text{cm}^3$.

## Convertir les volumes

Pour les volumes, on change d'unité de 3 rangs en 3 rangs :

$$1\ \text{dm}^3 = 1\,000\ \text{cm}^3 = 1\ \text{L} \qquad 1\ \text{cm}^3 = 1\ \text{mL}$$

Un cône de glace de $37{,}7\ \text{cm}^3$ contient donc environ 38 mL.

## Comparer prisme et pyramide

À base et hauteur égales, la pyramide a un volume **trois fois plus petit** que le prisme droit, et le cône trois fois plus petit que le cylindre. C'est l'expérience du sablier : il faut verser trois cônes pleins pour remplir le cylindre de même base et de même hauteur.

## Exemple guidé

Une pyramide a pour base un rectangle de 6 cm sur 4 cm et une hauteur de 9 cm.

1. Aire de la base : $6 \times 4 = 24$ cm².
2. Volume : $\dfrac{1}{3} \times 24 \times 9 = 72$ cm³.
3. Le pavé de même base et même hauteur aurait $24 \times 9 = 216$ cm³ : on retrouve bien le tiers.

## Retour au problème

**Le cornet** : $V = \dfrac{1}{3} \times \pi \times 3^2 \times 12 = 36\pi \approx 113$ cm³, soit environ <mark>11 cL de glace</mark> (car 1 cL = 10 cm³).

**La pyramide du Louvre** : $V = \dfrac{1}{3} \times 35^2 \times 21{,}6 = \dfrac{1}{3} \times 1\,225 \times 21{,}6 = 8\,820$ m³.

## Les pièges

- N'oublie pas le $\dfrac{1}{3}$ : c'est la seule différence avec le prisme.
- La hauteur n'est pas la longueur d'une arête latérale, ni la génératrice du cône.
- Au carré, on met le **rayon**, pas le diamètre.
