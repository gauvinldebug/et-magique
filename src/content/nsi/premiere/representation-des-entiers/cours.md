---
titre: "Représenter les entiers : binaire et hexadécimal"
court: "Binaire et hexadécimal"
description: "Écriture des entiers naturels en base 2 et en base 16, conversions entre bases 10, 2 et 16, bits et octets, nombre de valeurs sur n bits, entiers relatifs en complément à deux, expliqués avec un compteur kilométrique qui n'a que des 0 et des 1. Exercices corrigés. Spécialité NSI de première."
ordre: 1
publie: 2026-11-28T14:01:00
video:
  youtube: ""
piege: "**Sur n bits, on code 2ⁿ valeurs, de 0 à 2ⁿ − 1.** Sur 8 bits, le plus grand entier naturel est 255, pas 256."
pdf:
  cours: /pdf/nsi/premiere/representation-des-entiers-cours.pdf
  fiche: /pdf/nsi/premiere/representation-des-entiers-fiche.pdf
  exercices: /pdf/nsi/premiere/representation-des-entiers-exercices.pdf
suivant: nombres-flottants
---

## Le problème

Un ordinateur ne manipule que des 0 et des 1 : du courant ou pas de courant. Pourtant il affiche 2026, −17 ou la couleur `#FF8A3D`. Comment écrire n'importe quel entier avec seulement deux chiffres ?

## L'idée : le compteur kilométrique à deux chiffres

Sur un compteur de voiture, quand la roue des unités passe de 9 à 0, celle des dizaines avance d'un cran. Imagine un compteur dont chaque roue n'a que 0 et 1 : elle repasse à 0 tout de suite et fait avancer sa voisine. Il compte 0, 1, 10, 11, 100, 101… C'est le binaire.

## La base 2

<div class="encadre">

En **base 2**, chaque chiffre (un **bit**) vaut une puissance de 2, de droite à gauche : $1, 2, 4, 8, 16, 32, 64, 128\dots$

$$
1101_2 = 1 \times 8 + 1 \times 4 + 0 \times 2 + 1 \times 1 = 13
$$

</div>

Pour passer de la base 10 à la base 2, on divise par 2 et on garde les restes, lus de bas en haut :

13 = 2 × 6 + **1** ; 6 = 2 × 3 + **0** ; 3 = 2 × 1 + **1** ; 1 = 2 × 0 + **1**. Donc $13 = 1101_2$.

Un **octet** est un groupe de 8 bits. <mark>Sur $n$ bits, on écrit $2^n$ valeurs différentes, de 0 à $2^n - 1$.</mark> Sur un octet : de 0 à 255.

## La base 16

Les longues suites de bits sont illisibles. On les regroupe par paquets de 4 : chaque paquet donne un chiffre **hexadécimal**, de 0 à 9 puis A (10) à F (15).

$$
1111\,1010_2 = \mathrm{FA}_{16} = 15 \times 16 + 10 = 250
$$

Les couleurs du web s'écrivent ainsi : `#FF8A3D`, c'est rouge FF (255), vert 8A (138), bleu 3D (61).

En Python : `bin(13)` donne `'0b1101'`, `hex(250)` donne `'0xfa'`, et `int("1101", 2)` donne 13.

## Les entiers négatifs : le complément à deux

Sur $n$ bits, on code les entiers de $-2^{n-1}$ à $2^{n-1} - 1$. Pour écrire $-x$ :

1. on écrit $x$ en binaire sur $n$ bits ;
2. on inverse tous les bits ;
3. on ajoute 1.

Sur 8 bits : $5 = 0000\,0101$, inversé $1111\,1010$, plus 1 : $-5 = 1111\,1011$. Le bit de gauche vaut 1 pour les négatifs. Et $5 + (-5)$ donne bien $0000\,0000$ (la retenue finale est perdue).

## Exemple guidé

Écris 200 en binaire et en hexadécimal, puis $-100$ en complément à deux sur 8 bits.

