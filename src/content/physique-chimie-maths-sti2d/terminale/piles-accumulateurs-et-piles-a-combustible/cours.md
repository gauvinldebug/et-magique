---
titre: "Comment stocker l'électricité dans la chimie, et la récupérer ?"
court: "Piles, accumulateurs et piles à combustible"
description: "Physique-chimie et mathématiques terminale STI2D, matière et matériaux : générateurs électrochimiques, oxydant et réducteur d'une pile à partir de sa polarité, réactions aux électrodes, charge et décharge d'un accumulateur, réversibilité, bilan de matière, pile à combustible à hydrogène, véhicules à hydrogène, bilan énergétique d'une combustion complète et chaudière à condensation. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Pendant la charge d'un accumulateur, les réactions sont inversées.** Le générateur extérieur force le passage des électrons dans l'autre sens : l'électrode qui était le siège d'une oxydation en décharge devient le siège d'une réduction en charge. La borne positive reste pourtant la même."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/piles-accumulateurs-et-piles-a-combustible-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/piles-accumulateurs-et-piles-a-combustible-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/piles-accumulateurs-et-piles-a-combustible-exercices.pdf
suivant: acides-bases-et-ph
---

## Ce que tu vas comprendre

Batterie de voiture électrique, accumulateur de téléphone, pile à combustible d'un bus à hydrogène : tous convertissent de l'énergie chimique en énergie électrique grâce à l'**oxydoréduction** vue en première. Ce chapitre identifie l'**oxydant** et le **réducteur** d'un générateur, écrit les réactions de **charge** et de **décharge** d'un accumulateur, étudie la **pile à combustible**, et compare avec le **bilan énergétique** d'une combustion.

## L'idée : le barrage et la pompe

Une pile est un barrage : l'eau (les électrons) descend d'elle-même et fait tourner une turbine (le circuit). Un accumulateur est un barrage avec une pompe : quand il est vide, on pompe l'eau vers le haut en dépensant de l'énergie (la charge), pour pouvoir la relâcher plus tard (la décharge).

## Les mots du sujet

<div class="encadre">

- **Anode** : électrode où a lieu l'**oxydation**. **Cathode** : électrode où a lieu la **réduction**.
- En **décharge** (fonctionnement générateur), l'anode est la borne $-$, la cathode la borne $+$.
- **Accumulateur** : générateur dont la réaction est **réversible** : on peut le recharger.
- **Pile à combustible** : générateur alimenté **en continu** en réactifs (dihydrogène et dioxygène).
- **Pouvoir calorifique supérieur** : énergie de combustion en comptant la condensation de l'eau produite.

</div>

## 1. Identifier oxydant et réducteur

À partir de la **polarité** : les électrons sortent de la borne $-$, où le **réducteur** est oxydé ; ils arrivent à la borne $+$, où l'**oxydant** est réduit. À partir des **couples** : l'oxydant le plus fort réagit avec le réducteur le plus fort.

## 2. L'accumulateur : décharge et charge

Exemple, l'accumulateur au plomb d'une voiture. En **décharge**, le plomb Pb (borne −) est oxydé et le dioxyde de plomb PbO₂ (borne +) est réduit ; tous deux deviennent du sulfate de plomb PbSO₄ :

$$
\text{Pb} + \text{PbO}_2 + 2\,\text{H}_2\text{SO}_4 \longrightarrow 2\,\text{PbSO}_4 + 2\,\text{H}_2\text{O}
$$

En **charge**, un chargeur impose le courant en sens inverse : la réaction se fait dans l'autre sens et régénère Pb et PbO₂. L'énergie électrique reçue est stockée sous forme chimique.

**Bilan de matière** : la quantité d'électricité $Q = I \times \Delta t$ correspond à une quantité d'électrons $n(e^-) = \dfrac{Q}{F}$ avec $F \approx 96\,500$ C/mol (charge d'une mole d'électrons). Les demi-équations donnent ensuite, par proportionnalité, les quantités de réactifs consommés.

## 3. La pile à combustible

Elle est alimentée en **dihydrogène** à l'anode et en **dioxygène** (de l'air) à la cathode :

$$
\text{anode : } \text{H}_2 \rightarrow 2\,\text{H}^+ + 2\,e^- \qquad \text{cathode : } \text{O}_2 + 4\,\text{H}^+ + 4\,e^- \rightarrow 2\,\text{H}_2\text{O}
$$

$$
\text{bilan : } 2\,\text{H}_2 + \text{O}_2 \longrightarrow 2\,\text{H}_2\text{O}
$$

Elle ne rejette que de l'**eau**, fonctionne tant qu'on l'alimente et a un bon rendement (40 à 60 %). Les limites sont la production du dihydrogène (souvent à partir de gaz naturel, donc avec du CO₂, sauf par électrolyse avec une électricité décarbonée), son stockage sous haute pression et le coût du platine des électrodes.

## 4. Bilan énergétique d'une combustion

Comparer à une combustion : l'énergie libérée vaut $Q = n \times E_{\text{molaire}}$ ou $Q = m \times PC$. Une **chaudière à condensation** récupère en plus l'énergie de condensation de la vapeur d'eau des fumées : son rendement, rapporté au pouvoir calorifique inférieur, peut dépasser 100 %, ce qui signifie simplement qu'elle récupère une énergie que les chaudières classiques perdent. Le bilan carbone se fait avec la masse de CO₂ produite, comme en première.

## Exemple guidé

Une pile à combustible délivre 50 A pendant 1 h. Quelle masse de dihydrogène consomme-t-elle ($M = 2{,}0$ g/mol) ?

1. **Charge** : $Q = 50 \times 3\,600 = 180\,000$ C.
2. **Électrons** : $n(e^-) = \dfrac{180\,000}{96\,500} \approx 1{,}87$ mol.
3. **Dihydrogène** : 2 électrons par H₂, donc $n(\text{H}_2) \approx 0{,}93$ mol, soit $m \approx 1{,}9$ g.

## Deuxième exemple guidé, commenté

La batterie d'un téléphone affiche 4 000 mAh sous 3,8 V. Quelle charge et quelle énergie stocke-t-elle ?

1. **Charge** : $4\,000 \text{ mAh} = 4{,}0 \text{ Ah}$, soit $Q = 4{,}0 \times 3\,600 = 14\,400$ C.
2. **Énergie** : $E = Q \times U = 14\,400 \times 3{,}8 \approx 54\,700$ J, soit $4{,}0 \times 3{,}8 = 15{,}2$ Wh.
3. **Recharge** : avec un courant de 2,0 A, il faut au moins $\dfrac{4{,}0}{2{,}0} = 2$ h, un peu plus en réalité car la charge ralentit en fin de cycle.

*Commentaire* : les milliampères-heures mesurent une **charge électrique**, pas une énergie. Deux batteries de même capacité en mAh mais de tensions différentes ne stockent pas la même énergie. Pour comparer un téléphone et un ordinateur, il faut passer en wattheures.

*Pourquoi elle se recharge* : dans un accumulateur, les réactions d'oxydoréduction de la décharge sont **réversibles**. Le chargeur impose un courant en sens inverse et force les réactions à revenir en arrière. Une pile ordinaire n'a pas cette propriété : forcer un courant dans une pile peut la faire chauffer ou fuir.

## Les pièges

- Croire que la borne + change de signe pendant la charge.
- Oublier le facteur des électrons dans le bilan de matière.
- Dire qu'un véhicule à hydrogène n'émet jamais de CO₂ : tout dépend de la production de l'hydrogène.
