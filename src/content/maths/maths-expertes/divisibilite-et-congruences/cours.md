---
titre: Divisibilité, division euclidienne et congruences
court: Divisibilité et congruences
description: Divisibilité dans Z, division euclidienne, congruences modulo n et leurs propriétés, calcul de restes de grandes puissances, expliqués avec le cadran d'une horloge, avec des exercices corrigés pas à pas. Terminale maths expertes.
ordre: 3
publie: 2026-11-23T02:02:00
video:
  youtube: ""
piege: >-
  **Le reste d'une division euclidienne est toujours positif et plus petit que le diviseur.** Pour $-17$ divisé par 5, on écrit $-17 = 5 \times (-4) + 3$ : le reste est **3**, pas $-2$. Et on ne divise pas une congruence : $2a \equiv 2b\ [6]$ n'entraîne pas $a \equiv b\ [6]$.
pdf:
  cours: /pdf/maths/maths-expertes/divisibilite-et-congruences-cours.pdf
  fiche: /pdf/maths/maths-expertes/divisibilite-et-congruences-fiche.pdf
  exercices: /pdf/maths/maths-expertes/divisibilite-et-congruences-exercices.pdf
suivant: pgcd-bezout-gauss
---

## Le problème

Quel est le chiffre des unités de $7^{2026}$ ? La calculatrice abandonne : ce nombre a plus de 1 700 chiffres. Pourtant, la réponse tient en trois lignes.

## L'idée : le cadran de l'horloge

Sur une horloge, après 12 h, on revient à 1 h : on ne compte pas « 15 h », on dit « 3 h ». Sur le cadran, $15$ et $3$ sont **au même endroit**. On ne garde que le **reste** de la division par 12.

Pour le chiffre des unités, on utilise une horloge à **10 heures** : seul le reste de la division par 10 compte. Et sur une horloge, les puissances finissent toujours par **tourner en rond**.

## Divisibilité

<div class="encadre">

Pour $a$ et $b$ entiers relatifs, $b \ne 0$ : $b$ **divise** $a$ (noté $b \mid a$) s'il existe un entier $k$ tel que $a = kb$.

- Si $b \mid a$ et $a \mid c$, alors $b \mid c$ ;
- si $b \mid a$ et $b \mid c$, alors $b$ divise toute **combinaison** $ua + vc$ ($u$, $v$ entiers).

</div>

## Division euclidienne

<div class="encadre">

Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, il existe un **unique** couple $(q\,;r)$ d'entiers tel que

$$
a = bq + r \quad \text{et} \quad 0 \le \corange{r} < b.
$$

$q$ est le **quotient**, $\corange{r}$ le **reste**.

</div>

## Congruences

<div class="encadre">

$n \ge 2$. On dit que $a$ est **congru à $b$ modulo $n$**, et on écrit $a \equiv b\ [n]$, si $a$ et $b$ ont le même reste dans la division par $n$, c'est-à-dire si $n \mid a - b$.

**Propriétés** : si $a \equiv b\ [n]$ et $c \equiv d\ [n]$, alors

- $a + c \equiv b + d\ [n]$ et $ac \equiv bd\ [n]$ ;
- $a^k \equiv b^k\ [n]$ pour tout entier naturel $k$.

</div>

On peut donc **remplacer un nombre par son reste** dans les sommes, les produits et les puissances. Mais on ne peut **pas simplifier** par un facteur commun en général.

**Tableau de congruences** : pour étudier les restes de $x^2$ modulo 5, on teste les 5 restes possibles de $x$ : $0, 1, 2, 3, 4$ donnent $0, 1, 4, 4, 1$. Un carré n'est donc jamais congru à 2 ou 3 modulo 5.

## Les critères de divisibilité, enfin expliqués

Les congruences justifient les critères vus au collège.

- Comme $10 \equiv 1\ [9]$, on a $10^k \equiv 1\ [9]$ pour tout $k$. Donc un nombre est congru à la **somme de ses chiffres** modulo 9 (et modulo 3, puisque $10 \equiv 1\ [3]$).
- Comme $10 \equiv -1\ [11]$, un nombre est congru modulo 11 à la **somme alternée** de ses chiffres, en partant des unités : $1\,331 \equiv 1 - 3 + 3 - 1 = 0\ [11]$.

## Résoudre une équation avec des congruences

Pour résoudre $3x \equiv 2\ [7]$, on cherche un nombre qui « annule » le 3 : $3 \times 5 = 15 \equiv 1\ [7]$. On multiplie les deux membres par 5 :

$$
x \equiv 10 \equiv 3\ [7].
$$

Vérification : $3 \times 3 = 9 \equiv 2\ [7]$. Les solutions sont les entiers $x = 3 + 7k$, $k \in \mathbb{Z}$.

