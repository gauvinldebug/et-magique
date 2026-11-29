---
titre: "Mesurer une concentration avec de la lumière"
court: "Loi de Beer-Lambert"
description: "Biotechnologies, première STL : chromophore et chromogène, loi de Beer-Lambert (A = ε × ℓ × C), domaine de linéarité, établissement expérimental de la loi, conditions opératoires, dosage direct d'un chromophore (colorant, ADN, pigments chlorophylliens), dosage en point final avec un réactif chimique ou enzymatique, nature chimique ou enzymatique d'un dosage, tableau de manipulation d'une gamme d'étalonnage, étalon unique, calcul de la concentration. Exercices corrigés. Biotechnologies, première STL."
ordre: 15
publie: 2026-11-28T21:15:00
video:
  youtube: ""
piege: "**La loi de Beer-Lambert n'est valable que pour des solutions assez diluées.** Au-delà d'une absorbance de l'ordre de 1,5 à 2 selon les appareils, la courbe s'infléchit et la proportionnalité n'est plus vérifiée. Un échantillon trop concentré doit être dilué, puis on multiplie le résultat par le facteur de dilution."
pdf:
  cours: /pdf/biotechnologies/premiere/dosage-spectrophotometrique-et-loi-de-beer-lambert-cours.pdf
  fiche: /pdf/biotechnologies/premiere/dosage-spectrophotometrique-et-loi-de-beer-lambert-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/dosage-spectrophotometrique-et-loi-de-beer-lambert-exercices.pdf
suivant: dosage-volumetrique-acide-ethanoique-et-vitamine-c
---

## Ce que tu vas comprendre

Le **spectrophotomètre** permet de mesurer une concentration en mesurant la quantité de lumière absorbée par une solution. C'est la méthode de dosage la plus utilisée en biologie : glycémie, protéines, ADN, cholestérol. Ce chapitre t'apprend la **loi de Beer-Lambert**, la différence entre dosage **direct** d'un chromophore et dosage en **point final** avec un réactif, et la construction d'une **gamme d'étalonnage** à l'aide d'un **tableau de manipulation**.

## L'idée : les lunettes de soleil

Une paire de lunettes de soleil teintées assombrit la vue. Superpose deux paires identiques : la lumière qui passe diminue encore, et l'absorbance double. Une solution deux fois plus concentrée fait le même effet : elle absorbe deux fois plus. C'est la proportionnalité de Beer-Lambert.

## Les mots du sujet

<div class="encadre">

- **Chromophore** : molécule colorée, qui absorbe la lumière visible (hémoglobine, chlorophylle, colorant alimentaire), ou ultraviolette (ADN à 260 nm).
- **Chromogène** : molécule incolore qui, transformée par une réaction, donne un produit coloré.
- **Absorbance** $A$ : grandeur sans unité mesurée par le spectrophotomètre.
- **Coefficient d'absorption** $\varepsilon$ : constante propre à une espèce, à une longueur d'onde donnée.
- **Gamme d'étalonnage** : série de solutions de concentrations connues, traitées comme l'échantillon.
- **Dosage en point final** : la réaction colorée est totale ; on lit l'absorbance quand la couleur est stable.

</div>

## 1. La loi de Beer-Lambert

À une longueur d'onde donnée, pour une solution diluée :

$$
A = \varepsilon \times \ell \times C
$$

- $\ell$ : épaisseur de solution traversée, en cm (la cuve fait en général 1 cm) ;
- $C$ : concentration en mol/L ;
- $\varepsilon$ : coefficient d'absorption molaire, en L·mol⁻¹·cm⁻¹.

À $\varepsilon$ et $\ell$ fixés, $A = k \times C$ : l'absorbance est **proportionnelle** à la concentration. On peut aussi l'écrire avec une concentration en masse.

