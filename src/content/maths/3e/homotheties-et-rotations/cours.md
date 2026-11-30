---
titre: "Homothéties et rotations"
court: "Homothéties et rotations"
description: "Rotation de centre O et d'angle donné, homothétie de centre O et de rapport k positif ou négatif, agrandissement et réduction, effet sur les longueurs, les aires et les volumes, expliqués avec un vidéoprojecteur et une grande roue. Exercices corrigés. 3e maths."
ordre: 10
publie: 2026-11-28T15:48:00
video:
  youtube: ""
piege: "**Si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$ et les volumes par $k^3$.** Doubler les côtés d'un carré multiplie son aire par 4, pas par 2."
pdf:
  cours: /pdf/maths/3e/homotheties-et-rotations-cours.pdf
  fiche: /pdf/maths/3e/homotheties-et-rotations-fiche.pdf
  exercices: /pdf/maths/3e/homotheties-et-rotations-exercices.pdf
suivant: sphere-et-sections
---

## Le problème

Un vidéoprojecteur affiche une image de 30 cm de large sur un écran de 1,5 m. Par combien sont multipliées les longueurs, et par combien l'aire de l'image ? Et comment décrire le mouvement d'une nacelle de grande roue ?

## L'idée : le vidéoprojecteur et la grande roue

Le vidéoprojecteur part d'un point, la lampe, et agrandit l'image : chaque point s'éloigne de la lampe en ligne droite, dans le même rapport. C'est une **homothétie**. Une nacelle de grande roue tourne autour de l'axe, en restant à la même distance du centre : c'est une **rotation**.

## La rotation

<div class="encadre">

Une **rotation** est définie par un **centre** $O$, un **angle** et un **sens** (horaire ou anti-horaire).
L'image de $M$ est le point $M'$ tel que $OM' = OM$ et $\widehat{MOM'}$ égal à l'angle donné, dans le sens donné.

</div>

**Construire l'image d'un point** : trace le cercle de centre $O$ passant par $M$, puis, au rapporteur, l'angle voulu à partir de $[OM)$. $M'$ est sur ce cercle.

La rotation **conserve** les longueurs, les angles, les aires et l'alignement : la figure tourne sans se déformer. Une rotation de 180° est une symétrie centrale.

## L'homothétie

<div class="encadre">

Une **homothétie** est définie par un **centre** $O$ et un **rapport** $k$ (non nul).

- Si $k > 0$ : $M'$ est sur la demi-droite $[OM)$, avec $OM' = k \times OM$.
- Si $k < 0$ : $M'$ est de l'autre côté de $O$, avec $OM' = |k| \times OM$.

</div>

<div class="etape o">

- $|k| > 1$ : c'est un **agrandissement**.
- $|k| < 1$ : c'est une **réduction**.
- $k = -1$ : c'est la symétrie de centre $O$.

</div>

L'homothétie conserve les **angles**, le parallélisme et l'alignement, mais pas les longueurs : elles sont multipliées par $|k|$. Une figure et son image ont la **même forme**.

## Longueurs, aires, volumes

<div class="encadre">

Dans un agrandissement ou une réduction de rapport $k$ :

- les **longueurs** sont multipliées par $\cbleu{k}$ ;
- les **aires** sont multipliées par $\cbleu{k^2}$ ;
- les **volumes** sont multipliés par $\cbleu{k^3}$.

</div>

**Pourquoi ?** Un carré de côté 1 agrandi de rapport 2 devient un carré de côté 2 : on peut y ranger $2 \times 2 = 4$ petits carrés. Un cube de côté 2 contient $2 \times 2 \times 2 = 8$ petits cubes.


## Construire l'image d'un point par une homothétie

Pour l'homothétie de centre $O$ et de rapport $k$ :

- si $k > 0$, l'image $M'$ est sur la demi-droite $[OM)$, avec $OM' = k \times OM$ ;
- si $k < 0$, $M'$ est **de l'autre côté** de $O$, avec $OM' = \lvert k \rvert \times OM$.

Avec $k = 2$, la figure est **agrandie** deux fois, du même côté. Avec $k = 0{,}5$, elle est **réduite** de moitié. Avec $k = -1$, c'est la symétrie de centre $O$.

## Ce qui est conservé

<div class="encadre">

| Transformation | Longueurs | Angles | Forme |
|---|---|---|---|
| translation, rotation, symétrie | conservées | conservés | identique |
| homothétie de rapport $k$ | multipliées par $\lvert k \rvert$ | conservés | même forme, autre taille |

</div>

## Agrandir et réduire

Dans un agrandissement ou une réduction de rapport $k$ :

- les **longueurs** sont multipliées par $k$ ;
- les **aires** par $k^2$ ;
- les **volumes** par $k^3$.

Une maquette au $\dfrac{1}{100}$ d'un immeuble a des longueurs 100 fois plus petites, une surface de façade $100^2 = 10\,000$ fois plus petite, et un volume $100^3 = 1\,000\,000$ de fois plus petit.

## Reconnaître une rotation

Une rotation est définie par un **centre**, un **angle** et un **sens**. Pour la décrire sur un pavage ou une rosace, on repère le point fixe autour duquel tout tourne, puis on mesure l'angle entre un point et son image.

## Exemple guidé

Une maquette de voiture est au $\dfrac{1}{20}$. Le réservoir de la vraie voiture contient 50 L. Que contiendrait celui de la maquette ?

1. Rapport de réduction : $k = \dfrac{1}{20}$.
2. Volumes multipliés par $k^3 = \dfrac{1}{8\,000}$.
3. $50 \text{ L} \div 8\,000 = 0{,}006\,25$ L, soit environ 6 mL.

## Retour au problème

1,5 m = 150 cm. Rapport : $k = \dfrac{150}{30} =$ <mark>5</mark>. Les longueurs sont multipliées par 5, l'aire par $5^2 = 25$. La lampe est le centre de l'homothétie.

La nacelle de grande roue subit une **rotation** de centre l'axe de la roue : elle reste à la même distance du centre, et son angle change avec le temps.

## Les pièges

- Si les longueurs doublent, l'aire est multipliée par 4, pas par 2.
- Une rotation a toujours un sens : précise-le.
- Avec $k$ négatif, l'image est de l'autre côté du centre, et la figure paraît retournée.
