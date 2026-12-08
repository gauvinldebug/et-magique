---
titre: Quantité de matière, concentration et absorbance
court: Quantité de matière et absorbance
description: Masse molaire, quantité de matière, volume molaire, concentration, couleur d'une solution, absorbance et loi de Beer-Lambert, expliqués avec des vis vendues au poids. Exercices corrigés. Première spécialité physique-chimie.
ordre: 1
publie: 2026-11-24T01:20:00
video:
  youtube: ""
piege: "**Une solution rouge absorbe le vert, pas le rouge.** La couleur perçue est la couleur complémentaire de celle qui est absorbée. On règle donc le spectrophotomètre sur la couleur absorbée, au maximum du spectre d'absorption."
pdf:
  cours: /pdf/physique/premiere/quantite-de-matiere-et-absorbance-cours.pdf
  fiche: /pdf/physique/premiere/quantite-de-matiere-et-absorbance-fiche.pdf
  exercices: /pdf/physique/premiere/quantite-de-matiere-et-absorbance-exercices.pdf
suivant: oxydoreduction
---

## Le problème

Une recette de chimie ne dit pas « mets 3 000 milliards de milliards de molécules d'éthanol ». Personne ne sait les compter une par une. Elle dit « 0,050 mol », et au laboratoire on pèse ou on mesure un volume. Comment passer de la balance au nombre d'entités ? Et comment connaître la concentration d'une solution colorée sans rien peser ?

## L'idée : les vis vendues au poids

Dans une quincaillerie, les petites vis ne se comptent pas : on les **pèse**. Si une vis pèse 2 g et que le sachet pèse 300 g, il contient 150 vis. On a compté sans compter.

