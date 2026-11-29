---
titre: "Géométrie : figures, solides, Pythagore et Thalès"
court: "Géométrie et solides"
description: "Mathématiques seconde bac pro, géométrie : solides usuels (cube, pavé droit, pyramide, cylindre, cône, boule), figures planes (triangle, quadrilatère, cercle), périmètre du cercle, aires du triangle, du carré, du rectangle, du disque, volumes du cube, du pavé et du cylindre, somme des angles d'un triangle, théorème de Pythagore et réciproque, théorème de Thalès dans le triangle, agrandissement et réduction. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Quand on agrandit une figure, les aires et les volumes n'augmentent pas comme les longueurs.** Si les longueurs sont multipliées par 2, les aires sont multipliées par $2^2 = 4$ et les volumes par $2^3 = 8$. Doubler les dimensions d'une cuve, c'est multiplier sa contenance par 8."
pdf:
  cours: /pdf/maths-pro/seconde/geometrie-plane-et-solides-cours.pdf
  fiche: /pdf/maths-pro/seconde/geometrie-plane-et-solides-fiche.pdf
  exercices: /pdf/maths-pro/seconde/geometrie-plane-et-solides-exercices.pdf
suivant: algorithmique-et-programmation
---

## Ce que tu vas comprendre

Calculer la longueur d'un chevron, la surface d'un mur à peindre, le volume d'une cuve, vérifier qu'un angle est droit : la géométrie sert tous les jours en atelier et sur chantier. Ce chapitre rassemble les **figures** et **solides** usuels, les formules d'**aires** et de **volumes**, les théorèmes de **Pythagore** et de **Thalès**, et les effets d'un **agrandissement**.

## L'idée : des outils de chantier dans la tête

Le maçon qui trace un angle droit avec une corde à 3, 4 et 5 nœuds utilise Pythagore. Le menuisier qui reporte une hauteur avec des triangles semblables utilise Thalès. Ces théorèmes ne sont pas des abstractions : ce sont des **outils de mesure** quand on ne peut pas mesurer directement.

## Les mots du sujet

<div class="encadre">

- **Périmètre** : longueur du contour d'une figure (en m, cm…).
- **Aire** : mesure de la surface (en m², cm²…).
- **Volume** : mesure de l'espace occupé par un solide (en m³, cm³… ; 1 dm³ = 1 L).
- **Hypoténuse** : côté opposé à l'angle droit dans un triangle rectangle, c'est le plus long.
- **Solide usuel** : cube, pavé droit, pyramide, cylindre, cône, boule.
- **Agrandissement** ou **réduction** de rapport $k$ : toutes les longueurs sont multipliées par $k$ ($k > 1$ pour un agrandissement, $0 < k < 1$ pour une réduction).

</div>

## 1. Figures planes : périmètres et aires

| Figure | Périmètre | Aire |
|---|---|---|
| Carré de côté $c$ | $4c$ | $c^2$ |
| Rectangle $L \times \ell$ | $2(L + \ell)$ | $L \times \ell$ |
| Triangle de base $b$ et hauteur $h$ | somme des côtés | $\dfrac{b \times h}{2}$ |
| Cercle, disque de rayon $R$ | $2\pi R$ | $\pi R^2$ |

Dans un triangle, la **somme des angles** vaut toujours 180°.

Pour une figure composée (un mur avec une fenêtre, une pièce en L), on la **découpe** en figures simples, on additionne ou on soustrait les aires.

## 2. Solides : reconnaître et calculer

| Solide | Description | Volume |
|---|---|---|
| **Cube** d'arête $a$ | 6 faces carrées | $a^3$ |
| **Pavé droit** | 6 faces rectangulaires | $L \times \ell \times h$ |
| **Cylindre** de rayon $R$, hauteur $h$ | deux disques reliés | $\pi R^2 h$ |
| **Pyramide** | base polygonale, sommet | $\dfrac{\text{aire de la base} \times h}{3}$ (fournie) |
| **Cône** | base disque, sommet | $\dfrac{\pi R^2 h}{3}$ (fournie) |
| **Boule** de rayon $R$ | | $\dfrac{4}{3}\pi R^3$ (fournie) |

