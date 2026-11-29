---
titre: "Extraire de l'ADN pur"
court: "Extraction de l'ADN"
description: "Biochimie-biologie-biotechnologies, terminale STL : étapes d'une extraction d'ADN en lien avec les structures cellulaires, lyse cellulaire, déprotéinisation, solubilité différentielle, précipitation à l'éthanol, nucléases et rôle de l'EDTA, ADN exogène, points critiques et bonnes pratiques en biologie moléculaire, procédures domestiques, de laboratoire ou en kit, quantification par absorbance à 260 nm, contrôle de pureté par les rapports A260/A280 et A260/A230. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 35
publie: 2026-11-28T21:35:00
video:
  youtube: ""
piege: "**Un rapport A260/A280 de 1,8 ne prouve pas que l'ADN est intact.** Il indique seulement qu'il y a peu de protéines. Un ADN coupé en petits morceaux par des nucléases, ou par un vortex trop énergique, donne le même rapport. Pour vérifier l'intégrité, il faut une électrophorèse : un ADN intact forme une bande nette de haut poids moléculaire, un ADN dégradé une traînée."
pdf:
  cours: /pdf/biotechnologies/terminale/extraire-et-controler-la-purete-de-l-adn-cours.pdf
  fiche: /pdf/biotechnologies/terminale/extraire-et-controler-la-purete-de-l-adn-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/extraire-et-controler-la-purete-de-l-adn-exercices.pdf
suivant: amplifier-un-fragment-d-adn-par-pcr
---

## Ce que tu vas comprendre

Avant toute PCR, tout clonage ou tout séquençage, il faut obtenir de l'ADN débarrassé du reste de la cellule. Ce chapitre explique le rôle de chaque étape d'une extraction, en lien avec ce que tu sais de la structure des cellules et de l'ADN, les précautions propres à la biologie moléculaire, et comment on contrôle la **quantité** et la **pureté** de l'ADN obtenu.

## L'idée : récupérer un collier dans une boîte fermée

L'ADN est un long collier rangé dans un coffre (le noyau) au fond d'une boîte (la cellule), entouré de bric-à-brac (protéines, lipides, ARN). Il faut ouvrir la boîte et le coffre, jeter le bric-à-brac, puis récupérer le collier sans le casser, en se méfiant des voleurs qui coupent les colliers (les nucléases).

## Les mots du sujet

<div class="encadre">

- **Lyse cellulaire** : rupture des enveloppes de la cellule (paroi, membrane plasmique, enveloppe nucléaire).
- **Déprotéinisation** : élimination des protéines, en particulier des histones liées à l'ADN.
- **Solubilité différentielle** : séparation des molécules selon leur solubilité dans différents solvants.
- **Nucléases** : enzymes qui dégradent les acides nucléiques (DNases pour l'ADN, RNases pour l'ARN).
- **ADN exogène** : ADN étranger à l'échantillon (de la peau du manipulateur, d'un autre échantillon), source de contamination.
- **Pureté** : absence de contaminants (protéines, ARN, sels, solvants).

</div>

## 1. Les étapes d'une extraction

| Étape | Moyen | Structure visée |
|---|---|---|
| Lyse | broyage mécanique, **lysozyme** (bactéries), **détergent** (SDS) | paroi, membranes lipidiques |
| Déprotéinisation | **protéinase K**, ou forte concentration de sel qui précipite les protéines, ou phénol-chloroforme | histones et autres protéines |
| Élimination de l'ARN (facultative) | RNase | ARN |
| Élimination des débris | centrifugation | ADN dans le **surnageant** |
| Précipitation | **sel** puis **éthanol** (ou isopropanol) froid | l'ADN devient insoluble |
| Lavage | éthanol à 70 % | élimine le sel |
| Remise en solution | tampon TE ou eau | ADN prêt à l'emploi |

### Le lien avec la structure

- Le détergent dissout les **membranes**, formées de lipides, comme le liquide vaisselle dissout les graisses.
- Les bactéries à Gram positif ont un peptidoglycane épais : il faut ajouter du **lysozyme**. Les cellules végétales ont une paroi de cellulose : il faut un **broyage** énergique.
- L'ADN est **soluble dans l'eau** (phosphates chargés) mais **insoluble dans l'éthanol** une fois ses charges neutralisées par les ions du sel : il précipite en filaments blancs. C'est la solubilité différentielle.

### Domestique, laboratoire ou kit

On peut extraire l'ADN d'un fruit avec du sel, du liquide vaisselle et de l'alcool à 90 % : on obtient des filaments visibles, mais un ADN impur et dégradé. Les réactifs de laboratoire donnent un ADN plus pur. Les **kits** commerciaux utilisent souvent une colonne de silice qui fixe l'ADN en présence de sel puis le libère dans l'eau : rapides et reproductibles, ils donnent un ADN très pur, en plus petite quantité.

## 2. Les points critiques

- **Nucléases** : elles sont partout (cellules lysées, peau, poussière). On les freine en travaillant **au froid**, en ajoutant de l'**EDTA**, qui capte les ions Mg²⁺ dont les DNases ont besoin, et en utilisant du matériel et de l'eau exempts de nucléases.
- **ADN exogène** : porter des gants, changer de cône, utiliser des tubes stériles, sinon l'ADN du manipulateur contamine l'échantillon et fausse une PCR.
- **Cassure mécanique** : ne pas vortexer violemment, pipeter doucement avec des cônes à large ouverture ; les longues molécules d'ADN se cassent facilement.
- **Sécurité** : certains solvants (phénol, chloroforme) sont toxiques, on les manipule sous hotte.

## 3. Quantifier et contrôler la pureté

### La quantité

L'ADN absorbe à **260 nm**. Pour un ADN double brin, une absorbance de 1 (cuve de 1 cm) correspond à une concentration d'environ **50 µg·mL⁻¹**.

$$
C_{\text{ADN}} \ (\text{µg·mL}^{-1}) = A_{260} \times 50 \times F
$$

avec $F$ le facteur de dilution de la solution mesurée.

### La pureté

| Rapport | Valeur pour un ADN pur | Si la valeur est trop basse | Si elle est trop haute |
|---|---|---|---|
| A260/A280 | environ **1,8** | contamination par des **protéines** (qui absorbent à 280 nm) | contamination par de l'**ARN** (rapport proche de 2) |
| A260/A230 | supérieur à 2 | contamination par des sels, des solvants, des sucres | — |

### L'intégrité

Une électrophorèse en gel d'agarose complète la mesure : bande nette de haut poids moléculaire pour un ADN intact, traînée pour un ADN dégradé, bandes basses pour de l'ARN.

## Exemple guidé

Une solution d'ADN diluée au 1/20 donne A260 = 0,250 et A280 = 0,135.

1. **Concentration** : $0{,}250 \times 50 \times 20 = 250$ µg·mL⁻¹.
2. **Pureté** : $0{,}250 / 0{,}135 = 1{,}85$ : ADN pur en protéines.
3. **À vérifier** : l'intégrité par électrophorèse.

## Les pièges

- Croire qu'un bon rapport A260/A280 garantit un ADN intact.
- Oublier le facteur de dilution.
- Jeter le surnageant, qui contient l'ADN, après la centrifugation des débris.