## Dans la vraie vie : le dernier chiffre du code-barres

Retourne un livre : sous le code-barres, il y a 13 chiffres. Les 12 premiers identifient le livre, le **treizième** ne sert qu'à détecter les erreurs de lecture. C'est une congruence modulo 10.

La règle : on multiplie les chiffres de rang impair par 1 et ceux de rang pair par 3, puis on additionne. Le dernier chiffre est choisi pour que le total, lui compris, soit $\equiv 0\ [10]$.

Prenons le code 978207036002, suivi de sa clé. Les chiffres de rang impair (9, 8, 0, 0, 6, 0) donnent $23$. Ceux de rang pair (7, 2, 7, 3, 0, 2) donnent $21$, multiplié par 3 : $63$. La somme pondérée vaut $23 + 63 = 86$.

Comme $86 \equiv 6\ [10]$, il faut ajouter 4 pour tomber sur un multiple de 10 : la clé est **4**, et le code complet est 9782070360024.

Pourquoi ça marche ? Si la caisse lit mal **un** chiffre, $d$ devient $d'$, et la somme change de $d' - d$ ou de $3(d' - d)$. Or $d' - d$ est entre $-9$ et $9$ sans être nul, donc il n'est pas divisible par 10. Et $3(d' - d)$ non plus, car 3 et 10 n'ont pas de diviseur commun : si 10 divisait $3(d'-d)$, il diviserait $d' - d$. Le total n'est plus $\equiv 0\ [10]$ et la caisse bipe une erreur. Par exemple, si le 8 est lu comme un 3, la somme devient $81 + 4 = 85 \not\equiv 0\ [10]$.

Si deux chiffres voisins $a$ et $b$ sont inversés, la somme change de $2(a - b)$ ou $2(b - a)$, ce qui est divisible par 10 seulement si $a - b \equiv 0\ [5]$. Le code repère donc presque toutes les inversions, sauf celles de deux chiffres qui diffèrent de 5, comme 0 et 5. Ton numéro de sécurité sociale et ton IBAN utilisent la même idée, avec des restes modulo 97.

## Exemple guidé

Montre que, pour tout entier $n$, le nombre $n^3 - n$ est divisible par 3.

1. **Idée** : un entier n'a que trois restes possibles modulo 3, donc on teste les trois cas.
2. **Tableau** : si $n \equiv 0$, $n^3 - n \equiv 0 - 0 = 0$ ; si $n \equiv 1$, $n^3 - n \equiv 1 - 1 = 0$ ; si $n \equiv 2$, $n^3 - n \equiv 8 - 2 = 6 \equiv 0\ [3]$.
3. **Conclusion** : <mark>dans tous les cas $n^3 - n \equiv 0\ [3]$, donc $3$ divise $n^3 - n$</mark>.

On peut aussi le voir en factorisant : $n^3 - n = (n - 1)n(n + 1)$ est le produit de trois entiers consécutifs, dont l'un est forcément multiple de 3.

## Retour au problème

On cherche le reste de $7^{2026}$ modulo 10. Les puissances de 7 tournent sur le cadran :

$$
7^1 \equiv 7, \quad 7^2 \equiv 9, \quad 7^3 \equiv 3, \quad 7^4 \equiv 1\ [10]
$$

Comme $7^4 \equiv 1$, et $2026 = 4 \times 506 + 2$ :

$$
7^{2026} = (7^4)^{506} \times 7^2 \equiv 1^{506} \times 49 \equiv 9\ [10].
$$

<mark>Le chiffre des unités de $7^{2026}$ est 9</mark>.

La suite : [PGCD, Bézout et Gauss](/maths/maths-expertes/pgcd-bezout-gauss/cours/). Les bases (nombres premiers, critères de divisibilité) sont dans l'[arithmétique de 3e](/maths/3e/arithmetique/cours/).

## Les pièges

- **Un reste négatif** : $-17 = 5 \times (-4) + 3$, le reste est $3$, pas $-2$. Le reste est toujours entre $0$ et $b - 1$.
- **Simplifier une congruence** : $2 \times 3 \equiv 2 \times 8\ [10]$ est vrai ($6 \equiv 16$), mais $3 \not\equiv 8\ [10]$.
- **Réduire l'exposant modulo $n$** : on réduit la base, jamais l'exposant. $2^{10} = 1\,024 \equiv 2\ [7]$, alors que $2^3 = 8 \equiv 1\ [7]$.
- **Oublier que tout entier divise 0** : $0 = 0 \times b$.
- **Confondre $a \mid b$ et $\frac{a}{b}$** : « 3 divise 12 » s'écrit $3 \mid 12$.
