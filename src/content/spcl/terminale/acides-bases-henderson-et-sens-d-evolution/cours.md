---
titre: "Comment prévoir le pH d'un mélange d'acide et de base ?"
court: "Acides, bases et Henderson"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : constante d'acidité Ka et pKa, acide fort et acide faible, influence du pKa sur le pH, influence de la dilution sur le pH et le taux d'avancement, réaction acide-base et sa constante d'équilibre K = 10^(pKa2 − pKa1), quotient de réaction et sens d'évolution spontanée, relation de Henderson-Hasselbalch, solutions tampons, titrages acide-base directs, choix d'un indicateur, détermination d'un pKa. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 2
publie: 2026-11-28T19:02:00
video:
  youtube: ""
piege: "**pH = pKa + log([A⁻]/[AH]) ne s'applique qu'à l'équilibre, pour un couple présent sous ses deux formes.** Pour une solution d'acide fort, il n'y a pas de forme AH en solution : on calcule directement pH = −log c."
pdf:
  cours: /pdf/spcl/terminale/acides-bases-henderson-et-sens-d-evolution-cours.pdf
  fiche: /pdf/spcl/terminale/acides-bases-henderson-et-sens-d-evolution-fiche.pdf
  exercices: /pdf/spcl/terminale/acides-bases-henderson-et-sens-d-evolution-exercices.pdf
suivant: conductivite-loi-de-kohlrausch-et-titrages-conductimetriques
---

## Ce que tu vas comprendre

Le laboratoire utilise sans arrêt des acides et des bases : pour régler un pH, préparer un tampon, doser un produit, conserver un échantillon biologique. Ce chapitre approfondit le couple acide-base vu en première : la **constante d'acidité** et son effet sur le pH, l'effet de la **dilution**, la **constante d'équilibre** d'une réaction acide-base et son **sens d'évolution**, la **relation de Henderson-Hasselbalch** et les **titrages**.

## L'idée : la balle de ping-pong

Un ion H⁺ passe d'un acide à une base comme une balle de ping-pong passe d'un joueur à l'autre. Un joueur qui lâche facilement la balle est un acide fort ; un joueur qui la retient est un acide faible. La constante d'acidité mesure cette envie de lâcher la balle.

## Les mots du sujet

<div class="encadre">

- **Couple acide/base** AH/A⁻ : AH cède un H⁺ et devient A⁻.
- **Constante d'acidité** : pour $\text{AH} + \text{H}_2\text{O} \rightleftharpoons \text{A}^- + \text{H}_3\text{O}^+$, $K_a = \dfrac{[\text{A}^-][\text{H}_3\text{O}^+]}{[\text{AH}]}$ à l'équilibre ; $\text{p}K_a = -\log K_a$.
- **Acide fort** : réagit totalement avec l'eau (HCl, HNO₃). **Acide faible** : réaction limitée (acide éthanoïque, ion ammonium).
- **Taux d'avancement final** $\tau = \dfrac{x_f}{x_{\max}}$ : proportion de l'acide qui a réagi.
- **Solution tampon** : solution dont le pH varie peu par ajout modéré d'acide, de base ou par dilution.

</div>

## 1. Force d'un acide et pH

À concentration égale, un acide est d'autant plus fort que son $K_a$ est grand, donc son $\text{p}K_a$ **petit**, et le pH de sa solution est d'autant plus **bas**.

- Acide fort à la concentration $c$ : $[\text{H}_3\text{O}^+] = c$, donc $\text{pH} = -\log c$.
- Acide faible : $\text{pH} > -\log c$, car seule une partie de l'acide a réagi.

## 2. L'effet de la dilution

Diluer un acide fort 10 fois augmente son pH d'une unité. Pour un acide faible, le pH augmente **moins** d'une unité : la dilution **favorise la dissociation**, le taux d'avancement $\tau$ augmente. Un acide faible très dilué se comporte presque comme un acide fort.

## 3. La réaction entre un acide et une base

On fait réagir l'acide $\text{A}_1\text{H}$ (couple de $\text{p}K_{a1}$) avec la base $\text{A}_2^-$ (couple de $\text{p}K_{a2}$) :

$$
\text{A}_1\text{H} + \text{A}_2^- \rightleftharpoons \text{A}_1^- + \text{A}_2\text{H}
\qquad K = \frac{K_{a1}}{K_{a2}} = 10^{\,\text{p}K_{a2} - \text{p}K_{a1}}
$$

- Si $K > 10^4$, la réaction est considérée comme **totale**.
- Si $K < 10^{-4}$, elle est **quasi nulle**.

Règle pratique : l'acide le plus fort (petit $\text{p}K_a$) réagit avec la base la plus forte (base du couple de grand $\text{p}K_a$).

## 4. Le sens d'évolution

On calcule le quotient de réaction $Q_r = \dfrac{[\text{A}_1^-][\text{A}_2\text{H}]}{[\text{A}_1\text{H}][\text{A}_2^-]}$ avec les concentrations **initiales**, puis :

- $Q_r < K$ : évolution dans le sens **direct** ;
- $Q_r > K$ : évolution dans le sens **inverse** ;
- $Q_r = K$ : équilibre.

## 5. La relation de Henderson-Hasselbalch

En prenant le logarithme de l'expression de $K_a$ :

$$
\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{AH}]}
$$

Elle permet de :

- calculer le pH d'un mélange connu d'un acide faible et de sa base conjuguée ;
- trouver le **rapport** $[\text{A}^-]/[\text{AH}]$ nécessaire pour obtenir un pH donné ;
- retrouver le **diagramme de prédominance** : AH prédomine si $\text{pH} < \text{p}K_a$, A⁻ si $\text{pH} > \text{p}K_a$.

Un mélange équimolaire a un pH égal au $\text{p}K_a$ : c'est une **solution tampon**, d'autant plus efficace que les concentrations sont grandes. On choisit un couple dont le $\text{p}K_a$ est proche du pH visé (à une unité près).

## 6. Les titrages acide-base

Pour un titrage direct (acide par base forte, ou base par acide fort), la réaction support doit être **totale**. On repère l'équivalence par la courbe pH-métrique (saut de pH, méthode des tangentes ou de la dérivée) ou par un indicateur coloré dont la zone de virage contient le pH à l'équivalence.

- Acide fort par base forte : pH à l'équivalence = 7.
- Acide faible par base forte : pH à l'équivalence > 7 ; à la demi-équivalence, $\text{pH} = \text{p}K_a$.
- Base faible par acide fort : pH à l'équivalence < 7.

## Exemple guidé

On veut un tampon à pH 5,0 avec le couple acide éthanoïque/ion éthanoate ($\text{p}K_a = 4{,}8$).

1. **Rapport** : $\log\dfrac{[\text{A}^-]}{[\text{AH}]} = 5{,}0 - 4{,}8 = 0{,}2$, donc $\dfrac{[\text{A}^-]}{[\text{AH}]} = 10^{0{,}2} \approx 1{,}6$.
2. **Préparation** : pour 100 mL, 0,016 mol d'éthanoate de sodium et 0,010 mol d'acide éthanoïque, par exemple.
3. **Vérification** au pH-mètre étalonné.

## Les pièges

- Appliquer Henderson à un acide fort.
- Croire qu'un pKa élevé correspond à un acide fort.
- Oublier que la dilution change le taux d'avancement d'un acide faible.
- Choisir un tampon dont le pKa est loin du pH visé.
