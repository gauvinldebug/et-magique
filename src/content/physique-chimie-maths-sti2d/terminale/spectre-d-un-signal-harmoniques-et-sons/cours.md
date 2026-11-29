---
titre: "De quoi est fait un signal périodique, et pourquoi deux instruments sonnent-ils différemment ?"
court: "Spectre, harmoniques et sons"
description: "Physique-chimie et mathématiques terminale STI2D, ondes et signaux : décomposition d'un signal périodique en composante continue et signaux sinusoïdaux, fondamental et harmoniques, rang d'un harmonique, spectre d'amplitude, bande de fréquences nécessaire à la transmission, son pur et son complexe, hauteur et timbre, intensité acoustique et niveau sonore en décibels, courbes de sensibilité de l'oreille, transmission et absorption d'un son, réduction de bruit active. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**Le spectre d'amplitude ne suffit pas à retrouver la forme d'un signal.** Deux signaux de formes différentes peuvent avoir exactement le même spectre d'amplitude, s'ils ne diffèrent que par le décalage (la phase) de leurs harmoniques. Le spectre dit quelles fréquences sont présentes et avec quelle amplitude, pas comment elles sont calées entre elles."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/spectre-d-un-signal-harmoniques-et-sons-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/spectre-d-un-signal-harmoniques-et-sons-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/spectre-d-un-signal-harmoniques-et-sons-exercices.pdf
suivant: ondes-electromagnetiques-et-telecommunications
---

## Ce que tu vas comprendre

Un même « la » joué par un piano et par une flûte a la même **hauteur** mais pas le même **timbre**. Une tension carrée et une tension sinusoïdale de même fréquence ne se transmettent pas de la même façon. Ce chapitre montre qu'un signal périodique est une **somme de sinusoïdes**, apprend à lire son **spectre d'amplitude**, puis applique ces idées aux **sons** : hauteur, timbre, niveau sonore.

## L'idée : la recette de cuisine

Un signal périodique est un plat cuisiné ; son spectre est la liste des ingrédients avec leurs quantités. Le fondamental est l'ingrédient principal, les harmoniques sont les épices. Deux cuisiniers peuvent utiliser les mêmes ingrédients et obtenir des plats d'aspect différent selon la façon de les assembler : c'est la limite du spectre.

## Les mots du sujet

<div class="encadre">

- **Fondamental** : sinusoïde de même fréquence $f_1$ que le signal.
- **Harmonique de rang $n$** : sinusoïde de fréquence $f_n = n \times f_1$ ($n$ entier $\geq 2$).
- **Composante continue** : valeur moyenne du signal (raie à 0 Hz).
- **Spectre d'amplitude** : graphique des amplitudes des composantes en fonction de leur fréquence.
- **Son pur** : une seule sinusoïde. **Son complexe** : fondamental et harmoniques.
- **Timbre** : « couleur » d'un son, fixée par ses harmoniques et leurs amplitudes.

</div>

## 1. Décomposer un signal périodique

Tout signal périodique de fréquence $f_1$ peut s'écrire comme la somme :

$$
s(t) = S_0 + A_1 \cos(2\pi f_1 t + \varphi_1) + A_2 \cos(2\pi \cdot 2f_1 t + \varphi_2) + A_3 \cos(2\pi \cdot 3f_1 t + \varphi_3) + \dots
$$

- $S_0$ est la **composante continue** ;
- le terme de fréquence $f_1$ est le **fondamental** ;
- les autres sont les **harmoniques**, à des fréquences multiples entières de $f_1$.

**Lire un spectre** : la raie à 0 Hz donne $|S_0|$ ; la première raie non nulle donne $f_1$ ; le rang d'un harmonique est $n = \dfrac{f_n}{f_1}$. Un signal carré, par exemple, ne contient que des harmoniques de rang **impair**, d'amplitudes décroissantes.

## 2. Transmettre un signal

Un canal de transmission (câble, liaison radio, haut-parleur) ne laisse passer qu'un **intervalle de fréquences**. Pour transmettre fidèlement un signal, il faut que cet intervalle contienne le fondamental et les harmoniques utiles. Exemple : pour garder un signal de 1 kHz jusqu'à son harmonique de rang 5, il faut une bande allant au moins jusqu'à 5 kHz. Si l'on coupe les harmoniques, le signal reçu est « arrondi ».

## 3. Les sons

Le spectre d'un son se relève avec un micro et un logiciel d'analyse.

- **Hauteur** : fixée par la fréquence du **fondamental**. Le la du diapason est à 440 Hz.
- **Timbre** : fixé par les **harmoniques** présents et leurs amplitudes relatives. Un diapason produit un son presque pur ; un violon, un son très riche en harmoniques.

**Niveau sonore** (vu en première) : $L = 10 \log\left(\dfrac{I}{I_0}\right)$ avec $I_0 = 10^{-12}$ W/m². Les **courbes de sensibilité** de l'oreille montrent qu'elle est plus sensible entre 1 et 5 kHz : à niveau égal, un son très grave ou très aigu paraît plus faible. Le seuil d'audibilité varie donc avec la fréquence, le seuil de douleur est vers 120 dB.

## 4. Transmission et absorption

Un son qui rencontre une paroi est en partie réfléchi, transmis et absorbé. Les matériaux mous et poreux (laine minérale, mousse) **absorbent** bien ; les parois lourdes et étanches **isolent** bien (elles transmettent peu). Les aigus sont plus faciles à arrêter que les graves.

**Casque à réduction de bruit active** : un micro capte le bruit ambiant, l'électronique fabrique un signal **en opposition de phase**, et la somme des deux est presque nulle ; efficace surtout sur les bruits graves et réguliers.

## Exemple guidé

Le spectre d'un signal montre des raies à 0 Hz (2 V), 200 Hz (5 V), 600 Hz (1,7 V) et 1 000 Hz (1 V).

1. **Composante continue** : 2 V.
2. **Fondamental** : 200 Hz, amplitude 5 V.
3. **Harmoniques** : 600 Hz est de rang 3, 1 000 Hz de rang 5 ; seuls les rangs impairs sont présents, comme pour un signal carré.
4. **Bande nécessaire** : de 0 à au moins 1 000 Hz pour garder ces composantes.

## Les pièges

- Confondre hauteur (fondamental) et timbre (harmoniques).
- Croire qu'un spectre permet de reconstruire la forme exacte du signal.
- Oublier la composante continue, raie à 0 Hz.
