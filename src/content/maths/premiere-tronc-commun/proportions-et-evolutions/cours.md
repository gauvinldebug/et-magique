---
titre: Proportions, pourcentages et évolutions
court: Proportions et évolutions
description: Proportion et proportion de proportion, taux d'évolution et coefficient multiplicateur, évolutions successives, évolution réciproque et indices base 100, expliqués avec l'étiquette des soldes, avec des exercices corrigés pas à pas. Première, maths du tronc commun.
ordre: 2
publie: 2026-11-23T02:21:00
video:
  youtube: ""
piege: >-
  **Des pourcentages successifs ne s'additionnent pas.** Une hausse de 20 % suivie d'une baisse de 20 % ne ramène pas au prix de départ : $1{,}2 \times 0{,}8 = 0{,}96$, soit une **baisse** de 4 %. On multiplie toujours les coefficients.
pdf:
  cours: /pdf/maths/premiere-tronc-commun/proportions-et-evolutions-cours.pdf
  fiche: /pdf/maths/premiere-tronc-commun/proportions-et-evolutions-fiche.pdf
  exercices: /pdf/maths/premiere-tronc-commun/proportions-et-evolutions-exercices.pdf
suivant: fonctions-et-modeles
---

## Le problème

Une console coûte 300 €. En décembre, son prix augmente de 20 %. En janvier, il baisse de 20 %. Revient-on au prix de départ ?

## L'idée : l'étiquette des soldes

Le vendeur ne fait jamais « plus 20 % » de tête : il a un **multiplicateur** collé sur chaque étiquette. $+20\,\%$, c'est « $\times 1{,}2$ ». $-20\,\%$, c'est « $\times 0{,}8$ ».

Quand deux étiquettes se succèdent, on applique les deux multiplicateurs **l'un après l'autre**. Et la deuxième étiquette s'applique au **nouveau** prix, pas au prix de départ : c'est tout le piège.

## Proportions

<div class="encadre">

La **proportion** d'une partie $A$ dans un ensemble $E$ est $p = \frac{n_A}{n_E}$, un nombre entre 0 et 1 (souvent écrit en %).

**Proportion de proportion** : si $A$ représente une proportion $p$ de $E$, et $B$ une proportion $p'$ de $A$, alors $B$ représente $\corange{p \times p'}$ de $E$.

</div>

Quand on prend une partie d'une partie, les proportions se **multiplient**. Dans un lycée, 60 % des élèves sont des filles, et 30 % des filles font du sport en club. La proportion de filles sportives parmi tous les élèves est $0{,}6 \times 0{,}3 = 0{,}18$, soit 18 %. On ne les additionne surtout pas : 90 % n'aurait aucun sens.

## Évolutions

<div class="encadre">

Une quantité passe de $V_D$ (départ) à $V_A$ (arrivée).

- **Taux d'évolution** : $t = \dfrac{V_A - V_D}{V_D}$.
- **Coefficient multiplicateur** : $CM = \dfrac{V_A}{V_D} = 1 + t$.
- **Évolutions successives** : le coefficient global est le **produit** des coefficients.
- **Évolution réciproque** (pour revenir au départ) : coefficient $\dfrac{1}{CM}$.

</div>

**Évolutions successives identiques.** Trois hausses de $5\,\%$ d'affilée donnent un coefficient $1{,}05^3 \approx 1{,}158$, soit une hausse d'environ $15{,}8\,\%$, et non de $15\,\%$. Chaque hausse porte sur un prix qui a déjà augmenté.

**Évolution réciproque.** Un prix augmente de 25 % : il est multiplié par $1{,}25$. Pour revenir au prix de départ, il faut le multiplier par $\dfrac{1}{1{,}25} = 0{,}8$, c'est-à-dire le **baisser de 20 %**, et non de 25 %. La baisse porte sur un prix plus élevé, donc un pourcentage plus petit suffit.

## Taux d'évolution moyen

Si une population augmente de 10 % puis de 20 %, le coefficient global vaut $1{,}1 \times 1{,}2 = 1{,}32$. Le **taux moyen** par période est le taux $t$ qui, appliqué deux fois, donne le même résultat :

$$(1 + t)^2 = 1{,}32 \quad \text{donc} \quad 1 + t = \sqrt{1{,}32} \approx 1{,}149$$

Le taux moyen est d'environ **14,9 %** par période, et non 15 %.

## Indices

Pour comparer des évolutions, on fixe une valeur de référence, souvent une année, à laquelle on donne l'indice **100**. L'indice d'une valeur $V$ par rapport à la valeur de référence $V_0$ est :

$$I = 100 \times \frac{V}{V_0}$$

Si un prix passe de 80 € à 92 €, son indice passe de 100 à $100 \times \dfrac{92}{80} = 115$ : il a augmenté de 15 %. L'intérêt est de pouvoir comparer d'un coup d'œil des grandeurs d'ordres très différents, comme le prix d'une baguette et celui d'une voiture : un indice de 116 signifie toujours une hausse de 16 % depuis la référence.

## Exemple guidé

Un abonnement passe de 250 € à 280 €. Quel est le taux d'évolution ? Quelle baisse ramènerait le prix à 250 € ?

1. **Taux** : $t = \dfrac{280 - 250}{250} = \dfrac{30}{250} = 0{,}12$, soit une hausse de $12\,\%$.
2. **Coefficient** : $CM = 1 + 0{,}12 = 1{,}12$ (on vérifie : $250 \times 1{,}12 = 280$).
3. **Évolution réciproque** : $\dfrac{1}{1{,}12} \approx 0{,}893$.
4. **Taux réciproque** : $0{,}893 - 1 = -0{,}107$.
5. **Conclusion** : <mark>le prix a augmenté de $12\,\%$, et il faudrait une baisse d'environ $10{,}7\,\%$ pour revenir à 250 €</mark>.

## Retour au problème

Le coefficient global est $1{,}2 \times 0{,}8 = 0{,}96$. Le prix final vaut $300 \times 0{,}96 = 288$ €.

<mark>On ne revient pas au prix de départ : la console a baissé de 4 %</mark>. Pour revenir à 300 € après la hausse, il aurait fallu une baisse d'environ 16,7 % ($\frac{1}{1{,}2} \approx 0{,}833$).

La suite : [fonctions et modèles](/maths/premiere-tronc-commun/fonctions-et-modeles/cours/). Pour revoir les bases : [proportions et évolutions de 2de](/maths/seconde/proportions-et-evolutions/cours/).

## Les pièges

- **Additionner des pourcentages successifs** : $+20\,\%$ puis $-20\,\%$ ne font pas $0\,\%$, mais $-4\,\%$.
- **Diviser par la valeur d'arrivée** : le taux se calcule toujours par rapport à la valeur de **départ**.
- **Prendre $0{,}2$ comme coefficient d'une baisse de $20\,\%$** : le coefficient est $1 - 0{,}2 = 0{,}8$.
- **Lire un indice comme un prix** : un indice de 116 ne vaut pas 116 €, il signifie $+16\,\%$ par rapport à la référence.
- **Oublier de multiplier les proportions** : $40\,\%$ de $50\,\%$, c'est $20\,\%$, pas $90\,\%$.
