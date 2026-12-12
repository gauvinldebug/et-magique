---
titre: "Comment une onde transporte-t-elle de l'énergie et de l'information ?"
court: "Ondes et information"
description: "Physique-chimie et mathématiques première STI2D, ondes et information : ondes mécaniques et électromagnétiques, propagation sans transport de matière, ondes longitudinales et transversales, guide d'onde, ondes périodiques et sinusoïdales, période, fréquence, longueur d'onde, célérité, relation λ = c × T, transmission, réflexion, absorption, transport d'information. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**Une onde transporte de l'énergie, pas de la matière.** Quand une vague passe sous un bouchon, le bouchon monte et descend mais reste sur place. Ce qui avance, c'est la perturbation. Ne confonds pas la célérité de l'onde avec la vitesse des particules du milieu."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/ondes-et-transport-de-l-information-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/ondes-et-transport-de-l-information-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/ondes-et-transport-de-l-information-exercices.pdf
suivant: ondes-sonores-et-ultrasonores
---

## Ce que tu vas comprendre

Ton téléphone, le Wi-Fi d'une maison connectée, une échographie, un sismographe : tous utilisent des **ondes**. Ce chapitre définit ce qu'est une onde, distingue les **ondes mécaniques** des **ondes électromagnétiques**, décrit les ondes **périodiques** avec leurs grandeurs (période, fréquence, longueur d'onde, célérité), et explique comment une onde peut **porter de l'information**.

## L'idée : la ola dans un stade

Dans une ola, chaque spectateur se lève puis se rassoit, sans quitter sa place. Pourtant, la vague fait le tour du stade. Une onde, c'est exactement ça : une **perturbation** qui se transmet de proche en proche, alors que chaque élément du milieu reste à peu près où il est.

## Les mots du sujet

<div class="encadre">

- **Onde** : propagation d'une perturbation, avec transfert d'énergie **sans transport de matière**.
- **Onde mécanique** : a besoin d'un milieu matériel (son dans l'air, vague, onde sismique, onde sur une corde).
- **Onde électromagnétique** : se propage aussi dans le **vide** (lumière, ondes radio, Wi-Fi, rayons X).
- **Onde transversale** : la perturbation est perpendiculaire à la direction de propagation (corde, vague). **Longitudinale** : parallèle (son, ressort comprimé).
- **Célérité** $c$ en m/s : vitesse de propagation de l'onde.

</div>

## 1. Propagation

Une onde mécanique se propage dans un milieu élastique : chaque point transmet la perturbation à son voisin. Sa célérité dépend du milieu : environ 340 m/s pour le son dans l'air, 1 500 m/s dans l'eau, 5 000 m/s dans l'acier.

Une onde électromagnétique n'a pas besoin de support : la lumière du Soleil traverse le vide spatial. Dans le vide, sa célérité est $c = 3{,}00 \times 10^8$ m/s.

Un **guide d'onde** canalise l'onde pour l'empêcher de s'étaler : tuyau acoustique, fibre optique, câble coaxial.

## 2. Ondes périodiques et sinusoïdales

Une onde est **périodique** quand la perturbation se répète identique à elle-même. Elle a une double périodicité :

- **dans le temps** : en un point, le phénomène se répète toutes les **périodes** $T$ (en s) ; la **fréquence** est $f = \dfrac{1}{T}$ (en Hz) ;
- **dans l'espace** : à un instant donné, le motif se répète toutes les **longueurs d'onde** $\lambda$ (en m).

La longueur d'onde est la distance parcourue par l'onde pendant une période :

$$
\lambda = c \times T = \frac{c}{f}
$$

Une onde **sinusoïdale** se décrit en chaque point par une fonction du type $y(t) = A \sin(\omega t + \varphi)$, d'**amplitude** $A$ et de pulsation $\omega = 2\pi f$ : c'est le lien avec le chapitre de trigonométrie.

**Mesures** : la période se lit sur un oscilloscope (on mesure plusieurs périodes pour plus de précision) ; la longueur d'onde se mesure en déplaçant un récepteur jusqu'à retrouver un signal en phase.

## 3. Transmission, réflexion, absorption

Quand une onde rencontre un obstacle ou un changement de milieu, une partie est **réfléchie** (écho, miroir), une partie **transmise** (le son traverse un mur), une partie **absorbée** (convertie en chaleur dans un matériau isolant). Ces phénomènes servent à mesurer des distances (sonar, radar, télémètre) ou à se protéger (isolation phonique, cage de Faraday).

## 4. Onde et information

Une onde porte une **information** si l'on fait varier une de ses caractéristiques : amplitude, fréquence, présence ou absence (code). La radio AM fait varier l'amplitude, la radio FM la fréquence ; une fibre optique transmet des impulsions lumineuses qui codent des 0 et des 1. Les objets connectés d'une maison (domotique) échangent ainsi des informations par ondes radio.

## Exemple guidé

Une antenne Wi-Fi émet à la fréquence de 2,4 GHz. Quelle est la longueur d'onde ? Combien de temps met le signal pour franchir 30 m ?

1. **Longueur d'onde** : $\lambda = \dfrac{3{,}00 \times 10^8}{2{,}4 \times 10^9} = 0{,}125$ m, soit 12,5 cm.
2. **Durée** : $\Delta t = \dfrac{30}{3{,}00 \times 10^8} = 1{,}0 \times 10^{-7}$ s, soit 0,1 microseconde.

## Deuxième exemple guidé, commenté

**a) L'orage.** Tu vois un éclair, puis tu entends le tonnerre 3,0 s plus tard. À quelle distance est l'orage ?

La lumière arrive presque instantanément ; le son voyage à environ 340 m/s. Distance : $d = 340 \times 3{,}0 \approx 1\,000$ m. *Commentaire* : c'est la règle « 3 secondes par kilomètre ». Elle marche parce que les deux ondes partent ensemble mais n'ont pas du tout la même célérité.

**b) Le satellite géostationnaire.** Un signal de télévision monte vers un satellite à 36 000 km d'altitude et redescend. Quel retard ?

Trajet total : 72 000 km, soit $7{,}2 \times 10^7$ m, à $3{,}00 \times 10^8$ m/s : $\Delta t = 0{,}24$ s.

*Commentaire* : un quart de seconde, c'est négligeable pour regarder un film, mais gênant pour une conversation ou un jeu en ligne. C'est pourquoi on préfère la fibre optique ou des satellites en orbite basse (quelques centaines de kilomètres) quand il faut une réponse rapide. La célérité de l'onde, même énorme, fixe une limite que la technologie ne peut pas dépasser.

## Les pièges

- Croire que l'onde transporte la matière.
- Confondre période (temps) et longueur d'onde (distance).
- Oublier de convertir les GHz ou MHz en Hz.
