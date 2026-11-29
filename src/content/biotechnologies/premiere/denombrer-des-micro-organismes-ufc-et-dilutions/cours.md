---
titre: "Combien de bactéries dans un gramme de fromage ?"
court: "Dénombrement"
description: "Biotechnologies, première STL : principe du dénombrement, numération directe au microscope en cellule de comptage (hématimètre de Malassez ou Thoma), calcul de la concentration cellulaire, préparation d'une suspension mère par pesée, dilutions décimales en série, choix des dilutions à ensemencer, ensemencement d'un volume exact en surface ou dans la masse, unités formant colonies (UFC), boîtes exploitables, calcul de la concentration, comparaison des méthodes, cellules revivifiables, critère microbiologique et valeur de référence réglementaire. Exercices corrigés. Biotechnologies, première STL."
ordre: 10
publie: 2026-11-28T21:10:00
video:
  youtube: ""
piege: "**On ne divise pas, on multiplie par l'inverse de la dilution.** Si l'on compte 45 colonies sur une boîte ensemencée avec 1 mL de la dilution 10⁻³, il y avait 45 UFC dans 1 mL de cette dilution, donc 45 × 10³ = 4,5 × 10⁴ UFC dans 1 mL de la suspension de départ. Diviser par 10⁻³ revient au même ; diviser par 10³ donnerait un résultat un million de fois trop faible."
pdf:
  cours: /pdf/biotechnologies/premiere/denombrer-des-micro-organismes-ufc-et-dilutions-cours.pdf
  fiche: /pdf/biotechnologies/premiere/denombrer-des-micro-organismes-ufc-et-dilutions-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/denombrer-des-micro-organismes-ufc-et-dilutions-exercices.pdf
suivant: preparer-des-solutions-par-pesee-et-par-dilution
---

## Ce que tu vas comprendre

Pour savoir si un aliment est sûr, si une eau est potable ou si un ferment est assez actif, il faut connaître le **nombre** de micro-organismes qu'il contient. Ce chapitre t'apprend deux méthodes de **dénombrement** : la **numération directe** au microscope, et le dénombrement **après culture** sur gélose, avec ses **dilutions décimales** et son unité, l'**UFC**.

## L'idée : compter les grains de sable

Personne ne compte un tas de sable grain par grain. On en prélève une pincée, on la dilue, on compte les grains d'une petite fraction, puis on remonte au total par le calcul. Le dénombrement microbien suit exactement ce principe : prélever, diluer, compter une petite partie, multiplier.

## Les mots du sujet

<div class="encadre">

- **Suspension mère** : première suspension préparée à partir de l'échantillon (par exemple 10 g d'aliment dans 90 mL de diluant, soit une dilution au 1/10).
- **Dilution décimale** : dilution au 1/10 ; en série, on obtient 10⁻¹, 10⁻², 10⁻³…
- **UFC** (unité formant colonie) : cellule ou groupe de cellules qui donne une colonie ; on compte des colonies, donc des UFC, pas des cellules.
- **Cellules revivifiables** : cellules vivantes capables de se multiplier sur le milieu utilisé.
- **Critère microbiologique** : limite réglementaire du nombre de micro-organismes acceptables dans un produit.

</div>

## 1. La numération directe en cellule de comptage

Une **cellule de comptage** (hématimètre de Malassez ou de Thoma) est une lame épaisse creusée d'une chambre de volume connu, quadrillée. On y dépose la suspension sous une lamelle, et on compte au microscope les cellules dans un certain nombre de carrés.

Pour l'hématimètre de **Malassez**, le quadrillage complet a un volume de 1 mm³ = 1 µL, divisé en 100 rectangles. Si l'on compte $n$ cellules dans $k$ rectangles :

$$
\text{concentration} = \frac{n}{k \times 0{,}01\ \mu\text{L}}
$$

et on multiplie par le facteur de dilution si la suspension a été diluée avant le comptage.

Avantages : méthode rapide, sans incubation. Limites : elle compte les cellules **mortes comme vivantes** (sauf avec un colorant vital comme le bleu de méthylène, qui colore les cellules mortes) ; elle convient aux cellules assez grosses et assez nombreuses, comme les **levures** et les **micro-algues**, beaucoup moins aux petites bactéries.

