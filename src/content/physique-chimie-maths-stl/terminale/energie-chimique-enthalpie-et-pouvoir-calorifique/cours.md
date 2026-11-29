---
titre: "Combien d'énergie une réaction chimique libère-t-elle ?"
court: "Enthalpie et pouvoir calorifique"
description: "Physique-chimie et mathématiques, terminale STL : diagramme d'état (pression, température) d'un corps pur, point triple et point critique, enthalpie de changement d'état et son signe, transformation à pression constante, enthalpie standard de formation, enthalpie standard de réaction et loi de Hess, réactions exothermiques, endothermiques, athermiques, capacité thermique et relation ΔH = C·ΔT pour une phase condensée, pouvoir calorifique d'un combustible, mesure par calorimétrie et sources d'erreurs. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 11
publie: 2026-11-28T18:11:00
video:
  youtube: ""
piege: "**Une réaction exothermique a une enthalpie de réaction négative.** Le signe se lit du point de vue du système chimique : s'il cède de l'énergie à l'extérieur (combustion), son enthalpie diminue, ΔrH < 0. Une réaction endothermique (qui refroidit son environnement, comme dans un sachet de froid instantané) a ΔrH > 0."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/energie-chimique-enthalpie-et-pouvoir-calorifique-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/energie-chimique-enthalpie-et-pouvoir-calorifique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/energie-chimique-enthalpie-et-pouvoir-calorifique-exercices.pdf
suivant: energie-electrique-circuits-et-generateurs
---

## Ce que tu vas comprendre

Un réchaud au gaz chauffe l'eau, un sachet de froid instantané refroidit une cheville, la glace fond dans un verre. Ce chapitre explique ces transferts d'énergie avec la notion d'**enthalpie**. On lit un **diagramme d'état**, on définit les **enthalpies** de changement d'état et de réaction, on calcule une enthalpie de réaction avec la **loi de Hess**, puis on compare des combustibles par leur **pouvoir calorifique**.

## L'idée : le porte-monnaie énergétique

Une liaison chimique est comme une pièce rangée dans un porte-monnaie : pour la casser, il faut fournir de l'énergie ; quand on en forme une, on en récupère. Une réaction chimique casse des liaisons et en forme d'autres. Si elle forme des liaisons plus solides qu'elle n'en casse, il reste de l'énergie en trop, libérée vers l'extérieur : la réaction est **exothermique**.

## Les mots du sujet

<div class="encadre">

- **Diagramme d'état** : graphique (température en abscisse, pression en ordonnée) qui indique l'état physique stable d'un corps pur.
- **Enthalpie** $H$ : grandeur qui mesure l'énergie d'un système à **pression constante** ; on étudie ses variations $\Delta H$ (J ou kJ/mol).
- **Exothermique** : $\Delta H < 0$, le système cède de l'énergie. **Endothermique** : $\Delta H > 0$. **Athermique** : $\Delta H = 0$.
- **Enthalpie standard de formation** $\Delta_f H°$ : enthalpie de la réaction qui forme une mole d'une espèce à partir des corps simples dans leur état standard ; elle est **nulle** pour un corps simple stable (O₂, H₂, C graphite).
- **Pouvoir calorifique** (PC) : énergie libérée par la combustion complète d'un kilogramme (ou d'un mètre cube) de combustible.

</div>

## 1. Le diagramme d'état

Trois courbes séparent les domaines solide, liquide et gaz ; elles se rejoignent au **point triple**. La courbe liquide-gaz s'arrête au **point critique**. Pour l'eau, la courbe solide-liquide penche légèrement vers la gauche : augmenter la pression fait fondre la glace. Lire le diagramme, c'est placer le point (T, p) et regarder dans quel domaine il tombe : à 1 bar et 50 °C, l'eau est liquide ; à 0,01 bar et 50 °C, elle est gazeuse.

## 2. Enthalpie de changement d'état

Pour faire fondre, vaporiser ou sublimer un corps, il faut lui **fournir** de l'énergie : $\Delta H > 0$. Les transformations inverses (solidification, liquéfaction, condensation) en **libèrent** : $\Delta H < 0$. Pour l'eau : $\Delta_{\text{fus}} H = +6{,}0$ kJ/mol ; $\Delta_{\text{vap}} H = +40{,}7$ kJ/mol à 100 °C. C'est pourquoi la transpiration refroidit le corps : l'évaporation de l'eau prélève de l'énergie à la peau.

## 3. Enthalpie de réaction et loi de Hess

L'enthalpie standard d'une réaction se calcule à partir des enthalpies standard de formation :

$$
\Delta_r H° = \sum \nu_{\text{produits}}\,\Delta_f H°(\text{produits}) - \sum \nu_{\text{réactifs}}\,\Delta_f H°(\text{réactifs})
$$

où les $\nu$ sont les coefficients stœchiométriques. C'est la **loi de Hess** : l'enthalpie ne dépend que de l'état initial et de l'état final, pas du chemin.

## 4. Capacité thermique

Quand une phase condensée (solide ou liquide) de capacité thermique $C$ (J/K) voit sa température varier de $\Delta T$, sans changement d'état :

$$
\Delta H = C\,\Delta T = m\,c\,\Delta T
$$

avec $c$ la capacité thermique massique (pour l'eau liquide, $c = 4\,180$ J·kg⁻¹·K⁻¹).

## 5. Pouvoir calorifique et calorimétrie

L'énergie libérée par la combustion d'une masse $m$ de combustible vaut $Q = m \times \text{PC}$.

| Combustible | PC (MJ/kg) |
|---|---|
| Bois sec | 15 à 18 |
| Éthanol | 27 |
| Charbon | 30 |
| Essence | 44 |
| Méthane | 50 |
| Dihydrogène | 120 |

Pour **mesurer** un pouvoir calorifique, on brûle une masse connue de combustible sous une canette d'eau et on mesure l'élévation de température de l'eau : $Q_{\text{eau}} = m_{\text{eau}}\,c\,\Delta T$. Le résultat est en général **inférieur** à la valeur tabulée : une partie de l'énergie chauffe l'air et la canette, la combustion n'est pas complète. On identifie ces sources d'erreurs et on améliore le dispositif (écran, couvercle, calorimètre).

## Exemple guidé

Combustion du méthane : $\text{CH}_4(g) + 2\,\text{O}_2(g) \longrightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(\ell)$. Données en kJ/mol : $\Delta_f H°(\text{CH}_4) = -75$ ; $\Delta_f H°(\text{CO}_2) = -394$ ; $\Delta_f H°(\text{H}_2\text{O}, \ell) = -286$ ; O₂ : 0.

1. **Produits** : $-394 + 2 \times (-286) = -966$ kJ.
2. **Réactifs** : $-75 + 0 = -75$ kJ.
3. **Enthalpie de réaction** : $\Delta_r H° = -966 - (-75) = -891$ kJ/mol : réaction **exothermique**.
4. **Pouvoir calorifique** : $M(\text{CH}_4) = 16$ g/mol, donc $\dfrac{891}{0{,}016} \approx 5{,}6 \times 10^4$ kJ/kg, soit 56 MJ/kg (pouvoir calorifique supérieur, avec l'eau liquide).

## Les pièges

- Se tromper de signe : exothermique veut dire $\Delta H < 0$.
- Oublier les coefficients stœchiométriques dans la loi de Hess.
- Donner une enthalpie de formation non nulle à O₂.
- Utiliser $m c \Delta T$ pendant un changement d'état, où la température ne varie pas.
