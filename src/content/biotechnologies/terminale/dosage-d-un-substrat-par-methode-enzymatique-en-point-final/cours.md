---
titre: "Doser le glucose avec des enzymes"
court: "Dosage enzymatique"
description: "Biochimie-biologie-biotechnologies, terminale STL : dosage d'un substrat par méthode enzymatique en point final, réactions enzymatiques couplées, réaction principale, auxiliaire et indicatrice, réaction totale et terminée, molécule limitante et molécules en excès, chromogène et chromophore, stœchiométrie entre substrat dosé et molécule indicatrice, glucose oxydase et peroxydase, hexokinase et glucose-6-phosphate déshydrogénase, loi de Beer-Lambert, étalon unique et gamme d'étalonnage, tableau de manipulation, conditions opératoires. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 32
publie: 2026-11-28T21:32:00
video:
  youtube: ""
piege: "**En point final, c'est le substrat à doser qui doit être limitant, jamais l'enzyme.** Toutes les autres molécules (enzymes, cosubstrats, chromogène) sont en excès pour que la réaction aille jusqu'au bout et que la quantité de produit coloré dépende uniquement de la quantité de substrat. Si l'échantillon est trop concentré, le chromogène devient limitant et on sous-estime la concentration : il faut alors diluer l'échantillon."
pdf:
  cours: /pdf/biotechnologies/terminale/dosage-d-un-substrat-par-methode-enzymatique-en-point-final-cours.pdf
  fiche: /pdf/biotechnologies/terminale/dosage-d-un-substrat-par-methode-enzymatique-en-point-final-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/dosage-d-un-substrat-par-methode-enzymatique-en-point-final-exercices.pdf
suivant: mesurer-une-activite-enzymatique-z-et-b
---

## Ce que tu vas comprendre

Doser le glucose dans le sang, l'éthanol dans un vin ou le cholestérol dans un sérum : les laboratoires utilisent des **enzymes** comme réactifs, parce qu'elles ne réagissent qu'avec leur substrat, même dans un mélange complexe. Ce chapitre explique comment fonctionne un dosage en **point final**, comment on relie la couleur mesurée à la quantité de substrat, et comment on calcule le résultat avec un étalon.

## L'idée : la file de traducteurs

Le glucose est incolore, il ne se mesure pas directement au spectrophotomètre. On lui fait donc passer une chaîne de traducteurs : une première enzyme le transforme en un autre produit, une deuxième transforme ce produit en une molécule colorée. À la fin, on mesure la couleur. Il suffit de savoir combien de molécules colorées correspondent à un glucose.

## Les mots du sujet

<div class="encadre">

- **Méthode en point final** : on attend que la réaction soit **terminée** (tout le substrat transformé) puis on mesure.
- **Réaction totale** : réaction qui transforme la totalité du réactif limitant.
- **Réaction principale** : celle qui transforme le substrat à doser.
- **Réaction auxiliaire** : réaction intermédiaire qui transforme un produit en un autre.
- **Réaction indicatrice** : celle qui produit la molécule que l'on mesure.
- **Chromogène** : molécule incolore qui donne une molécule colorée, le **chromophore**.
- **Molécule limitante** : celle qui est entièrement consommée ; ici, le substrat à doser.

</div>

## 1. Le principe des réactions couplées

### Le dosage du glucose par la méthode GOD-POD

Réaction principale (glucose oxydase, GOD) :

$$
\text{glucose} + O_2 + H_2O \xrightarrow{\text{GOD}} \text{acide gluconique} + H_2O_2
$$

Réaction indicatrice (peroxydase, POD) :

$$
2\,H_2O_2 + \text{phénol} + \text{amino-4-antipyrine} \xrightarrow{\text{POD}} \text{quinone-imine (rose)} + 4\,H_2O
$$

Le phénol et l'amino-4-antipyrine sont le **chromogène** ; la quinone-imine rose est le **chromophore**, mesuré vers 505 nm.

### La stœchiométrie

1 glucose donne 1 H₂O₂ ; 2 H₂O₂ donnent 1 quinone-imine. Donc :

