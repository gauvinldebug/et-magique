---
titre: "Sur quels principes chimiques reposent les analyses médicales ?"
court: "Analyses médicales et dosages"
description: "Chimie, biologie et physiopathologie humaines terminale ST2S, partie chimie : soluté moléculaire ou ionique, équation de dissolution, concentrations en masse et en quantité de matière, dose à administrer, masse à prélever, dilution, espèce colorée et couleur complémentaire, spectrophotométrie, dosage par étalonnage, interprétation d'une analyse au regard des normes. Exercices corrigés. Chimie, biologie et physiopathologie humaines terminale ST2S."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Lors d'une dilution, c'est la quantité de soluté qui se conserve, pas la concentration.** On prélève un petit volume de solution mère et on ajoute de l'eau : la concentration diminue mais la quantité de soluté prélevée est la même dans la solution fille. D'où la relation C_mère × V_prélevé = C_fille × V_fille."
pdf:
  cours: /pdf/chimie-biologie-physiopathologie-humaines/terminale/principes-des-analyses-medicales-cours.pdf
  fiche: /pdf/chimie-biologie-physiopathologie-humaines/terminale/principes-des-analyses-medicales-fiche.pdf
  exercices: /pdf/chimie-biologie-physiopathologie-humaines/terminale/principes-des-analyses-medicales-exercices.pdf
suivant: polluants-et-acidification-des-milieux
---

## Ce que tu vas comprendre

Une prise de sang donne une feuille de résultats : glycémie, fer, calcium, cholestérol. Chaque ligne est une **concentration** comparée à une **norme**. Ce chapitre explique comment on prépare des solutions de concentration connue (pour soigner ou pour étalonner un appareil) et comment on dose une espèce colorée par **spectrophotométrie**.

## L'idée : le sirop et la couleur

Plus tu mets de sirop dans ton verre d'eau, plus la boisson est foncée. Si tu as une série de verres de référence de concentrations connues, tu peux estimer la concentration d'un verre inconnu en comparant sa couleur. Le dosage par étalonnage fait exactement cela, mais avec un appareil qui mesure précisément « à quel point » la solution est colorée.

## Les mots du sujet

<div class="encadre">

- **Soluté** : espèce dissoute ; **solvant** : liquide qui dissout (ici l'eau).
- **Soluté moléculaire** : formé de molécules (glucose, urée) ; **soluté ionique** : formé d'ions (chlorure de sodium).
- **Concentration en masse Cm** : masse de soluté par litre de solution, en g/L.
- **Concentration en quantité de matière C** : quantité de soluté par litre, en mol/L.
- **Absorbance A** : grandeur sans unité mesurée par un spectrophotomètre ; elle indique combien de lumière la solution absorbe.

</div>

## 1. La dissolution

Un soluté **moléculaire** se disperse dans l'eau sous forme de molécules : le glucose solide devient du glucose dissous, C₆H₁₂O₆(s) → C₆H₁₂O₆(aq).

Un soluté **ionique** se sépare en ses ions. On écrit l'équation de dissolution en respectant la neutralité électrique :

- NaCl(s) → Na⁺(aq) + Cl⁻(aq)
- CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq)
- K₂SO₄(s) → 2 K⁺(aq) + SO₄²⁻(aq)

Les coefficients donnent les proportions : une mole de CaCl₂ libère **deux** moles d'ions chlorure.

## 2. Les concentrations

$$
C_m = \frac{m}{V} \qquad C = \frac{n}{V} \qquad C_m = C \times M
$$

avec m en g, n en mol, V en L et M la masse molaire en g/mol.

**Application médicale** : un sérum physiologique contient 9,0 g/L de NaCl (M = 58,5 g/mol), soit C = 9,0 ÷ 58,5 ≈ 0,15 mol/L.

**Dose à administrer** : une prescription s'exprime souvent en mg par kg de masse corporelle. Pour un enfant de 20 kg et une dose de 15 mg/kg, il faut 300 mg de principe actif. Si le sirop contient 30 mg/mL, on administre 300 ÷ 30 = **10 mL**.

