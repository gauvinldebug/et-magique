---
titre: "Combien pèse une photo et combien de temps pour l'envoyer ?"
court: "Image numérique et transmission"
description: "Sciences physiques et chimiques en laboratoire, première STL : image numérique comme tableau de nombres, définition et pixel, codage en niveaux de gris sur 8 bits, codage couleur RVB sur 24 bits, bit et octet, taille d'une image non compressée, multiples ko Mo Go, formats de fichiers (BMP, PNG, JPEG), compression avec ou sans perte, chaîne de transmission d'informations (émetteur, canal, récepteur), débit binaire, durée de transmission, ordres de grandeur, liaisons filaires et sans fil (USB, HDMI, Wi-Fi, Bluetooth, fibre). Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 14
publie: 2026-11-28T19:14:00
video:
  youtube: ""
piege: "**Un débit s'exprime en bits par seconde, une taille de fichier en octets.** Une connexion à 100 Mbit/s ne transfère pas 100 Mo par seconde, mais 12,5 Mo/s, car 1 octet = 8 bits. Oublier ce facteur 8 donne une durée huit fois trop courte."
pdf:
  cours: /pdf/spcl/premiere/image-numerique-codage-taille-et-transmission-cours.pdf
  fiche: /pdf/spcl/premiere/image-numerique-codage-taille-et-transmission-fiche.pdf
  exercices: /pdf/spcl/premiere/image-numerique-codage-taille-et-transmission-exercices.pdf
suivant: instruments-de-mesure-et-etalonnage
---

## Ce que tu vas comprendre

Pour un ordinateur, une photo n'est qu'un **tableau de nombres**. Ce chapitre explique comment on code un pixel en **niveaux de gris** ou en **couleurs RVB**, comment calculer la **taille** d'une image en octets, pourquoi on **compresse** les fichiers, et comment estimer la **durée de transmission** d'une image à partir du **débit** d'une liaison.

## L'idée : la mosaïque par correspondance

Pour faire reproduire une mosaïque par quelqu'un à l'autre bout du monde, on peut lui envoyer, carreau par carreau, un numéro de couleur. Plus la mosaïque a de carreaux et de couleurs possibles, plus la liste est longue, et plus il faut de temps pour l'envoyer par la poste.

## Les mots du sujet

<div class="encadre">

- **Pixel** : plus petit élément d'une image numérique, d'une seule couleur.
- **Définition** : nombre de pixels de l'image, en colonnes × lignes, par exemple 1 920 × 1 080.
- **Bit** : chiffre binaire, 0 ou 1. **Octet** : groupe de 8 bits ; il peut prendre $2^8 = 256$ valeurs.
- **Débit binaire** $D$ : nombre de bits transmis par seconde, en bit/s.
- **Compression** : réduction de la taille d'un fichier ; **sans perte** si l'image d'origine est retrouvée exactement, **avec perte** sinon.

</div>

## 1. L'image comme tableau

Une image de 4 000 × 3 000 pixels est un tableau de 4 000 colonnes et 3 000 lignes. Chaque case contient le code de la couleur du pixel correspondant.

## 2. Niveaux de gris

Chaque pixel est codé sur **un octet** : une valeur de 0 (noir) à 255 (blanc), les valeurs intermédiaires donnant 254 nuances de gris. L'œil ne distingue pas mieux, c'est suffisant.

## 3. Couleurs RVB

Chaque pixel est codé par **trois octets**, un pour chaque composante rouge, verte et bleue, chacune de 0 à 255. On peut ainsi coder $256^3 \approx 16{,}7$ millions de couleurs. On dit que l'image est codée sur 24 bits. Une couleur s'écrit souvent en hexadécimal : #FF0000 pour le rouge pur.

## 4. Taille d'une image non compressée

$$
\text{taille (octets)} = \text{nombre de pixels} \times \text{nombre d'octets par pixel}
$$

Pour une photo 4 000 × 3 000 en RVB : $12 \times 10^6 \times 3 = 36 \times 10^6$ octets, soit 36 Mo.

Multiples usuels : 1 ko = 10³ octets, 1 Mo = 10⁶ octets, 1 Go = 10⁹ octets. (En informatique, on rencontre aussi le kibioctet, 1 Kio = 1 024 octets.)

La capacité mémoire nécessaire est donc **proportionnelle à la définition** : doubler le nombre de pixels en largeur et en hauteur multiplie la taille par 4.

## 5. Les formats et la compression

- **BMP** : image brute, non compressée, très lourde.
- **PNG** : compression **sans perte**, idéale pour les schémas, logos et captures d'écran ; gère la transparence.
- **JPEG** : compression **avec perte**, très efficace pour les photos (taille divisée par 10 ou plus), mais des défauts apparaissent si on compresse trop, et chaque réenregistrement dégrade l'image.

## 6. La chaîne de transmission

Toute transmission d'information comporte :

1. une **source** et un **émetteur**, qui codent l'information en signal ;
2. un **canal de transmission** : câble électrique, fibre optique, air (ondes radio) ;
3. un **récepteur**, qui décode le signal, et un **destinataire**.

Exemple : un téléphone (émetteur) envoie une photo par Wi-Fi (canal, ondes radio) vers une box (récepteur), puis par fibre optique (autre canal) vers un serveur.

## 7. Débit et durée de transmission

$$
\Delta t = \frac{\text{taille en bits}}{D}
$$

Pense à convertir les octets en bits (× 8).

Ordres de grandeur de débits :

| Liaison | Débit typique |
|---|---|
| Bluetooth | 1 à 3 Mbit/s |
| 4G | 10 à 100 Mbit/s |
| Wi-Fi | 100 Mbit/s à 1 Gbit/s |
| USB 3 | 5 Gbit/s |
| Fibre optique domestique | 1 à 8 Gbit/s |
| HDMI 2.1 | 48 Gbit/s |

## 8. Choisir un mode de transmission

- **Filaire** (USB, HDMI, Ethernet, fibre) : débit élevé, stable, peu sensible aux perturbations, mais câble nécessaire et portée limitée pour l'USB et le HDMI.
- **Sans fil** (Wi-Fi, Bluetooth, réseau mobile) : mobilité, pas de câble, mais débit plus faible, variable, sensible aux obstacles et aux interférences, consommation d'énergie.

## Exemple guidé

On envoie une photo JPEG de 4,0 Mo par Bluetooth à 2,0 Mbit/s, puis par Wi-Fi à 200 Mbit/s.

1. **Taille en bits** : $4{,}0 \times 10^6 \times 8 = 3{,}2 \times 10^7$ bits.
2. **Bluetooth** : $3{,}2 \times 10^7 / 2{,}0 \times 10^6 = 16$ s.
3. **Wi-Fi** : $3{,}2 \times 10^7 / 2{,}0 \times 10^8 = 0{,}16$ s.

## Les pièges

- Oublier le facteur 8 entre octets et bits.
- Oublier le facteur 3 pour une image couleur.
- Croire que le JPEG conserve exactement l'image.
- Confondre définition (nombre de pixels) et taille du fichier.
