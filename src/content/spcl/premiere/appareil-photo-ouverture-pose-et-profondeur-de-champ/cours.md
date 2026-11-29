---
titre: "Comment régler un appareil photo pour réussir une image ?"
court: "Appareil photographique numérique"
description: "Sciences physiques et chimiques en laboratoire, première STL : modèle de l'appareil photographique (diaphragme, lentille mince convergente, capteur), mise au point, nombre d'ouverture N = f'/D, éclairement du capteur et lux, temps de pose, énergie reçue, angle de champ et focale, taille du capteur, zoom optique et zoom numérique, profondeur de champ et effet de l'ouverture, capteur CCD, photosites, pixel, sensibilité et résolution. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 13
publie: 2026-11-28T19:13:00
video:
  youtube: ""
piege: "**Un grand nombre d'ouverture correspond à un petit trou.** N = f'/D : à f/16 le diaphragme est bien plus fermé qu'à f/2,8. Chaque cran de la série 2,8 ; 4 ; 5,6 ; 8 ; 11 ; 16 divise par deux la lumière qui atteint le capteur."
pdf:
  cours: /pdf/spcl/premiere/appareil-photo-ouverture-pose-et-profondeur-de-champ-cours.pdf
  fiche: /pdf/spcl/premiere/appareil-photo-ouverture-pose-et-profondeur-de-champ-fiche.pdf
  exercices: /pdf/spcl/premiere/appareil-photo-ouverture-pose-et-profondeur-de-champ-exercices.pdf
suivant: image-numerique-codage-taille-et-transmission
---

## Ce que tu vas comprendre

Un appareil photo numérique propose trois réglages essentiels : l'**ouverture**, le **temps de pose** et la **focale**. Ils déterminent la quantité de lumière reçue, la zone nette de l'image et le cadrage. Ce chapitre modélise l'appareil avec les outils du chapitre sur les lentilles, relie chaque réglage à ce qu'on voit sur la photo, puis décrit le **capteur CCD** et ses **pixels**.

## L'idée : remplir un seau sous la pluie

Pour recueillir une quantité d'eau donnée, on peut utiliser un seau large pendant peu de temps ou un seau étroit pendant longtemps. L'ouverture du diaphragme est la largeur du seau, le temps de pose est la durée sous la pluie, et l'eau recueillie est l'énergie lumineuse reçue par le capteur.

## Les mots du sujet

<div class="encadre">

- **Diaphragme** : ouverture circulaire réglable, de diamètre $D$, placée contre l'objectif.
- **Nombre d'ouverture** : $N = \dfrac{f'}{D}$, sans unité ; on le note f/N sur l'appareil.
- **Temps de pose** $\Delta t$ : durée pendant laquelle l'obturateur laisse passer la lumière.
- **Éclairement** $E$ : flux lumineux reçu par unité de surface, mesuré en **lux** (lx) avec un luxmètre.
- **Angle de champ** : angle sous lequel l'appareil « voit » la scène.
- **Profondeur de champ** : étendue des distances, devant et derrière le sujet, pour lesquelles l'image paraît nette.

</div>

## 1. Le modèle

On modélise l'appareil par un **diaphragme**, une **lentille mince convergente** (l'objectif) de focale $f'$, et un **capteur** plan qui joue le rôle d'écran. Pour un objet éloigné, l'image se forme pratiquement dans le plan focal image. Pour un objet proche, l'image se forme plus loin : la **mise au point** consiste à éloigner légèrement l'objectif du capteur.

## 2. Ouverture et éclairement

L'éclairement du capteur est proportionnel à la surface du diaphragme, donc à $D^2$, et inversement proportionnel à $f'^2$. Il varie comme :

$$
E \propto \frac{1}{N^2}
$$

La série normalisée des nombres d'ouverture (1,4 ; 2 ; 2,8 ; 4 ; 5,6 ; 8 ; 11 ; 16) est construite pour que chaque cran **divise l'éclairement par deux** : $N$ est multiplié par $\sqrt{2}$, $N^2$ par 2.

## 3. Énergie reçue et temps de pose

L'énergie reçue par le capteur est proportionnelle à l'éclairement et au temps de pose :

$$
W \propto \frac{\Delta t}{N^2}
$$

Pour une même exposition, si l'on ferme d'un cran (de f/4 à f/5,6), il faut doubler le temps de pose (de 1/250 s à 1/125 s). Un temps court **fige** le mouvement ; un temps long le rend **flou** et exige un appareil stable.

## 4. Angle de champ et focale

Pour une visée à l'infini, un capteur de largeur $L$ placé à la distance $f'$ de l'objectif voit un angle $\alpha$ tel que :

$$
\tan\frac{\alpha}{2} = \frac{L}{2f'}
$$

- une **courte focale** donne un grand angle de champ (grand-angle, paysage) ;
- une **longue focale** donne un petit angle (téléobjectif, sujet lointain grossi) ;
- un **petit capteur** (téléphone) réduit l'angle de champ à focale égale.

## 5. Zoom optique et zoom numérique

- Le **zoom optique** change réellement la focale de l'objectif : l'image est agrandie sur le capteur, tous les pixels sont utilisés, la qualité est conservée.
- Le **zoom numérique** recadre l'image déjà enregistrée et agrandit une partie des pixels : aucune information nouvelle, l'image perd en **résolution**.

## 6. Profondeur de champ

Un point qui n'est pas exactement à la distance de mise au point donne sur le capteur une petite **tache** au lieu d'un point. Tant que cette tache est plus petite qu'un **photorécepteur** du capteur, l'image paraît nette.

Un tracé de rayons le montre : quand on **ferme le diaphragme** (N grand), le cône de lumière est plus étroit, les taches sont plus petites, la profondeur de champ **augmente**. Une grande ouverture (N petit) donne une faible profondeur de champ, utilisée en portrait pour rendre l'arrière-plan flou. Une longue focale réduit aussi la profondeur de champ.

## 7. Le capteur CCD et les pixels

Un **capteur CCD** est une matrice de millions de **photosites**. Chacun convertit la lumière reçue en charges électriques, par effet photoélectrique, proportionnellement à l'énergie reçue. Les charges sont ensuite transférées et mesurées ligne par ligne. Un filtre coloré (le plus souvent une mosaïque rouge, verte, bleue) placé devant chaque photosite permet de reconstituer la couleur.

Le **pixel** est le plus petit élément de l'image. Sur un capteur plein format de 36 mm × 24 mm comptant 6 000 × 4 000 pixels, un pixel mesure $36/6\,000 = 6$ µm de côté. Sur un écran, la taille d'un pixel se déduit de sa diagonale et de sa définition.

**Sensibilité et résolution** : à surface de capteur égale, plus de pixels signifie des photosites plus petits, qui recueillent moins de lumière chacun. On gagne en résolution, mais on perd en sensibilité (plus de bruit en faible lumière). Un grand capteur concilie les deux.

## Exemple guidé

Une photo est correctement exposée à f/8 et 1/125 s. On veut un arrière-plan flou.

1. **Réglage** : ouvrir à f/4 pour réduire la profondeur de champ.
2. **Lumière** : de 8 à 4, on gagne deux crans (8 → 5,6 → 4), l'éclairement est multiplié par 4.
3. **Compensation** : diviser le temps de pose par 4 : 1/500 s.

## Les pièges

- Croire que f/16 est plus ouvert que f/2,8.
- Penser qu'un zoom numérique vaut un zoom optique.
- Oublier qu'un temps de pose long rend flou le mouvement.
- Croire que plus de pixels donne toujours de meilleures photos.
