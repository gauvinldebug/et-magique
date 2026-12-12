---
titre: "Comment calculer avec les pourcentages et les évolutions ?"
court: "Pourcentages et évolutions"
description: "Mathématiques première voie technologique, automatismes : proportion et pourcentage, proportion d'une proportion, coefficient multiplicateur, taux d'évolution, valeur initiale et finale, évolutions successives, taux réciproque, indice base 100. Exercices corrigés. Mathématiques première technologique."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Deux évolutions successives ne s'additionnent pas.** Une hausse de 20 % suivie d'une baisse de 20 % ne ramène pas au prix de départ : 1,20 × 0,80 = 0,96, soit une baisse globale de 4 %. On multiplie toujours les coefficients multiplicateurs, on n'additionne jamais les pourcentages."
pdf:
  cours: /pdf/maths-techno/premiere/pourcentages-et-evolutions-cours.pdf
  fiche: /pdf/maths-techno/premiere/pourcentages-et-evolutions-fiche.pdf
  exercices: /pdf/maths-techno/premiere/pourcentages-et-evolutions-exercices.pdf
suivant: calcul-litteral-et-droites
---

## Ce que tu vas comprendre

Les pourcentages sont partout : soldes, salaires, résultats d'élections, inflation, analyses médicales. Ce chapitre donne une méthode unique pour tous les calculs d'évolution : le **coefficient multiplicateur**. Avec lui, augmenter, diminuer, enchaîner des évolutions ou revenir en arrière devient une simple multiplication ou division.

## L'idée : la machine à multiplier

Une évolution est une **machine** : on y met une valeur de départ, elle ressort multipliée par un nombre, toujours le même. « Augmenter de 5 % », c'est passer dans la machine « × 1,05 ». Enchaîner deux évolutions, c'est passer dans deux machines à la suite. Revenir en arrière, c'est faire tourner la machine à l'envers : diviser.

## Les mots du sujet

<div class="encadre">

- **Proportion** (ou fréquence) : part d'une sous-population dans une population, $p = \dfrac{n_A}{N}$, entre 0 et 1.
- **Taux d'évolution** $t$ : variation relative entre une valeur initiale $V_0$ et une valeur finale $V_1$.
- **Coefficient multiplicateur** $CM$ : nombre par lequel on multiplie $V_0$ pour obtenir $V_1$.
- **Indice base 100** : valeur ramenée à 100 pour une date de référence, afin de comparer facilement.

</div>

## 1. Proportions

Une proportion peut s'écrire sous forme **décimale** (0,35), **fractionnaire** (7/20) ou en **pourcentage** (35 %). Pour appliquer une proportion, on multiplie : 35 % de 240 élèves, c'est $0{,}35 \times 240 = 84$ élèves.

**Proportion d'une proportion** : si 60 % des élèves d'un lycée sont en voie technologique et que 25 % d'entre eux sont en STMG, la part des élèves de STMG dans le lycée est $0{,}60 \times 0{,}25 = 0{,}15$, soit **15 %**.

## 2. Taux et coefficient multiplicateur

$$
t = \frac{V_1 - V_0}{V_0} \qquad CM = \frac{V_1}{V_0} = 1 + t
$$

| Formulation | Coefficient multiplicateur |
|---|---|
| augmenter de 5 % | × 1,05 |
| diminuer de 5 % | × 0,95 |
| augmenter de 150 % | × 2,5 |
| diminuer de 30 % | × 0,70 |

Un taux positif est une hausse ($CM > 1$), un taux négatif une baisse ($CM < 1$).

**Calculer une valeur finale** : $V_1 = V_0 \times CM$. Un article à 80 € soldé à −30 % coûte $80 \times 0{,}70 = 56$ €.

**Calculer une valeur initiale** : $V_0 = V_1 \div CM$. Après une hausse de 4 %, un loyer vaut 624 € ; avant, il valait $624 \div 1{,}04 = 600$ €.

## 3. Évolutions successives

Le coefficient global est le **produit** des coefficients :

$$
CM_{global} = CM_1 \times CM_2 \times \dots
$$

Exemple : +10 % puis +10 % donnent $1{,}1 \times 1{,}1 = 1{,}21$, soit **+21 %**, et non +20 %. La seconde hausse s'applique à une valeur déjà augmentée.

## 4. Taux réciproque

Pour revenir à la valeur de départ après une évolution de coefficient $CM$, il faut le coefficient $\dfrac{1}{CM}$. Après une baisse de 20 % ($CM = 0{,}8$), il faut multiplier par $1 \div 0{,}8 = 1{,}25$ : une **hausse de 25 %** est nécessaire pour retrouver la valeur initiale.

## 5. Indices base 100

On fixe à 100 la valeur d'une année de référence. Pour une autre année :

$$
I = \frac{V}{V_{ref}} \times 100
$$

Un indice de 112 signifie une hausse de 12 % **par rapport à l'année de référence**. Attention : entre deux années qui ne sont pas la référence, on ne soustrait pas les indices. De l'indice 112 à l'indice 126, le taux est $\dfrac{126 - 112}{112} = 0{,}125$, soit +12,5 %, et non +14 %.

## Exemple guidé

Le prix d'un abonnement augmente de 8 % une année puis baisse de 5 % l'année suivante. Il valait 250 €. Quel est son prix final et le taux global ?

1. **Coefficients** : 1,08 et 0,95.
2. **Global** : $1{,}08 \times 0{,}95 = 1{,}026$, soit **+2,6 %**.
3. **Prix final** : $250 \times 1{,}026 = 256{,}50$ €.

## Deuxième exemple guidé, commenté

**a) Revenir au point de départ.** Une action perd 20 %. Quelle hausse faut-il pour qu'elle retrouve sa valeur ?

Le coefficient de la baisse est 0,8. Pour revenir à la valeur initiale, il faut un coefficient $c$ tel que $0{,}8 \times c = 1$, soit $c = \dfrac{1}{0{,}8} = 1{,}25$ : une hausse de **25 %**, pas de 20 %.

*Commentaire* : la hausse s'applique à une valeur plus petite que celle de départ. Il faut donc un pourcentage plus grand pour « rattraper » le même montant en euros. Avec 100 € : la baisse fait perdre 20 €, il reste 80 €, et 20 € représentent 25 % de 80 €.

**b) Lire des indices.** Le prix d'un panier a pour indice 100 en 2020, 109 en 2022 et 118,5 en 2024.

- Entre 2020 et 2024 : l'indice passe de 100 à 118,5, soit **+18,5 %**. Avec la base 100, l'évolution se lit directement.
- Entre 2022 et 2024 : l'indice gagne 9,5 **points**, mais l'évolution vaut $\dfrac{118{,}5}{109} \approx 1{,}087$, soit environ **+8,7 %**.

*Commentaire* : un écart en points n'est un pourcentage que si l'on part de la base 100. Dès qu'on compare deux années qui ne sont pas l'année de base, on calcule le quotient des indices.

## Les pièges

- Additionner des pourcentages successifs.
- Croire qu'une baisse de 20 % se compense par une hausse de 20 %.
- Soustraire deux indices pour obtenir un taux.
