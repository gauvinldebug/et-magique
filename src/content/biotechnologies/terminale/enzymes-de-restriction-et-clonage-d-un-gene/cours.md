---
titre: "Couper et coller l'ADN"
court: "Restriction et clonage"
description: "Biochimie-biologie-biotechnologies, terminale STL : endonucléases de restriction, site de restriction palindromique, bouts collants et bouts francs, choix d'une enzyme, prévision du nombre et de la taille des fragments, restriction in silico, vecteur de clonage plasmidique, origine de réplication, promoteur, site de clonage multiple, marqueur de sélection, gène rapporteur, digestion, ligation, cellule compétente, transformation, sélection, cellule-usine et production de protéines recombinantes. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 37
publie: 2026-11-28T21:37:00
video:
  youtube: ""
piege: "**Un plasmide circulaire coupé en k sites donne k fragments, un ADN linéaire en donne k + 1.** Couper une fois un cercle l'ouvre en un seul morceau linéaire ; couper une fois un fil le sépare en deux. Oublier si l'ADN est circulaire ou linéaire fausse toutes les prévisions de taille et de nombre de bandes."
pdf:
  cours: /pdf/biotechnologies/terminale/enzymes-de-restriction-et-clonage-d-un-gene-cours.pdf
  fiche: /pdf/biotechnologies/terminale/enzymes-de-restriction-et-clonage-d-un-gene-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/enzymes-de-restriction-et-clonage-d-un-gene-exercices.pdf
suivant: enjeux-des-technologies-de-l-adn-bioethique-et-vulgarisation
---

## Ce que tu vas comprendre

En 1982, la première insuline humaine produite par des bactéries a été mise sur le marché. Pour y arriver, il a fallu couper le gène humain, le coller dans un ADN bactérien et le faire entrer dans des bactéries. Ce chapitre présente les outils de ce « couper-coller » : les **enzymes de restriction**, les **vecteurs de clonage**, et les étapes d'un **clonage**.

## L'idée : les ciseaux et la colle

Les enzymes de restriction sont des ciseaux qui ne coupent qu'à un mot précis du texte de l'ADN. Si tu coupes deux textes au même mot avec les mêmes ciseaux, leurs bords s'emboîtent comme des pièces de puzzle. La ligase est la colle qui les fixe. Le plasmide est la petite valise qui transporte le gène dans la bactérie.

## Les mots du sujet

<div class="encadre">

- **Endonucléase de restriction** : enzyme bactérienne qui coupe l'ADN double brin à une séquence précise, le **site de restriction**.
- **Palindrome** : séquence qui se lit de la même façon sur les deux brins dans le sens 5'→3' (GAATTC sur un brin, GAATTC sur l'autre).
- **Bouts collants** (cohésifs) : extrémités simple brin laissées par une coupure décalée, capables de s'apparier.
- **Bouts francs** : extrémités sans partie simple brin, coupure au même niveau sur les deux brins.
- **Vecteur de clonage** : molécule d'ADN (souvent un plasmide) qui transporte un fragment d'ADN dans une cellule et s'y réplique.
- **Ligation** : liaison covalente de deux fragments par l'**ADN ligase**.
- **Transformation** : entrée d'un ADN étranger dans une bactérie.

</div>

## 1. Les enzymes de restriction

Les bactéries s'en servent pour couper l'ADN des virus qui les infectent. Chaque enzyme reconnaît un site de 4 à 8 paires de bases, souvent palindromique.

| Enzyme | Site (5'→3') et coupure | Extrémités |
|---|---|---|
| EcoRI | G^AATTC | bouts collants (AATT dépasse) |
| BamHI | G^GATCC | bouts collants (GATC) |
| HindIII | A^AGCTT | bouts collants (AGCT) |
| SmaI | CCC^GGG | bouts francs |

Deux fragments coupés par la **même enzyme à bouts collants** ont des extrémités complémentaires : ils s'apparient facilement, ce qui facilite la ligation.

### Prévoir les fragments

1. Repérer les sites dans la séquence (à la main ou avec un logiciel de restriction **in silico**).
2. Compter les fragments : $k$ sites donnent $k + 1$ fragments sur un ADN **linéaire**, $k$ fragments sur un ADN **circulaire**.
3. Calculer leurs tailles par différence entre les positions des coupures.

Statistiquement, un site de 6 paires de bases apparaît en moyenne une fois toutes les $4^6 = 4\,096$ paires de bases.

## 2. Le vecteur de clonage

Un plasmide de clonage est construit pour être pratique. Il contient :

| Élément | Rôle |
|---|---|
| **Origine de réplication** (ori) | permet au plasmide de se répliquer dans la bactérie |
| **Marqueur de sélection** (gène de résistance à l'ampicilline) | ne laisser pousser que les bactéries qui ont reçu le plasmide |
| **Site de clonage multiple** | courte région contenant de nombreux sites de restriction uniques, où l'on insère le gène |
| **Promoteur** | permet de faire exprimer le gène inséré (vecteur d'expression) |
| **Gène rapporteur** (lacZ, GFP) | produit un signal visible qui indique si l'insertion a réussi |

On choisit une enzyme qui coupe le vecteur **une seule fois**, dans le site de clonage multiple, et qui ne coupe pas à l'intérieur du gène à insérer. Les banques de données d'ADN (séquences du gène et du vecteur) et les logiciels permettent ce choix.

## 3. Les étapes d'un clonage

1. **Digestion** du vecteur et du fragment contenant le gène par la même enzyme (ou le même couple d'enzymes).
2. **Ligation** : on mélange vecteur ouvert et gène ; leurs bouts collants s'apparient et l'**ADN ligase** reforme les liaisons phosphodiester. On obtient un **plasmide recombinant**.
3. **Transformation** : on met le plasmide au contact de **bactéries compétentes** (rendues perméables par du chlorure de calcium puis un choc thermique, ou par un choc électrique). Seule une petite partie des bactéries fait entrer un plasmide.
4. **Sélection** : on étale sur une gélose contenant de l'**ampicilline**. Seules les bactéries qui ont reçu un plasmide, porteur du gène de résistance, forment des colonies.
5. **Criblage** : parmi elles, on repère celles dont le plasmide contient bien le gène. Avec le gène rapporteur lacZ et le substrat X-gal, les colonies dont le plasmide est vide sont **bleues** (lacZ intact) ; celles dont le plasmide contient l'insert sont **blanches** (lacZ interrompu par l'insert).

## 4. La cellule-usine

Une bactérie (ou une levure) contenant un vecteur d'expression produit la protéine codée par le gène inséré. Cultivée en bioréacteur, elle devient une **cellule-usine** :

- **insuline** humaine pour les diabétiques, autrefois extraite de pancréas de porc ;
- hormone de croissance, facteurs de coagulation, vaccins (antigène de l'hépatite B produit par des levures) ;
- enzymes industrielles (lessives, agroalimentaire).

## Exemple guidé

Un plasmide circulaire de 5 000 pb possède deux sites EcoRI, aux positions 1 000 et 3 500.

1. **Nombre de fragments** : ADN circulaire, 2 sites : **2 fragments**.
2. **Tailles** : 3 500 − 1 000 = 2 500 pb ; et 5 000 − 2 500 = 2 500 pb.
3. **Électrophorèse** : une seule bande à 2 500 pb, car les deux fragments ont la même taille.

## Les pièges

- Oublier si l'ADN est linéaire ou circulaire.
- Croire que toutes les colonies sur ampicilline contiennent l'insert : elles contiennent un plasmide, pas forcément recombinant.
- Choisir une enzyme qui coupe aussi dans le gène à cloner.
