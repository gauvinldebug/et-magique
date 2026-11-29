---
titre: "Jusqu'où peut-on dissoudre un sel dans l'eau ?"
court: "Solubilité et précipitation"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : quotient de réaction Qr, constante d'équilibre de dissolution Ks et pKs, sens d'évolution spontanée, prévision de l'apparition ou de la disparition d'un précipité, solution saturée, calcul de la solubilité dans l'eau pure à partir de Ks, composition d'une solution saturée, précipitation sélective des hydroxydes métalliques en fonction du pH, influence de la température sur la solubilité, extraction d'une espèce solide dissoute. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 1
publie: 2026-11-28T19:01:00
video:
  youtube: ""
piege: "**La solubilité n'est pas égale à la racine de Ks dans tous les cas.** Pour AgCl, qui libère un Ag⁺ et un Cl⁻, s = √Ks. Pour PbI₂, qui libère un Pb²⁺ et deux I⁻, Ks = s × (2s)² = 4s³, donc s = (Ks/4)^(1/3). Il faut toujours écrire l'équation de dissolution avant de calculer."
pdf:
  cours: /pdf/spcl/terminale/solubilite-produit-de-solubilite-et-precipitation-cours.pdf
  fiche: /pdf/spcl/terminale/solubilite-produit-de-solubilite-et-precipitation-fiche.pdf
  exercices: /pdf/spcl/terminale/solubilite-produit-de-solubilite-et-precipitation-exercices.pdf
suivant: acides-bases-henderson-et-sens-d-evolution
---

## Ce que tu vas comprendre

Le sel de cuisine se dissout très bien, le calcaire presque pas. Pourtant, même le calcaire se dissout un peu, et même le sel finit par ne plus se dissoudre. Ce chapitre donne l'outil qui permet de prévoir tout cela : la **constante d'équilibre de dissolution** $K_s$. Tu apprendras à écrire le **quotient de réaction**, à prévoir si un **précipité** apparaît ou se dissout, à calculer une **solubilité**, à séparer des ions en jouant sur le **pH**, et à tenir compte de la **température**.

## L'idée : la salle de concert

Une salle de concert a une capacité maximale. Tant qu'elle n'est pas pleine, les spectateurs entrent. Quand elle est pleine, chaque nouvel arrivant reste dehors. Une solution saturée, c'est la salle pleine : les ions dissous sont à leur maximum, et le solide en excès reste au fond.

## Les mots du sujet

<div class="encadre">

- **Solide ionique** : cristal formé d'ions, par exemple le chlorure d'argent AgCl.
- **Dissolution** : $\text{AgCl(s)} \rightleftharpoons \text{Ag}^+\text{(aq)} + \text{Cl}^-\text{(aq)}$. La réaction inverse est la **précipitation**.
- **Solution saturée** : solution en équilibre avec le solide non dissous.
- **Solubilité** $s$ : quantité maximale de solide qu'on peut dissoudre par litre de solution, en mol/L (ou en g/L).
- **Quotient de réaction** $Q_r$ : expression construite avec les concentrations, à un instant quelconque ; les solides et l'eau n'y figurent pas.

</div>

## 1. Le quotient de réaction et la constante d'équilibre

Pour la dissolution de AgCl :

$$
Q_r = [\text{Ag}^+] \times [\text{Cl}^-]
$$

les concentrations étant exprimées en mol/L et divisées par $c^\circ = 1$ mol/L, ce qui rend $Q_r$ sans unité. Pour un solide de formule $\text{A}_a\text{B}_b$ qui libère $a$ cations et $b$ anions :

$$
Q_r = [\text{A}]^a \times [\text{B}]^b
$$

À l'**équilibre**, $Q_r$ prend une valeur fixée qui ne dépend que de la température : la constante d'équilibre $K_s$, appelée **produit de solubilité**. On utilise souvent $\text{p}K_s = -\log K_s$ : plus le $\text{p}K_s$ est grand, moins le solide est soluble.

## 2. Le sens d'évolution

On compare $Q_r$ à $K_s$ :

