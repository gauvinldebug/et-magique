---
titre: "La statique : actions mécaniques et équilibre"
court: "La statique"
description: "La statique en SI première : modéliser une action mécanique (force, moment), calculer un moment M = F × d, le principe fondamental de la statique (somme des forces et des moments nulle), isoler un solide, avec l'image de la balançoire. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 4
publie: 2026-11-28T05:04:00
video:
  youtube: ""
piege: "**Le bras de levier est la distance perpendiculaire à la force.** Ce n'est pas la distance entre le point d'application et l'axe si la force est inclinée."
pdf:
  cours: /pdf/si/premiere/statique-cours.pdf
  fiche: /pdf/si/premiere/statique-fiche.pdf
  exercices: /pdf/si/premiere/statique-exercices.pdf
suivant: circuits-electriques
---

## Le problème

Une grue soulève une charge sans basculer, une étagère tient au mur, un bras de robot reste immobile en portant un objet. Pour dimensionner ces systèmes, l'ingénieur doit calculer les efforts qu'ils subissent. Comment écrire qu'un objet est en équilibre ?

## L'idée : la balançoire

Une **balançoire** à bascule reste horizontale si les deux enfants « tournent » autant l'un que l'autre. Un enfant léger assis loin peut équilibrer un enfant lourd assis près. Ce qui compte n'est pas seulement la force, mais la force multipliée par la distance : le **moment**.

## Les mots du sujet

<div class="encadre">

- **Action mécanique** : cause capable de déformer un solide ou de modifier son mouvement.
- **Force** F, en newtons (N) : direction, sens, intensité, point d'application. Le poids vaut P = m × g, avec g ≈ 9,81 N/kg.
- **Moment** M, en N·m : effet de rotation d'une force autour d'un point.
- **Isoler** : choisir le solide étudié et faire le bilan des actions extérieures.

</div>

## 1. Le moment d'une force

<div class="etape o">

M = F × d, où d est le **bras de levier** : la distance entre l'axe et la droite d'action de la force, mesurée perpendiculairement.
Le signe dépend du sens de rotation (on choisit un sens positif).

</div>

## 2. Le principe fondamental de la statique

Un solide est en équilibre si :

- la **somme des forces** extérieures est nulle ;
- la **somme des moments** de ces forces, en n'importe quel point, est nulle.

En pratique, dans un problème plan, on écrit deux équations de forces (horizontale et verticale) et une équation de moments.

## 3. La méthode

| Étape | Action |
|---|---|
| 1 | isoler le solide |
| 2 | faire le bilan des actions extérieures |
| 3 | choisir le point de calcul des moments |
| 4 | écrire les équations et résoudre |

On choisit le point de calcul des moments là où passent les forces inconnues : leur moment y est nul, ce qui simplifie le calcul.

## 4. Modéliser les liaisons

Un solide est relié à d'autres par des **liaisons**. Chaque liaison transmet certaines actions et pas d'autres. Dans un problème plan, on retient trois modèles :

| Liaison | Exemple | Action transmise (liaison parfaite) |
|---|---|---|
| Appui ponctuel | une roue posée sur le sol | une force perpendiculaire au contact |
| Pivot | une charnière, une articulation | une force qui passe par l'axe, de direction inconnue (deux composantes X et Y), pas de moment autour de l'axe |
| Encastrement | une étagère vissée au mur | une force (X, Y) et un moment |

Le mot **parfaite** signifie qu'on néglige les frottements. C'est pourquoi le moment d'une liaison pivot parfaite autour de son axe est nul : c'est ce qui permet de choisir son centre comme point de calcul des moments.

Un câble ou un ressort tendu exerce une force dirigée selon sa propre direction. Un appui ponctuel ne peut que pousser, jamais tirer : si le calcul donne une force négative, le contact est perdu (la roue décolle).

## 5. Les cas de deux et trois forces

Deux cas particuliers permettent de résoudre vite, parfois graphiquement :

- un solide soumis à **deux forces** est en équilibre si elles ont la même droite d'action, la même intensité et des sens opposés. Une bielle articulée à ses deux extrémités, sans charge entre les deux, travaille ainsi : l'effort est dirigé selon l'axe de la bielle ;
- un solide soumis à **trois forces** non parallèles est en équilibre si leurs droites d'action sont **concourantes** (elles se coupent en un même point) et si leur somme vectorielle est nulle : on peut alors tracer un triangle des forces fermé.

Ces règles servent à trouver une direction inconnue avant tout calcul.

## Exemple guidé

Une barre horizontale, articulée en A, porte une charge de 200 N à 1,5 m de A. Un câble vertical la retient à 0,5 m de A. Effort dans le câble ?

1. **Isoler** : la barre (poids propre négligé).
2. **Bilan** : charge 200 N, câble T, articulation en A.
3. **Moments en A** : l'action en A a un moment nul. T × 0,5 − 200 × 1,5 = 0.
4. **Résultat** : T = 600 N. Le câble est trois fois plus sollicité que la charge.

## Les pièges

- Prendre la mauvaise distance pour le bras de levier.
- Oublier une action extérieure (le poids, une liaison).
- Confondre masse (kg) et poids (N).
- Calculer les moments en un point qui fait apparaître toutes les inconnues.
