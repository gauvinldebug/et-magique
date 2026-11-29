---
titre: "Comment prévoir l'état d'équilibre d'un acide faible dans l'eau ?"
court: "Constante d'acidité et dissociation"
description: "Physique-chimie et mathématiques, terminale STL : constante d'acidité Ka et pKa = −log Ka, quotient à l'équilibre, tableau d'avancement d'un acide faible dans l'eau, coefficient de dissociation α, effet de la dilution, invariance du pKa mesurée par spectrophotométrie, choix d'un couple pour une solution tampon, dissolution du dioxyde de carbone dans l'eau et effets (océans, coraux, sang), extraction d'une espèce acide ou basique selon le pH. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Diluer un acide faible le rend plus dissocié, pas plus fort.** Le coefficient de dissociation α augmente quand la concentration diminue, mais le pKa, propre au couple, ne change pas. La force d'un acide se lit sur son pKa, pas sur sa proportion dissociée dans une solution donnée."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/constante-d-acidite-et-coefficient-de-dissociation-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/constante-d-acidite-et-coefficient-de-dissociation-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/constante-d-acidite-et-coefficient-de-dissociation-exercices.pdf
suivant: oxydoreduction-nombre-d-oxydation-et-piles
---

## Ce que tu vas comprendre

En première, tu as vu qu'un acide faible ne réagit que partiellement avec l'eau et que son pKa fixe les domaines de prédominance. En terminale, on **quantifie** cet équilibre : on définit la **constante d'acidité** $K_a$, on calcule la fraction d'acide qui a réagi (**coefficient de dissociation**), on étudie l'effet de la **dilution**, puis on applique ces idées au **dioxyde de carbone** dissous et à l'**extraction**.

## L'idée : la piscine et le pédiluve

Imagine un groupe d'enfants qui hésitent à entrer dans la piscine. Quand il y a peu de monde dans l'eau (solution diluée), une plus grande proportion se lance. Quand la piscine est bondée (solution concentrée), beaucoup restent au bord. La règle du jeu (le pKa) est la même ; c'est la proportion qui change selon les conditions.

## Les mots du sujet

<div class="encadre">

- **Constante d'acidité** du couple AH/A⁻ : $K_a = \dfrac{[\text{A}^-]_{\text{éq}}\,[\text{H}_3\text{O}^+]_{\text{éq}}}{[\text{AH}]_{\text{éq}}\,c°}$, sans unité, avec $c° = 1$ mol/L.
- $\text{pKa} = -\log K_a$ ; donc $K_a = 10^{-\text{pKa}}$.
- **Coefficient de dissociation** : $\alpha = \dfrac{[\text{A}^-]_{\text{éq}}}{c}$, fraction de l'acide apporté qui a réagi ($0 < \alpha < 1$).
- **Extraction** : passage d'une espèce d'un solvant à un autre non miscible.

</div>

## 1. La constante d'acidité

Pour la réaction $\text{AH} + \text{H}_2\text{O} \rightleftharpoons \text{A}^- + \text{H}_3\text{O}^+$, le rapport $K_a$ ne dépend que de la **température**, pas des concentrations initiales. Plus $K_a$ est grand (pKa petit), plus l'acide est dissocié à concentration égale, plus il est fort.

En prenant le logarithme, on retrouve la relation entre pH et pKa :

$$
\text{pH} = \text{pKa} + \log\frac{[\text{A}^-]}{[\text{AH}]}
$$

Si $[\text{A}^-] = [\text{AH}]$, alors pH = pKa : c'est la définition vue en première.

## 2. Le coefficient de dissociation

On apporte un acide AH à la concentration $c$. À l'équilibre, la conservation de la matière donne $[\text{A}^-] = [\text{H}_3\text{O}^+] = 10^{-\text{pH}}$ (si l'autoprotolyse de l'eau est négligeable) et $[\text{AH}] = c - 10^{-\text{pH}}$. D'où :

$$
\alpha = \frac{10^{-\text{pH}}}{c}
$$

On mesure le pH, on calcule $\alpha$. Pour un acide fort, $\alpha = 1$.

## 3. Effet de la dilution

Quand on dilue un acide faible, l'équilibre se déplace dans le sens de la dissociation : $\alpha$ **augmente**. Une solution d'acide éthanoïque à $10^{-1}$ mol/L est dissociée à environ 1,3 % ; à $10^{-3}$ mol/L, à environ 12 %. Le pKa, lui, reste 4,8.

**Invariance du pKa** : on peut le vérifier par **spectrophotométrie** avec un indicateur coloré dont l'acide et la base n'ont pas la même couleur. On mesure l'absorbance dans des solutions de pH différents : on en déduit le rapport $\dfrac{[\text{A}^-]}{[\text{AH}]}$ et, avec la relation du paragraphe 1, toujours le même pKa.

## 4. Les tampons et le dioxyde de carbone

Pour préparer un **tampon**, on choisit un couple dont le pKa est **proche du pH visé** (à une unité près), puis on mélange l'acide et sa base.

Le **dioxyde de carbone** se dissout dans l'eau et forme le couple CO₂,H₂O / HCO₃⁻ (pKa 6,4), puis HCO₃⁻ / CO₃²⁻ (pKa 10,3).

- Dans le **sang** (pH 7,4), ce système tamponne le pH ; la respiration élimine le CO₂ en excès.
- Dans les **océans**, l'augmentation du CO₂ atmosphérique dissous fait baisser le pH (**acidification**) et diminue la concentration en ions carbonate dont les **coraux** et les coquillages ont besoin pour construire leur squelette en carbonate de calcium.
- La solubilité du CO₂ diminue quand la température augmente : une eau gazeuse tiède perd ses bulles.

## 5. Extraction et pH

Une espèce acide AH, neutre, est souvent plus soluble dans un **solvant organique**, alors que sa base A⁻, chargée, est plus soluble dans l'**eau**. En réglant le pH, on choisit où va l'espèce :

- pH < pKa − 1 : AH domine, elle passe dans la phase organique ;
- pH > pKa + 1 : A⁻ domine, elle reste dans la phase aqueuse.

On sépare ainsi un acide d'une espèce neutre dans une **ampoule à décanter**, par exemple pour purifier un acide carboxylique.

## Exemple guidé

Une solution d'acide éthanoïque à $c = 1{,}0 \times 10^{-2}$ mol/L a un pH de 3,4.

1. **Ions oxonium** : $[\text{H}_3\text{O}^+] = 10^{-3{,}4} \approx 4{,}0 \times 10^{-4}$ mol/L, égal à $[\text{CH}_3\text{COO}^-]$.
2. **Acide restant** : $[\text{CH}_3\text{COOH}] = 1{,}0 \times 10^{-2} - 4{,}0 \times 10^{-4} \approx 9{,}6 \times 10^{-3}$ mol/L.
3. **Coefficient de dissociation** : $\alpha = \dfrac{4{,}0 \times 10^{-4}}{1{,}0 \times 10^{-2}} = 0{,}040$, soit 4 %.
4. **Constante** : $K_a = \dfrac{(4{,}0 \times 10^{-4})^2}{9{,}6 \times 10^{-3}} \approx 1{,}7 \times 10^{-5}$, donc pKa ≈ 4,8.

## Les pièges

- Confondre α (proportion dissociée, qui dépend de la concentration) et pKa (constante du couple).
- Oublier de retirer la partie dissociée dans $[\text{AH}]_{\text{éq}}$.
- Croire que la dilution change le pKa.
- Mettre l'espèce chargée dans la phase organique lors d'une extraction.