$$
n(\text{quinone-imine}) = \frac{n(\text{glucose})}{2}
$$

La quantité de chromophore est **proportionnelle** à la quantité de glucose : c'est tout ce qu'il faut pour doser.

### Une autre méthode : hexokinase et G6PDH

1. Réaction principale : glucose + ATP → glucose-6-phosphate + ADP (hexokinase).
2. Réaction indicatrice : glucose-6-phosphate + NADP⁺ → 6-phosphogluconate + NADPH,H⁺ (G6PDH).

Le NADPH absorbe à **340 nm** (le NADP⁺ non) : 1 glucose donne 1 NADPH. On peut alors calculer directement la concentration avec la loi de Beer-Lambert et le coefficient d'absorption molaire du NADPH (6 300 L·mol⁻¹·cm⁻¹).

## 2. La composition du milieu réactionnel

Pour que la quantité de chromophore ne dépende que du substrat :

- le **substrat à doser** est la molécule **limitante** ;
- les **enzymes** sont en excès pour que la réaction soit rapide et complète dans le temps prévu ;
- les **cosubstrats** (O₂, ATP, NADP⁺) et le **chromogène** sont en excès ;
- le **tampon** maintient le pH optimal des enzymes.

Le réactif est souvent vendu prêt à l'emploi : sa fiche technique précise la **durée de réaction** (10 min), la **température** (37 °C), le **domaine de linéarité** (jusqu'à 25 mmol·L⁻¹ par exemple) et la **dilution préalable** de l'échantillon s'il dépasse ce domaine.

## 3. Le calcul avec un étalon unique

On traite de la même façon :

- un **blanc** (eau à la place de l'échantillon), pour régler le zéro du spectrophotomètre ;
- un **étalon** de concentration connue $C_{\text{étalon}}$ ;
- l'**essai** (l'échantillon).

Si la loi de Beer-Lambert est respectée et que les deux tubes sont traités de façon identique :

$$
C_{\text{essai}} = C_{\text{étalon}} \times \frac{A_{\text{essai}}}{A_{\text{étalon}}} \times F
$$

avec $F$ le facteur de dilution préalable de l'échantillon, s'il y en a un.

### Le tableau de manipulation

| Tube | Blanc | Étalon | Essai |
|---|---|---|---|
| Eau (µL) | 10 | — | — |
| Étalon de glucose à 5,55 mmol·L⁻¹ (µL) | — | 10 | — |
| Échantillon (µL) | — | — | 10 |
| Réactif GOD-POD (mL) | 1 | 1 | 1 |
| | mélanger, 10 min à 37 °C, lire à 505 nm contre le blanc | | |

## 4. Le calcul avec une gamme d'étalonnage

On prépare plusieurs étalons de concentrations croissantes, on trace $A = f(C)$ : c'est une droite passant par l'origine dans le domaine de linéarité. On lit la concentration de l'essai sur la droite. La gamme vérifie en plus que la loi de Beer-Lambert est respectée et que l'essai est bien dans le domaine de linéarité.

## Exemple guidé

Dosage du glucose d'un sérum, sans dilution. Étalon à 5,55 mmol·L⁻¹ : $A$ = 0,370. Essai : $A$ = 0,444.

1. **Calcul** : $C = 5{,}55 \times 0{,}444 / 0{,}370 = 6{,}66$ mmol·L⁻¹.
2. **En g·L⁻¹** (glucose : 180 g·mol⁻¹) : $6{,}66 \times 10^{-3} \times 180 = 1{,}20$ g·L⁻¹.
3. **Interprétation** : la glycémie à jeun normale est d'environ 0,70 à 1,10 g·L⁻¹ ; ce résultat est un peu élevé et doit être contrôlé.

## Les pièges

- Laisser le chromogène devenir limitant avec un échantillon trop concentré.
- Oublier la stœchiométrie quand on calcule avec le coefficient d'absorption molaire.
- Lire l'essai avant la fin du temps de réaction indiqué.
- Oublier le facteur de dilution.
