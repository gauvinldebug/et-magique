---
titre: "Multiples, diviseurs et nombres premiers"
court: "Multiples et diviseurs"
description: "Multiples et diviseurs d'un nombre entier, division euclidienne, critères de divisibilité par 2, 3, 5, 9 et 10, liste des diviseurs, nombres premiers inférieurs à 100 et crible d'Ératosthène, expliqués avec des paquets de billes qu'on range sans en laisser. Exercices corrigés. 5e maths."
ordre: 4
suivant: triangles
publie: 2026-11-28T19:01:00
video:
  youtube: ""
piege: "**Un nombre qui se termine par 3 n'est pas forcément divisible par 3.** Le critère de divisibilité par 3 regarde la **somme des chiffres**, pas le dernier chiffre : 13 se termine par 3 mais $13 = 3 \\times 4 + 1$. À l'inverse, 51 se termine par 1 et pourtant $5 + 1 = 6$, donc $51 = 3 \\times 17$."
pdf:
  cours: /pdf/maths/5e/multiples-diviseurs-et-nombres-premiers-cours.pdf
  fiche: /pdf/maths/5e/multiples-diviseurs-et-nombres-premiers-fiche.pdf
  exercices: /pdf/maths/5e/multiples-diviseurs-et-nombres-premiers-exercices.pdf
---

## Le problème

Un professeur veut répartir 84 élèves en équipes de même taille, sans qu'aucun élève reste seul sur le banc. Il veut au moins 2 équipes et au moins 2 élèves par équipe. Quelles tailles d'équipes sont possibles ?

Pour répondre, il faut trouver tous les nombres qui « tombent juste » dans 84 : ses **diviseurs**. C'est l'objet de ce chapitre.

## L'idée : ranger des billes en paquets sans reste

Tu as un tas de billes et tu veux les ranger en paquets identiques. Parfois tout tombe juste, parfois il reste quelques billes qui n'ont pas de paquet. Quand il ne reste **aucune** bille, on dit que la taille du paquet est un **diviseur** du nombre de billes.

Avec 12 billes, des paquets de 3 marchent (4 paquets), des paquets de 5 ne marchent pas (2 paquets et 2 billes de reste).

## La division euclidienne

Quand on divise un entier par un autre sans aller dans les décimales, on obtient un **quotient** et un **reste**. C'est la division euclidienne, celle que tu poses depuis le primaire.

<div class="encadre">

Diviser $a$ par $b$ (avec $b \neq 0$), c'est trouver deux entiers $q$ et $r$ tels que :

$$a = b \times q + r \quad \text{avec} \quad r < b$$

$q$ est le **quotient**, $r$ est le **reste**.

</div>

Exemple : $47 = 6 \times 7 + 5$. Le quotient de 47 par 6 est 7 et le reste est 5. Le reste est bien plus petit que 6 : s'il valait 6 ou plus, on pourrait faire un paquet de plus.

## Multiple et diviseur

<div class="encadre">

Quand le reste de la division de $a$ par $b$ est **nul**, on a $a = b \times q$. On dit alors, au choix :

- $a$ est un **multiple** de $b$ ;
- $b$ est un **diviseur** de $a$ ;
- $a$ est **divisible** par $b$.

</div>

Comme $35 = 5 \times 7$ : 35 est un multiple de 5 et de 7 ; 5 et 7 sont des diviseurs de 35.

Les **multiples** de 6 sont 0, 6, 12, 18, 24… : il y en a une infinité, on les obtient en récitant la table de 6. Les **diviseurs** de 6 sont 1, 2, 3 et 6 : il y en a un nombre limité, et ils sont tous plus petits que 6 ou égaux à 6.

Deux cas particuliers : 1 divise tous les nombres, et tout nombre se divise lui-même.

## Les critères de divisibilité

Pour savoir vite si un nombre est divisible, sans poser la division, on utilise des **critères** :

| Divisible par… | si et seulement si… | Exemple |
|---|---|---|
| 2 | son chiffre des unités est 0, 2, 4, 6 ou 8 | 3 478 |
| 5 | son chiffre des unités est 0 ou 5 | 1 235 |
| 10 | son chiffre des unités est 0 | 7 290 |
| 3 | la **somme de ses chiffres** est divisible par 3 | 471 : $4+7+1 = 12$ |
| 9 | la **somme de ses chiffres** est divisible par 9 | 5 841 : $5+8+4+1 = 18$ |