Beaucoup d'objets sont des **assemblages** : un silo est un cylindre surmonté d'un cône, une bouteille de gaz un cylindre et deux demi-boules. On calcule chaque partie séparément.

**Conversions** : $1\ \text{m}^3 = 1\,000\ \text{dm}^3 = 1\,000\ \text{L}$ ; $1\ \text{m}^2 = 10\,000\ \text{cm}^2$.

## 3. Le théorème de Pythagore

**Théorème** : si un triangle $ABC$ est rectangle en $A$, alors

$$BC^2 = AB^2 + AC^2$$

(le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés).

On l'utilise pour **calculer une longueur** : une échelle posée à 1,20 m d'un mur et qui atteint 3,50 m de hauteur mesure $\sqrt{1{,}2^2 + 3{,}5^2} = \sqrt{13{,}69} = 3{,}7$ m.

**Réciproque** : si dans un triangle $BC^2 = AB^2 + AC^2$, où $BC$ est le plus grand côté, alors le triangle est **rectangle** en $A$. On l'utilise pour **vérifier un angle droit** : un triangle de côtés 3 m, 4 m et 5 m est rectangle car $3^2 + 4^2 = 9 + 16 = 25 = 5^2$.

Si l'égalité n'est pas vérifiée, le triangle **n'est pas** rectangle.

## 4. Le théorème de Thalès dans le triangle

**Théorème** : dans un triangle $ABC$, si $M$ est sur $[AB]$, $N$ sur $[AC]$, et si $(MN)$ est **parallèle** à $(BC)$, alors

$$\frac{AM}{AB} = \frac{AN}{AC} = \frac{MN}{BC}$$

On l'utilise pour calculer une longueur à partir d'une configuration de droites parallèles : la hauteur d'un poteau à partir de son ombre, la longueur d'une traverse dans une charpente.

Méthode : on vérifie le **parallélisme**, on écrit les **trois rapports** avec les longueurs du petit triangle en haut et du grand en bas, on remplace les valeurs connues, on calcule par **produit en croix**.

## 5. Agrandissement et réduction

Dans un agrandissement ou une réduction de rapport $k$ :

| Grandeur | Multipliée par |
|---|---|
| longueurs | $k$ |
| aires | $k^2$ |
| volumes | $k^3$ |

Les **angles** ne changent pas. Exemple : sur un plan à l'échelle $\frac{1}{50}$, une pièce de 20 m² apparaît avec une aire de $20 \div 2\,500 = 0{,}008$ m², soit 80 cm².

## Exemple guidé

Un menuisier doit fabriquer une charpente triangulaire. La base mesure $BC = 6$ m, les deux rampants $AB = AC$. La hauteur depuis le faîtage jusqu'au milieu $H$ de la base est $AH = 2{,}25$ m. Un entrait (traverse) $[MN]$, parallèle à la base, est placée à mi-hauteur.

1. **Rampant** : le triangle $AHB$ est rectangle en $H$, avec $HB = 3$ m. Pythagore : $AB^2 = 2{,}25^2 + 3^2 = 5{,}0625 + 9 = 14{,}0625$, donc $AB = 3{,}75$ m.
2. **Traverse** : $(MN) \parallel (BC)$, et $M$ est au milieu de $[AB]$, donc $\dfrac{AM}{AB} = \dfrac{1}{2}$. Thalès : $\dfrac{MN}{BC} = \dfrac{1}{2}$, d'où $MN = 3$ m.
3. **Aire du pignon** : $\dfrac{6 \times 2{,}25}{2} = 6{,}75$ m².
4. **Vérification de l'équerrage** : le triangle $AHB$ de côtés 2,25 ; 3 ; 3,75 est rectangle car $2{,}25^2 + 3^2 = 3{,}75^2$.

## Les pièges

- Appliquer Pythagore à un triangle **non rectangle**.
- Oublier que l'hypoténuse est le **plus grand** côté.
- Appliquer Thalès sans vérifier que les droites sont **parallèles**.
- Multiplier une aire ou un volume par $k$ au lieu de $k^2$ ou $k^3$.
- Mélanger les **unités** (cm et m) dans une même formule.