- $Q_r < K_s$ : la solution n'est **pas saturée**, le solide se dissout s'il y en a ; **aucun précipité** ne se forme ;
- $Q_r = K_s$ : **équilibre**, la solution est saturée ;
- $Q_r > K_s$ : trop d'ions, un **précipité apparaît** jusqu'à ce que $Q_r$ redescende à $K_s$.

On prévoit ainsi, en mélangeant deux solutions, si un précipité va se former : on calcule les concentrations **juste après le mélange** (en tenant compte de la dilution), puis $Q_r$.

## 3. Calculer la solubilité

On note $s$ la quantité de solide dissous par litre. On en déduit les concentrations des ions avec les coefficients, puis on écrit $K_s$.

- AgCl : $[\text{Ag}^+] = [\text{Cl}^-] = s$, donc $K_s = s^2$ et $s = \sqrt{K_s}$.
- PbI₂ : $[\text{Pb}^{2+}] = s$, $[\text{I}^-] = 2s$, donc $K_s = 4s^3$.
- Ca(OH)₂ : $K_s = s \times (2s)^2 = 4s^3$.

La solubilité massique s'obtient par $s_m = s \times M$.

On ne tient pas compte ici des propriétés acido-basiques des ions, qui peuvent modifier la solubilité.

## 4. La précipitation sélective des hydroxydes

Beaucoup d'ions métalliques forment des **hydroxydes** peu solubles : $\text{Fe(OH)}_3$, $\text{Cu(OH)}_2$, $\text{Zn(OH)}_2$… Pour $\text{M(OH)}_n$ :

$$
K_s = [\text{M}^{n+}] \times [\text{HO}^-]^n
$$

Or $[\text{HO}^-]$ dépend du pH : $[\text{HO}^-] = 10^{\text{pH}-14}$ à 25 °C. Chaque hydroxyde commence à précipiter à un **pH précis**, qu'on calcule pour une concentration donnée de l'ion. Si deux ions précipitent à des pH suffisamment différents, on peut les **séparer** : on règle le pH dans l'intervalle où le premier est presque entièrement précipité et le second encore dissous, puis on filtre.

On considère souvent qu'un ion est entièrement précipité quand il en reste moins de 1 % (ou quand sa concentration est inférieure à $10^{-5}$ mol/L, selon la convention de l'énoncé).

## 5. L'influence de la température

$K_s$ dépend de la température. Pour la plupart des solides, la solubilité **augmente** quand on chauffe : c'est le principe de la recristallisation. Pour quelques espèces (calcaire, hydroxyde de calcium), elle **diminue** : c'est pourquoi le tartre se dépose dans les bouilloires. Une table de solubilités à différentes températures permet de prévoir ces effets.

## 6. Récupérer un solide dissous

Pour récupérer une espèce dissoute, on peut :

- **évaporer** une partie du solvant jusqu'à saturation, puis laisser cristalliser ;
- **refroidir** une solution saturée à chaud, si la solubilité baisse avec la température ;
- ajouter un ion qui forme avec elle un **précipité** peu soluble, puis filtrer.

## Exemple guidé

On mélange 10 mL de nitrate d'argent à $2{,}0 \times 10^{-4}$ mol/L et 10 mL de chlorure de sodium à $2{,}0 \times 10^{-4}$ mol/L. $K_s(\text{AgCl}) = 1{,}8 \times 10^{-10}$.

1. **Après mélange** (volume doublé) : $[\text{Ag}^+] = [\text{Cl}^-] = 1{,}0 \times 10^{-4}$ mol/L.
2. **Quotient** : $Q_r = 1{,}0 \times 10^{-8}$.
3. **Comparaison** : $Q_r > K_s$ : un précipité blanc de AgCl apparaît.
4. **Solubilité de AgCl** : $s = \sqrt{1{,}8 \times 10^{-10}} \approx 1{,}3 \times 10^{-5}$ mol/L, soit $1{,}9$ mg/L ($M = 143{,}4$ g/mol).

## Les pièges

- Oublier la dilution lors du mélange de deux solutions.
- Mettre le solide dans l'expression de $Q_r$.
- Écrire $s = \sqrt{K_s}$ pour un solide qui ne libère pas un cation et un anion.
- Oublier les exposants dus aux coefficients stœchiométriques.
