---
titre: Les vecteurs du plan
court: Vecteurs
description: Vecteurs et translations, relation de Chasles, coordonnées, milieu, distance, colinéarité et déterminant, expliqués avec le palet qui glisse sur la glace, avec des exercices corrigés pas à pas. Seconde maths.
ordre: 6
publie: 2026-11-22T22:05:00
video:
  youtube: ""
piege: >-
  **Un vecteur ne dit pas où il commence.** $\vec{AB} = \vec{CD}$ ne veut pas dire que $A = C$ : c'est le même déplacement, fait depuis deux points différents. Et l'ordre des lettres compte, $\vec{BA} = -\vec{AB}$.
pdf:
  cours: /pdf/maths/seconde/vecteurs-cours.pdf
  fiche: /pdf/maths/seconde/vecteurs-fiche.pdf
  exercices: /pdf/maths/seconde/vecteurs-exercices.pdf
suivant: equations-de-droites
---

## Le problème

On donne quatre points $A(1\,;2)$, $B(4\,;3)$, $C(6\,;7)$ et $D(3\,;6)$. Le quadrilatère $ABCD$ est-il un parallélogramme ? Et les points $A$, $B$ et $E(10\,;5)$ sont-ils alignés ?

Les deux questions se règlent en quelques lignes avec un seul outil : le **vecteur**.

## L'idée : le palet qui glisse sur la glace

Imagine un palet de hockey qu'on pousse sur la glace. Son déplacement a trois caractéristiques :

- une **direction** (la droite qu'il suit) ;
- un **sens** (vers où il part sur cette droite) ;
- une **longueur** (la distance parcourue).

Un **vecteur**, c'est exactement ça : un déplacement. Peu importe d'où part le palet, si on le pousse de la même façon, c'est le même vecteur.

## Vecteur et translation

<div class="encadre">

La **translation** qui envoie $A$ sur $B$ fait glisser tous les points du plan de la même façon. On la note avec le vecteur $\cbleu{\vec{AB}}$.

- $\cbleu{\vec{AB}} = \corange{\vec{CD}}$ si et seulement si $ABDC$ est un **parallélogramme** (attention à l'ordre des lettres).
- Le vecteur nul $\vec{0} = \vec{AA}$ ne déplace rien.
- $\vec{BA} = -\vec{AB}$ : même direction, même longueur, sens contraire.

</div>

## La relation de Chasles

<div class="encadre">

Pour tous points $A$, $B$, $C$ :
$$\cbleu{\vec{AB}} + \corange{\vec{BC}} = \cvert{\vec{AC}}$$

</div>

Deux glissades à la suite, de $A$ à $B$ puis de $B$ à $C$, reviennent à une seule glissade de $A$ à $C$. La lettre du milieu « disparaît ».

<div class="labo" data-labo="vecteurs"></div>

## Coordonnées

<div class="encadre">

Dans un repère, si $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$ :

- $\cbleu{\vec{AB}}\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$ (arrivée moins départ) ;
- le **milieu** $I$ de $[AB]$ a pour coordonnées $\left(\dfrac{x_A + x_B}{2}\,;\dfrac{y_A + y_B}{2}\right)$ ;
- dans un repère orthonormé, $AB = \|\vec{AB}\| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.

Si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $k$ réel, alors $k\vec{u}\begin{pmatrix} kx \\ ky \end{pmatrix}$.

</div>

## Colinéarité

<div class="encadre">

Deux vecteurs sont **colinéaires** s'ils ont la même direction, c'est-à-dire si l'un est un multiple de l'autre : $\vec{v} = k\vec{u}$.

Avec les coordonnées : $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ sont colinéaires si et seulement si leur **déterminant** est nul :
$$\det(\vec{u}, \vec{v}) = xy' - x'y = 0.$$

</div>

Applications : $A$, $B$, $C$ sont **alignés** si et seulement si $\vec{AB}$ et $\vec{AC}$ sont colinéaires. Les droites $(AB)$ et $(CD)$ sont **parallèles** si et seulement si $\vec{AB}$ et $\vec{CD}$ sont colinéaires.

## Dans la vraie vie : l'avion et le vent

Un avion vole à 200 km/h par rapport à l'air, cap plein nord. Un vent souffle d'ouest en est à 50 km/h. Où va-t-il vraiment ? On place l'est sur l'axe des abscisses et le nord sur l'axe des ordonnées.

1. **Les deux vecteurs** : la vitesse de l'avion dans l'air est $\vec{a}\begin{pmatrix} 0 \\ 200 \end{pmatrix}$, celle du vent est $\vec{v}\begin{pmatrix} 50 \\ 0 \end{pmatrix}$.
2. **Le déplacement réel, c'est la somme** : $\vec{a} + \vec{v}\begin{pmatrix} 50 \\ 200 \end{pmatrix}$. L'avion avance vers le nord, mais il dérive vers l'est, comme le palet poussé de côté.
3. **Sa vitesse par rapport au sol** : $\sqrt{50^2 + 200^2} \approx 206$ km/h.

Pour aller vraiment plein nord, le pilote doit viser un peu à l'ouest, pour que le vent compense : il choisit $\vec{a}\begin{pmatrix} -50 \\ y \end{pmatrix}$ avec $\sqrt{50^2 + y^2} = 200$, soit $y \approx 193{,}6$. La somme vaut alors $\begin{pmatrix} 0 \\ 193{,}6 \end{pmatrix}$ : l'avion file droit vers le nord, mais un peu moins vite. Les pilotes, les marins et les nageurs qui traversent une rivière font exactement ce calcul.

## Exemple guidé

On donne $A(2\,;1)$, $B(5\,;3)$ et $C(4\,;6)$. Trouve les coordonnées de $D$ pour que $ABCD$ soit un parallélogramme.

1. **Traduire** : $ABCD$ est un parallélogramme si et seulement si $\overrightarrow{AB} = \overrightarrow{DC}$.
2. **Calculer** $\overrightarrow{AB}$ : $(5 - 2\,;3 - 1) = (3\,;2)$.
3. **Écrire** $\overrightarrow{DC}$ avec $D(x\,;y)$ : $(4 - x\,;6 - y)$.
4. **Égaler les coordonnées** : $4 - x = 3$ et $6 - y = 2$, donc <mark>$D(1\,;4)$</mark>.
5. **Vérifier** : $\overrightarrow{AD} = (-1\,;3)$ et $\overrightarrow{BC} = (-1\,;3)$, égaux aussi.

Pour la colinéarité, on calcule le déterminant. Avec $\vec{u}(3\,;2)$ et $\vec{v}(-6\,;-4)$ : $3 \times (-4) - 2 \times (-6) = 0$, donc les vecteurs sont colinéaires.

## Retour au problème

$\cbleu{\vec{AB}}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$ et $\corange{\vec{DC}}\begin{pmatrix} 3 \\ 1 \end{pmatrix}$. Ils sont égaux, donc <mark>$ABCD$ est un parallélogramme</mark>.

$\vec{AE}\begin{pmatrix} 9 \\ 3 \end{pmatrix}$, et $\det(\vec{AB}, \vec{AE}) = 3 \times 3 - 9 \times 1 = 0$. <mark>$A$, $B$, $E$ sont alignés</mark>.

Ces vecteurs servent aussi à écrire les [équations de droites](/maths/seconde/equations-de-droites/cours/), et reviendront en Première avec le [produit scalaire](/maths/premiere/produit-scalaire/cours/).
