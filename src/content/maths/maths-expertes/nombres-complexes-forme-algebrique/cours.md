---
titre: "Nombres complexes : la forme algébrique"
court: "Complexes : forme algébrique"
description: Le nombre i, la forme algébrique, partie réelle et imaginaire, calculs, conjugué, quotient et équations du second degré à coefficients réels, expliqués avec un quart de tour, avec des exercices corrigés pas à pas. Terminale maths expertes.
ordre: 1
publie: 2026-11-23T02:00:00
video:
  youtube: ""
piege: >-
  **$i^2 = -1$, donc $(a + ib)^2$ n'est pas $a^2 + b^2$.** $(2 + 3i)^2 = 4 + 12i + 9i^2 = -5 + 12i$. Le carré de $3i$ est **négatif**. Remplace toujours $i^2$ par $-1$ avant de regrouper.
pdf:
  cours: /pdf/maths/maths-expertes/nombres-complexes-forme-algebrique-cours.pdf
  fiche: /pdf/maths/maths-expertes/nombres-complexes-forme-algebrique-fiche.pdf
  exercices: /pdf/maths/maths-expertes/nombres-complexes-forme-algebrique-exercices.pdf
suivant: nombres-complexes-et-geometrie
---

## Le problème

L'équation $\corange{z}^2 - 4\corange{z} + 13 = 0$ a un discriminant négatif : $\Delta = -36$. En [Première](/maths/premiere/second-degre/cours/), on concluait « pas de solution ». Et si on inventait des nombres dont le carré est négatif ?

## L'idée : le quart de tour

Sur la droite des réels, multiplier par $-1$, c'est faire un **demi-tour** autour de 0 : 3 devient $-3$.

Imagine un nombre $i$ qui fait **un quart de tour**. Deux quarts de tour font un demi-tour, donc $i \times i = -1$. On quitte la droite pour tourner dans le **plan** : c'est là que vivent les nombres complexes.

## Le nombre i et la forme algébrique

<div class="encadre">

Il existe un ensemble $\mathbb{C}$, qui contient $\mathbb{R}$, et un nombre $i$ tel que $\mathbf{i^2 = -1}$. On y calcule avec les mêmes règles que dans $\mathbb{R}$.

Tout nombre complexe $\corange{z}$ s'écrit de façon unique $\corange{z} = \cbleu{a} + i\,\cvert{b}$ avec $a$ et $b$ réels : c'est la **forme algébrique**.

- $\cbleu{a} = \text{Re}(\corange{z})$ est la **partie réelle** ;
- $\cvert{b} = \text{Im}(\corange{z})$ est la **partie imaginaire**.

Si $b = 0$, $\corange{z}$ est réel ; si $a = 0$, $\corange{z}$ est **imaginaire pur**.

</div>

Deux complexes sont égaux si et seulement s'ils ont **même partie réelle et même partie imaginaire**.

## Calculer

On développe comme d'habitude, puis on remplace $i^2$ par $-1$ :

$$
(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i.
$$

## Le conjugué

<div class="encadre">

Le **conjugué** de $\corange{z} = a + ib$ est $\bar{\corange{z}} = a - ib$.

- $\corange{z}\,\bar{\corange{z}} = a^2 + b^2$, un **réel positif** ;
- $\overline{z + z'} = \bar{z} + \bar{z'}$, $\overline{zz'} = \bar{z}\,\bar{z'}$, $\overline{z^n} = \bar{z}^n$ ;
- $\corange{z}$ est réel $\iff \bar{\corange{z}} = \corange{z}$ ; imaginaire pur $\iff \bar{\corange{z}} = -\corange{z}$.

</div>

**Diviser** : on multiplie en haut et en bas par le conjugué du dénominateur, qui devient réel.

$$
\frac{3 + 4i}{1 - 2i} = \frac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)} = \frac{3 + 6i + 4i - 8}{1 + 4} = \frac{-5 + 10i}{5} = -1 + 2i.
$$

<div class="labo" data-labo="complexe"></div>

## Équations du second degré

<div class="encadre">

Pour $a\corange{z}^2 + b\corange{z} + c = 0$ avec $a$, $b$, $c$ **réels** et $\Delta = b^2 - 4ac$ :

- $\Delta > 0$ : deux solutions réelles $\frac{-b \pm \sqrt{\Delta}}{2a}$ ;
- $\Delta = 0$ : une solution réelle $-\frac{b}{2a}$ ;
- $\Delta < 0$ : **deux solutions complexes conjuguées** $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.

</div>

## Formule du binôme

Les règles de calcul de $\mathbb{R}$ restent vraies dans $\mathbb{C}$, y compris la **formule du binôme** :

