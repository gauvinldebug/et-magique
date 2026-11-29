---
titre: La symétrie axiale
court: Symétrie axiale
description: Figures symétriques par pliage, axe de symétrie, construire le symétrique d'un point et d'une figure, propriétés de conservation et médiatrice d'un segment, expliqués avec un miroir et une feuille pliée, avec des exercices corrigés pas à pas. 6e maths.
ordre: 10
publie: 2026-11-23T01:33:00
video:
  youtube: ""
piege: >-
  **Le symétrique se construit perpendiculairement à l'axe, pas « en face » à l'oeil.** Si l'axe est en biais, le point symétrique n'est ni en face horizontalement ni verticalement. Utilise l'équerre : le segment $[AA']$ doit couper l'axe à angle droit, en son milieu.
pdf:
  cours: /pdf/maths/6e/symetrie-axiale-cours.pdf
  fiche: /pdf/maths/6e/symetrie-axiale-fiche.pdf
  exercices: /pdf/maths/6e/symetrie-axiale-exercices.pdf
suivant: perimetres-et-aires
---

## Le problème

Le mot **AMBULANCE** est écrit à l'envers sur l'avant des ambulances. Pourquoi ? Et combien d'axes de symétrie possède un carré ?

## L'idée : le miroir et la feuille pliée

Pose un **miroir** debout sur une ligne de ta feuille : le reflet d'un dessin apparaît de l'autre côté, **à la même distance** du miroir, mais **retourné**. La ligne du miroir, c'est l'**axe de symétrie**.

On peut faire la même chose en **pliant** la feuille le long de l'axe : la figure et son symétrique se superposent exactement.

## Figures symétriques et axe de symétrie

<div class="encadre">

- Deux figures sont **symétriques par rapport à une droite** $(d)$ si elles se superposent quand on plie la feuille le long de $(d)$.
- Une droite est un **axe de symétrie** d'une figure si, en pliant le long de cette droite, les deux moitiés de la figure se superposent.

</div>

Exemples : un rectangle a 2 axes de symétrie, un carré en a 4, un triangle équilatéral 3, un cercle une infinité (tous ses diamètres).

## Le symétrique d'un point

<div class="encadre">

Le symétrique du point $\cbleu{A}$ par rapport à la droite $(d)$ est le point $\corange{A'}$ tel que $(d)$ est la **médiatrice** du segment $[\cbleu{A}\corange{A'}]$ :

- $(d)$ est **perpendiculaire** à $[AA']$ ;
- $(d)$ passe par le **milieu** de $[AA']$.

Si $A$ est sur l'axe, il est son propre symétrique.

</div>

**Construire $A'$ avec l'équerre** : on trace la perpendiculaire à $(d)$ passant par $A$, puis on reporte la distance de $A$ à l'axe de l'autre côté.

**Sur quadrillage** : on compte les carreaux jusqu'à l'axe, puis le même nombre de l'autre côté.

## Ce que la symétrie conserve

<div class="encadre">

La symétrie axiale conserve les **longueurs**, les **angles**, les **aires**, les **périmètres** et l'**alignement**. Le symétrique d'un segment est un segment de même longueur ; le symétrique d'un cercle est un cercle de même rayon.

</div>

Mais elle **retourne** la figure : la gauche devient la droite, comme dans un miroir.

## La médiatrice

<div class="encadre">

La **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu. C'est l'axe de symétrie du segment. Tout point de la médiatrice est à **égale distance** des deux extrémités.

</div>

## Construire le symétrique d'une figure

Pour construire le symétrique d'un **polygone**, on construit le symétrique de **chacun de ses sommets**, puis on les relie dans le même ordre. Pour un **cercle**, il suffit du symétrique de son centre : le cercle symétrique a le même rayon.

**Avec le compas** (sans équerre) : on pique en deux points $M$ et $N$ de l'axe. On trace un arc de centre $M$ passant par $A$, puis un arc de centre $N$ passant par $A$. Les deux arcs se recoupent de l'autre côté de l'axe en $A'$. Cela marche parce que $MA = MA'$ et $NA = NA'$ : la symétrie conserve les distances.

## Construire la médiatrice au compas

1. On pique en $A$ et on trace deux arcs, de part et d'autre du segment, avec un écartement **plus grand que la moitié** de $AB$.
2. On pique en $B$ avec **le même écartement** et on trace deux arcs qui coupent les premiers.
3. La droite qui passe par les deux points d'intersection est la médiatrice de $[AB]$.

Chaque point d'intersection est à égale distance de $A$ et de $B$, donc il appartient à la médiatrice.

## Exemple guidé

Sur un quadrillage, l'axe $(d)$ est vertical. Le point $A$ est 3 carreaux à gauche de l'axe et le point $B$ est sur l'axe. Construis le symétrique du triangle $ABC$, où $C$ est 1 carreau à gauche de l'axe et 4 carreaux plus bas que $A$.

1. **$A'$** : 3 carreaux à droite de l'axe, sur la même ligne que $A$.
2. **$B'$** : $B$ est sur l'axe, donc $B' = B$.
3. **$C'$** : 1 carreau à droite de l'axe, sur la même ligne que $C$.
4. **Relier** $A'$, $B'$ et $C'$.
5. **Vérifier** : <mark>les triangles $ABC$ et $A'B'C'$ ont les mêmes longueurs et les mêmes angles</mark>, mais l'un est retourné par rapport à l'autre.

## Retour au problème

Le conducteur de devant voit l'ambulance dans son **rétroviseur**, qui agit comme un miroir. Le mot, écrit retourné, apparaît <mark>à l'endroit dans le rétroviseur</mark>.

Un carré se plie en deux de quatre façons : selon ses deux médianes et selon ses deux diagonales. <mark>Le carré a 4 axes de symétrie</mark>.

En 5e, on découvre la [symétrie centrale](/maths/5e/symetrie-centrale/cours/), qui fait faire un demi-tour au lieu de retourner.

## Les pièges

- **Reporter la distance en biais** : on se déplace toujours **perpendiculairement** à l'axe.
- **Oublier les points sur l'axe** : ils sont leur propre symétrique.
- **Compter les carreaux depuis le bord de la feuille** au lieu de les compter depuis l'axe.
- **Croire que la symétrie change les longueurs** : la figure est seulement retournée.