## 3. Préparer une solution

**Par dissolution** d'un solide : on calcule la masse à peser, m = Cm × V (ou m = C × V × M), on la pèse dans une coupelle, on l'introduit dans une **fiole jaugée** avec un entonnoir, on rince, on remplit d'eau à moitié, on agite pour dissoudre, puis on complète jusqu'au **trait de jauge** et on homogénéise.

**Par dilution** d'une solution mère : la quantité de soluté se conserve.

$$
C_{\text{mère}} \times V_{\text{prélevé}} = C_{\text{fille}} \times V_{\text{fille}}
$$

On calcule le volume à prélever, on le prélève avec une **pipette jaugée**, on le verse dans une fiole jaugée, on complète avec de l'eau jusqu'au trait de jauge et on homogénéise. Le **facteur de dilution** vaut C_mère ÷ C_fille = V_fille ÷ V_prélevé.

## 4. La couleur d'une solution

La lumière blanche contient toutes les couleurs (400 à 800 nm). Une solution colorée **absorbe** une partie de ces couleurs ; notre œil voit la **couleur complémentaire** de celle qui est absorbée. Une solution de sulfate de cuivre absorbe surtout le rouge orangé : elle paraît **bleue**. Pour identifier une espèce colorée, on trace son **spectre d'absorption** (absorbance en fonction de la longueur d'onde) et on repère la longueur d'onde du maximum, λmax.

## 5. Le dosage par étalonnage

Le **spectrophotomètre** envoie une lumière d'une seule longueur d'onde (λmax) à travers une cuve et mesure l'**absorbance** A. Pour des solutions diluées, l'absorbance est **proportionnelle** à la concentration (loi de Beer-Lambert) :

$$
A = k \times C
$$

<div class="etape o">

- **Préparer une gamme** de solutions étalons de concentrations connues, par dilution d'une solution mère.
- **Régler** l'appareil à λmax et faire le « zéro » (le blanc) avec le solvant seul.
- **Mesurer** l'absorbance de chaque étalon et tracer la droite d'étalonnage A = f(C), qui passe par l'origine.
- **Mesurer** l'absorbance de la solution inconnue et lire sa concentration sur la droite (ou calculer C = A ÷ k).

</div>

Pour des espèces incolores comme le glucose, on ajoute un réactif qui forme un **produit coloré** en quantité proportionnelle : c'est le principe des dosages enzymatiques des laboratoires d'analyses. Une **échelle de teintes** (comparaison à l'œil) donne un résultat moins précis.

## 6. Interpréter une analyse

Chaque résultat est comparé à des **valeurs de référence**. Exemples à jeun chez l'adulte :

| Paramètre | Valeurs usuelles |
|---|---|
| Glycémie | 0,70 à 1,10 g/L |
| Calcium | 2,20 à 2,60 mmol/L |
| Fer sérique | environ 0,6 à 1,7 mg/L |

Une glycémie à jeun de 1,30 g/L, confirmée par une deuxième mesure, oriente vers un diabète. Un résultat légèrement hors norme n'est pas toujours pathologique : le médecin tient compte de l'incertitude de mesure, de l'âge, du sexe, de l'heure du prélèvement et des autres résultats.

## Exemple guidé

Une droite d'étalonnage de glucose donne A = 0,50 × Cm (Cm en g/L). Le plasma d'un patient, à jeun, traité de la même façon, donne A = 0,62. Est-il dans la norme ?

1. **Concentration** : Cm = 0,62 ÷ 0,50 = **1,24 g/L**.
2. **Comparaison** : la norme à jeun est 0,70 à 1,10 g/L.
3. **Conclusion** : la glycémie est **trop élevée** (hyperglycémie) ; une deuxième mesure est nécessaire.

## Les pièges

- Oublier les coefficients dans la dissolution : CaCl₂ libère 2 Cl⁻.
- Confondre g/L et mol/L : passer par M.
- Mesurer l'absorbance sans avoir fait le blanc.
