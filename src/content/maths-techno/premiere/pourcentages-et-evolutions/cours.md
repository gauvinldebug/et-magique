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

## Les pièges

- Additionner des pourcentages successifs.
- Croire qu'une baisse de 20 % se compense par une hausse de 20 %.
- Soustraire deux indices pour obtenir un taux.
