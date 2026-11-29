---
titre: "Comment un produit code-t-il et traite-t-il l'information ?"
court: "Codage et traitement de l'information"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : bit et octet, codage binaire, hexadécimal et décimal, conversions, codage ASCII et Unicode des caractères, codage des images et des sons, algorithmique (séquence, condition, boucle), organigramme, variables et types, traitement numérique, opérations logiques (ET, OU, NON), compression de données avec et sans perte. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Un octet ne vaut pas 1 000 bits mais 8 bits.** Et un débit s'exprime souvent en bits par seconde, une taille de fichier en octets : une connexion de 80 Mbit/s télécharge seulement 10 Mo par seconde. On divise par 8 avant de comparer."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/codage-et-traitement-de-l-information-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/codage-et-traitement-de-l-information-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/codage-et-traitement-de-l-information-exercices.pdf
suivant: reseaux-et-transmission-de-l-information
---

## Ce que tu vas comprendre

Un microcontrôleur ne comprend que des 0 et des 1. Pourtant il affiche du texte, mesure des températures, compresse des photos. Ce chapitre explique comment on **code** les nombres, les caractères, les images et les sons en **binaire**, comment on écrit un **algorithme** que le produit exécutera, et comment on **compresse** les données.

## L'idée : le morse

Le morse code tout l'alphabet avec deux signes seulement, court et long. Le binaire fait pareil avec 0 et 1. Une lettre, une couleur, un son, une température : tout devient une suite de signes, que l'émetteur et le récepteur doivent lire avec la même règle.

## Les mots du sujet

<div class="encadre">

- **Bit** : chiffre binaire, 0 ou 1. **Octet** : 8 bits, de 0 à 255.
- **Base 2** (binaire), **base 10** (décimal), **base 16** (hexadécimal : 0 à 9 puis A à F).
- **ASCII** : code de 128 caractères sur 7 bits ; **Unicode** (UTF-8) : code de tous les caractères du monde.
- **Algorithme** : suite finie d'instructions qui résout un problème.
- **Compression** : réduction de la taille des données, **sans perte** (on retrouve tout) ou **avec perte** (on supprime ce qui se remarque peu).

</div>

## 1. Les bases de numération

En binaire, chaque rang vaut une puissance de 2 : $1011_2 = 1 \times 8 + 0 \times 4 + 1 \times 2 + 1 \times 1 = 11$.

**Décimal vers binaire** : divisions successives par 2, on lit les restes de bas en haut. $13 = 1101_2$.

**Hexadécimal** : chaque chiffre code 4 bits. $1111\,0010_2 = \text{F2}_{16} = 242$. On l'utilise pour écrire plus court les adresses et les couleurs (#FF0000 pour le rouge).

Avec $n$ bits, on code $2^n$ valeurs : 8 bits, 256 valeurs ; 16 bits, 65 536.

Unités : 1 ko = 1 000 octets, 1 Mo = $10^6$ octets, 1 Go = $10^9$ octets (les préfixes kio, Mio, Gio valent 1 024, $1\,024^2$…).

## 2. Coder des caractères, des images, des sons

- **Caractère** : en ASCII, « A » vaut 65, « a » vaut 97. UTF-8 code les accents et les autres alphabets sur 1 à 4 octets.
- **Image** : une grille de **pixels** ; chaque pixel a trois composantes rouge, vert, bleu codées sur 8 bits (24 bits par pixel). Une image de 1 920 × 1 080 pixels non compressée pèse environ 6,2 Mo.
- **Son** : on échantillonne la tension du micro (44 100 fois par seconde pour un CD), chaque échantillon codé sur 16 bits, en stéréo : environ 10 Mo par minute.

## 3. L'algorithmique

Trois structures suffisent à écrire tous les programmes :

- **séquence** : instructions l'une après l'autre ;
- **condition** : si … alors … sinon ;
- **boucle** : répéter tant que (ou pour un nombre de fois).

On les représente par un **organigramme** (rectangles pour les actions, losanges pour les tests) ou par du pseudo-code. Les données sont rangées dans des **variables** typées (entier, réel, booléen, chaîne).

```python
temperature = lire_capteur()
if temperature < 19:
    allumer_chauffage()
else:
    eteindre_chauffage()
```

**Opérations logiques** sur les booléens : ET (vrai si les deux sont vrais), OU (vrai si au moins un est vrai), NON (inverse). Exemple : la porte s'ouvre si (badge valide ET heure ouvrable) OU bouton d'urgence.

## 4. Le traitement numérique

Une fois numérisé, un signal se traite par calcul : moyenne de plusieurs mesures pour réduire le bruit, seuils, détection de front, filtrage. C'est ce qui rend les produits « intelligents ».

## 5. La compression

- **Sans perte** (ZIP, PNG, FLAC) : on code mieux les répétitions. Exemple : « AAAAAABBB » devient « 6A3B ».
- **Avec perte** (JPEG, MP3, MP4) : on supprime les détails que l'œil ou l'oreille remarquent peu ; le fichier peut être 10 fois plus petit, mais on ne retrouve pas l'original.

## Exemple guidé

Une caméra de surveillance enregistre en 1 280 × 720 pixels, 24 bits par pixel, 10 images par seconde. Quel débit sans compression ? Avec une compression qui divise par 50 ?

1. **Une image** : $1\,280 \times 720 \times 24 \approx 22{,}1$ Mbit.
2. **Débit brut** : $22{,}1 \times 10 = 221$ Mbit/s.
3. **Compressé** : $221 \div 50 \approx 4{,}4$ Mbit/s, compatible avec un Wi-Fi domestique.

## Les pièges

- Confondre bit et octet, Mbit/s et Mo/s.
- Oublier que $n$ bits codent $2^n$ valeurs, de 0 à $2^n - 1$.
- Croire qu'une compression avec perte est réversible.
