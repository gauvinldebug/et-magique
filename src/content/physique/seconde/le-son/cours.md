---
titre: Émission, propagation et perception du son
court: Le son
description: Émission d'un son par vibration, propagation dans un milieu matériel, vitesse du son, signal périodique, période et fréquence, hauteur et timbre, domaine audible, niveau d'intensité sonore et risques auditifs, avec l'image d'une bousculade dans une file d'attente. Exercices corrigés. Seconde physique-chimie.
ordre: 7
publie: 2026-11-24T01:46:00
video:
  youtube: ""
piege: "**La hauteur d'un son, c'est sa fréquence, pas son volume.** Un son aigu a une grande fréquence, un son fort a une grande intensité. On peut chanter un son grave très fort."
pdf:
  cours: /pdf/physique/seconde/le-son-cours.pdf
  fiche: /pdf/physique/seconde/le-son-fiche.pdf
  exercices: /pdf/physique/seconde/le-son-exercices.pdf
suivant: la-lumiere
---

## Le problème

Pendant un orage, tu vois l'éclair, puis tu entends le tonnerre quelques secondes plus tard. Un violon et une flûte jouent la même note, et pourtant tu les distingues les yeux fermés. Dans l'espace, une explosion ne fait aucun bruit. Tout cela s'explique par la façon dont le son naît, voyage et arrive à ton oreille.

## L'idée : la bousculade dans la file d'attente

Dans une file d'attente serrée, quelqu'un bouscule la personne de devant. Elle bouscule la suivante, qui bouscule la suivante… La poussée remonte toute la file, alors que chacun n'a fait qu'un petit pas en avant puis en arrière.

Le son, c'est pareil. Une source qui vibre pousse les molécules d'air voisines, qui poussent leurs voisines. <mark>Ce qui voyage, c'est la poussée, pas l'air.</mark> Et sans file, sans molécules, la poussée ne peut pas se transmettre : dans le vide, pas de son.

## L'émission

Un son est produit par un objet qui **vibre** : la corde d'une guitare, la membrane d'un haut-parleur, les cordes vocales. Souvent, une **caisse de résonance** (le corps de la guitare) amplifie la vibration.

## La propagation

<div class="encadre">

Le son se propage dans un **milieu matériel** (gaz, liquide, solide), **jamais dans le vide**.

Sa vitesse dépend du milieu :

| Milieu | Vitesse du son |
|---|---|
| air (20 °C) | environ $340\ \mathrm{m \cdot s^{-1}}$ |
| eau | environ $1500\ \mathrm{m \cdot s^{-1}}$ |
| acier | environ $5000\ \mathrm{m \cdot s^{-1}}$ |

$$
v = \frac{d}{\Delta t}
$$

</div>

La lumière va presque un million de fois plus vite ($3 \times 10^{8}\ \mathrm{m \cdot s^{-1}}$). Pour l'orage, on voit l'éclair quasi instantanément, et le son met environ **3 secondes par kilomètre**.

## Le signal sonore périodique

Un micro relié à un oscilloscope transforme le son en tension. Si le motif se répète identique à lui-même, le signal est **périodique**.

<div class="encadre">

**Période** $T$ : durée d'un motif, en secondes.

**Fréquence** $f$ : nombre de motifs par seconde, en hertz ($\mathrm{Hz}$).

$$
f = \frac{1}{T}
$$

</div>

Sur un oscillogramme, on mesure plusieurs périodes d'un coup pour plus de précision.

## Ce que perçoit l'oreille

<div class="etape o">

- **Hauteur** : liée à la **fréquence**. Plus la fréquence est grande, plus le son est aigu. Le la du diapason vaut 440 Hz.
- **Timbre** : lié à la **forme** du signal. Un son **pur** a une forme sinusoïdale (diapason). Un instrument produit un son **complexe**, de même fréquence mais de forme différente : c'est le timbre qui distingue le violon de la flûte.
- **Intensité** : liée à l'**amplitude**. Plus la vibration est ample, plus le son est fort.

</div>

**Domaine audible.** L'oreille humaine perçoit les sons de **20 Hz à 20 000 Hz** environ. En dessous : infrasons (éléphants). Au-dessus : ultrasons (chauves-souris, échographie).

<div class="labo" data-labo="son"></div>

## Le niveau d'intensité sonore

On mesure la force d'un son avec un sonomètre, en **décibels** (dB). L'échelle n'est pas proportionnelle : quelques décibels de plus correspondent à une intensité beaucoup plus grande.

| Situation | Niveau |
|---|---|
| seuil d'audibilité | 0 dB |
| conversation | 60 dB |
| rue animée | 80 dB |
| concert, boîte de nuit | 100 à 110 dB |
| seuil de douleur | 120 dB |

À partir de **85 dB**, une exposition prolongée abîme l'oreille, de façon définitive. Les cellules de l'oreille interne ne repoussent pas.

## Exemple guidé

Pendant un orage, 6 secondes séparent l'éclair et le tonnerre. Puis on enregistre une note : 4 motifs complets du signal durent 10 ms. Calcule la distance de l'orage et la fréquence de la note.

1. **La lumière** arrive presque instantanément : $3{,}0 \times 10^8\ \mathrm{m/s}$, elle met quelques microsecondes.
2. **Le son** voyage à environ $340\ \mathrm{m/s}$ dans l'air : $d = v \times \Delta t = 340 \times 6 = 2\,040\ \mathrm{m}$. L'orage est à environ 2 km.
3. **La période** : 4 motifs en 10 ms, donc $T = \dfrac{10}{4} = 2{,}5\ \mathrm{ms}$.
4. **La fréquence** : $f = \dfrac{1}{T} = \dfrac{1}{2{,}5 \times 10^{-3}} = 400\ \mathrm{Hz}$.

On mesure la période sur plusieurs motifs plutôt qu'un seul : l'erreur de lecture est divisée d'autant.

## Retour au problème

Le tonnerre arrive après l'éclair parce que <mark>le son est presque un million de fois plus lent que la lumière</mark>. Le violon et la flûte jouent la même fréquence, mais leurs signaux n'ont pas la même forme : c'est le timbre. Dans l'espace, il n'y a pas de milieu matériel pour transmettre la vibration, donc aucun son.

## Les pièges

- **Hauteur** = fréquence, **intensité** = amplitude.
- Pas de son dans le vide.
- La période se lit sur l'axe du **temps** : convertir les ms en s avant de calculer $f$.
- Deux sons de même hauteur peuvent avoir des **timbres** différents.
