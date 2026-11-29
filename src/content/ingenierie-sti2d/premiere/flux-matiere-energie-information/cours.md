---
titre: "Comment représenter ce qui circule dans un produit ?"
court: "Flux de matière, d'énergie et d'information"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : notion de flux et de stock, flux de matière, d'énergie et d'information (MEI), caractérisation d'un flux (nature, débit, sens), chaîne de puissance et chaîne d'information, diagramme de blocs internes SysML (IBD), ports et flux, diagramme de Sankey, bilan des pertes. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**Un flux n'est pas un stock.** Un flux est un débit, ce qui passe par seconde (W, kg/s, bit/s) ; un stock est une quantité accumulée (J, kg, octets). Une batterie stocke des wattheures ; le câble qui la recharge transporte un flux de watts."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/flux-matiere-energie-information-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/flux-matiere-energie-information-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/flux-matiere-energie-information-exercices.pdf
suivant: chaine-de-puissance-conversion-et-stockage
---

## Ce que tu vas comprendre

Dans tout produit technique, trois choses circulent : de la **matière** (eau, air, pièces), de l'**énergie** (électrique, mécanique, thermique) et de l'**information** (commandes, mesures, données). Ce chapitre apprend à identifier ces **flux**, à les distinguer des **stocks**, et à les représenter avec deux outils : le **diagramme de blocs internes** SysML et le **diagramme de Sankey**.

## L'idée : la tuyauterie d'une maison

Une maison est traversée par des tuyaux d'eau (matière), des câbles électriques (énergie) et des fils de réseau (information). Le ballon d'eau chaude et la batterie sont des réservoirs : des stocks. Dessiner un produit avec ses flux, c'est faire le plan de toute cette tuyauterie.

## Les mots du sujet

<div class="encadre">

- **Flux** : quantité qui traverse une frontière par unité de temps (débit massique en kg/s, puissance en W, débit de données en bit/s).
- **Stock** : quantité accumulée à un instant (masse, énergie, données mémorisées).
- **Flux MEI** : flux de **M**atière, d'**É**nergie, d'**I**nformation.
- **Chaîne de puissance** : partie du produit qui traite l'énergie ; **chaîne d'information** : partie qui traite l'information.
- **IBD** (Internal Block Diagram) : diagramme SysML qui montre les blocs d'un système et les flux qui les relient.
- **Diagramme de Sankey** : représentation des flux par des flèches d'épaisseur proportionnelle à leur valeur.

</div>

## 1. Flux et stocks

Le lien entre flux et stock est le même qu'entre puissance et énergie : le stock varie au rythme des flux qui entrent et sortent.

$$
\text{variation du stock} = (\text{flux entrant} - \text{flux sortant}) \times \Delta t
$$

Exemples : un réservoir d'eau (stock en litres) alimenté par un robinet (flux en L/min) ; une batterie (stock en Wh) chargée par un chargeur (flux en W) ; la mémoire d'un enregistreur (stock en octets) remplie par un capteur (flux en octets/s).

## 2. Caractériser un flux

On précise sa **nature** (eau, énergie électrique, signal numérique), son **sens**, sa **grandeur** et son **unité**. Pour l'énergie, on associe souvent deux grandeurs : une grandeur **flux** (intensité, débit, vitesse) et une grandeur **effort** (tension, pression, force), dont le produit donne la puissance.

## 3. Deux chaînes dans un produit

Un produit automatisé se décompose en :

- une **chaîne de puissance** : alimenter, distribuer, convertir, transmettre l'énergie jusqu'à l'action (mouvement, chaleur, lumière) ;
- une **chaîne d'information** : acquérir (capteurs), traiter (microcontrôleur), communiquer (réseau, affichage), et donner les **ordres** à la chaîne de puissance.

La matière d'œuvre est ce que le produit transforme : l'eau dans une machine à café, le colis sur un tapis, la voiture sur un parking automatisé.

## 4. Le diagramme de blocs internes (IBD)

Il représente les **blocs** (constituants) à l'intérieur du système et les **flux** qui les relient par des **ports**. Chaque connecteur porte le nom du flux (énergie électrique, couple, consigne, mesure de vitesse). On voit ainsi l'architecture du produit et le chemin de chaque flux.

## 5. Le diagramme de Sankey

On part de l'énergie entrante, représentée par une flèche large, qui se divise : la partie utile continue, les pertes partent sur le côté. L'**épaisseur** de chaque flèche est **proportionnelle** à la puissance ou à l'énergie. Il montre d'un coup d'œil où sont les pertes et donc où agir. Le rendement se lit directement : largeur de la flèche utile ÷ largeur de la flèche d'entrée.

## Exemple guidé

Un vélo à assistance électrique reçoit 300 W de la batterie. Le contrôleur perd 15 W, le moteur 45 W, la transmission 12 W.

1. **Puissance utile à la roue** : $300 - 15 - 45 - 12 = 228$ W.
2. **Sankey** : flèche de 300, qui laisse partir 15, puis 45, puis 12 ; il reste 228 au bout.
3. **Rendement global** : $\dfrac{228}{300} = 0{,}76$. La plus grosse perte est le moteur : c'est là qu'il faut améliorer.

## Les pièges

- Confondre flux (W, kg/s) et stock (Wh, kg).
- Oublier le flux d'information qui commande la chaîne de puissance.
- Dessiner un Sankey dont les largeurs ne respectent pas la conservation.
