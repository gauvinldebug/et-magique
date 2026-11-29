---
titre: "Comment prévoir qu'un oxydant réagira avec un réducteur ?"
court: "Potentiel et relation de Nernst"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : couple oxydant/réducteur, demi-équations en milieu acide et en milieu basique, équation d'oxydoréduction, tests d'identification des aldéhydes (liqueur de Fehling, réactif de Tollens et miroir d'argent), électrode standard à hydrogène, potentiel d'électrode et potentiel standard E°, électrode de référence au calomel saturé, pile de mesure, relation de Nernst, prévision des réactions, constante d'équilibre à partir des potentiels standard, blocage cinétique, titrages redox directs et suivi potentiométrique. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 4
publie: 2026-11-28T19:04:00
video:
  youtube: ""
piege: "**Un potentiel standard ne garantit pas que la réaction se produit vite.** La réaction peut être thermodynamiquement favorable et ne pas s'observer à l'échelle humaine : c'est un blocage cinétique. Le dioxygène de l'air devrait oxyder l'éthanol, et pourtant une bouteille d'alcool fermée se conserve des années."
pdf:
  cours: /pdf/spcl/terminale/oxydoreduction-potentiel-nernst-et-titrages-redox-cours.pdf
  fiche: /pdf/spcl/terminale/oxydoreduction-potentiel-nernst-et-titrages-redox-fiche.pdf
  exercices: /pdf/spcl/terminale/oxydoreduction-potentiel-nernst-et-titrages-redox-exercices.pdf
suivant: electrolyse-electrosynthese-et-rendement-faradique
---

## Ce que tu vas comprendre

Rouille, piles, désinfection à l'eau de Javel, dosage de la vitamine C : tout cela repose sur des transferts d'électrons. Ce chapitre complète l'étude de l'oxydoréduction en t'apprenant à équilibrer les **demi-équations** en milieu acide ou basique, à identifier un **aldéhyde**, à définir et mesurer un **potentiel d'électrode**, à calculer un potentiel avec la **relation de Nernst**, à prévoir le sens d'une réaction et sa **constante d'équilibre**, et à réaliser des **titrages redox**.

## L'idée : la cascade

Les électrons se comportent comme l'eau d'une cascade : ils descendent spontanément du haut vers le bas. Le potentiel d'un couple, c'est l'altitude de sa marche. Un réducteur situé sur une marche basse donne ses électrons à un oxydant situé sur une marche haute, jamais l'inverse.

## Les mots du sujet

<div class="encadre">

- **Oxydant** : espèce capable de **capter** des électrons. **Réducteur** : espèce capable d'en **céder**.
- **Couple Ox/Red** et demi-équation : $\text{Ox} + n\,e^- \rightleftharpoons \text{Red}$.
- **Potentiel d'électrode** $E$ (en V) : tension entre une électrode plongeant dans une solution du couple et une électrode de référence.
- **Électrode standard à hydrogène** (ESH) : référence théorique, de potentiel nul par convention.
- **Potentiel standard** $E^\circ$ : potentiel du couple quand toutes les espèces sont à la concentration de référence (1 mol/L) ou à la pression de 1 bar.

</div>

## 1. Les demi-équations

En **milieu acide**, on équilibre dans l'ordre : les éléments autres que O et H, puis O avec H₂O, puis H avec H⁺, puis les charges avec des électrons. Exemple :

$$
\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- \rightleftharpoons \text{Mn}^{2+} + 4\,\text{H}_2\text{O}
$$

En **milieu basique**, on équilibre d'abord comme en milieu acide, puis on ajoute autant de HO⁻ de chaque côté qu'il y a de H⁺, et on regroupe $\text{H}^+ + \text{HO}^- = \text{H}_2\text{O}$.

L'équation de réaction s'obtient en combinant les deux demi-équations de façon que les électrons cédés soient égaux aux électrons captés.

## 2. Identifier un aldéhyde

Un aldéhyde R–CHO est un réducteur : il s'oxyde en acide carboxylique (ou en ion carboxylate en milieu basique).

- **Liqueur de Fehling** (ions Cu²⁺ en milieu basique, bleue), à chaud : un **précipité rouge brique** d'oxyde de cuivre(I) Cu₂O apparaît.
- **Réactif de Tollens** (ions argent complexés par l'ammoniac), au bain-marie : un **miroir d'argent** se dépose sur la paroi du tube.

Une cétone ne réagit pas : ces tests distinguent les deux familles.

## 3. Le potentiel d'électrode

On ne mesure jamais un potentiel seul, mais une **différence** de potentiel. On construit une pile entre l'électrode étudiée et une électrode de référence ; un voltmètre de grande résistance mesure la tension $U = E - E_{\text{réf}}$.

Au laboratoire, l'ESH est peu pratique. On utilise l'**électrode au calomel saturé** (ECS), de potentiel connu, $E_{\text{ECS}} = 0{,}244$ V par rapport à l'ESH à 25 °C, ou une électrode au chlorure d'argent.

## 4. La relation de Nernst

Pour le couple $a\,\text{Ox} + n\,e^- \rightleftharpoons b\,\text{Red}$, à 25 °C :

$$
E = E^\circ + \frac{0{,}059}{n} \log\frac{[\text{Ox}]^a}{[\text{Red}]^b}
$$

Les solides et l'eau n'apparaissent pas ; un gaz intervient par sa pression en bar. Si des ions H⁺ figurent dans la demi-équation, ils apparaissent du côté de l'oxydant : le potentiel dépend alors du pH. Exemple pour Fe³⁺/Fe²⁺ : $E = 0{,}77 + 0{,}059 \log\dfrac{[\text{Fe}^{3+}]}{[\text{Fe}^{2+}]}$.

## 5. Prévoir une réaction

L'oxydant du couple de **plus grand** potentiel réagit avec le réducteur du couple de **plus petit** potentiel. La constante d'équilibre de la réaction, pour $n$ électrons échangés, vaut à 25 °C :

$$
\log K = \frac{n\,(E^\circ_1 - E^\circ_2)}{0{,}059}
$$

où $E^\circ_1$ est le potentiel standard du couple de l'oxydant. Un écart de 0,25 V avec $n = 1$ donne déjà $K \approx 10^4$ : réaction quasi totale.

## 6. Le blocage cinétique

La thermodynamique dit si une réaction **peut** se faire, pas si elle se fait **vite**. Certaines réactions favorables sont si lentes qu'on ne les observe pas : oxydation de l'éthanol par le dioxygène, attaque de l'aluminium protégé par sa couche d'alumine. Un catalyseur ou une élévation de température peut lever ce blocage.

## 7. Les titrages redox

La réaction support doit être totale et rapide (souvent catalysée ou réalisée à chaud).

- **Repérage par couleur** : le permanganate, violet, sert d'indicateur de fin de réaction ; le diiode, brun, est repéré à l'empois d'amidon.
- **Suivi potentiométrique** : on mesure la tension entre une électrode de platine et une électrode de référence. La courbe $E = f(V)$ présente un **saut** à l'équivalence, exploité par la méthode des tangentes ou de la dérivée.

## Exemple guidé

On dose 10,0 mL d'une solution de Fe²⁺ par le permanganate à 0,020 mol/L en milieu acide ; $V_E = 9{,}6$ mL.

1. **Demi-équations** : $\text{Fe}^{2+} \rightleftharpoons \text{Fe}^{3+} + e^-$ et celle du permanganate (5 électrons).
2. **Bilan** : $\text{MnO}_4^- + 5\,\text{Fe}^{2+} + 8\,\text{H}^+ \rightarrow \text{Mn}^{2+} + 5\,\text{Fe}^{3+} + 4\,\text{H}_2\text{O}$.
3. **Équivalence** : $n(\text{Fe}^{2+}) = 5 \times 0{,}020 \times 9{,}6 \times 10^{-3} = 9{,}6 \times 10^{-4}$ mol.
4. **Concentration** : $9{,}6 \times 10^{-4}/0{,}0100 = 0{,}096$ mol/L.
5. **Constante** ($E^\circ$ 1,51 V et 0,77 V, $n = 5$) : $\log K = 5 \times 0{,}74/0{,}059 \approx 63$ : totale.

## Les pièges

- Oublier le facteur 5 du permanganate dans la relation à l'équivalence.
- Écrire des H⁺ dans une demi-équation en milieu basique.
- Croire qu'une réaction favorable est forcément rapide.
- Confondre le potentiel mesuré par rapport à l'ECS et celui par rapport à l'ESH.