$$
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k.
$$

Pour $(1 + i)^3$ : $1 + 3i + 3i^2 + i^3 = 1 + 3i - 3 - i = -2 + 2i$. Les puissances de $i$ tournent avec une période 4 : $i^2 = -1$, $i^3 = -i$, $i^4 = 1$.

## Polynômes et factorisation

<div class="encadre">

Soit $P$ un polynôme à coefficients complexes et $a$ un nombre complexe.

- Si $P(a) = 0$, alors on peut **factoriser par $z - a$** : $P(z) = (z - a)Q(z)$, où $Q$ a un degré de moins que $P$.
- Un polynôme de degré $n$ a **au plus $n$ racines**.
- Pour tout entier $n \ge 1$ : $z^n - a^n = (z - a)(z^{n-1} + az^{n-2} + \cdots + a^{n-1})$.

</div>

En pratique, on cherche une **racine évidente** (souvent $1$, $-1$, $2$, $i$…), on factorise, puis on résout l'équation du second degré qui reste.

## Dans la vraie vie : les électriciens calculent avec des complexes

En courant alternatif, une résistance, une bobine et un condensateur ne freinent pas le courant de la même façon : la bobine et le condensateur le décalent dans le temps. Les ingénieurs ont trouvé une astuce : représenter chaque composant par un nombre complexe, son **impédance**. Ils écrivent $j$ au lieu de $i$, parce que $i$ désigne déjà l'intensité.

Dans un circuit en série, les impédances s'additionnent, comme des complexes sous forme algébrique. Prenons une résistance de 30 Ω, une bobine d'impédance $60j$ et un condensateur d'impédance $-20j$ :

$$
Z = 30 + 60j - 20j = 30 + 40j
$$

La partie réelle (30) vient de la résistance, la partie imaginaire (40) de la bobine et du condensateur, qui se compensent en partie. Ce qui freine vraiment le courant, c'est la longueur du point $(30\,;40)$ :

$$
\sqrt{30^2 + 40^2} = \sqrt{2\,500} = 50\ \Omega
$$

Branché sur le secteur (230 V), le circuit est traversé par un courant de $\frac{230}{50} = 4{,}6$ A. Sans les complexes, il faudrait manipuler des sinus et des cosinus décalés à chaque étape. Avec eux, on additionne, et le calcul tient en deux lignes.

## Exemple guidé

Résous dans $\mathbb{C}$ l'équation $z^3 = 8$.

1. **Racine évidente** : $2^3 = 8$, donc $2$ est solution.
2. **Factorisation** : avec $z^3 - 2^3 = (z - 2)(z^2 + 2z + 4)$, l'équation devient $(z - 2)(z^2 + 2z + 4) = 0$.
3. **Second degré** : pour $z^2 + 2z + 4 = 0$, $\Delta = 4 - 16 = -12 < 0$ et $\sqrt{-\Delta} = 2\sqrt{3}$.
4. **Solutions complexes** : $z = \dfrac{-2 \pm 2i\sqrt{3}}{2} = -1 \pm i\sqrt{3}$.
5. **Conclusion** : <mark>les solutions sont $2$, $-1 + i\sqrt{3}$ et $-1 - i\sqrt{3}$</mark>. Il y en a bien trois, autant que le degré.

## Retour au problème

$\Delta = 16 - 52 = -36 < 0$, et $\sqrt{-\Delta} = 6$.

$$
\corange{z}_1 = \frac{4 - 6i}{2} = 2 - 3i \qquad \corange{z}_2 = \frac{4 + 6i}{2} = 2 + 3i
$$

<mark>Les solutions sont $2 - 3i$ et $2 + 3i$</mark>, conjuguées l'une de l'autre. Le quart de tour a donné des solutions là où il n'y en avait pas.

La suite, avec la géométrie du quart de tour : [Nombres complexes et géométrie](/maths/maths-expertes/nombres-complexes-et-geometrie/cours/).

## Les pièges

- **Écrire $i^2 = 1$** : c'est $-1$, et c'est tout l'intérêt de $i$.
- **Dire que la partie imaginaire de $3 + 2i$ est $2i$** : c'est le **réel** $2$.
- **Comparer deux complexes** : $2 + i < 3 + i$ n'a aucun sens, il n'y a pas d'ordre dans $\mathbb{C}$.
- **Appliquer la formule avec $\Delta < 0$ quand les coefficients ne sont pas réels** : au programme, elle ne sert que pour $a$, $b$, $c$ réels.
- **Oublier le conjugué en bas** quand on divise : on multiplie le numérateur **et** le dénominateur.
