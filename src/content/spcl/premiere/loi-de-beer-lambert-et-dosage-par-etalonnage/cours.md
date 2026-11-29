---
titre: "Comment mesurer une concentration avec de la lumière ?"
court: "Beer-Lambert et dosage par étalonnage"
description: "Sciences physiques et chimiques en laboratoire, première STL : absorbance, spectrophotomètre, choix de la longueur d'onde de travail, loi de Beer-Lambert A = ε·ℓ·c, coefficient d'absorption molaire, limites de la loi (concentrations élevées, mélanges, diffusion), gamme d'étalonnage par dilution, courbe d'étalonnage, modélisation par une droite au tableur, détermination d'une concentration inconnue, vérification que la mesure est dans la gamme, incertitude. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 8
publie: 2026-11-28T19:08:00
video:
  youtube: ""
piege: "**La loi de Beer-Lambert n'est valable que pour des solutions diluées.** Au-delà d'une absorbance d'environ 1,5 à 2, la courbe s'infléchit et la droite d'étalonnage ne s'applique plus. Si l'échantillon sort de la gamme, on le dilue et on tient compte du facteur de dilution."
pdf:
  cours: /pdf/spcl/premiere/loi-de-beer-lambert-et-dosage-par-etalonnage-cours.pdf
  fiche: /pdf/spcl/premiere/loi-de-beer-lambert-et-dosage-par-etalonnage-fiche.pdf
  exercices: /pdf/spcl/premiere/loi-de-beer-lambert-et-dosage-par-etalonnage-exercices.pdf
suivant: dosage-par-titrage-et-equivalence
---

## Ce que tu vas comprendre

Une solution colorée est d'autant plus foncée qu'elle est concentrée. Le **spectrophotomètre** transforme cette observation en mesure : il donne l'**absorbance** d'une solution, proportionnelle à sa concentration selon la **loi de Beer-Lambert**. Ce chapitre t'apprend à choisir la longueur d'onde de travail, à préparer une **gamme d'étalonnage**, à tracer et exploiter la droite au tableur, et à vérifier que la mesure est fiable.

## L'idée : le sirop de grenadine

Plus on met de sirop dans un verre d'eau, plus il est rouge foncé, et moins la lumière le traverse. Si deux verres identiques laissent passer la même quantité de lumière, ils ont la même concentration. Il suffit donc de préparer des verres de concentrations connues pour retrouver, par comparaison, celle d'un verre inconnu.

## Les mots du sujet

<div class="encadre">

- **Absorbance** $A$ : grandeur sans unité mesurée par le spectrophotomètre ; elle augmente quand la solution absorbe davantage. $A = 0$ : rien n'est absorbé.
- **Blanc** : cuve remplie du solvant seul, utilisée pour régler le zéro d'absorbance.
- **Longueur de cuve** $\ell$ : épaisseur de solution traversée, en général 1,0 cm.
- **Coefficient d'absorption molaire** $\varepsilon$ (L·mol⁻¹·cm⁻¹) : caractéristique de l'espèce, de la longueur d'onde et du solvant.
- **Gamme d'étalonnage** : série de solutions de concentrations connues, préparées par dilution d'une solution mère.

</div>

## 1. Le spectrophotomètre

Une source de lumière blanche passe par un monochromateur qui sélectionne une longueur d'onde $\lambda$. Le faisceau traverse la cuve, puis un détecteur mesure l'intensité transmise. L'appareil compare cette intensité à celle obtenue avec le **blanc** et affiche l'absorbance.

## 2. Choisir la longueur d'onde

On trace d'abord le **spectre d'absorption** de l'espèce : $A$ en fonction de $\lambda$. On travaille à $\lambda_{\max}$, là où l'absorbance est **maximale**, pour deux raisons : la mesure est plus **sensible** (une petite variation de concentration donne une grande variation d'absorbance) et, au sommet de la courbe, une petite erreur sur $\lambda$ change peu l'absorbance.

## 3. La loi de Beer-Lambert

Pour une solution diluée d'une seule espèce absorbante :

$$
A = \varepsilon \times \ell \times c
$$

À $\lambda$ et $\ell$ fixés, $A$ est **proportionnelle** à $c$ : $A = k \times c$.

Si plusieurs espèces absorbent à la même longueur d'onde, leurs absorbances **s'additionnent**.

## 4. Les limites de la loi

La proportionnalité n'est plus vérifiée :

- aux **fortes concentrations** (absorbance supérieure à 1,5 ou 2 environ) ;
- si la solution est **trouble** ou contient des particules qui diffusent la lumière ;
- si l'espèce réagit ou change de forme avec la concentration ou le pH ;
- si la lumière n'est pas suffisamment **monochromatique**.

## 5. Préparer la gamme d'étalonnage

À partir d'une solution mère de concentration $c_0$, on prépare des solutions filles par **dilution** : on prélève $V_0$ à la pipette jaugée, on complète à $V_1$ dans une fiole jaugée. La conservation de la quantité de matière donne :

$$
c_0 \times V_0 = c_1 \times V_1
$$

On choisit 5 ou 6 concentrations qui **encadrent** la concentration attendue de l'échantillon.

## 6. Tracer et exploiter la courbe

On mesure l'absorbance de chaque solution, après avoir fait le blanc. Au tableur, on trace $A$ en fonction de $c$, on ajoute une **courbe de tendance linéaire passant par l'origine** et on affiche son équation $A = k\,c$. Si les points sont bien alignés, la loi de Beer-Lambert est vérifiée sur la gamme.

On mesure ensuite l'absorbance $A_x$ de l'échantillon et on en déduit $c_x = \dfrac{A_x}{k}$, par le calcul ou par lecture graphique.

**Vérification indispensable** : $A_x$ doit être **comprise entre** la plus petite et la plus grande absorbance de la gamme. Sinon, on dilue l'échantillon (ou on élargit la gamme) et on recommence.

## 7. Incertitude

L'incertitude sur $c_x$ dépend de la précision des dilutions (verrerie jaugée), de la répétabilité des mesures d'absorbance et de la qualité de l'alignement. On peut l'estimer par une évaluation de type A, en répétant la mesure sur plusieurs prélèvements de l'échantillon.

## Exemple guidé

On dose le colorant bleu E131 d'une boisson. Gamme : 2,0 ; 4,0 ; 6,0 ; 8,0 ; 10,0 µmol/L. Le tableur donne $A = 0{,}105 \times c$ (c en µmol/L). La boisson, diluée 2 fois, donne $A_x = 0{,}62$.

1. **Dans la gamme ?** Les absorbances vont de 0,21 à 1,05 : oui.
2. **Concentration de la solution diluée** : $c = 0{,}62/0{,}105 \approx 5{,}9$ µmol/L.
3. **Boisson** : $5{,}9 \times 2 \approx 12$ µmol/L.

## Les pièges

- Oublier de faire le blanc.
- Laisser des traces de doigts sur les faces de la cuve traversées par la lumière.
- Exploiter une mesure hors de la gamme.
- Oublier le facteur de dilution de l'échantillon.
