---
titre: "Comment le son se propage-t-il et comment le mesurer ?"
court: "Ondes sonores et ultrasonores"
description: "Physique-chimie et mathématiques première STI2D, ondes et information : propagation des ondes sonores et ultrasonores dans un milieu matériel, célérité, réflexion et écho, mesure de distance, intensité et puissance acoustiques, niveau d'intensité sonore en décibels, hauteur et fréquence, domaines audible, infrasons et ultrasons, échographie. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 13
publie: 2026-11-28T18:13:00
video:
  youtube: ""
piege: "**Les décibels ne s'additionnent pas.** Deux machines de 80 dB chacune ne font pas 160 dB, mais seulement 83 dB : doubler l'intensité sonore n'ajoute que 3 dB. L'échelle des décibels est logarithmique, comme le logarithme décimal du cours de maths."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/ondes-sonores-et-ultrasonores-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/ondes-sonores-et-ultrasonores-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/ondes-sonores-et-ultrasonores-exercices.pdf
suivant: ondes-electromagnetiques-et-sources-lumineuses
---

## Ce que tu vas comprendre

Le bruit d'un atelier, l'isolation d'un logement, un capteur de recul de voiture, une échographie : tous mettent en jeu des **ondes sonores** ou **ultrasonores**. Ce chapitre décrit leur propagation, l'utilisation de l'**écho** pour mesurer des distances, et les grandeurs qui décrivent ce que l'oreille perçoit : **fréquence** et **intensité**, avec l'échelle des **décibels**.

## L'idée : des wagons qui se tamponnent

Le son se propage comme une file de wagons qui se tamponnent : le premier pousse le deuxième, qui pousse le troisième, et ainsi de suite. Dans l'air, ce sont des tranches d'air qui se compriment et se détendent. Sans wagons, c'est-à-dire dans le vide, rien ne se transmet.

## Les mots du sujet

<div class="encadre">

- **Onde sonore** : onde mécanique **longitudinale**, compressions et dilatations successives du milieu.
- **Domaine audible** : de 20 Hz à 20 000 Hz environ. En dessous : **infrasons** ; au-dessus : **ultrasons**.
- **Hauteur** d'un son : liée à sa **fréquence** (aigu = fréquence élevée, grave = basse).
- **Intensité acoustique** $I$ en W/m² : puissance sonore reçue par unité de surface.
- **Niveau d'intensité sonore** $L$ en décibels (dB) : grandeur qui traduit la sensation de « force » du son.

</div>

## 1. Propagation et célérité

Un milieu matériel est **nécessaire** : solide, liquide ou gaz. La célérité dépend du milieu et de la température : environ 340 m/s dans l'air à 20 °C, 1 500 m/s dans l'eau et les tissus mous du corps, plusieurs milliers de m/s dans les solides. Une cloche dans laquelle on fait le vide devient silencieuse.

## 2. Réflexion et mesure de distance

Une onde sonore qui rencontre un obstacle est en partie **réfléchie** : c'est l'**écho**. En mesurant la durée $\Delta t$ entre l'émission et la réception, on obtient la distance à l'obstacle :

$$
d = \frac{c \times \Delta t}{2}
$$

car l'onde fait l'aller et le retour. Applications : capteur de recul, télémètre à ultrasons, sonar, échographie.

**Échographie** : une sonde envoie des ultrasons (quelques MHz) dans le corps ; à chaque changement de tissu, une partie est réfléchie. La sonde mesure les retards des échos et l'ordinateur reconstitue une image. Les ultrasons sont sans danger aux puissances utilisées, d'où leur usage pour suivre une grossesse.

## 3. Intensité, puissance et décibels

Une source de puissance acoustique $P$ répartit son énergie sur une surface $S$ : $I = \dfrac{P}{S}$. Plus on s'éloigne, plus la surface grandit et plus l'intensité diminue.

L'oreille perçoit des intensités de $10^{-12}$ W/m² (seuil d'audibilité $I_0$) à environ 1 W/m² (seuil de douleur). Pour une échelle plus pratique, on utilise le niveau sonore :

$$
L = 10 \log\left(\frac{I}{I_0}\right) \qquad I_0 = 10^{-12} \text{ W/m}^2
$$

- multiplier l'intensité par 2 ajoute **3 dB** ;
- multiplier l'intensité par 10 ajoute **10 dB**.

Repères : conversation 60 dB ; rue animée 70 dB ; atelier bruyant 90 dB ; concert 105 dB ; seuil de douleur 120 dB. Au-delà de 85 dB en exposition prolongée, l'oreille s'abîme : protections auditives obligatoires au travail.

La **perception** d'un son dépend de deux grandeurs : son **amplitude** (qui fixe l'intensité) et sa **fréquence** (qui fixe la hauteur).

## Exemple guidé

Un capteur de recul émet un ultrason et reçoit l'écho après 5,0 ms. Une machine produit 85 dB ; on en ajoute une deuxième identique.

1. **Distance** : $d = \dfrac{340 \times 0{,}005}{2} = 0{,}85$ m.
2. **Deux machines** : l'intensité double, le niveau passe à $85 + 3 = 88$ dB.
3. **Conséquence** : au-delà de 85 dB, il faut porter des protections.

## Deuxième exemple guidé, commenté

**a) L'échographie.** Dans le corps humain, les ultrasons se propagent à environ 1 540 m/s. Un écho revient 65 µs après l'émission. À quelle profondeur se trouve l'organe qui l'a renvoyé ?

L'onde fait l'aller et le retour : $d = \dfrac{v \times \Delta t}{2} = \dfrac{1\,540 \times 65 \times 10^{-6}}{2} \approx 0{,}050$ m, soit 5 cm.

*Commentaire* : on utilise la célérité **dans le milieu traversé**, pas celle dans l'air (340 m/s), qui donnerait une profondeur fausse. L'échographe mesure des milliers d'échos par seconde à différentes profondeurs pour construire une image.

**b) S'éloigner d'une machine.** Une machine produit 90 dB à 1 m. Si le son se répartit dans toutes les directions, l'intensité est divisée par 100 quand la distance est multipliée par 10. Le niveau perd alors $10\log(100) = 20$ dB : à 10 m, il reste 70 dB.

*Commentaire* : s'éloigner est une protection efficace, mais limitée. Il faut multiplier la distance par 10 pour gagner 20 dB. Dans un atelier, où le son se réfléchit sur les murs, le gain est encore plus faible : d'où les casques et les cabines insonorisées.

## Les pièges

- Additionner des décibels.
- Oublier de diviser par 2 pour un écho.
- Confondre la hauteur d'un son (fréquence) et sa force (intensité).