En chimie, c'est pareil, avec un « sachet » standard : la **mole**. Une mole, c'est $6{,}02 \times 10^{23}$ entités (le nombre d'Avogadro $N_A$). La masse d'une mole de l'espèce, sa **masse molaire**, joue le rôle du poids d'une vis.

## Quantité de matière

<div class="encadre">

| On connaît… | Quantité de matière | Unités |
|---|---|---|
| le nombre d'entités $N$ | $n = \dfrac{N}{N_A}$ | $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ |
| la masse $m$ d'un échantillon | $n = \dfrac{m}{M}$ | $m$ en g, $M$ en $\mathrm{g \cdot mol^{-1}}$ |
| le volume $V$ d'un gaz | $n = \dfrac{V}{V_m}$ | $V_m \approx 24\ \mathrm{L \cdot mol^{-1}}$ à 20 °C et 1 bar |
| la concentration $c$ et le volume $V$ d'une solution | $n = c \times V$ | $c$ en $\mathrm{mol \cdot L^{-1}}$, $V$ en L |

</div>

La **masse molaire moléculaire** est la somme des masses molaires atomiques. Pour l'eau, $M(\mathrm{H_2O}) = 2 \times 1{,}0 + 16{,}0 = 18{,}0\ \mathrm{g \cdot mol^{-1}}$.

Pour un liquide, on mesure souvent un volume : on passe par la masse volumique, $m = \rho \times V$, puis $n = m/M$.

Le **volume molaire** d'un gaz ne dépend pas de la nature du gaz, seulement de la température et de la pression.

## Concentrations

<div class="encadre">

**Concentration en quantité de matière** : $\ \cbleu{c} = \dfrac{n_{\text{soluté}}}{V_{\text{solution}}}$ en $\mathrm{mol \cdot L^{-1}}$.

**Concentration en masse** : $\ c_m = \dfrac{m_{\text{soluté}}}{V_{\text{solution}}}$ en $\mathrm{g \cdot L^{-1}}$. Elles sont reliées par $c_m = c \times M$.

</div>

## Couleur et absorbance

Une solution colorée **absorbe** une partie de la lumière blanche. La couleur qu'on voit est la **couleur complémentaire** de celle qui est absorbée (sur le cercle chromatique, elles sont opposées). Une solution de sulfate de cuivre absorbe surtout le rouge-orangé : elle paraît bleue.

Un **spectrophotomètre** mesure l'**absorbance** $A$ d'une solution (sans unité) à une longueur d'onde donnée. Le graphique $A = f(\lambda)$ est le **spectre d'absorption** ; on travaille au maximum, $\lambda_{\max}$, où la mesure est la plus sensible.

<div class="encadre">

**Loi de Beer-Lambert** (solution diluée, à $\lambda$ fixée) :

$$
\cbleu{A} = k \times \corange{c}
$$

L'absorbance est **proportionnelle** à la concentration de l'espèce colorée.

</div>

**Dosage par étalonnage** : on mesure l'absorbance de solutions étalons de concentrations connues, on trace la droite $A = f(c)$, et on y lit la concentration de la solution inconnue. Cette méthode est approfondie en [Terminale](/physique/terminale/dosages-et-titrages/cours/).

<div class="labo" data-labo="beer"></div>

## Dans la vraie vie : le sirop de menthe et la prise de sang

Un verre de sirop de menthe montre la loi de Beer-Lambert sans aucun appareil. L'étiquette conseille 1 volume de sirop pour 7 volumes d'eau : la boisson contient 8 fois moins de colorant par litre que le sirop pur. Son absorbance, proportionnelle à la concentration, est donc **divisée par 8**, et le vert paraît beaucoup plus clair.

L'absorbance dépend aussi de l'**épaisseur** de solution que la lumière traverse : elle est proportionnelle à cette longueur. Le même sirop dilué paraît plus foncé quand on regarde le verre par le dessus, à travers 10 cm de liquide, que de côté, à travers 6 cm. C'est pour cela qu'au laboratoire les mesures se font toujours dans des cuves de même épaisseur, en général 1 cm.

Ce calcul explique aussi une précaution des laboratoires. Si le sirop dilué a une absorbance de 0,30 dans une cuve de 1 cm, le sirop pur aurait une absorbance de $8 \times 0{,}30 = 2{,}4$ : il laisserait passer moins de 1 % de la lumière, trop peu pour une mesure fiable. Une solution trop concentrée se **dilue** avant d'être mesurée, puis on multiplie le résultat par le facteur de dilution.

C'est exactement ainsi qu'un laboratoire d'analyses médicales mesure la glycémie dans une prise de sang. Le glucose ne se voit pas, alors on lui fait subir une réaction qui fabrique une espèce **colorée**, en quantité proportionnelle au glucose. Le spectrophotomètre mesure l'absorbance, et une droite d'étalonnage tracée avec des solutions de glucose connues donne la concentration.

## Exemple guidé

Une recette demande $0{,}050\ \mathrm{mol}$ d'éthanol liquide ($M = 46\ \mathrm{g/mol}$, masse volumique $0{,}79\ \mathrm{g/mL}$). Quel volume prélever ? Puis une solution colorée a une absorbance de 0,30 ; une solution étalon à $2{,}0 \times 10^{-3}\ \mathrm{mol/L}$ donne 0,40. Quelle est sa concentration ?

1. **La masse** : $m = n \times M = 0{,}050 \times 46 = 2{,}3\ \mathrm{g}$.
2. **Le volume** : $V = \dfrac{m}{\rho} = \dfrac{2{,}3}{0{,}79} \approx 2{,}9\ \mathrm{mL}$, qu'on prélève à la pipette graduée.
3. **La loi de Beer-Lambert** : l'absorbance est proportionnelle à la concentration, $A = k \times c$. L'étalon donne $k = \dfrac{0{,}40}{2{,}0 \times 10^{-3}} = 200\ \mathrm{L/mol}$.
4. **La concentration inconnue** : $c = \dfrac{0{,}30}{200} = 1{,}5 \times 10^{-3}\ \mathrm{mol/L}$.

En pratique, on trace une droite d'étalonnage avec plusieurs solutions, plutôt qu'avec une seule : on repère ainsi une mesure aberrante.

## Retour au problème

<mark>La masse molaire fait le lien entre la balance et le nombre de moles</mark>, comme le poids d'une vis permet de compter un sac de vis. Pour une solution colorée, le spectrophotomètre mesure l'absorbance, et la droite d'étalonnage donne la concentration sans rien peser.

## Les pièges

- $n = m/M$ : la masse en **grammes** si $M$ est en $\mathrm{g \cdot mol^{-1}}$.
- La concentration se calcule avec le volume de la **solution**, pas celui du solvant.
- Couleur perçue = complémentaire de la couleur absorbée.
- Beer-Lambert seulement pour une solution **diluée**.
