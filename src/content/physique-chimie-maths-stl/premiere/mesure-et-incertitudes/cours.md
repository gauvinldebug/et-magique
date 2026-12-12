---
titre: "Comment savoir si une mesure est fiable ?"
court: "Mesure et incertitudes"
description: "Physique-chimie et mathématiques, première STL : sources d'erreurs, variabilité d'une mesure, histogramme, moyenne et écart-type, justesse et fidélité, répétabilité, incertitude-type de type A sur une série de mesures, incertitude-type de type B sur une mesure unique (notice, résolution), expression d'un résultat avec chiffres significatifs, comparaison à une valeur de référence par le z-score. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Un résultat fidèle n'est pas forcément juste.** Cinq mesures très proches les unes des autres peuvent être toutes fausses de la même façon, par exemple si la balance n'a pas été tarée. La fidélité dit si les mesures se ressemblent, la justesse dit si elles tombent autour de la vraie valeur."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/mesure-et-incertitudes-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/mesure-et-incertitudes-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/mesure-et-incertitudes-exercices.pdf
suivant: schema-de-lewis-et-geometrie-des-molecules
---

## Ce que tu vas comprendre

Au laboratoire, aucune mesure n'est parfaite. Refaire la même mesure donne des valeurs un peu différentes, et l'appareil lui-même a ses limites. Ce chapitre explique d'où viennent les **erreurs**, comment exploiter une **série de mesures**, comment évaluer une **incertitude-type** de deux façons (types A et B), comment **écrire** proprement un résultat et comment le **comparer** à une valeur de référence.

## L'idée : le jeu de fléchettes

Imagine quatre joueurs. Le premier groupe ses fléchettes au centre : juste et fidèle. Le deuxième les groupe serrées, mais dans un coin : fidèle, pas juste. Le troisième les éparpille autour du centre : juste en moyenne, pas fidèle. Le dernier les éparpille loin du centre : ni l'un ni l'autre. Les mesures se comportent exactement comme ces fléchettes, la cible étant la vraie valeur.

## Les mots du sujet

<div class="encadre">

- **Mesurande** : grandeur qu'on veut mesurer (une masse, un volume, une concentration).
- **Erreur aléatoire** : varie d'une mesure à l'autre (lecture, petites fluctuations). **Erreur systématique** : décale toutes les mesures dans le même sens (appareil mal étalonné).
- **Fidélité** : les mesures répétées sont proches entre elles. **Justesse** : leur moyenne est proche de la valeur vraie.
- **Répétabilité** : même opérateur, même méthode, même matériel, mesures successives.
- **Incertitude-type** $u(x)$ : estimation de la dispersion des valeurs qu'on peut raisonnablement attribuer au mesurande.

</div>

## 1. Les sources d'erreurs

- l'**instrument** : résolution, tolérance de la verrerie, étalonnage ;
- l'**opérateur** : lecture du ménisque, déclenchement du chronomètre ;
- la **méthode** : protocole mal adapté, perte de matière ;
- l'**environnement** : température, courants d'air sur une balance.

Les erreurs aléatoires se réduisent en **répétant** les mesures ; les erreurs systématiques non : il faut les repérer et les corriger (tarer, étalonner).

## 2. Exploiter une série de mesures

On répète $n$ fois une mesure indépendante : $x_1, x_2, \dots, x_n$. On trace un **histogramme** et on calcule :

- la **moyenne** $\bar{x} = \dfrac{x_1 + x_2 + \dots + x_n}{n}$ ;
- l'**écart-type expérimental** $s$, qui mesure la dispersion (calculé par la calculatrice ou le tableur).

Un histogramme étroit indique une méthode **fidèle**. Si on connaît la valeur vraie, une moyenne proche indique une méthode **juste**.

## 3. Incertitude-type de type A

C'est l'évaluation **statistique**, à partir de la série :

$$
u(\bar{x}) = \frac{s}{\sqrt{n}}
$$

Plus on fait de mesures, plus l'incertitude sur la moyenne diminue.

## 4. Incertitude-type de type B

Quand on n'a qu'**une seule mesure**, on évalue l'incertitude à partir des **caractéristiques de l'instrument** : notice du constructeur, tolérance gravée sur la verrerie, résolution de l'affichage. Le programme fournit la relation à utiliser, par exemple pour une verrerie de tolérance $t$ :

$$
u = \frac{t}{\sqrt{3}}
$$

Exemple : une pipette jaugée de 10 mL à ± 0,02 mL donne $u = \dfrac{0{,}02}{\sqrt 3} \approx 0{,}012$ mL.

## 5. Écrire le résultat

On écrit $x = \bar{x}$ avec son incertitude-type et l'unité, par exemple $V = 10{,}00$ mL avec $u(V) = 0{,}01$ mL. On garde **un ou deux chiffres significatifs** pour l'incertitude et on arrondit la valeur au **même rang décimal**.

## 6. Comparer à une valeur de référence

Pour savoir si l'écart avec une valeur de référence $x_{\text{réf}}$ est acceptable, on le compte **en nombre d'incertitudes-types** :

$$
z = \frac{|\bar{x} - x_{\text{réf}}|}{u(\bar{x})}
$$

Si $z \le 2$, le résultat est en général jugé **compatible** avec la référence. Si $z$ est plus grand, on cherche une erreur systématique.

## Exemple guidé

Cinq élèves mesurent la masse volumique d'un éthanol : 0,786 ; 0,791 ; 0,789 ; 0,784 ; 0,790 g/mL. La calculatrice donne $s = 0{,}0029$ g/mL. Référence : 0,789 g/mL.

1. **Moyenne** : $\bar{x} = \dfrac{3{,}940}{5} = 0{,}788$ g/mL.
2. **Incertitude type A** : $u = \dfrac{0{,}0029}{\sqrt 5} \approx 0{,}0013$ g/mL.
3. **Écriture** : $\rho = 0{,}7880$ g/mL avec $u = 0{,}0013$ g/mL.
4. **Comparaison** : $z = \dfrac{|0{,}7880 - 0{,}789|}{0{,}0013} \approx 0{,}8 \le 2$ : le résultat est compatible avec la référence.

## Deuxième exemple guidé, commenté

On lit un volume sur une burette graduée tous les 0,1 mL : le ménisque est à 12,4 mL. On ne fait qu'une seule mesure.

1. **Type d'incertitude** : une seule mesure, pas de série statistique : c'est une évaluation de **type B**.
2. **Incertitude-type** : pour une lecture sur une graduation $g$, on prend $u = \dfrac{g}{\sqrt{12}} = \dfrac{0{,}1}{\sqrt{12}} \approx 0{,}03$ mL.
3. **Écriture** : $V = 12{,}40$ mL avec $u(V) = 0{,}03$ mL.

*Commentaire* : on écrit le résultat avec le même nombre de décimales que l'incertitude. « 12,4 mL » ne dit pas assez, « 12,4000 mL » prétend une précision qui n'existe pas. L'incertitude se garde avec **un ou deux chiffres significatifs**.

*Type A ou type B ?* Si cinq élèves lisaient chacun leur burette, on calculerait l'écart-type de leurs valeurs : type A. Avec une seule lecture, on s'appuie sur la qualité de l'instrument : type B. Dans les deux cas, le but est le même, dire honnêtement de combien le résultat peut s'écarter de la vraie valeur.

## Les pièges

- Confondre fidélité et justesse.
- Diviser par $n$ au lieu de $\sqrt{n}$ dans le type A.
- Donner une incertitude avec cinq chiffres significatifs.
- Croire qu'un $z$ élevé se corrige en refaisant la même erreur plus souvent.
