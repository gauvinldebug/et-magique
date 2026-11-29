---
titre: "Comment mesurer un indice ou une concentration avec la lumière ?"
court: "Réfraction et polarisation"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : indice de réfraction, lois de Snell-Descartes de la réflexion et de la réfraction, angle de réfraction limite, réflexion totale et ses conditions, mesure d'un indice, réfractomètre, polarisation d'une onde électromagnétique et direction du champ électrique, lumière naturelle, polarisée rectilignement ou partiellement, polariseur et analyseur, polarimètre, activité optique et chiralité, loi de Biot, pouvoir rotatoire d'un mélange, dosage d'une espèce optiquement active. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 14
publie: 2026-11-28T19:14:00
video:
  youtube: ""
piege: "**La réflexion totale ne se produit que lorsque la lumière va d'un milieu plus réfringent vers un milieu moins réfringent.** De l'air vers l'eau, il y a toujours un rayon réfracté ; c'est de l'eau vers l'air, au-delà de 48,8°, que toute la lumière est réfléchie."
pdf:
  cours: /pdf/spcl/terminale/refraction-reflexion-totale-et-polarisation-cours.pdf
  fiche: /pdf/spcl/terminale/refraction-reflexion-totale-et-polarisation-fiche.pdf
  exercices: /pdf/spcl/terminale/refraction-reflexion-totale-et-polarisation-exercices.pdf
suivant: interferences-reseaux-et-effet-doppler
---

## Ce que tu vas comprendre

La lumière change de direction en passant d'un milieu à un autre : c'est la **réfraction**. Mesurer cette déviation donne l'**indice** d'un liquide, et donc sa composition (teneur en sucre d'un jus, pureté d'une huile). La lumière possède aussi une **polarisation**, que certaines molécules **chirales** font tourner : mesurer cet angle donne une **concentration**. Ce chapitre traite ces deux méthodes de mesure.

## L'idée : la voiture qui quitte la route

Une voiture roule sur une route goudronnée et une roue touche le sable en premier : elle ralentit, la voiture pivote. La lumière fait pareil en entrant dans un milieu où elle va moins vite : elle se rapproche de la normale. En sortant, c'est l'inverse, et si l'angle est trop rasant, elle ne sort plus du tout.

## Les mots du sujet

<div class="encadre">

- **Indice de réfraction** $n = c/v$ : air 1,00 ; eau 1,33 ; verre 1,5 ; diamant 2,42.
- **Normale** : droite perpendiculaire à la surface au point d'incidence ; les angles sont mesurés par rapport à elle.
- **Milieu plus réfringent** : milieu d'indice plus élevé, où la lumière va moins vite.
- **Polarisation** : direction selon laquelle oscille le **champ électrique** de l'onde.
- **Polariseur** : filtre qui ne transmet que la composante du champ électrique parallèle à sa direction ; un second polariseur, l'**analyseur**, sert à analyser la lumière.

</div>

## 1. Les lois de Snell-Descartes

Un rayon incident arrive sur la surface de séparation de deux milieux d'indices $n_1$ et $n_2$.

- **Réflexion** : le rayon réfléchi est dans le plan d'incidence, et l'angle de réflexion est égal à l'angle d'incidence.
- **Réfraction** : le rayon réfracté est dans le plan d'incidence, et

$$
n_1 \sin i_1 = n_2 \sin i_2
$$

Si $n_2 > n_1$, le rayon se rapproche de la normale ; si $n_2 < n_1$, il s'en écarte.

## 2. Angle limite et réflexion totale

Quand la lumière passe d'un milieu plus réfringent vers un milieu moins réfringent ($n_1 > n_2$), l'angle de réfraction atteint 90° pour un angle d'incidence $i_\ell$, l'**angle limite** :

$$
\sin i_\ell = \frac{n_2}{n_1}
$$

Au-delà, il n'y a plus de rayon réfracté : toute la lumière est réfléchie, c'est la **réflexion totale**. Conditions : $n_1 > n_2$ **et** $i_1 > i_\ell$. Pour le passage verre-air ($n = 1{,}50$), $i_\ell \approx 41{,}8$° ; eau-air, 48,8°.

Applications : fibre optique, prismes des jumelles, réfractomètre.

## 3. Mesurer un indice

- **Avec un demi-cylindre** de matériau : on fait varier l'angle d'incidence, on mesure l'angle de réfraction, on trace $\sin i_1$ en fonction de $\sin i_2$ : la pente donne le rapport des indices.
- **Par l'angle limite** : on cherche l'angle à partir duquel le rayon réfracté disparaît.
- **Avec un réfractomètre** : l'appareil exploite l'angle limite et affiche directement l'indice, ou le degré Brix (teneur en sucre) d'un jus.

## 4. La polarisation

Une onde électromagnétique a un champ électrique perpendiculaire à sa direction de propagation.

- **Lumière naturelle** (Soleil, lampe) : la direction du champ change au hasard très rapidement ; elle est **non polarisée**.
- **Lumière polarisée rectilignement** : le champ garde une direction fixe. C'est le cas après un polariseur, et souvent pour un laser.
- **Lumière partiellement polarisée** : lumière réfléchie par une surface d'eau ou une vitre, lumière du ciel bleu.

## 5. Polariseur et analyseur

- Une lumière naturelle traverse un polariseur : elle ressort **polarisée** selon la direction du polariseur, avec une intensité divisée par 2.
- Une lumière polarisée traverse un analyseur : l'intensité transmise est **maximale** si les directions sont parallèles, **nulle** si elles sont perpendiculaires (polariseurs **croisés**).

Pour savoir si une lumière est polarisée, on la regarde à travers un analyseur qu'on fait tourner : intensité constante si elle est naturelle, extinction totale si elle est polarisée rectilignement, variation sans extinction si elle est partiellement polarisée.

## 6. Activité optique et dosage

Une solution d'espèce **chirale** non racémique fait tourner la direction de polarisation d'un angle $\alpha$. Avec un **polarimètre** (polariseur, cuve, analyseur), on mesure cet angle. La **loi de Biot** relie l'angle à la concentration massique :

$$
\alpha = [\alpha] \times \ell \times c
$$

Pour un mélange de plusieurs espèces actives, les angles **s'additionnent** : $\alpha = \sum [\alpha]_i \,\ell\, c_i$. On dose ainsi un sucre (saccharose, glucose) dans une solution, ou on suit l'inversion du saccharose en glucose et fructose, dont le pouvoir rotatoire global change de signe.

## Exemple guidé

Un rayon passe de l'eau ($n = 1{,}33$) vers l'air, avec une incidence de 30°.

1. **Réfraction** : $\sin i_2 = 1{,}33 \times \sin 30° = 0{,}665$, donc $i_2 \approx 41{,}7$°.
2. **Angle limite** : $\sin i_\ell = 1/1{,}33 = 0{,}752$, donc $i_\ell \approx 48{,}8$°.
3. **Incidence de 60°** : supérieure à 48,8° : réflexion totale, aucun rayon ne sort.

## Les pièges

- Mesurer les angles par rapport à la surface et non à la normale.
- Chercher une réflexion totale de l'air vers l'eau.
- Croire qu'un seul polariseur suffit à savoir si une lumière est polarisée.
- Oublier que les pouvoirs rotatoires d'un mélange s'additionnent algébriquement.
