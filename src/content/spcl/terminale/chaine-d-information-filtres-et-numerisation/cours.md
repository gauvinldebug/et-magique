---
titre: "Comment nettoyer un signal avant de le mesurer ?"
court: "Filtres et numérisation"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : système et procédé, flux de matière, d'énergie et d'information, chaîne d'information d'un système, choix d'un ensemble capteur-conditionneur selon un cahier des charges, filtrage et amplification, facteur d'amplification, gain en décibels, filtres passe-bas, passe-haut et passe-bande, fréquence de coupure, bande passante, gabarit d'un filtre, caractéristiques d'un CAN (nombre de bits, quantum, fréquence d'échantillonnage), critère de Shannon, choix des appareils de mesure. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 21
publie: 2026-11-28T19:21:00
video:
  youtube: ""
piege: "**Échantillonner trop lentement ne donne pas seulement un signal grossier, cela peut donner un signal faux.** Un signal de 900 Hz échantillonné à 1 000 Hz apparaît comme un signal de 100 Hz. Il faut une fréquence d'échantillonnage supérieure au double de la plus haute fréquence du signal."
pdf:
  cours: /pdf/spcl/terminale/chaine-d-information-filtres-et-numerisation-cours.pdf
  fiche: /pdf/spcl/terminale/chaine-d-information-filtres-et-numerisation-fiche.pdf
  exercices: /pdf/spcl/terminale/chaine-d-information-filtres-et-numerisation-exercices.pdf
suivant: champ-magnetique-et-moteur-pas-a-pas
---

## Ce que tu vas comprendre

Un système de laboratoire ou industriel (station d'épuration, chaudière, appareil d'analyse) se décrit par les **flux** de matière, d'énergie et d'information qui le traversent. Ce chapitre s'intéresse à la **chaîne d'information** : comment choisir un capteur, pourquoi et comment **filtrer** un signal, comment lire un **gabarit**, et quelles caractéristiques du **convertisseur analogique-numérique** comptent, en particulier la **fréquence d'échantillonnage**.

## L'idée : la passoire

Un filtre électronique est une passoire pour les fréquences. Une passoire à pâtes laisse passer l'eau et retient les pâtes. Un filtre passe-bas laisse passer les variations lentes (le signal utile) et retient les variations rapides (le bruit). On choisit la taille des trous, la fréquence de coupure, selon ce qu'on veut garder.

## Les mots du sujet

<div class="encadre">

- **Système** : ensemble d'éléments qui réalise une fonction globale (produire de l'eau potable, chauffer un bâtiment), avec des flux d'entrée et de sortie.
- **Facteur d'amplification** $A = \dfrac{U_s}{U_e}$ (rapport des amplitudes de sortie et d'entrée) ; **gain** $G = 20 \log A$ en dB.
- **Fréquence de coupure** $f_c$ : fréquence pour laquelle $A = A_{\max}/\sqrt{2}$, soit un gain inférieur de 3 dB au maximum.
- **Bande passante** : intervalle de fréquences où $A \ge A_{\max}/\sqrt{2}$.
- **Gabarit** : zones interdites tracées sur le diagramme gain-fréquence, qui traduisent le cahier des charges du filtre.

</div>

## 1. Analyser un système

Pour un système ou un procédé, on identifie :

- sa **fonction globale** ;
- les **flux** de matière (eau, réactifs, produits), d'énergie (électrique, thermique) et d'information (mesures, consignes) en entrée et en sortie ;
- les **performances attendues** (débit, rendement, précision) ;
- les **impacts** environnementaux et sociétaux, et les **contraintes de sécurité**.

À partir d'un schéma simplifié, on décrit les opérations successives et les domaines de la physique et de la chimie mobilisés.

## 2. La chaîne d'information

Elle comprend : capteur, conditionneur, filtre éventuel, CAN, traitement numérique, puis affichage, enregistrement ou commande. On choisit l'ensemble capteur-conditionneur selon le **cahier des charges** : étendue de mesure, sensibilité, temps de réponse, précision, coût, conditions d'utilisation (température, humidité, produits corrosifs).

## 3. Caractériser un filtre

On applique en entrée une tension sinusoïdale d'amplitude fixe et on fait varier sa fréquence. À chaque fréquence, on mesure l'amplitude de sortie à l'oscilloscope et on calcule $A$ ou $G$. On trace $G$ en fonction de $f$ avec une échelle **logarithmique** des fréquences.

- **Passe-bas** : laisse passer les basses fréquences, atténue au-delà de $f_c$. Usage : éliminer un bruit haute fréquence, lisser un signal de capteur.
- **Passe-haut** : laisse passer les hautes fréquences, atténue en dessous de $f_c$. Usage : supprimer une composante continue ou une dérive lente.
- **Passe-bande** : ne laisse passer qu'un intervalle autour d'une fréquence centrale. Usage : sélectionner une porteuse, isoler une fréquence de vibration.

Un filtre peut aussi **amplifier** ($A > 1$, gain positif) s'il contient un composant actif comme un ALI.

Un filtre RC passe-bas simple a pour fréquence de coupure $f_c = \dfrac{1}{2\pi RC}$ (expression fournie).

## 4. Le gabarit

Un cahier des charges impose, par exemple : « gain supérieur à −1 dB jusqu'à 50 Hz, inférieur à −20 dB au-delà de 500 Hz ». On trace ces contraintes comme des zones interdites. Un filtre convient si sa courbe de gain ne pénètre dans aucune zone interdite. Proposer un gabarit, c'est traduire un besoin en ces zones.

## 5. Les caractéristiques d'un CAN

- **Nombre de bits** $n$ et **quantum** $q = U_{PE}/2^n$ : finesse en tension.
- **Fréquence d'échantillonnage** $f_e$ : nombre de mesures par seconde.

Pour reconstituer correctement un signal, il faut au moins deux échantillons par période de sa composante la plus rapide : c'est le **critère de Shannon** :

$$
f_e > 2\,f_{\max}
$$

Sinon, des fréquences fantômes apparaissent (repliement). On place donc souvent un **filtre passe-bas anti-repliement** avant le CAN, qui supprime les fréquences supérieures à $f_e/2$. En audio, $f_e = 44{,}1$ kHz pour des sons jusqu'à 20 kHz.

## 6. Choisir les appareils de mesure

Dans un circuit, l'ampèremètre se branche en **série**, le voltmètre en **dérivation** ; l'oscilloscope mesure des tensions qui varient ; un multimètre en mode AC mesure des valeurs efficaces dans sa bande passante. On choisit le calibre adapté et on vérifie que la bande passante de l'appareil couvre les fréquences du signal.

## Exemple guidé

Un capteur de vibrations délivre un signal utile entre 0 et 200 Hz, pollué par un bruit à 5 kHz. On numérise avec un CAN.

1. **Filtre** : passe-bas de fréquence de coupure 300 Hz environ, qui garde le signal et atténue le bruit.
2. **Échantillonnage** : $f_e > 2 \times 200 = 400$ Hz ; on choisit 1 kHz par sécurité.
3. **Sans filtre** : le bruit à 5 kHz, échantillonné à 1 kHz, se replierait et fausserait la mesure.

## Les pièges

- Confondre facteur d'amplification et gain en dB.
- Tracer la réponse d'un filtre avec une échelle de fréquences linéaire.
- Échantillonner à une fréquence inférieure au double de la fréquence maximale.
- Oublier qu'un gain négatif en dB correspond à une atténuation.