1. **Binaire** : $200 = 128 + 64 + 8$, donc $200 = 1100\,1000_2$.
2. **Hexadécimal** : on coupe en paquets de 4, $1100 = \mathrm{C}$ et $1000 = 8$, donc $200 = \mathrm{C8}_{16}$. Vérification : $12 \times 16 + 8 = 200$.
3. **$100$ en binaire** : $100 = 64 + 32 + 4 = 0110\,0100_2$.
4. **Complément à deux** : on inverse, $1001\,1011$, puis on ajoute 1 : $1001\,1100$.
5. **Vérification** : lu comme un entier positif, $1001\,1100_2 = 156 = 256 - 100$. C'est toujours le cas : sur 8 bits, $-x$ s'écrit comme $256 - x$.
6. **Conclusion** : <mark>$200 = 1100\,1000_2 = \mathrm{C8}_{16}$ et $-100 = 1001\,1100$ sur 8 bits</mark>.

**Dépassement** : sur 8 bits signés, $100 + 100$ donne $1100\,1000$, que la machine lit comme $200 - 256 = -56$. Le résultat sort de l'intervalle $[-128\,;127]$.

## Deuxième exemple guidé, commenté : décoder

Cette fois, on part du codage. Que vaut l'octet $1111\,0110$ lu comme un entier signé (complément à deux) ? Et quelle couleur code `#2A9DFF` en HTML ?

1. **Le signe** : le bit de gauche vaut 1, donc l'entier est **négatif**.
   *Commentaire : en complément à deux sur 8 bits, les octets qui commencent par 1 codent les entiers de $-128$ à $-1$.*
2. **Première méthode** : on lit l'octet comme un entier positif, $128 + 64 + 32 + 16 + 4 + 2 = 246$, puis on retire 256 : $246 - 256 = -10$.
3. **Deuxième méthode, pour vérifier** : on inverse les bits, $0000\,1001$, puis on ajoute 1 : $0000\,1010 = 10$. L'entier est donc $-10$.
   *Commentaire : l'opération « inverser puis ajouter 1 » marche dans les deux sens. Deux méthodes qui donnent le même résultat, c'est la meilleure vérification.*
4. **La couleur** : `#2A9DFF` se coupe en trois octets, rouge `2A`, vert `9D`, bleu `FF`. En décimal : $2 \times 16 + 10 = 42$, puis $9 \times 16 + 13 = 157$, puis $15 \times 16 + 15 = 255$.
5. **Conclusion** : <mark>l'octet vaut $-10$, et la couleur est (42, 157, 255)</mark>, beaucoup de bleu, un peu de vert, peu de rouge : un bleu ciel.
   *Commentaire : chaque chiffre hexadécimal correspond exactement à 4 bits. C'est pour cela qu'on écrit les couleurs et les adresses mémoire en base 16 : c'est court et la conversion vers le binaire se fait de tête.*

## Document : Leibniz et l'arithmétique binaire

<figure class="document">
<a href="/documents/nsi/premiere/representation-des-entiers-1.webp"><img src="/documents/nsi/premiere/representation-des-entiers-1.webp" width="500" height="673" alt="Page imprimée ancienne : à gauche, une colonne de nombres écrits avec des 0 et des 1 en face de 0, 1, 2, 3… ; à droite, des additions et multiplications en binaire." loading="lazy" decoding="async"></a>
<figcaption><strong>« Explication de l'arithmétique binaire », Gottfried Wilhelm Leibniz, Mémoires de l'Académie royale des sciences, 1703.</strong> <span class="credit">Gottfried Wilhelm Leibniz. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Leibniz_binary_system_1703.png" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

En 1703, le philosophe et mathématicien allemand Leibniz publie à Paris un article sur une numération qui n'utilise que deux chiffres, 0 et 1.

**Ce que montre ce document** : la colonne de gauche donne la table des nombres en binaire : 1, 10, 11, 100, 101… À droite, Leibniz montre que les opérations deviennent très simples : il n'y a plus de table de multiplication à apprendre. Il n'imagine pas l'ordinateur, mais deux siècles et demi plus tard, c'est exactement cette simplicité qui fait choisir la base 2 aux machines électroniques : un circuit n'a qu'à distinguer deux états.

## Les pièges

- Lire les restes de haut en bas : on obtient le nombre à l'envers.
- 8 bits codent 256 valeurs, mais le maximum est 255.
- En complément à deux, ne pas oublier le « + 1 » après l'inversion.
