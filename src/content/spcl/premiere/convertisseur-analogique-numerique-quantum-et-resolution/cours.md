---
titre: "Comment une tension devient-elle un nombre ?"
court: "Convertisseur analogique-numérique"
description: "Sciences physiques et chimiques en laboratoire, première STL : signal analogique et signal numérique, convertisseur analogique-numérique (CAN), tension pleine échelle, nombre de bits et résolution, nombre de niveaux 2ⁿ, quantum q = U_PE/2ⁿ, valeur numérique N et tension correspondante, erreur de quantification, impact de la conversion sur la qualité de la mesure, mesure expérimentale du quantum, microcontrôleur et affichage de la mesure, adaptation du conditionneur pour exploiter toute la pleine échelle. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 17
publie: 2026-11-28T19:17:00
video:
  youtube: ""
piege: "**Un CAN de 10 bits ne donne pas une précision de 10 chiffres.** Il découpe sa pleine échelle en 2¹⁰ = 1 024 niveaux. Sur 0 à 5 V, le quantum vaut environ 4,9 mV : deux tensions qui diffèrent de 2 mV peuvent donner le même nombre."
pdf:
  cours: /pdf/spcl/premiere/convertisseur-analogique-numerique-quantum-et-resolution-cours.pdf
  fiche: /pdf/spcl/premiere/convertisseur-analogique-numerique-quantum-et-resolution-fiche.pdf
  exercices: /pdf/spcl/premiere/convertisseur-analogique-numerique-quantum-et-resolution-exercices.pdf
suivant: chaine-tout-ou-rien-et-regulation-de-temperature
---

## Ce que tu vas comprendre

Un capteur et son conditionneur donnent une **tension** qui varie de façon continue. Un microcontrôleur, un ordinateur ou un afficheur ne manipulent que des **nombres entiers**. Entre les deux, le **convertisseur analogique-numérique** fait la traduction. Ce chapitre explique la différence entre signal analogique et numérique, définit la **résolution** et le **quantum** d'un CAN, et montre comment la conversion limite la qualité de la mesure et comment l'optimiser.

## L'idée : l'escalier

Une rampe permet de s'arrêter à n'importe quelle hauteur ; un escalier n'offre que des marches. Le signal analogique est la rampe, le signal numérique l'escalier. Plus les marches sont petites et nombreuses, plus l'escalier ressemble à la rampe. La hauteur d'une marche, c'est le **quantum**.

## Les mots du sujet

<div class="encadre">

- **Signal analogique** : signal qui peut prendre une infinité de valeurs dans un intervalle (une tension délivrée par un capteur).
- **Signal numérique** : signal qui ne prend qu'un nombre fini de valeurs, codées en binaire.
- **Tension pleine échelle** $U_{PE}$ : étendue des tensions que le CAN peut convertir (par exemple 0 à 5 V).
- **Résolution** : nombre $n$ de bits sur lequel le CAN code le résultat ; il distingue $2^n$ niveaux.
- **Quantum** $q$ : plus petite variation de tension qui fait changer le nombre de sortie.

</div>

## 1. Analogique et numérique

Sur un oscilloscope, une tension analogique trace une courbe lisse. Après conversion, le signal est une suite de **paliers** : à chaque instant d'échantillonnage, la tension est remplacée par le niveau le plus proche permis par le convertisseur.

## 2. Le quantum

Un CAN de $n$ bits partage sa pleine échelle en $2^n$ niveaux. Son quantum vaut :

$$
q = \frac{U_{PE}}{2^n}
$$

Exemples sur une pleine échelle de 5,0 V :

| Résolution | Niveaux | Quantum |
|---|---|---|
| 8 bits | 256 | 19,5 mV |
| 10 bits | 1 024 | 4,9 mV |
| 12 bits | 4 096 | 1,2 mV |
| 16 bits | 65 536 | 0,076 mV |

## 3. Du nombre à la tension

Le CAN renvoie un entier $N$ compris entre 0 et $2^n - 1$. La tension correspondante est :

$$
U = N \times q
$$

Sur une carte à microcontrôleur courante (10 bits, 0 à 5 V), la valeur lue `N = 512` correspond à $512 \times 5/1\,024 = 2{,}50$ V. Le programme applique ensuite la caractéristique de l'ensemble capteur-conditionneur pour afficher la grandeur physique.

## 4. L'impact sur la mesure

La conversion introduit une **erreur de quantification** : toute tension comprise entre deux niveaux donne le même nombre. L'incertitude-type associée est de l'ordre de $\dfrac{q}{2\sqrt{3}}$ (relation fournie dans les sujets).

Ramenée à la grandeur mesurée, l'incertitude due au CAN vaut $\dfrac{q}{s}$ à l'ordre de grandeur près, où $s$ est la sensibilité de l'ensemble capteur-conditionneur. Pour une mesure précise, il faut donc :

- un **petit quantum** (plus de bits, ou une pleine échelle adaptée) ;
- une **grande sensibilité** en amont.

## 5. Exploiter toute la pleine échelle

Si la tension du conditionneur varie seulement de 1,0 à 1,5 V alors que le CAN accepte 0 à 5 V, on n'utilise qu'un dixième des niveaux. En **adaptant le conditionneur** (choix des résistances du pont, facteur d'amplification), on étale la variation sur presque toute la pleine échelle : la mesure gagne en finesse sans changer de CAN. Attention à ne pas dépasser la pleine échelle, sinon la valeur est **écrêtée** au maximum.

## 6. Mesurer le quantum

On applique au CAN une tension que l'on fait varier très lentement (avec un potentiomètre) et on relève, au voltmètre, les tensions pour lesquelles le nombre affiché change d'une unité. L'écart entre deux changements successifs donne le quantum. Avec la pleine échelle, on en déduit le nombre de bits : $n = \log_2(U_{PE}/q)$.

## Exemple guidé

Une sonde de température donne, après conditionnement, $U = 0{,}010\,\theta$ (U en V, θ en °C). Elle est reliée à un CAN 10 bits, 0 à 5 V.

1. **Quantum** : $q = 5/1\,024 \approx 4{,}9$ mV.
2. **En température** : $q/s = 0{,}0049/0{,}010 \approx 0{,}5$ °C. Le système ne distingue pas mieux que 0,5 °C.
3. **Amélioration** : amplifier 5 fois ($s = 0{,}050$ V/°C) ramène ce pas à 0,1 °C, pour des températures jusqu'à 100 °C (sortie 5 V).

## Les pièges

- Confondre nombre de bits et nombre de niveaux ($2^n$).
- Oublier que $N$ va de 0 à $2^n - 1$.
- Croire qu'un CAN plus résolu corrige un capteur peu sensible.
- Dépasser la pleine échelle en amplifiant trop.
