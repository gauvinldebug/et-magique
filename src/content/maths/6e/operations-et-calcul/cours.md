---
titre: "Opérations et calcul posé"
court: "Opérations et calcul"
description: "Addition, soustraction et multiplication de nombres décimaux, division euclidienne, division décimale, multiples et diviseurs, critères de divisibilité, ordre de grandeur, expliqués avec une caisse de supermarché et des paquets de bonbons. Exercices corrigés. 6e maths."
ordre: 2
publie: 2026-11-28T15:20:00
video:
  youtube: ""
piege: "**Dans une multiplication de décimaux, on ne place pas la virgule « en dessous ».** On calcule sans virgule, puis on met au résultat autant de chiffres après la virgule qu'il y en a en tout dans les deux facteurs : $1{,}2 \\times 0{,}3 = 0{,}36$."
pdf:
  cours: /pdf/maths/6e/operations-et-calcul-cours.pdf
  fiche: /pdf/maths/6e/operations-et-calcul-fiche.pdf
  exercices: /pdf/maths/6e/operations-et-calcul-exercices.pdf
suivant: fractions
---

## Le problème

Tu as 47 bonbons à répartir dans des sachets de 6. Combien de sachets complets, et combien de bonbons restent ? Et si un article coûte 2,35 € et que tu en prends 4, combien paies-tu ?

## L'idée : la caisse et les paquets

À la caisse, on additionne les prix et on multiplie quand on prend plusieurs fois le même article. Pour ranger des bonbons dans des paquets, on divise : le nombre de paquets pleins est le **quotient**, les bonbons qui restent sont le **reste**.

## Additionner et soustraire des décimaux

<div class="encadre">

On pose l'opération en **alignant les virgules** (unités sous unités, dixièmes sous dixièmes). On complète avec des zéros si besoin : $12{,}5 - 3{,}27 = 12{,}50 - 3{,}27 = 9{,}23$.

</div>

## Multiplier des décimaux

<div class="encadre">

On multiplie comme si les nombres étaient entiers, puis on place la virgule : le résultat a autant de chiffres après la virgule que les deux facteurs réunis.

</div>

$2{,}35 \times 4$ : $235 \times 4 = 940$, deux chiffres après la virgule, donc $9{,}40$. Les 4 articles coûtent 9,40 €.

Multiplier par 10, 100, 1000 décale les chiffres de 1, 2, 3 rangs vers la gauche : $3{,}7 \times 100 = 370$.

## La division euclidienne

<div class="encadre">

Diviser 47 par 6, c'est trouver le quotient $q$ et le reste $r$ tels que :

$$47 = 6 \times 7 + 5 \qquad \text{avec } 5 < 6$$

Le reste est toujours plus petit que le diviseur.

</div>

## La division décimale

On peut continuer la division après la virgule : $47 \div 4 = 11{,}75$. Parfois elle ne s'arrête jamais : $10 \div 3 = 3{,}333\ldots$ On donne alors une valeur approchée.

## Multiples et diviseurs

$42 = 6 \times 7$ : 42 est un **multiple** de 6, et 6 est un **diviseur** de 42.

| Un nombre est divisible par… | si… |
|---|---|
| 2 | son dernier chiffre est 0, 2, 4, 6 ou 8 |
| 5 | son dernier chiffre est 0 ou 5 |
| 10 | son dernier chiffre est 0 |
| 3 | la somme de ses chiffres est divisible par 3 |
| 9 | la somme de ses chiffres est divisible par 9 |

## L'ordre de grandeur

Avant de calculer, on arrondit pour avoir une idée du résultat : $19{,}8 \times 5{,}1 \approx 20 \times 5 = 100$. Si la calculatrice affiche 1009, il y a une erreur.

## Le calcul mental et les propriétés utiles

On n'a pas toujours besoin de poser une opération. Quelques propriétés permettent de calculer vite et juste :

- l'**ordre** ne compte pas dans une addition ou une multiplication : $25 \times 7 \times 4 = 25 \times 4 \times 7 = 100 \times 7 = 700$ ;
- on peut **regrouper** les termes qui vont bien ensemble : $3{,}7 + 8{,}5 + 6{,}3 = (3{,}7 + 6{,}3) + 8{,}5 = 10 + 8{,}5 = 18{,}5$ ;
- **multiplier par 0,1, 0,01** revient à **diviser** par 10, 100 : $45 \times 0{,}1 = 4{,}5$.
- **diviser par 10, 100, 1 000** décale les chiffres de 1, 2, 3 rangs vers la droite : $37 \div 100 = 0{,}37$.

Attention : multiplier par un nombre plus petit que 1 donne un résultat **plus petit** que le nombre de départ. $8 \times 0{,}5 = 4$ : prendre la moitié, c'est multiplier par 0,5.

## Choisir la bonne opération

Le plus difficile dans un problème n'est pas de calculer, mais de savoir **quelle** opération faire. Pose-toi la question : que se passe-t-il dans l'histoire ?

| Dans l'énoncé | Opération |
|---|---|
| on réunit, on ajoute, « en tout » | addition |
| on enlève, « combien de plus », un écart | soustraction |
| plusieurs fois la même quantité | multiplication |
| on partage en parts égales, « combien de fois » | division |

## Exemple guidé

Un club achète 3 ballons à 12,90 € et 2 filets à 24,50 €. Il paie avec un billet de 100 €. Combien la caisse rend-elle ?

1. **Ordre de grandeur** : $3 \times 13 + 2 \times 25 = 39 + 50 = 89$ €. On s'attend à rendre environ 11 €.
2. **Ballons** : $3 \times 12{,}90 = 38{,}70$ €.
3. **Filets** : $2 \times 24{,}50 = 49$ €.
4. **Total** : $38{,}70 + 49 = 87{,}70$ €.
5. **Monnaie** : $100 - 87{,}70 = 12{,}30$ €. <mark>La caisse rend 12,30 €</mark>, ce qui est cohérent avec l'ordre de grandeur.

## Les pièges

- Aligner les virgules pour additionner, pas pour multiplier.
- Le reste d'une division euclidienne est plus petit que le diviseur.
- Toujours vérifier avec un ordre de grandeur.

## Retour au problème

$47 = 6 \times 7 + 5$, avec $5 < 6$. <mark>On remplit 7 sachets complets et il reste 5 bonbons</mark>.

Pour les 4 articles à 2,35 € : $235 \times 4 = 940$, avec deux chiffres après la virgule, soit <mark>9,40 €</mark>. Ordre de grandeur : $4 \times 2{,}5 = 10$ €, c'est cohérent.
