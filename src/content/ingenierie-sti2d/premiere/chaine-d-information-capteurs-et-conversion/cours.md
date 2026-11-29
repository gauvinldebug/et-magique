---
titre: "Comment un produit perçoit-il le monde qui l'entoure ?"
court: "Chaîne d'information et capteurs"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : notion de chaîne d'information, fonctions acquérir, traiter, communiquer, restituer, acquisition d'une grandeur physique, capteurs analogiques, logiques et numériques, caractéristiques d'un capteur (étendue de mesure, sensibilité, précision, résolution), conditionnement du signal, conversion analogique-numérique (CAN), quantum, nombre de bits, échantillonnage, interface homme-machine. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Un convertisseur analogique-numérique ne mesure pas au-delà de sa résolution.** Un CAN 8 bits sur 0 à 5 V distingue des pas d'environ 20 mV : deux tensions plus proches que cela donnent le même nombre. Augmenter le nombre de bits améliore la finesse, mais ne rend pas le capteur plus précis."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/chaine-d-information-capteurs-et-conversion-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/chaine-d-information-capteurs-et-conversion-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/chaine-d-information-capteurs-et-conversion-exercices.pdf
suivant: codage-et-traitement-de-l-information
---

## Ce que tu vas comprendre

Un thermostat connecté sent la température, une voiture détecte un obstacle, un portail sait quand il est ouvert : c'est la **chaîne d'information** qui recueille ces données, les traite et décide. Ce chapitre décrit ses **fonctions**, présente les **capteurs** et leurs caractéristiques, explique le **conditionnement** d'un signal et la **conversion analogique-numérique** qui le rend compréhensible par un microcontrôleur.

## L'idée : nos cinq sens et notre cerveau

Nos yeux et notre peau captent des informations, les nerfs les transportent, le cerveau les traite et décide, puis la bouche ou les mains agissent et communiquent. Un produit fait la même chose avec des capteurs (sens), des fils et des conditionneurs (nerfs), un microcontrôleur (cerveau) et des actionneurs ou écrans (mains, voix).

## Les mots du sujet

<div class="encadre">

- **Chaîne d'information** : acquérir, traiter, communiquer (et restituer) l'information.
- **Capteur** : constituant qui transforme une grandeur physique (température, distance, lumière) en signal électrique exploitable.
- **Signal analogique** : varie de façon continue. **Logique** (tout ou rien) : deux états. **Numérique** : suite de nombres codés en binaire.
- **Conditionnement** : mise en forme du signal (amplification, filtrage, adaptation de niveau).
- **CAN** : convertisseur analogique-numérique, qui transforme une tension en nombre entier.

</div>

## 1. Les fonctions de la chaîne d'information

1. **Acquérir** : capteurs, boutons, interfaces homme-machine (IHM).
2. **Traiter** : microcontrôleur, automate, ordinateur, qui exécute un programme.
3. **Communiquer** : réseau, liaison série, radio ; **restituer** : écran, voyant, haut-parleur.
4. Elle envoie des **ordres** à la chaîne de puissance (activer un relais, régler un variateur).

## 2. Les capteurs

- **Tout ou rien** : fin de course, détecteur de présence, interrupteur à lame souple : état 0 ou 1.
- **Analogiques** : thermistance, photorésistance, potentiomètre, jauge de contrainte : une tension proportionnelle (ou liée) à la grandeur.
- **Numériques** : ils transmettent directement une valeur codée (capteur de température I2C, codeur incrémental qui compte des impulsions).

**Caractéristiques** à lire dans une documentation :

- **étendue de mesure** : plage des valeurs mesurables (−40 à 125 °C) ;
- **sensibilité** : variation du signal pour une variation de la grandeur (10 mV/°C) ;
- **précision** : écart maximal avec la vraie valeur (± 0,5 °C) ;
- **résolution** : plus petite variation détectable ;
- **temps de réponse**.

Principes fréquents : variation de résistance (thermistance), effet photoélectrique (photodiode), effet Hall (champ magnétique), ultrasons et infrarouge (distance par temps de vol).

## 3. Conditionner le signal

Le signal brut est souvent faible ou bruité. Le **conditionneur** l'amplifie, le filtre (supprime les parasites), le décale, pour qu'il occupe la plage d'entrée du CAN (par exemple 0 à 3,3 V). Un **pont diviseur** de tension transforme une variation de résistance en variation de tension.

## 4. La conversion analogique-numérique

Un CAN de $n$ bits sur une plage de tension $U_{\text{ref}}$ découpe cette plage en $2^n$ niveaux. Le **quantum** (ou résolution) vaut :

$$
q = \frac{U_{\text{ref}}}{2^n}
$$

La tension $u$ est convertie en un nombre entier $N \approx \dfrac{u}{q}$, compris entre $0$ et $2^n - 1$.

Exemple : CAN 10 bits sur 5 V : $2^{10} = 1\,024$ niveaux, $q \approx 4{,}9$ mV ; une tension de 2,0 V donne $N \approx 409$.

La conversion se fait à intervalles réguliers : c'est l'**échantillonnage**. La fréquence d'échantillonnage doit être assez grande par rapport aux variations du signal (au moins le double de sa fréquence la plus élevée).

## Exemple guidé

Un capteur de température délivre 10 mV/°C, à partir de 0 V pour 0 °C. Il est relié à un CAN 10 bits sur 3,3 V. Le microcontrôleur lit $N = 310$.

1. **Quantum** : $q = \dfrac{3{,}3}{1\,024} \approx 3{,}22$ mV.
2. **Tension** : $u = 310 \times 3{,}22 \approx 1{,}0$ V.
3. **Température** : $\dfrac{1{,}0}{0{,}010} = 100$ °C ; la résolution en température vaut $\dfrac{3{,}22}{10} \approx 0{,}32$ °C.

## Les pièges

- Confondre précision du capteur et résolution du CAN.
- Oublier que $N$ va de 0 à $2^n - 1$, pas jusqu'à $2^n$.
- Brancher un signal dont la tension dépasse la plage du CAN.
