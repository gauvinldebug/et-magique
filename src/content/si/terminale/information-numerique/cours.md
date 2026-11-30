---
titre: "Acquérir et traiter l'information numérique"
court: "L'information numérique"
description: "L'information numérique en SI terminale : signaux logiques, analogiques et numériques, codage binaire et hexadécimal, conversion analogique-numérique (résolution, quantum, échantillonnage), transmission et protocoles, avec l'image de l'escalier. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 4
publie: 2026-11-28T05:04:00
video:
  youtube: ""
piege: "**Plus de bits ne veut pas dire mesure plus juste.** La résolution du convertisseur fixe la finesse de lecture, mais la précision dépend aussi du capteur lui-même."
pdf:
  cours: /pdf/si/terminale/information-numerique-cours.pdf
  fiche: /pdf/si/terminale/information-numerique-fiche.pdf
  exercices: /pdf/si/terminale/information-numerique-exercices.pdf
suivant: internet-des-objets-et-reseaux
---

## Le problème

Un capteur de température fournit une tension qui varie de façon continue. Un microcontrôleur, lui, ne manipule que des 0 et des 1. Comment passer de l'un à l'autre, et avec quelle finesse ?

## L'idée : l'escalier

Convertir un signal analogique en numérique, c'est remplacer une **rampe** par un **escalier**. Plus les marches sont nombreuses et petites, plus l'escalier ressemble à la rampe. La hauteur d'une marche est le **quantum**, le nombre de marches dépend du nombre de **bits**.

## Les mots du sujet

<div class="encadre">

- **Signal logique** : deux états (0 ou 1, ouvert ou fermé).
- **Signal analogique** : varie de façon continue.
- **Signal numérique** : suite de nombres codés en binaire.
- **CAN** : convertisseur analogique-numérique.
- **Échantillonnage** : prise de mesures à intervalles réguliers.

</div>

## 1. Le codage binaire

Un nombre sur n bits peut prendre 2ⁿ valeurs, de 0 à 2ⁿ − 1. Sur 8 bits : 256 valeurs (0 à 255). Sur 10 bits : 1 024 valeurs. L'**hexadécimal** (base 16) regroupe les bits par 4 : 1111 1111 s'écrit FF, soit 255.

## 2. La conversion analogique-numérique

<div class="etape o">

Quantum : q = plage de tension / 2ⁿ.
Valeur numérique N ≈ U / q.
Tension correspondante U ≈ N × q.

</div>

Un CAN 10 bits sur 0-5 V a un quantum q = 5 / 1 024 ≈ 4,9 mV.

## 3. L'échantillonnage

La conversion n'est pas continue : le CAN prend des mesures à une fréquence d'échantillonnage f. Si f est trop faible, on rate les variations rapides du signal. Règle pratique : échantillonner au moins **deux fois plus vite** que la plus haute fréquence du signal (critère de Shannon).

## 4. Transmettre l'information

| Liaison | Usage |
|---|---|
| Filaire série (UART, I2C) | capteurs, modules |
| Bluetooth | objets proches |
| Wi-Fi | réseau local, Internet |

Un **protocole** fixe les règles de l'échange : format des trames, vitesse, adresse du destinataire, contrôle d'erreur.

## 5. Coder des caractères et des nombres négatifs

Un microcontrôleur manipule aussi du texte et des nombres signés.

- Le code **ASCII** associe un nombre à chaque caractère : « A » vaut 65 (0x41), « a » vaut 97, « 0 » vaut 48. Un caractère occupe un octet. Le code **UTF-8** étend ce principe à tous les alphabets, avec 1 à 4 octets par caractère.
- Les **entiers signés** utilisent le **complément à deux** : sur 8 bits, on code de −128 à +127. Le bit de poids fort indique le signe. Pour coder −5, on écrit 5 (0000 0101), on inverse les bits (1111 1010) et on ajoute 1 : 1111 1011.

Quand un calcul dépasse la plage possible, on obtient un **débordement** : sur 8 bits non signés, 255 + 1 donne 0. Ce type d'erreur a causé de vraies pannes, comme l'échec du premier vol d'Ariane 5 en 1996.

## 6. La MLI : du numérique vers l'analogique

Pour commander la vitesse d'un moteur ou la luminosité d'une LED, un microcontrôleur utilise souvent la **MLI** (modulation de largeur d'impulsion, en anglais PWM). Il produit un signal carré qui alterne entre 0 et U à fréquence fixe. Le **rapport cyclique** α est la fraction du temps pendant laquelle le signal est à U.

La tension moyenne vaut : U moy = α × U. Avec 12 V et α = 0,25, le moteur « voit » 3 V en moyenne. Le moteur, par son inertie, lisse ces impulsions. On peut aussi mesurer un débit de données : un système qui lit 8 capteurs sur 10 bits, 100 fois par seconde, produit 8 × 10 × 100 = 8 000 bits/s.

## Exemple guidé

Un capteur de température donne 10 mV par °C. Il est relié à un CAN 10 bits sur 0-5 V. Le microcontrôleur lit N = 512.

1. **Quantum** : q = 5 / 1 024 ≈ 4,88 mV.
2. **Tension** : U = 512 × 4,88 ≈ 2,5 V.
3. **Température** : 2 500 mV / 10 mV par °C = 250 °C. Ce capteur est fait pour des températures élevées.
4. **Résolution en température** : 4,88 mV ≈ 0,49 °C par pas.

## Les pièges

- Diviser par 2ⁿ − 1 ou par 2ⁿ sans le dire : les deux conventions existent, il faut être cohérent.
- Confondre résolution et précision.
- Échantillonner trop lentement un signal rapide.
- Confondre bit (0 ou 1) et octet (8 bits).
