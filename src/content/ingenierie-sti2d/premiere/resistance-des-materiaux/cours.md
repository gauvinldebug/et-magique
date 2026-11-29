---
titre: "Comment savoir si une pièce va se déformer ou casser ?"
court: "Résistance des matériaux"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : résistance à la rupture et à la déformation, hypothèses du modèle poutre, sollicitations simples (traction, compression, flexion simple), contrainte normale σ = N/S, allongement relatif, loi de Hooke σ = E·ε, module d'Young, limite élastique, coefficient de sécurité, essai de traction, contraintes et déformations en flexion, simulation par éléments finis et lecture d'une carte de contraintes. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 13
publie: 2026-11-28T18:13:00
video:
  youtube: ""
piege: "**Une pièce peut résister sans casser et pourtant être inutilisable.** Le critère de rupture n'est pas le seul : une étagère qui fléchit de 3 cm ou une pièce qui garde une déformation permanente a échoué. On vérifie la contrainte par rapport à la limite élastique, et la déformation par rapport à ce que permet le cahier des charges."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/resistance-des-materiaux-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/resistance-des-materiaux-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/resistance-des-materiaux-exercices.pdf
suivant: comportement-energetique-et-rendement
---

## Ce que tu vas comprendre

Un câble d'ascenseur, une poutre de plancher, un cadre de vélo : chacun doit **résister** sans casser ni trop se déformer, tout en restant léger et économe en matière. La **résistance des matériaux** (RDM) donne les outils pour le vérifier. Ce chapitre présente les **sollicitations simples**, la notion de **contrainte**, la **loi de Hooke** et la façon de lire une **simulation par éléments finis**.

## L'idée : l'élastique

Tire doucement sur un élastique : il s'allonge et reprend sa forme quand tu lâches. C'est le domaine **élastique**. Tire très fort : il reste détendu, déformé pour toujours, puis il casse. Un acier se comporte de la même façon, avec des allongements minuscules et des efforts énormes.

## Les mots du sujet

<div class="encadre">

- **Sollicitation** : manière dont une pièce est chargée : **traction** (on l'étire), **compression** (on l'écrase), **flexion** (on la courbe).
- **Contrainte normale** $\sigma$ : effort intérieur par unité de surface, en pascals (Pa) ou en mégapascals (1 MPa = 1 N/mm²).
- **Allongement relatif** $\varepsilon = \dfrac{\Delta L}{L_0}$ : sans unité.
- **Module d'Young** $E$ : rigidité du matériau (environ 210 000 MPa pour l'acier, 70 000 MPa pour l'aluminium).
- **Limite élastique** $R_e$ : contrainte au-delà de laquelle la déformation devient permanente.

</div>

## 1. Le modèle poutre

Pour calculer simplement, on assimile la pièce à une **poutre** : un solide long par rapport à sa section, de matériau homogène, chargé sans choc, avec des déformations petites. Ce modèle convient aux barres, tiges, profilés, arbres. Pour les formes complexes, on passe à la simulation.

## 2. La contrainte en traction et en compression

Une barre de section $S$ tirée par un effort $N$ subit une contrainte :

$$
\sigma = \frac{N}{S}
$$

Avec $N$ en newtons et $S$ en mm², on obtient directement des MPa. La même formule sert en compression (attention alors au flambement si la pièce est élancée).

## 3. Loi de Hooke et essai de traction

Dans le domaine élastique, contrainte et allongement relatif sont proportionnels :

$$
\sigma = E\,\varepsilon
$$

L'**essai de traction** tire une éprouvette jusqu'à la rupture et trace la courbe contrainte-déformation :

1. une **droite** (zone élastique), dont la pente est $E$ ;
2. la **limite élastique** $R_e$ ;
3. une zone **plastique** où la pièce se déforme durablement ;
4. la **résistance à la rupture** $R_m$, contrainte maximale atteinte.

Ordres de grandeur : acier de construction $R_e \approx 235$ à 355 MPa ; alliage d'aluminium courant $R_e \approx 150$ à 250 MPa.

## 4. Le coefficient de sécurité

On ne dimensionne jamais à la limite : on impose une **contrainte admissible** plus faible.

$$
\sigma_{\max} \le \frac{R_e}{s}
$$

Le coefficient de sécurité $s$ (souvent 1,5 à 5) couvre les incertitudes sur les charges, le matériau, la fabrication et les conséquences d'une rupture : il est plus grand pour un ascenseur que pour une étagère.

## 5. La flexion simple

Une poutre posée sur deux appuis et chargée au milieu se **courbe**. Les fibres du dessus sont **comprimées**, celles du dessous **tendues**, et une ligne au milieu, la **fibre neutre**, ne change pas de longueur. Les contraintes les plus fortes sont donc sur les faces extérieures.

Conséquence pratique : pour résister à la flexion, on éloigne la matière de la fibre neutre. C'est pourquoi on utilise des profilés en **I** ou en **H** et des **tubes** : ils sont bien plus rigides qu'une barre pleine de même masse. On vérifie aussi la **flèche**, le déplacement maximal de la poutre.

## 6. La simulation par éléments finis

Le logiciel découpe la pièce en milliers de petits éléments (le **maillage**), applique les liaisons et les charges, puis calcule contraintes et déplacements en chaque point. Il affiche une **carte de couleurs** : en général, le rouge marque les contraintes les plus fortes.

Pour exploiter le résultat :

- vérifier que le matériau, les fixations et les charges correspondent au cas réel ;
- lire la **contrainte maximale** et la comparer à $R_e / s$ ;
- lire le **déplacement maximal** et le comparer au cahier des charges ;
- repérer les **concentrations de contraintes** (angles vifs, trous) et modifier la forme (congé, renfort) si besoin ;
- comparer plusieurs scénarios (matériau, épaisseur, nervures) pour choisir.

## Exemple guidé

Une tige d'acier de diamètre 10 mm et de longueur 1 m supporte une charge de 6 000 N en traction. $E = 210\,000$ MPa, $R_e = 235$ MPa, coefficient de sécurité imposé $s = 2$.

1. **Section** : $S = \pi \times 5^2 \approx 78{,}5$ mm².
2. **Contrainte** : $\sigma = \dfrac{6\,000}{78{,}5} \approx 76$ MPa.
3. **Vérification** : $\dfrac{R_e}{s} = 117{,}5$ MPa et $76 < 117{,}5$ : la tige convient.
4. **Allongement** : $\varepsilon = \dfrac{76}{210\,000} \approx 3{,}6 \times 10^{-4}$, donc $\Delta L \approx 0{,}36$ mm sur 1 m.

## Les pièges

- Prendre le diamètre pour le rayon dans le calcul de la section.
- Mélanger les unités : N et mm² donnent des MPa, N et m² donnent des Pa.
- Comparer la contrainte à $R_m$ au lieu de $R_e$.
- Croire une carte de couleurs sans vérifier les conditions aux limites du modèle.
