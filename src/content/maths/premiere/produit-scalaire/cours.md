---
titre: Le produit scalaire
court: Produit scalaire
description: Le produit scalaire expliqué avec une lampe et une ombre, ses quatre formules (projection, cosinus, coordonnées, normes), l'orthogonalité, le théorème d'Al-Kashi et les équations de droites et de cercles, avec des exercices corrigés. Première spécialité maths.
ordre: 6
publie: 2026-11-22T20:41:00
video:
  youtube: ""
piege: "**Le produit scalaire est un nombre, pas un vecteur.** $\\vec{u} \\cdot \\vec{v}$ est un réel, qui peut être négatif (angle obtus) ou nul (vecteurs orthogonaux). On n'écrit jamais $\\vec{u} \\cdot \\vec{v} = \\vec{w}$."
pdf:
  cours: /pdf/maths/premiere/produit-scalaire-cours.pdf
  fiche: /pdf/maths/premiere/produit-scalaire-fiche.pdf
  exercices: /pdf/maths/premiere/produit-scalaire-exercices.pdf
suivant: probabilites-conditionnelles
---

## Le problème

Comment savoir si deux droites sont **perpendiculaires** sans rapporteur ? Comment calculer un angle d'un triangle quand on connaît ses trois côtés ? Comment trouver l'équation d'un cercle ?

Un seul outil répond à ces trois questions : le **produit scalaire**, une façon de « multiplier » deux vecteurs pour obtenir un nombre.

## L'idée : la lampe et l'ombre

Pose un vecteur $\vec{u}$ au sol, comme une règle. Au-dessus, une lampe éclaire **à la verticale**. Un second vecteur $\vec{v}$, penché, projette son **ombre** sur la règle.

Le produit scalaire $\vec{u} \cdot \vec{v}$, c'est la longueur de $\vec{u}$ multipliée par la longueur de cette ombre :

- si l'ombre va dans le même sens que $\vec{u}$, le produit est **positif** ;
- si elle va dans le sens opposé, il est **négatif** ;
- si $\vec{v}$ est debout, à la verticale, il n'a **pas d'ombre** : le produit est <mark>nul</mark>. C'est le signe que les vecteurs sont <span class="o">orthogonaux</span>.

## Les quatre formules

<div class="encadre">

**Projection.** Si $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$, soit $AB \times AH$ si $\overrightarrow{AH}$ a le même sens que $\overrightarrow{AB}$, et $-AB \times AH$ sinon.

**Cosinus.** $\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos(\vec{u}, \vec{v})$.

**Coordonnées** (repère orthonormé). Si $\vec{u}(x\,;y)$ et $\vec{v}(x'\,;y')$ : $\vec{u} \cdot \vec{v} = xx' + yy'$.

**Normes.** $\vec{u} \cdot \vec{v} = \frac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$.

</div>

Le choix de la formule dépend des données : une figure avec des angles, la formule du cosinus ; un repère, les coordonnées ; un projeté visible, la projection.

<div class="labo" data-labo="produit-scalaire"></div>

## Propriétés

<div class="encadre">

- **Symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$.
- **Bilinéarité** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$.
- $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$.
- **Orthogonalité** : $\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0$.

</div>

On retrouve les identités remarquables : $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.

## Le théorème d'Al-Kashi

<div class="encadre">

Dans un triangle $ABC$, avec $a = BC$, $b = AC$, $c = AB$ et $\hat{A}$ l'angle en $A$ :

$$
a^2 = b^2 + c^2 - 2bc\cos \hat{A}
$$

</div>

C'est un Pythagore « généralisé » : si $\hat{A} = 90°$, $\cos \hat{A} = 0$ et on retrouve $a^2 = b^2 + c^2$.

Exemple : $b = 5$, $c = 3$, $\hat{A} = 60°$. Alors $a^2 = 25 + 9 - 2 \times 5 \times 3 \times \frac{1}{2} = 19$, donc <mark>$a = \sqrt{19} \approx 4{,}36$</mark>.

## Équations de droites et de cercles

<div class="encadre">

**Vecteur normal.** Un vecteur $\vec{n}$ non nul est **normal** à une droite s'il est orthogonal à un de ses vecteurs directeurs. La droite de vecteur normal $\vec{n}(a\,;b)$ a une équation $ax + by + c = 0$.

**Cercle.** Le cercle de centre $\Omega(x_0\,;y_0)$ et de rayon $r$ a pour équation $(x - x_0)^2 + (y - y_0)^2 = r^2$.

**Cercle de diamètre $[AB]$.** C'est l'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.

</div>

Le dernier résultat dit que, vu depuis n'importe quel point du cercle, un diamètre est vu sous un **angle droit**.

## Dans la vraie vie : tirer une valise

En physique, quand une force $\vec{F}$ déplace un objet de A à B, elle fournit un **travail** $W = \vec{F} \cdot \overrightarrow{AB}$, en joules. C'est exactement un produit scalaire, et l'image de la lampe et de l'ombre prend tout son sens.

Tu tires une valise à roulettes sur 100 m, avec une force de 50 N, la poignée inclinée à 60° par rapport au sol.

1. **La formule avec l'angle** : $W = \|\vec{F}\| \times AB \times \cos 60° = 50 \times 100 \times 0{,}5 = 2\,500$ J.
2. **L'ombre** : seule la partie de la force **dans le sens du déplacement** fait avancer la valise. Ici, cette ombre vaut $50 \times \cos 60° = 25$ N. Le reste de ta force tire la valise vers le haut, ce qui ne la fait pas avancer.
3. **Le cas extrême** : si tu portes un sac à bout de bras en marchant à plat, ta force est verticale et le déplacement horizontal. L'angle vaut 90°, $\cos 90° = 0$ : le travail est nul. Tes bras se fatiguent, mais pour le physicien, la force ne travaille pas.

Retiens : le produit scalaire mesure **la part d'un vecteur qui va dans la direction de l'autre**. C'est cette part qui compte pour faire avancer la valise.

## Exemple guidé

On donne $A(1\,;2)$, $B(4\,;3)$ et $C(0\,;5)$. Montre que le triangle $ABC$ est rectangle en $A$, puis donne une équation de son cercle circonscrit.

1. **Les vecteurs** : $\overrightarrow{AB}(3\,;1)$ et $\overrightarrow{AC}(-1\,;3)$.
2. **Le produit scalaire** : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 \times (-1) + 1 \times 3 = 0$. Les vecteurs sont orthogonaux : <mark>le triangle est rectangle en $A$</mark>.
3. **Le cercle** : l'hypoténuse $[BC]$ est un diamètre du cercle circonscrit. Son centre est le milieu $\Omega(2\,;4)$, et $r^2 = \Omega B^2 = (4 - 2)^2 + (3 - 4)^2 = 5$.
4. **L'équation** : $(x - 2)^2 + (y - 4)^2 = 5$.

On vérifie avec $A$ : $(1 - 2)^2 + (2 - 4)^2 = 1 + 4 = 5$. Le point $A$ est bien sur le cercle.

## Retour au problème

Deux droites sont perpendiculaires quand <mark>le produit scalaire de leurs vecteurs directeurs est nul</mark>. Les trois côtés d'un triangle donnent un angle par Al-Kashi, et un cercle s'écrit $(x - x_0)^2 + (y - y_0)^2 = r^2$. Un seul outil, trois réponses.