Les critères de 2, 5 et 10 regardent le **dernier chiffre**. Ceux de 3 et 9 regardent **tous les chiffres**. Un nombre divisible par 9 est toujours divisible par 3 (car 9 est lui-même un multiple de 3), mais l'inverse est faux : 12 est divisible par 3, pas par 9.

## Trouver tous les diviseurs d'un nombre

On cherche les diviseurs **par paires**, en partant de 1. Pour 36 :

- $36 = 1 \times 36$
- $36 = 2 \times 18$
- $36 = 3 \times 12$
- $36 = 4 \times 9$
- 5 ne divise pas 36
- $36 = 6 \times 6$

Arrivé à 6, le deuxième facteur rejoint le premier : on peut s'arrêter. Les diviseurs de 36 sont <mark>1, 2, 3, 4, 6, 9, 12, 18 et 36</mark>. Avancer par paires évite d'en oublier et dit quand s'arrêter.

## Les nombres premiers

<div class="encadre">

Un **nombre premier** est un entier qui a **exactement deux diviseurs** : 1 et lui-même.

</div>

7 est premier : seuls 1 et 7 le divisent. 15 n'est pas premier : il est divisible par 3 et par 5. **1 n'est pas premier** : il n'a qu'un seul diviseur. **2 est le seul nombre premier pair** : tout autre nombre pair est divisible par 2.

Les nombres premiers sont les briques des entiers : tous les autres s'obtiennent en les multipliant entre eux. $12 = 2 \times 2 \times 3$, $35 = 5 \times 7$. Tu apprendras en 3e à décomposer n'importe quel nombre ainsi.

## Le crible d'Ératosthène

Pour trouver tous les nombres premiers jusqu'à 100, on écrit les nombres de 2 à 100 dans un tableau, puis :

1. On entoure 2 et on barre tous ses multiples : 4, 6, 8…
2. On entoure le premier nombre non barré, 3, et on barre ses multiples.
3. On recommence avec 5, puis 7.
4. Après 7, tous les nombres non barrés sont premiers.

On s'arrête à 7 parce que $11 \times 11 = 121$ dépasse 100 : un nombre non premier inférieur à 100 a forcément un diviseur parmi 2, 3, 5 ou 7.

Les 25 nombres premiers inférieurs à 100 sont : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.

## Exemple guidé

Le nombre 91 est-il premier ?

1. **Par 2** : 91 se termine par 1, il est impair. Non.
2. **Par 3** : $9 + 1 = 10$, qui n'est pas divisible par 3. Non.
3. **Par 5** : il ne se termine ni par 0 ni par 5. Non.
4. **Par 7** : $7 \times 13 = 91$. Oui !
5. **Conclusion** : <mark>91 n'est pas premier</mark>, car il est divisible par 7. Il a l'air premier, mais il ne l'est pas : il faut tester jusqu'au bout.

## Retour au problème

On cherche les diviseurs de 84 par paires : $1 \times 84$, $2 \times 42$, $3 \times 28$, $4 \times 21$, $6 \times 14$, $7 \times 12$. On teste 5 (non), 8 (non, $84 = 8 \times 10 + 4$), 9 (non, $8 + 4 = 12$ n'est pas divisible par 9), et à 10 le second facteur deviendrait plus petit que le premier : on s'arrête.

Les diviseurs de 84 sont 1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42 et 84. On enlève 1 (des équipes d'un seul élève) et 84 (une seule équipe). <mark>Les équipes peuvent compter 2, 3, 4, 6, 7, 12, 14, 21, 28 ou 42 élèves.</mark>

## Les pièges

- **Confondre multiple et diviseur** : 5 est un **diviseur** de 20, 20 est un **multiple** de 5.
- **Appliquer le critère de 3 au dernier chiffre** : on additionne **tous** les chiffres.
- **Croire que 1 est premier** : il n'a qu'un seul diviseur.
- **Dire qu'un nombre impair est premier** : 9, 15, 21 ou 91 sont impairs et non premiers.
- **Oublier des diviseurs** : on les cherche par paires, dans l'ordre, sans sauter de nombre.
