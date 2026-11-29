---
titre: "Vecteurs du plan (groupements A et B)"
court: "Vecteurs du plan"
description: "Mathématiques première bac pro, groupements A et B : vecteur et représentants, direction, sens et norme, vecteurs égaux et parallélogramme, vecteurs opposés, vecteur nul, somme de deux vecteurs, produit d'un vecteur par un réel, vecteurs colinéaires, coordonnées d'un vecteur dans un repère orthogonal, coordonnées de AB, de la somme et du produit, colinéarité par les coordonnées, norme dans un repère orthonormé, alignement et parallélisme. Exercices corrigés. Mathématiques, première bac pro."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**Deux vecteurs de même longueur ne sont pas forcément égaux.** Il faut aussi la même **direction** et le même **sens**. Une force de 50 N vers le haut et une force de 50 N vers la droite ont la même norme mais sont deux vecteurs différents : leurs effets n'ont rien à voir."
pdf:
  cours: /pdf/maths-pro/premiere/vecteurs-du-plan-cours.pdf
  fiche: /pdf/maths-pro/premiere/vecteurs-du-plan-fiche.pdf
  exercices: /pdf/maths-pro/premiere/vecteurs-du-plan-exercices.pdf
suivant: trigonometrie
---

## Ce que tu vas comprendre

Une force qui tire sur un câble, un déplacement sur un plan, une vitesse : ces grandeurs ont une **valeur**, mais aussi une **direction** et un **sens**. Les **vecteurs** permettent de les représenter et de les additionner. Ce chapitre t'apprend à **construire** des vecteurs, à les **additionner**, à les **multiplier** par un nombre, à utiliser leurs **coordonnées** et à reconnaître des vecteurs **colinéaires**.

## L'idée : une flèche de déplacement

Un vecteur, c'est une **flèche de déplacement** : « avance de 3 carreaux vers la droite et de 2 vers le haut ». Peu importe d'où tu pars : la flèche est la même. Enchaîner deux déplacements revient à **additionner** deux vecteurs.

## Les mots du sujet

<div class="encadre">

- **Vecteur** $\vec{u}$ : objet défini par une **direction** (la droite qui le porte), un **sens** (le côté de la flèche) et une **norme** (sa longueur), notée $\|\vec{u}\|$.
- **Représentant** : une flèche qui dessine le vecteur ; $\overrightarrow{AB}$ va de l'origine $A$ à l'extrémité $B$.
- **Vecteurs égaux** : même direction, même sens, même norme.
- **Vecteurs opposés** : même direction, même norme, sens contraires : $\overrightarrow{BA} = -\overrightarrow{AB}$.
- **Vecteur nul** $\vec{0}$ : vecteur de norme 0 (par exemple $\overrightarrow{AA}$).
- **Vecteurs colinéaires** : vecteurs de même direction (l'un est un multiple de l'autre).

</div>

## 1. Vecteurs égaux et parallélogramme

$\overrightarrow{AB} = \overrightarrow{DC}$ si et seulement si $ABCD$ est un **parallélogramme** (éventuellement aplati). C'est un outil pour **prouver** qu'un quadrilatère est un parallélogramme ou pour **construire** un point.

## 2. Somme de deux vecteurs

**Relation de Chasles** : $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$. On met les flèches **bout à bout**.

**Règle du parallélogramme** : pour additionner deux vecteurs de même origine $\overrightarrow{AB}$ et $\overrightarrow{AD}$, on construit le parallélogramme $ABCD$ : $\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}$ (la diagonale).

En physique, la **force résultante** de deux forces s'obtient ainsi.

## 3. Produit d'un vecteur par un réel

Pour un réel $k \neq 0$, le vecteur $k\vec{u}$ :

- a la **même direction** que $\vec{u}$ ;
- a le **même sens** si $k > 0$, le **sens contraire** si $k < 0$ ;
- a pour norme $|k| \times \|\vec{u}\|$.

Deux vecteurs non nuls sont **colinéaires** si et seulement si l'un est un multiple de l'autre : $\vec{v} = k\vec{u}$.

## 4. Coordonnées dans un repère

Dans un repère orthogonal, un vecteur a deux coordonnées $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ : le déplacement horizontal puis le déplacement vertical.

- **Vecteur** $\overrightarrow{AB}$ : $\begin{pmatrix} x_B - x_A \\ y_B - y_A \end{pmatrix}$ (« arrivée moins départ ») ;
- **Somme** : $\vec{u} + \vec{v}$ a pour coordonnées $\begin{pmatrix} x + x' \\ y + y' \end{pmatrix}$ ;
- **Produit** : $k\vec{u}$ a pour coordonnées $\begin{pmatrix} kx \\ ky \end{pmatrix}$ ;
- **Égalité** : deux vecteurs sont égaux si et seulement s'ils ont les **mêmes coordonnées** ;
- **Colinéarité** : $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ sont colinéaires si et seulement si $xy' - x'y = 0$.

**Norme** dans un repère **orthonormé** (mêmes unités sur les deux axes) :

$$\|\vec{u}\| = \sqrt{x^2 + y^2}$$

C'est le théorème de Pythagore.

## 5. Applications : alignement et parallélisme

- **Trois points** $A$, $B$, $C$ sont **alignés** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.
- **Deux droites** $(AB)$ et $(CD)$ sont **parallèles** si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{CD}$ sont colinéaires.

## Exemple guidé

Dans un repère orthonormé (unité : 1 m), un robot part de $A(1 ; 2)$, va en $B(5 ; 4)$, puis en $C(6 ; 7)$.

1. **Déplacements** : $\overrightarrow{AB}\begin{pmatrix} 4 \\ 2 \end{pmatrix}$ et $\overrightarrow{BC}\begin{pmatrix} 1 \\ 3 \end{pmatrix}$.
2. **Déplacement total** : $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC}$, de coordonnées $\begin{pmatrix} 5 \\ 5 \end{pmatrix}$. On vérifie : $(6 - 1 ; 7 - 2)$.
3. **Distance** $AB$ : $\sqrt{4^2 + 2^2} = \sqrt{20} \approx 4{,}47$ m.
4. **Point** $D$ pour que $ABCD$ soit un parallélogramme : $\overrightarrow{AD} = \overrightarrow{BC}$, donc $D(1 + 1 ; 2 + 3) = (2 ; 5)$.
5. **Alignement** de $A$, $B$ et $E(9 ; 6)$ : $\overrightarrow{AE}\begin{pmatrix} 8 \\ 4 \end{pmatrix} = 2\overrightarrow{AB}$ : colinéaires, les points sont alignés ; $E$ est dans le prolongement de la trajectoire $[AB]$.

## Les pièges

- Calculer $\overrightarrow{AB}$ avec « départ moins arrivée ».
- Croire que deux vecteurs de même norme sont égaux.
- Confondre $\overrightarrow{AB}$ (un vecteur) et $AB$ (une longueur).
- Utiliser $\sqrt{x^2 + y^2}$ dans un repère qui n'est **pas orthonormé**.
- Oublier que $k < 0$ **inverse le sens**.
