---
titre: "Comment trouver une concentration en faisant réagir goutte à goutte ?"
court: "Dosage par titrage"
description: "Sciences physiques et chimiques en laboratoire, première STL : dosage direct par titrage, réaction support totale, solution titrante et solution titrée, burette, équivalence et changement de réactif limitant, relation à l'équivalence, tableau d'avancement, concentrations des espèces au cours du dosage, repérage de l'équivalence par changement de couleur ou par indicateur coloré, dosage pH-métrique, méthode des tangentes et de la dérivée, estimation du pKa à la demi-équivalence, comparaison des incertitudes de type A des deux méthodes. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 9
publie: 2026-11-28T19:09:00
video:
  youtube: ""
piege: "**À l'équivalence, les quantités ne sont pas égales, elles sont dans les proportions de l'équation.** Pour 2 MnO₄⁻ + 5 H₂C₂O₄, la relation est n(MnO₄⁻)/2 = n(H₂C₂O₄)/5. Écrire n₁ = n₂ oublie les coefficients et donne un résultat faux d'un facteur 2,5."
pdf:
  cours: /pdf/spcl/premiere/dosage-par-titrage-et-equivalence-cours.pdf
  fiche: /pdf/spcl/premiere/dosage-par-titrage-et-equivalence-fiche.pdf
  exercices: /pdf/spcl/premiere/dosage-par-titrage-et-equivalence-exercices.pdf
suivant: image-oeil-et-vision-des-couleurs
---

## Ce que tu vas comprendre

Le dosage par étalonnage compare une solution à des étalons. Le **dosage par titrage** fonctionne autrement : on fait **réagir** l'espèce à doser avec un réactif de concentration connue, ajouté progressivement, jusqu'à ce qu'elle soit entièrement consommée. Ce chapitre explique ce qu'est l'**équivalence**, comment la repérer par un **changement de couleur** ou sur une **courbe pH-métrique**, comment en déduire la concentration inconnue, et comment lire un **pKa** sur la courbe.

## L'idée : remplir un seau percé… à l'envers

Imagine que tu verses du sable dans un seau d'eau, et que chaque pelletée absorbe une quantité précise d'eau. Le moment où le seau devient sec est l'équivalence. Si tu sais combien d'eau absorbe une pelletée et combien de pelletées tu as versées, tu sais combien d'eau il y avait au départ.

## Les mots du sujet

<div class="encadre">

- **Solution titrée** : celle qui contient l'espèce à doser, de concentration inconnue, placée dans le bécher avec un volume $V_A$ précis (pipette jaugée).
- **Solution titrante** : celle de concentration connue $c_B$, placée dans la **burette**.
- **Réaction support** : réaction entre l'espèce titrée et l'espèce titrante ; elle doit être **totale, rapide et unique**.
- **Équivalence** : état du système où les réactifs ont été introduits dans les **proportions stœchiométriques**. Avant, le réactif titrant est limitant ; après, c'est le réactif titré.
- **Volume équivalent** $V_E$ : volume de solution titrante versé à l'équivalence.

</div>

## 1. Le montage

Le bécher contenant la solution titrée est posé sur un agitateur magnétique. La burette, rincée puis remplie avec la solution titrante, est ajustée au zéro. On verse la solution titrante mL par mL, puis goutte à goutte près de l'équivalence.

## 2. La relation à l'équivalence

Pour la réaction $a\,A + b\,B \rightarrow \dots$, à l'équivalence :

$$
\frac{n_A}{a} = \frac{n_{B,E}}{b} \quad \text{soit} \quad \frac{c_A \times V_A}{a} = \frac{c_B \times V_E}{b}
$$

On en déduit $c_A = \dfrac{a}{b} \times \dfrac{c_B \times V_E}{V_A}$.

## 3. Les concentrations au cours du dosage

Un tableau d'avancement, écrit pour un volume versé $V$, permet de suivre les quantités :

- **avant l'équivalence** ($V < V_E$) : le titrant versé est entièrement consommé ; il reste du réactif titré, le produit se forme ;
- **à l'équivalence** : les deux réactifs sont épuisés ;
- **après** ($V > V_E$) : le titré est épuisé, le titrant s'accumule.

Les ions **spectateurs** (comme Na⁺ ou Cl⁻) ne réagissent pas mais leur quantité augmente avec le volume versé.

## 4. Repérer l'équivalence par un changement de couleur

Si une des espèces est colorée, la couleur change à l'équivalence. Exemple : l'ion permanganate MnO₄⁻, violet, est décoloré tant qu'il réagit ; à l'équivalence, la première goutte en excès donne une teinte rose persistante.

Sinon, on ajoute un **indicateur coloré** acido-basique, dont la **zone de virage** doit contenir le pH à l'équivalence. La phénolphtaléine (virage 8,2 à 10) convient au dosage d'un acide faible par une base forte ; le bleu de bromothymol (6,0 à 7,6) convient au dosage d'un acide fort par une base forte.

## 5. Le dosage pH-métrique

On mesure le pH après chaque ajout et on trace $\text{pH} = f(V)$. La courbe présente un **saut de pH** autour de l'équivalence. On détermine $V_E$ :

- par la **méthode des tangentes** : deux tangentes parallèles de part et d'autre du saut, puis la parallèle équidistante ; son intersection avec la courbe donne le point d'équivalence ;
- par la **méthode de la dérivée** : on trace $\dfrac{d\text{pH}}{dV}$ ; son maximum correspond à $V_E$. Un tableur ou un logiciel la calcule directement.

## 6. Lire un pKa sur la courbe

Pour le dosage d'un acide faible AH par une base forte, à la **demi-équivalence** ($V = V_E/2$), la moitié de l'acide a été transformée en sa base conjuguée : $[\text{AH}] = [\text{A}^-]$. Or $\text{pH} = \text{p}K_a + \log\dfrac{[\text{A}^-]}{[\text{AH}]}$, donc :

$$
\text{pH}_{1/2} = \text{p}K_a
$$

C'est une **valeur approchée**, d'autant meilleure que l'acide est faible et la solution pas trop diluée.

## 7. Comparer les deux méthodes

En répétant chaque dosage plusieurs fois, on calcule la moyenne et l'incertitude-type de type A sur $V_E$. Le dosage avec indicateur est rapide mais dépend de l'œil de l'opérateur ; le dosage pH-métrique est plus long mais souvent plus fidèle, et il donne en plus le pKa.

## Exemple guidé

On dose $V_A = 10{,}0$ mL de vinaigre dilué 10 fois par de la soude à $c_B = 0{,}100$ mol/L. Réaction : $\text{CH}_3\text{COOH} + \text{HO}^- \rightarrow \text{CH}_3\text{COO}^- + \text{H}_2\text{O}$. On lit $V_E = 12{,}4$ mL et $\text{pH} = 4{,}8$ à 6,2 mL.

1. **Relation** : coefficients 1 et 1, donc $c_A \times V_A = c_B \times V_E$.
2. **Vinaigre dilué** : $c_A = 0{,}100 \times 12{,}4/10{,}0 = 0{,}124$ mol/L.
3. **Vinaigre** : $0{,}124 \times 10 = 1{,}24$ mol/L.
4. **pKa** : à la demi-équivalence, $\text{p}K_a \approx 4{,}8$, valeur de l'acide éthanoïque.

## Les pièges

- Oublier les coefficients stœchiométriques dans la relation à l'équivalence.
- Rincer la burette à l'eau distillée au lieu de la solution titrante.
- Choisir un indicateur dont la zone de virage ne contient pas le pH à l'équivalence.
- Oublier le facteur de dilution de l'échantillon.
