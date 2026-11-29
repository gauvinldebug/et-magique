---
titre: "Comment choisir le bon instrument pour une mesure ?"
court: "Instruments de mesure"
description: "Sciences physiques et chimiques en laboratoire, première STL : caractéristiques d'un instrument de mesure (étendue de mesure, résolution, temps de réponse), cahier des charges, notice constructeur, verrerie graduée et jaugée et évaluation de type A, appareil à affichage numérique et incertitude-type constructeur, calibre et choix du calibre adapté, blocs d'une chaîne de mesure (capteur, conditionneur, convertisseur analogique-numérique, calculateur, afficheur), mesure par étalonnage, courbe d'étalonnage et gamme adaptée. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 15
publie: 2026-11-28T19:15:00
video:
  youtube: ""
piege: "**Un afficheur avec beaucoup de chiffres n'est pas forcément précis.** La résolution indique le plus petit écart affiché, pas l'incertitude. Un thermomètre qui affiche 23,47 °C peut avoir une incertitude de ± 0,5 °C : c'est la notice qui le dit."
pdf:
  cours: /pdf/spcl/premiere/instruments-de-mesure-et-etalonnage-cours.pdf
  fiche: /pdf/spcl/premiere/instruments-de-mesure-et-etalonnage-fiche.pdf
  exercices: /pdf/spcl/premiere/instruments-de-mesure-et-etalonnage-exercices.pdf
suivant: capteur-conditionneur-et-caracteristique-de-transfert
---

## Ce que tu vas comprendre

Mesurer une température, un volume ou une tension paraît simple : on prend l'appareil et on lit. En réalité, le bon instrument dépend de ce qu'on veut mesurer, avec quelle précision et à quelle vitesse. Ce chapitre présente les **caractéristiques** d'un instrument, la lecture d'une **notice constructeur**, le choix du **calibre**, l'évaluation des incertitudes sur la verrerie et les appareils numériques, la structure d'une **chaîne de mesure** et la **mesure par étalonnage**.

## L'idée : la boîte à outils

On ne plante pas un clou avec un tournevis. Pour mesurer, c'est pareil : une balance de cuisine ne pèse pas un milligramme, une éprouvette ne prélève pas 10,00 mL, un thermomètre à alcool ne suit pas une température qui change en une seconde. On choisit l'outil selon la tâche.

## Les mots du sujet

<div class="encadre">

- **Étendue de mesure** : intervalle des valeurs que l'instrument peut mesurer (de 0 à 200 °C, par exemple).
- **Résolution** : plus petite variation de la grandeur que l'instrument peut indiquer (0,1 °C sur un affichage à une décimale).
- **Temps de réponse** : durée nécessaire pour que l'indication se stabilise après un changement brusque de la grandeur.
- **Calibre** : sur un multimètre, valeur maximale mesurable dans un mode donné (2 V, 20 V, 200 V…).
- **Cahier des charges** : liste des exigences de la mesure (valeurs attendues, précision, rapidité, coût).

</div>

## 1. Choisir un instrument

On confronte le cahier des charges aux caractéristiques :

- l'**étendue** doit contenir toutes les valeurs attendues ;
- la **résolution** doit être plus fine que la précision demandée ;
- le **temps de réponse** doit être court devant la durée des variations à suivre.

Par exemple, pour suivre l'échauffement d'un liquide sur 10 minutes au dixième de degré, une sonde à affichage 0,1 °C et de temps de réponse 5 s convient ; un thermomètre à alcool gradué au degré ne convient pas.

## 2. Lire une notice

La notice constructeur donne les caractéristiques et la **précision** de l'appareil, souvent sous la forme $\pm(p\,\% \text{ de la lecture} + n \text{ digits})$. Un **digit** est une unité du dernier chiffre affiché.

Exemple : un voltmètre affiche 4,527 V sur le calibre 20 V (résolution 0,001 V), précision $\pm(0{,}5\,\% + 2 \text{ digits})$ :

$$
\Delta = 0{,}005 \times 4{,}527 + 2 \times 0{,}001 \approx 0{,}025 \text{ V}
$$

L'incertitude-type s'en déduit par une relation fournie, souvent $u = \Delta/\sqrt{3} \approx 0{,}014$ V.

## 3. Influence du calibre

Sur un calibre plus grand, la résolution est moins bonne, et l'incertitude augmente. Mesurer 4,5 V sur le calibre 200 V donne 4,5 V seulement (résolution 0,1 V) avec une incertitude bien plus grande. Règle : choisir le **plus petit calibre supérieur à la valeur mesurée**.

## 4. Verrerie graduée et jaugée

- La verrerie **jaugée** (pipette, fiole) porte un seul trait et une tolérance gravée : c'est la plus précise pour un volume fixé.
- La verrerie **graduée** (éprouvette, burette, pipette graduée) permet des volumes variés, avec une précision moindre.

Pour évaluer l'incertitude réelle d'un prélèvement, on peut faire une **évaluation de type A** : on prélève dix fois le même volume d'eau, on pèse chaque prélèvement, on convertit en volume ($V = m/\rho$), puis on calcule la moyenne et l'écart-type. On compare ensuite à la tolérance du fabricant.

## 5. La chaîne de mesure

Un instrument électronique est une suite de blocs :

1. le **capteur** convertit la grandeur physique (température, pression, lumière) en grandeur électrique (résistance, tension, courant) ;
2. le **conditionneur** transforme cette grandeur en une **tension** exploitable et l'amplifie ;
3. le **convertisseur analogique-numérique** (CAN) transforme la tension en nombre ;
4. le **calculateur** (microcontrôleur) applique la loi d'étalonnage pour obtenir la valeur de la grandeur ;
5. l'**afficheur** présente le résultat.

Savoir repérer ces blocs dans une documentation permet de comprendre d'où viennent les limites de l'appareil.

## 6. Mesure par étalonnage

Certaines grandeurs ne se mesurent pas directement : on mesure une grandeur liée (absorbance, conductance, intensité d'une raie) et on utilise une **courbe d'étalonnage** construite avec des étalons de valeurs connues.

1. On prépare des étalons qui couvrent la plage utile.
2. On mesure la grandeur liée pour chacun et on trace la courbe.
3. On modélise (souvent une droite) et on lit la valeur inconnue.
4. On vérifie que la mesure de l'échantillon est **à l'intérieur de la gamme** d'étalonnage. Une extrapolation hors de la gamme n'est pas fiable.

## Exemple guidé

On veut mesurer une tension d'environ 1,4 V avec une incertitude-type inférieure à 0,01 V. Multimètre : calibres 2 V (résolution 0,001 V) et 20 V (0,01 V), précision $\pm(0{,}5\,\% + 2 \text{ digits})$, $u = \Delta/\sqrt{3}$.

1. **Calibre 2 V** : $\Delta = 0{,}005 \times 1{,}4 + 0{,}002 = 0{,}009$ V ; $u \approx 0{,}005$ V. Conforme.
2. **Calibre 20 V** : $\Delta = 0{,}007 + 0{,}02 = 0{,}027$ V ; $u \approx 0{,}016$ V. Non conforme.
3. **Choix** : calibre 2 V.

## Les pièges

- Confondre résolution et incertitude.
- Mesurer sur un calibre trop grand.
- Exploiter une courbe d'étalonnage en dehors de sa gamme.
- Oublier le temps de réponse quand la grandeur varie vite.
