---
titre: "Préparer une solution exacte, ça se calcule"
court: "Préparer des solutions"
description: "Biotechnologies, première STL : grandeurs d'entrée et de sortie d'une procédure de préparation, masse exacte, concentration en masse, concentration en quantité de matière, préparation par pesée (calcul de la masse, pesée, dissolution, ajustage en fiole jaugée), préparation par dilution, concentration initiale et finale, facteur de dilution, conservation de la matière, choix du matériel de précision, gestuelle, points critiques, exactitude. Exercices corrigés. Biotechnologies, première STL."
ordre: 11
publie: 2026-11-28T21:11:00
video:
  youtube: ""
piege: "**On ne verse pas le soluté dans un volume d'eau égal au volume final.** Pour préparer 100 mL de solution, on dissout le soluté dans un peu d'eau, dans la fiole jaugée, puis on complète jusqu'au trait de jauge. Ajouter le soluté à 100 mL d'eau donnerait un volume supérieur à 100 mL et une concentration plus faible que prévu."
pdf:
  cours: /pdf/biotechnologies/premiere/preparer-des-solutions-par-pesee-et-par-dilution-cours.pdf
  fiche: /pdf/biotechnologies/premiere/preparer-des-solutions-par-pesee-et-par-dilution-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/preparer-des-solutions-par-pesee-et-par-dilution-exercices.pdf
suivant: detecter-et-caracteriser-les-biomolecules
---

## Ce que tu vas comprendre

Presque toutes les manipulations de biotechnologies commencent par la préparation d'une solution : un réactif, un tampon, une gamme d'étalonnage. Si la concentration est fausse, tous les résultats qui suivent le seront aussi. Ce chapitre t'apprend à préparer une solution **par pesée** et **par dilution**, à poser les calculs, à choisir le bon matériel et à repérer les **points critiques**.

## L'idée : le sirop

Pour faire un sirop, on peut verser du sucre dans l'eau (pesée), ou partir d'un sirop concentré et le rallonger d'eau (dilution). Dans les deux cas, ce qui compte, c'est la quantité de sucre et le volume final. Quand on dilue, la quantité de sucre ne change pas : on la répartit dans plus d'eau.

## Les mots du sujet

<div class="encadre">

- **Soluté** : espèce dissoute. **Solvant** : liquide qui dissout (souvent l'eau).
- **Concentration en masse** : $\rho = \dfrac{m}{V}$, en g/L.
- **Concentration en quantité de matière** : $C = \dfrac{n}{V}$, en mol/L, avec $n = \dfrac{m}{M}$.
- **Solution mère** : solution concentrée de départ. **Solution fille** : solution diluée obtenue.
- **Facteur de dilution** : $F = \dfrac{C_{\text{mère}}}{C_{\text{fille}}} = \dfrac{V_{\text{fille}}}{V_{\text{mère}}}$.
- **Grandeurs d'entrée** : celles que l'on choisit ou mesure (masse, volumes). **Grandeur de sortie** : la concentration obtenue.

</div>

## 1. Préparer par pesée

**Calcul.** Pour préparer un volume $V$ de solution à la concentration en masse $\rho$ :

$$
m = \rho \times V
$$

Si la concentration est donnée en mol/L : $m = C \times V \times M$.

**Procédure.**

1. Calculer la masse à peser.
2. Peser la masse **exacte** dans une capsule sur une balance de précision, tarée au préalable.
3. Transférer le solide dans une **fiole jaugée** à l'aide d'un entonnoir, en rinçant la capsule et l'entonnoir à l'eau distillée pour ne rien perdre.
4. Remplir la fiole aux trois quarts, boucher et agiter jusqu'à dissolution complète.
5. **Compléter jusqu'au trait de jauge** : le bas du ménisque doit être tangent au trait, l'œil à sa hauteur.
6. Boucher et homogénéiser en retournant plusieurs fois la fiole.

On parle de **masse exacte** quand on connaît précisément la masse réellement pesée, même si elle diffère un peu de la masse calculée : on recalcule alors la concentration réelle avec la masse pesée.

## 2. Préparer par dilution

**Principe : conservation de la matière.** La quantité de soluté prélevée dans la solution mère se retrouve entièrement dans la solution fille :

$$
C_{\text{mère}} \times V_{\text{mère}} = C_{\text{fille}} \times V_{\text{fille}}
$$

(la même relation vaut avec les concentrations en masse).

**Calcul.** Pour préparer $V_{\text{fille}}$ de concentration $C_{\text{fille}}$ :

$$
V_{\text{mère}} = \frac{C_{\text{fille}} \times V_{\text{fille}}}{C_{\text{mère}}} = \frac{V_{\text{fille}}}{F}
$$

**Procédure.**

1. Verser un peu de solution mère dans un bécher propre (on ne pipette jamais directement dans le flacon de stock).
2. Prélever $V_{\text{mère}}$ avec une **pipette jaugée** (ou une micropipette), après l'avoir rincée avec la solution mère.
3. Verser dans une **fiole jaugée** de volume $V_{\text{fille}}$.
4. Compléter au trait de jauge avec de l'eau distillée, puis homogénéiser.

Une solution colorée permet de visualiser le principe : la couleur pâlit, mais tout le colorant prélevé se retrouve dans la fiole.

## 3. Choisir le matériel

- Pour la **masse** : balance de précision, dont la résolution est adaptée à la masse (au mg pour quelques dizaines de mg).
- Pour le **volume prélevé** : pipette jaugée ou micropipette réglée, jamais une éprouvette si la précision compte.
- Pour le **volume final** : fiole jaugée.

Une dilution au 1/100 se fait de préférence en **deux dilutions successives** au 1/10 : prélever 0,1 mL est moins exact que prélever 1 mL.

## 4. Les points critiques

- **Pesée** : balance non tarée, perte de solide lors du transfert, produit humide.
- **Prélèvement** : bulle d'air dans la pipette, pipette non rincée avec la solution mère, goutte soufflée dans une pipette « ex ».
- **Ajustage** : dépassement du trait de jauge (il faut tout recommencer), lecture du ménisque en biais.
- **Homogénéisation** oubliée.

## Exemple guidé

On veut 100,0 mL d'une solution de glucose à 5,00 g/L, puis 50,0 mL d'une solution à 0,500 g/L à partir de la première.

1. **Pesée** : $m = 5{,}00 \times 0{,}1000 = 0{,}500$ g de glucose, dissous dans une fiole de 100,0 mL.
2. **Facteur de dilution** : $F = 5{,}00 / 0{,}500 = 10$.
3. **Volume de mère** : $V_{\text{mère}} = 50{,}0 / 10 = 5{,}00$ mL, prélevés à la pipette jaugée et placés dans une fiole de 50,0 mL.
4. **Si la pesée réelle est 0,512 g** : la concentration réelle est 5,12 g/L, et la solution fille 0,512 g/L.

## Les pièges

- Dissoudre le soluté dans le volume final d'eau.
- Pipeter directement dans le flacon de stock, au risque de le contaminer.
- Confondre facteur de dilution (10) et dilution (1/10 ou 10⁻¹).
