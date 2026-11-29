---
titre: "Où se forme l'image d'un objet à travers une lentille ?"
court: "Lentilles minces"
description: "Sciences physiques et chimiques en laboratoire, première STL : chambre noire et sténopé, modèle du rayon lumineux, objet et image réels, lentille mince convergente, centre optique, foyers objet et image, distance focale et vergence, rayons particuliers et construction de l'image, relation de conjugaison de Descartes, grandissement, condition de projection, focométrie par autocollimation et par la méthode de Bessel, incertitudes de type A, image virtuelle et loupe. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 12
publie: 2026-11-28T19:12:00
video:
  youtube: ""
piege: "**Dans la relation de conjugaison, les distances sont algébriques.** Un objet réel situé avant la lentille a une position OA négative. Écrire OA = +20 cm au lieu de −20 cm donne une image du mauvais côté et un grandissement de signe faux."
pdf:
  cours: /pdf/spcl/premiere/lentilles-minces-conjugaison-et-grandissement-cours.pdf
  fiche: /pdf/spcl/premiere/lentilles-minces-conjugaison-et-grandissement-fiche.pdf
  exercices: /pdf/spcl/premiere/lentilles-minces-conjugaison-et-grandissement-exercices.pdf
suivant: appareil-photo-ouverture-pose-et-profondeur-de-champ
---

## Ce que tu vas comprendre

Toute image optique, de l'appareil photo au vidéoprojecteur, repose sur le même principe : une **lentille** dévie les rayons lumineux pour les faire converger. Ce chapitre part du dispositif le plus simple, le **sténopé**, puis étudie la **lentille mince convergente** : ses foyers, la **construction graphique** de l'image, la **relation de conjugaison** et le **grandissement**. Il présente deux méthodes de mesure de la distance focale, l'**autocollimation** et la **méthode de Bessel**, et termine par la **loupe**, qui donne une image virtuelle.

## L'idée : l'entonnoir à lumière

Une lentille convergente ressemble à un entonnoir pour la lumière : tous les rayons issus d'un même point de l'objet, qui partent dans des directions différentes, sont rabattus vers un même point de l'autre côté. Ce point de rendez-vous est l'image.

## Les mots du sujet

<div class="encadre">

- **Rayon lumineux** : modèle qui représente le trajet de la lumière par une droite, dans un milieu homogène.
- **Centre optique** O : point au centre de la lentille ; un rayon qui y passe n'est pas dévié.
- **Foyer image** F' : point où convergent, après la lentille, les rayons arrivant parallèles à l'axe optique.
- **Foyer objet** F : point symétrique de F' par rapport à O ; un rayon passant par F ressort parallèle à l'axe.
- **Distance focale** $f' = \overline{OF'}$, en m ; **vergence** $V = \dfrac{1}{f'}$, en dioptries (δ).

</div>

## 1. Le sténopé

Une **chambre noire** est une boîte percée d'un petit trou, le sténopé. Chaque point de l'objet envoie un fin pinceau de lumière par le trou sur le fond de la boîte : on obtient une image **renversée**. Plus le trou est petit, plus l'image est nette, mais plus elle est sombre. La lentille résout ce dilemme : elle laisse entrer beaucoup de lumière tout en la concentrant.

## 2. Objet et image réels

Un **objet réel** est situé avant la lentille, du côté d'où vient la lumière. Une **image réelle** se forme après la lentille, là où les rayons convergent effectivement : on peut la recueillir sur un écran.

## 3. Construire l'image

Pour un objet AB perpendiculaire à l'axe, avec A sur l'axe, on trace deux des trois rayons issus de B :

1. le rayon passant par O, **non dévié** ;
2. le rayon parallèle à l'axe, qui ressort en passant par **F'** ;
3. le rayon passant par **F**, qui ressort parallèle à l'axe.

Leur intersection donne B'. On abaisse la perpendiculaire à l'axe : on obtient A'.

## 4. La relation de conjugaison

On oriente l'axe dans le sens de propagation de la lumière, avec O pour origine. Les positions sont **algébriques** : $\overline{OA} < 0$ pour un objet réel.

$$
\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'}
$$

## 5. Le grandissement

$$
\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}
$$

- $\gamma < 0$ : image **renversée** ; $\gamma > 0$ : image **droite**.
- $|\gamma| > 1$ : image **agrandie** ; $|\gamma| < 1$ : image **réduite**.

## 6. La condition de projection

Une lentille convergente donne une image réelle, projetable sur un écran, **seulement si l'objet est situé avant le foyer objet F**, c'est-à-dire à une distance de la lentille supérieure à $f'$. Plus l'objet se rapproche de F, plus l'image s'éloigne et grandit : c'est le réglage d'un vidéoprojecteur.

## 7. Mesurer une distance focale

**Autocollimation.** On place un objet lumineux, la lentille, puis un miroir plan juste derrière. On déplace la lentille jusqu'à obtenir une image nette **dans le plan de l'objet**. L'objet est alors au foyer F : les rayons ressortent parallèles, se réfléchissent et reviennent converger au même endroit. La distance objet-lentille vaut $f'$.

**Méthode de Bessel.** On fixe l'objet et l'écran à une distance $D > 4f'$. Il existe deux positions de la lentille donnant une image nette, séparées d'une distance $d$. Le protocole fournit la relation :

$$
f' = \frac{D^2 - d^2}{4D}
$$

Pour chaque méthode, on répète la mesure et on fait une évaluation de type A. On compare ensuite les deux méthodes en fidélité et en justesse (par rapport à la valeur indiquée par le fabricant). L'autocollimation est rapide, mais le jugement de netteté est délicat ; Bessel est souvent plus précise car elle n'exige pas de repérer le centre optique.

**Faisceau cylindrique.** En plaçant une source ponctuelle au foyer objet, on obtient un faisceau de rayons parallèles : c'est ainsi qu'on réalise un faisceau cylindrique.

## 8. La loupe et l'image virtuelle

Si l'objet est placé **entre F et O**, les rayons ressortent **divergents** : ils ne se croisent pas après la lentille. Leurs prolongements en arrière se croisent du côté de l'objet : l'image est **virtuelle**, droite et agrandie. On ne peut pas la recueillir sur un écran, mais l'œil la voit en regardant à travers la lentille. C'est l'**effet loupe**.

## Exemple guidé

Un objet de 2,0 cm est placé à 30 cm d'une lentille de focale 10 cm.

1. **Position** : $\overline{OA} = -30$ cm ; $\dfrac{1}{\overline{OA'}} = \dfrac{1}{10} + \dfrac{1}{-30} = \dfrac{2}{30}$, donc $\overline{OA'} = 15$ cm.
2. **Grandissement** : $\gamma = 15/(-30) = -0{,}50$.
3. **Taille** : $\overline{A'B'} = -0{,}50 \times 2{,}0 = -1{,}0$ cm.
4. **Conclusion** : image réelle, à 15 cm après la lentille, renversée, deux fois plus petite.

## Les pièges

- Oublier le signe moins de $\overline{OA}$ pour un objet réel.
- Confondre F et F'.
- Chercher sur un écran une image virtuelle.
- Appliquer Bessel avec $D < 4f'$ : aucune position ne donne d'image nette.