## 2. Le dénombrement après culture en milieu solide

**Étape 1 : la suspension mère.** On pèse exactement une masse d'échantillon (10 g) et on la mélange avec 90 mL de diluant stérile : la suspension mère est au 1/10, soit 10⁻¹ g d'échantillon par mL.

**Étape 2 : les dilutions en série.** Dans des tubes contenant 9 mL de diluant stérile, on transfère 1 mL de la dilution précédente, avec une nouvelle pipette stérile à chaque fois, et on homogénéise. On obtient 10⁻², 10⁻³, 10⁻⁴…

**Étape 3 : le choix des dilutions à ensemencer.** On estime l'ordre de grandeur attendu, et on choisit deux ou trois dilutions qui devraient donner entre 15 et 300 colonies par boîte.

**Étape 4 : l'ensemencement d'un volume exact.**
- **dans la masse** : 1 mL de la dilution dans une boîte vide, puis la gélose fondue ;
- **en surface** : 0,1 mL étalé au râteau.

**Étape 5 : le comptage.** Après incubation, on retient les boîtes **exploitables**, qui contiennent en général **entre 15 et 300 colonies** : en dessous, le résultat est trop imprécis ; au-dessus, les colonies se touchent et se confondent.

**Étape 6 : le calcul.**

$$
N = \frac{\text{nombre de colonies}}{V_{\text{ensemencé}} \times d}
$$

où $d$ est la dilution (par exemple 10⁻³) et $V$ le volume ensemencé en mL. Le résultat est en **UFC par mL** de suspension mère, ou par gramme d'échantillon si l'on tient compte de la suspension mère.

## 3. Interpréter le résultat

On compare le résultat au **critère microbiologique** fixé par la réglementation ou par le cahier des charges. Par exemple, une limite de 10⁵ UFC/g pour la flore totale d'un produit : un résultat de 3,2 × 10⁴ UFC/g est **satisfaisant** ; un résultat de 6 × 10⁵ UFC/g ne l'est pas. Pour un yaourt, on cherche au contraire à vérifier qu'il contient **au moins** un nombre minimal de bactéries lactiques vivantes.

Le dénombrement sur gélose ne compte que les **cellules revivifiables** sur le milieu choisi, dans les conditions choisies. Deux cellules collées donnent une seule colonie, d'où l'unité UFC plutôt que « cellules ».

## 4. Comparer les deux méthodes

| | Numération directe | Après culture |
|---|---|---|
| Durée | quelques minutes | 1 à 3 jours |
| Ce qui est compté | toutes les cellules visibles | les UFC revivifiables |
| Matériel | cellule de comptage, microscope | milieux, boîtes, étuve |
| Adapté à | levures, micro-algues, suspensions riches | tous les micro-organismes cultivables |

Pour une même suspension de levures, la numération directe donne souvent un nombre **plus élevé**, car elle compte aussi les cellules mortes.

Les méthodes de dénombrement utilisées en contrôle sont souvent des **méthodes normalisées**, décrites précisément par une norme, pour que tous les laboratoires obtiennent des résultats comparables.

## Exemple guidé

On prépare une suspension mère de 10 g de fromage dans 90 mL de diluant (10⁻¹), puis les dilutions 10⁻² à 10⁻⁵. On ensemence 1 mL dans la masse. Résultats : 10⁻⁴ → 156 colonies ; 10⁻⁵ → 14 colonies.

1. **Boîte exploitable** : 10⁻⁴ (156 colonies) ; la boîte 10⁻⁵ a moins de 15 colonies.
2. **Calcul** : $N = 156 / (1 \times 10^{-4}) = 1{,}56 \times 10^6$, soit environ $1{,}6 \times 10^6$ UFC par gramme de fromage. Les dilutions sont ici exprimées par rapport à l'échantillon : la dilution 10⁻⁴ comprend la suspension mère (10⁻¹) suivie de trois dilutions au 1/10.
3. **Cohérence** : la boîte 10⁻⁵ devrait contenir environ 16 colonies ; on en compte 14, c'est cohérent.

## Les pièges

- Diviser par 10³ au lieu de multiplier par 10³.
- Oublier le volume ensemencé (0,1 mL en surface).
- Compter une boîte de 500 colonies qui se touchent.
