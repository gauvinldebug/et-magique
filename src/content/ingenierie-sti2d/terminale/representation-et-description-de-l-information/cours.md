---
titre: "Comment décrire une information et le comportement d'un système ?"
court: "Signaux et diagrammes"
description: "Ingénierie, innovation et développement durable, terminale STI2D : nature d'une information (logique, analogique, numérique, échantillonnée), niveaux logiques, chronogramme, période, fréquence, amplitude, rapport cyclique, signal MLI (PWM), représentation fréquentielle et spectre d'un son (basses, médiums, aigus), diagramme de séquence, diagramme d'états-transitions, diagramme d'activités et algorigramme, simulation événementielle et algorithmique. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Le rapport cyclique ne change pas la fréquence d'un signal MLI.** On garde la même période et on fait varier la durée à l'état haut. C'est la valeur moyenne qui change : un signal 0-5 V à 30 % de rapport cyclique a une valeur moyenne de 1,5 V, ce qui suffit à régler la vitesse d'un moteur ou la luminosité d'une LED."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/representation-et-description-de-l-information-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/representation-et-description-de-l-information-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/representation-et-description-de-l-information-exercices.pdf
suivant: communication-entre-constituants-bus-et-protocoles
---

## Ce que tu vas comprendre

Pour concevoir la chaîne d'information d'un produit, il faut savoir **lire un signal** (sur un oscilloscope ou un chronogramme) et **décrire le comportement** du système avant de le programmer. Ce chapitre présente les grandeurs caractéristiques d'un signal, la commande **MLI**, la représentation **fréquentielle** d'un son, et trois diagrammes indispensables : **séquence**, **états** et **activités**.

## L'idée : la partition de musique

Une partition dit quelles notes jouer, à quel moment et combien de temps. Lue de gauche à droite, c'est une représentation **temporelle**. Un égaliseur de chaîne hi-fi montre au contraire la part de graves, de médiums et d'aigus : c'est une représentation **fréquentielle**. Et le chef d'orchestre suit un **scénario** : qui commence, qui répond, quand on change de mouvement. Les diagrammes jouent ce rôle pour un produit.

## Les mots du sujet

<div class="encadre">

- **Signal logique** : deux niveaux (par exemple 0 V pour 0 et 5 V pour 1). **Analogique** : valeurs continues. **Numérique** : suite de nombres, obtenus par **échantillonnage** et conversion.
- **Chronogramme** : graphique d'un ou plusieurs signaux en fonction du temps.
- **Période** $T$ (s), **fréquence** $f = \dfrac{1}{T}$ (Hz), **amplitude** (V).
- **Rapport cyclique** $\alpha = \dfrac{t_{\text{haut}}}{T}$.
- **Spectre** : représentation des fréquences qui composent un signal.

</div>

## 1. Lire un signal dans le temps

Sur un chronogramme, on relève :

- le **niveau** de chaque signal logique à chaque instant ;
- la **période** $T$ : durée d'un motif qui se répète ; on en déduit $f = 1/T$ ;
- l'**amplitude** : écart entre la valeur maximale et la valeur moyenne (ou crête à crête selon la convention annoncée) ;
- le **rapport cyclique** d'un signal rectangulaire.

**La MLI** (modulation de largeur d'impulsion, PWM en anglais) : un microcontrôleur ne sait sortir que 0 ou 5 V, mais en commutant très vite (fréquence fixe, souvent quelques kHz), il fait varier la **valeur moyenne** :

$$
U_{\text{moy}} = \alpha \times U_{\max}
$$

Un moteur ou une LED, plus lents que la commutation, ne « voient » que cette moyenne.

## 2. Lire un signal en fréquence

Un son se décompose en une somme de sinusoïdes de fréquences différentes. Son **spectre** montre l'importance de chacune. L'oreille humaine entend environ de 20 Hz à 20 000 Hz :

- **basses** : jusqu'à environ 250 Hz (grosse caisse, voix grave) ;
- **médiums** : d'environ 250 Hz à 4 000 Hz (voix, la plupart des instruments) ;
- **aigus** : au-delà (cymbales, sifflantes).

Un son pur (diapason) a une seule raie ; un son d'instrument a une raie fondamentale et des **harmoniques**, multiples de la fondamentale, qui donnent le **timbre**.

## 3. Le diagramme de séquence

Il montre les **échanges de messages** entre des acteurs et des constituants, dans l'ordre chronologique, de haut en bas. Chaque participant a une **ligne de vie** verticale ; les flèches horizontales sont les messages. Il décrit un **scénario d'utilisation** précis : « l'usager présente son badge, le lecteur envoie l'identifiant au serveur, le serveur répond autorisé, le lecteur commande la gâche ».

## 4. Le diagramme d'états-transitions

Il décrit les **états** d'un système (rectangles arrondis) et les **transitions** qui permettent de passer de l'un à l'autre (flèches), déclenchées par un **événement**, parfois sous une **condition** (entre crochets), avec une **action** éventuelle. Exemple pour un portail :

- état initial **Fermé** ;
- événement « appui télécommande » : **Ouverture** ;
- événement « fin de course haut » : **Ouvert** ;
- après 60 s : **Fermeture** ;
- événement « obstacle détecté » pendant la fermeture : retour à **Ouverture**.

Les logiciels permettent une **simulation événementielle** : on déclenche les événements et on vérifie que le système passe par les bons états.

## 5. Le diagramme d'activités

Il décrit l'**enchaînement des actions** d'un traitement, avec des décisions (losanges) et des boucles. Il est très proche de l'**algorigramme** et sert à simuler un algorithme séquentiel avant de le coder.

## Exemple guidé

Un microcontrôleur commande un ventilateur 12 V en MLI. Sur l'oscilloscope, le signal est à l'état haut pendant 0,6 ms et à l'état bas pendant 0,4 ms.

1. **Période** : $T = 0{,}6 + 0{,}4 = 1$ ms.
2. **Fréquence** : $f = \dfrac{1}{0{,}001} = 1\,000$ Hz.
3. **Rapport cyclique** : $\alpha = \dfrac{0{,}6}{1} = 0{,}6$, soit 60 %.
4. **Tension moyenne** : $0{,}6 \times 12 = 7{,}2$ V : le ventilateur tourne à environ 60 % de sa vitesse maximale.

## Les pièges

- Prendre la durée à l'état haut pour la période.
- Croire que la MLI change la fréquence.
- Mélanger états (situations durables) et événements (instants qui déclenchent).
- Utiliser un diagramme de séquence pour décrire tous les cas possibles : il ne décrit qu'un scénario.
