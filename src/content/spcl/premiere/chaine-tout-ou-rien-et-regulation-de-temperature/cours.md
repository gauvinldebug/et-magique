---
titre: "Comment maintenir un liquide à température constante ?"
court: "Tout ou rien et régulation"
description: "Sciences physiques et chimiques en laboratoire, première STL : chaîne de mesure utilisée en tout ou rien, seuil de déclenchement, applications (alarme, thermostat, détecteur de lumière), caractéristique de transfert d'une chaîne tout ou rien, modification d'un seuil dans le code d'un microcontrôleur, régulation de température par chauffage tout ou rien, température de consigne, oscillations, hystérésis et seuils haut et bas, caractéristique avec hystérésis, influence des seuils et de la puissance de chauffe sur la régulation. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 18
publie: 2026-11-28T19:18:00
video:
  youtube: ""
piege: "**Un seul seuil ne suffit pas pour bien réguler.** Avec un chauffage qui s'allume sous 40 °C et s'éteint au-dessus de 40 °C, le relais bascule sans cesse dès que la température frôle la consigne. L'hystérésis, avec deux seuils (39 °C et 41 °C par exemple), espace les commutations."
pdf:
  cours: /pdf/spcl/premiere/chaine-tout-ou-rien-et-regulation-de-temperature-cours.pdf
  fiche: /pdf/spcl/premiere/chaine-tout-ou-rien-et-regulation-de-temperature-fiche.pdf
  exercices: /pdf/spcl/premiere/chaine-tout-ou-rien-et-regulation-de-temperature-exercices.pdf
---

## Ce que tu vas comprendre

Une chaîne de mesure ne sert pas qu'à afficher une valeur. Elle peut aussi **déclencher une action** : sonner une alarme, allumer une lampe, mettre en route un chauffage. Dans ce chapitre, la sortie ne prend que **deux états**, marche ou arrêt : c'est le **tout ou rien**. Tu apprendras à décrire et réaliser une telle chaîne, à régler son **seuil** dans le code d'un microcontrôleur, puis à l'utiliser pour **réguler** une température, avec ou sans **hystérésis**.

## L'idée : le thermostat du four

Un four ne chauffe pas « à moitié ». Sa résistance est soit allumée, soit éteinte. Le thermostat l'allume quand il fait trop froid, l'éteint quand il fait trop chaud. La température oscille autour de la valeur choisie, sans jamais s'en éloigner beaucoup.

## Les mots du sujet

<div class="encadre">

- **Tout ou rien** (TOR) : sortie à deux états, 0 ou 1, arrêt ou marche.
- **Seuil de déclenchement** : valeur de la grandeur mesurée pour laquelle la sortie change d'état.
- **Consigne** : valeur que l'on souhaite maintenir (par exemple 37 °C pour un incubateur).
- **Régulation** : action automatique qui maintient une grandeur proche de la consigne malgré les perturbations.
- **Hystérésis** : fonctionnement avec **deux seuils** différents, un pour la mise en marche, un pour l'arrêt.

</div>

## 1. La chaîne tout ou rien

Elle comprend :

1. un **capteur** et son **conditionneur**, qui donnent une tension liée à la grandeur (température, éclairement, niveau d'eau) ;
2. un **microcontrôleur**, qui convertit la tension en nombre et le compare à un seuil ;
3. un **actionneur** commandé en marche/arrêt : diode, buzzer, relais qui alimente un chauffage ou une pompe.

Applications : alarme de congélateur, éclairage automatique au crépuscule, détecteur de fumée, arrêt d'une pompe quand une cuve est pleine.

## 2. La caractéristique de transfert

On trace l'état de la sortie (0 ou 1) en fonction de la grandeur d'entrée. Pour un seuil unique $\theta_s$, la courbe est une **marche** : 0 en dessous de $\theta_s$, 1 au-dessus (ou l'inverse). On la relève expérimentalement en faisant varier lentement la grandeur d'entrée et en notant la valeur pour laquelle la sortie bascule.

## 3. Régler le seuil dans le code

Le programme du microcontrôleur contient une comparaison du type :

```
if (mesure > SEUIL) { allumer(); } else { eteindre(); }
```

La valeur `SEUIL` est souvent exprimée en **valeur numérique du CAN**, pas en degrés. Pour la fixer, on part de la température voulue, on calcule la tension correspondante avec la caractéristique du capteur-conditionneur, puis le nombre avec le quantum : $N = U/q$.

## 4. La régulation à un seuil

Pour maintenir un liquide chaud, la résistance chauffante est **allumée** quand $\theta < \theta_c$ et **éteinte** quand $\theta > \theta_c$. La température oscille autour de la consigne. Problème : au voisinage de $\theta_c$, le moindre bruit de mesure fait basculer la sortie plusieurs fois par seconde. Le relais s'use, et le système est instable.

## 5. L'hystérésis

On utilise deux seuils : un **seuil bas** $\theta_b$, sous lequel on allume, et un **seuil haut** $\theta_h$, au-dessus duquel on éteint. Entre les deux, la sortie **garde son état précédent**.

```
if (mesure < SEUIL_BAS) { allumer(); }
if (mesure > SEUIL_HAUT) { eteindre(); }
```

La caractéristique de transfert prend la forme d'un **cycle** : en montant, la sortie bascule à $\theta_h$ ; en descendant, à $\theta_b$. La largeur $\theta_h - \theta_b$ est la **largeur d'hystérésis**.

## 6. Influence des paramètres

On trace $\theta(t)$ au cours de la régulation : la courbe monte quand on chauffe, descend quand on arrête.

- **Consigne** : la température moyenne se place autour de la consigne.
- **Seuils** : un écart plus **large** réduit le nombre de commutations mais augmente l'**amplitude** des oscillations ; un écart plus **étroit** donne une température plus stable mais des commutations plus fréquentes.
- **Puissance de chauffe** : une puissance élevée fait monter vite la température, mais l'**inertie** du système la fait dépasser le seuil haut après l'arrêt ; une puissance faible ralentit la remontée et peut ne plus compenser les pertes.

Le bon réglage est un compromis entre stabilité de la température et usure de l'actionneur.

## Exemple guidé

Un incubateur doit rester à 37 °C. La sonde donne $U = 0{,}050\,\theta$ (V, °C), reliée à un CAN 10 bits, 0 à 5 V.

1. **Quantum** : $q = 5/1\,024 \approx 4{,}88$ mV.
2. **Seuil bas 36,5 °C** : $U = 1{,}825$ V, $N = 1{,}825/0{,}00488 \approx 374$.
3. **Seuil haut 37,5 °C** : $U = 1{,}875$ V, $N \approx 384$.
4. **Code** : `SEUIL_BAS = 374`, `SEUIL_HAUT = 384`.

## Les pièges

- Écrire le seuil en degrés alors que le programme compare des valeurs numériques.
- Utiliser un seul seuil pour une régulation : commutations incessantes.
- Croire qu'une hystérésis plus large rend la température plus stable.
- Négliger l'inertie thermique : la température continue de monter après l'arrêt.
