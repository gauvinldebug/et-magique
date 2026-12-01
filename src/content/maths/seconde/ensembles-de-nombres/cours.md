---
titre: Les ensembles de nombres et les intervalles
court: Ensembles de nombres
description: Les ensembles de nombres N, Z, D, Q et R expliqués avec des poupées russes, les intervalles, la valeur absolue comme une distance, les puissances et les racines carrées, avec des exercices corrigés pas à pas. Seconde maths.
ordre: 1
publie: 2026-11-22T22:00:00
video:
  youtube: ""
piege: "**Un crochet tourné vers l'extérieur exclut la borne.** $]2\\,;5]$ contient 5 mais pas 2. Et du côté de l'infini, le crochet est **toujours ouvert** : on n'atteint jamais $+\\infty$."
pdf:
  cours: /pdf/maths/seconde/ensembles-de-nombres-cours.pdf
  fiche: /pdf/maths/seconde/ensembles-de-nombres-fiche.pdf
  exercices: /pdf/maths/seconde/ensembles-de-nombres-exercices.pdf
suivant: calcul-litteral
---

## Le problème

Le nombre $\frac{1}{3}$ est-il un nombre décimal ? Et $\sqrt{2}$, peut-on l'écrire comme une fraction ? Comment écrire proprement « tous les nombres compris entre 2 et 5, 5 compris » ?

Pour répondre, il faut ranger les nombres dans des **familles**, et savoir décrire des morceaux de la droite des réels.

## L'idée : les poupées russes

Les ensembles de nombres s'emboîtent comme des **poupées russes** : chaque poupée contient toutes les plus petites.

$$
\cvert{\mathbb{N}} \subset \corange{\mathbb{Z}} \subset \cbleu{\mathbb{D}} \subset \mathbb{Q} \subset \crouge{\mathbb{R}}
$$

Un entier naturel est aussi un entier relatif, qui est aussi un décimal, et ainsi de suite. Mais l'inverse est faux : $-3$ est dans $\corange{\mathbb{Z}}$ sans être dans $\cvert{\mathbb{N}}$.

## Les cinq ensembles

<div class="encadre">

- $\cvert{\mathbb{N}}$, les **entiers naturels** : $0, 1, 2, 3\dots$
- $\corange{\mathbb{Z}}$, les **entiers relatifs** : $\dots, -2, -1, 0, 1, 2\dots$
- $\cbleu{\mathbb{D}}$, les **décimaux** : les nombres qui s'écrivent $\frac{a}{10^n}$ avec $a \in \mathbb{Z}$. Leur écriture décimale s'arrête. Exemple : $2{,}375$.
- $\mathbb{Q}$, les **rationnels** : les quotients $\frac{a}{b}$ avec $a \in \mathbb{Z}$ et $b \in \mathbb{N}$, $b \ne 0$. Exemple : $\frac{1}{3}$.
- $\crouge{\mathbb{R}}$, les **réels** : tous les nombres de la droite graduée. Exemple : $\sqrt{2}$, $\pi$.

</div>

$\frac{1}{3} = 0{,}333\dots$ ne s'arrête jamais : c'est un rationnel, **pas un décimal**. Et $\sqrt{2}$ n'est même pas rationnel : on dit qu'il est **irrationnel** (la démonstration est un classique de Seconde, elle est dans les exercices).

## Les intervalles

Un **intervalle** est un morceau de la droite des réels, sans trou. Imagine un tronçon de route avec une barrière à chaque bout : le crochet dit si la barrière fait partie du tronçon.

<div class="encadre">