On établit la loi expérimentalement en mesurant l'absorbance de solutions de plus en plus diluées d'un composé naturellement coloré : les points s'alignent sur une droite passant par l'origine, tant que la solution n'est pas trop concentrée.

## 2. Les conditions opératoires

- Travailler à la **longueur d'onde optimale** $\lambda_{\max}$, déterminée par le spectre.
- Faire le **zéro** avec le **blanc** (tout sauf l'espèce à doser).
- Rester dans le **domaine de linéarité**.
- Respecter les **conditions de la réaction** pour un dosage en point final : volumes, température, durée.

## 3. Dosage direct ou dosage en point final

- **Dosage direct d'un chromophore** : l'espèce est elle-même colorée ou absorbe dans l'UV. Exemples : un colorant alimentaire dans un sirop, l'**ADN** à 260 nm (cuve en quartz), les **pigments chlorophylliens** extraits d'une feuille.
- **Dosage en point final** : l'espèce n'absorbe pas ; on la fait réagir avec un réactif qui donne un produit coloré, en quantité proportionnelle à l'espèce. Exemples : les protéines avec le **biuret** (réactif chimique), le glucose avec la **glucose oxydase** et un chromogène (réactifs enzymatiques).

**Chimique ou enzymatique ?** On lit la procédure : si le réactif contient une **enzyme** (glucose oxydase, cholestérol oxydase, peroxydase), le dosage est enzymatique, souvent plus spécifique et réalisé à 37 °C. Sinon, il est chimique.

## 4. La gamme d'étalonnage et le tableau de manipulation

On prépare plusieurs tubes contenant des volumes croissants de **solution étalon**, complétés au même volume avec de l'eau, puis on ajoute le **même volume de réactif** à chaque tube. Le tube 0, sans étalon, est le **blanc**. Le tube « essai » contient l'échantillon.

Exemple : dosage des protéines par le biuret, solution étalon d'albumine à 10 g/L.

| Tube | 0 | 1 | 2 | 3 | 4 | Essai |
|---|---|---|---|---|---|---|
| Solution étalon (mL) | 0 | 0,2 | 0,4 | 0,6 | 0,8 | 0 |
| Échantillon (mL) | 0 | 0 | 0 | 0 | 0 | 0,5 |
| Eau (mL) | 1,0 | 0,8 | 0,6 | 0,4 | 0,2 | 0,5 |
| Réactif du biuret (mL) | 4,0 | 4,0 | 4,0 | 4,0 | 4,0 | 4,0 |
| Masse de protéines (mg) | 0 | 2 | 4 | 6 | 8 | ? |

On mélange, on attend 30 minutes à l'obscurité, on fait le zéro sur le tube 0, on lit les absorbances à 540 nm. On trace $A$ en fonction de la masse (ou de la concentration) des tubes 1 à 4 : on obtient une droite. On en déduit la masse de protéines dans le tube essai, puis la concentration dans l'échantillon en divisant par le volume prélevé (0,5 mL).

Avec un **étalon unique**, on utilise directement la proportionnalité : $\rho_{\text{essai}} = \rho_{\text{étalon}} \times A_{\text{essai}} / A_{\text{étalon}}$, à volumes égaux.

## Exemple guidé

Dans le tableau précédent, la droite d'étalonnage a pour équation $A = 0{,}052 \times m$ (m en mg). Le tube essai a une absorbance de 0,286.

1. **Masse dans le tube** : $m = 0{,}286 / 0{,}052 = 5{,}5$ mg.
2. **Volume d'échantillon** : 0,5 mL.
3. **Concentration** : 5,5 mg / 0,5 mL = 11 mg/mL = **11 g/L**.
4. **Contrôle** : l'absorbance de l'essai est comprise entre celles des tubes 2 et 3 : on est dans la gamme.

## Les pièges

- Oublier de diviser par le volume d'échantillon.
- Lire un essai dont l'absorbance dépasse celle du dernier étalon.
- Ajouter des volumes de réactif différents selon les tubes.