| Intervalle | Signifie | Bornes |
|---|---|---|
| $[a\,;b]$ | $a \le x \le b$ | les deux incluses |
| $]a\,;b[$ | $a < x < b$ | les deux exclues |
| $[a\,;b[$ | $a \le x < b$ | $a$ incluse, $b$ exclue |
| $[a\,;+\infty[$ | $x \ge a$ | $a$ incluse |
| $]-\infty\,;b[$ | $x < b$ | $b$ exclue |

</div>

L'**intersection** $I \cap J$ contient les nombres qui sont dans les deux intervalles à la fois. La **réunion** $I \cup J$ contient ceux qui sont dans l'un ou dans l'autre. Exemple : $[0\,;5] \cap [3\,;8] = [3\,;5]$ et $[0\,;5] \cup [3\,;8] = [0\,;8]$.

## La valeur absolue : une distance

<div class="encadre">

La **valeur absolue** de $x$, notée $|x|$, est la **distance** entre $x$ et $0$ sur la droite graduée. Plus généralement, $|x - a|$ est la distance entre $x$ et $a$.

</div>

Donc $|x - 3| \le 2$ veut dire « $x$ est à moins de 2 de 3 », soit $x \in [1\,;5]$.

## Puissances et racines carrées

<div class="encadre">

- $a^n \times a^p = a^{n+p}$ ; $\dfrac{a^n}{a^p} = a^{n-p}$ ; $(a^n)^p = a^{np}$ ; $a^{-n} = \dfrac{1}{a^n}$.
- Pour $a \ge 0$ et $b \ge 0$ : $\sqrt{ab} = \sqrt{a}\sqrt{b}$ et, si $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$.
- Mais $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$ en général.

</div>

Exemple : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$.

## Document : la tablette YBC 7289

<figure class="document">
<a href="/documents/maths/seconde/ensembles-de-nombres-1.webp"><img src="/documents/maths/seconde/ensembles-de-nombres-1.webp" width="721" height="1000" alt="Petite tablette d&#x27;argile ronde, photographiée des deux côtés : sur une face, un carré et ses diagonales tracés, avec des signes cunéiformes" loading="lazy" decoding="async"></a>
<figcaption><strong>La tablette YBC 7289, Babylone, vers 1800-1600 avant notre ère.</strong> Yale Peabody Museum, université Yale. <span class="credit">Photographie : A. Urcia, Yale Peabody Museum. <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en" target="_blank" rel="license noopener">CC0</a>, <a href="https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-REV.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : sur cette tablette de la taille d'une paume, un élève scribe a dessiné un carré et ses deux diagonales. Le long d'une diagonale, il a écrit en base 60 un nombre qui vaut environ $1{,}414213$.

**Ce qu'il faut comprendre** : c'est une valeur approchée de $\sqrt{2}$, la longueur de la diagonale d'un carré de côté 1, juste à un millionième près. Les Babyloniens savaient donc calculer des racines carrées avec une grande précision. Mais une valeur approchée n'est pas la valeur exacte : $\sqrt{2}$ est un nombre **irrationnel**, son écriture décimale ne s'arrête jamais et ne se répète jamais. Il faudra attendre les Grecs pour qu'on le démontre.

## Exemple guidé

Écris avec des intervalles l'ensemble des réels $x$ tels que $|x - 3| \leq 2$, puis son intersection avec $]4\,;8]$.

1. **Lire la valeur absolue comme une distance** : $|x - 3|$ est la distance entre $x$ et $3$ sur la droite.
2. Être à distance au plus 2 de 3, c'est être entre $3 - 2 = 1$ et $3 + 2 = 5$, bornes comprises : $x \in [1\,;5]$.
3. **Intersection** : les réels qui sont à la fois dans $[1\,;5]$ et dans $]4\,;8]$ forment $]4\,;5]$. Le 4 est exclu car il n'est pas dans le second intervalle.
4. **Réunion**, pour comparer : $[1\,;5] \cup\, ]4\,;8] = [1\,;8]$.

Au passage, une simplification de racine : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$.

## Retour au problème

- $\frac{1}{3}$ est dans $\mathbb{Q}$ mais pas dans $\cbleu{\mathbb{D}}$ : son écriture décimale ne s'arrête pas.
- $\sqrt{2}$ est dans $\crouge{\mathbb{R}}$ mais pas dans $\mathbb{Q}$ : c'est un irrationnel.
- « Entre 2 et 5, 5 compris » s'écrit <mark>$]2\,;5]$</mark>.

La suite logique : apprendre à transformer des expressions avec des lettres, dans le chapitre [Calcul littéral et équations](/maths/seconde/calcul-litteral/cours/).
