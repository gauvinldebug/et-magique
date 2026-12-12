---
titre: "Comment mesurer l'effet d'une force dans une direction donnée ?"
court: "Produit scalaire"
description: "Physique-chimie et mathématiques, première STL, mathématiques : projection orthogonale d'un vecteur sur un axe, définition géométrique du produit scalaire avec le cosinus, interprétation par la projection, bilinéarité et symétrie, expression dans une base orthonormée, norme, orthogonalité, calcul d'angle et de longueur, théorème d'Al-Kashi, égalité du parallélogramme, travail d'une force. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 18
publie: 2026-11-28T18:18:00
video:
  youtube: ""
piege: "**Le produit scalaire de deux vecteurs est un nombre, pas un vecteur.** Il peut être négatif (angle obtus), nul (vecteurs orthogonaux) ou positif. Un produit scalaire nul ne veut pas dire qu'un des vecteurs est nul : ils peuvent simplement être perpendiculaires."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/produit-scalaire-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/produit-scalaire-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/produit-scalaire-exercices.pdf
suivant: derivees-et-approximation-affine
---

## Ce que tu vas comprendre

Quand tu tires une valise à roulettes par sa poignée inclinée, seule la partie de ta force **dans la direction du mouvement** sert à avancer. Le **produit scalaire** mesure exactement cela. Ce chapitre le définit de plusieurs façons (projection, cosinus, coordonnées), en tire des méthodes pour calculer **angles** et **longueurs**, et démontrer l'**orthogonalité**. En physique, il donne le **travail d'une force**.

## L'idée : l'ombre au soleil de midi

Plante un bâton incliné sur un sol plat, avec le Soleil juste au-dessus. Son ombre sur le sol, c'est sa **projection**. Le produit scalaire de deux vecteurs, c'est la longueur de l'un multipliée par la longueur de l'ombre de l'autre sur lui. Si le bâton est vertical, l'ombre est un point : le produit scalaire est nul.

## Les mots du sujet

<div class="encadre">

- **Norme** $\|\vec{u}\|$ : longueur du vecteur $\vec{u}$.
- **Projection orthogonale** d'un vecteur sur un axe : son « ombre » perpendiculaire sur cet axe.
- **Produit scalaire** $\vec{u} \cdot \vec{v}$ : nombre réel associé à deux vecteurs.
- **Vecteurs orthogonaux** : de directions perpendiculaires (ou l'un d'eux nul).
- **Base orthonormée** $(\vec{i}, \vec{j})$ : deux vecteurs perpendiculaires de norme 1.

</div>

## 1. Définition géométrique

Si $\vec{u}$ et $\vec{v}$ sont non nuls et font un angle $\theta$ :

$$
\vec{u} \cdot \vec{v} = \|\vec{u}\| \times \|\vec{v}\| \times \cos\theta
$$

Si l'un des deux est nul, $\vec{u} \cdot \vec{v} = 0$.

- $\theta < 90°$ : produit scalaire **positif** ;
- $\theta = 90°$ : produit scalaire **nul** ;
- $\theta > 90°$ : produit scalaire **négatif**.

## 2. Interprétation par la projection

$\|\vec{u}\| \cos\theta$ est la **mesure algébrique** de la projection de $\vec{u}$ sur l'axe dirigé par $\vec{v}$. Donc :

$$
\vec{u} \cdot \vec{v} = (\text{projection de } \vec{u} \text{ sur l'axe de } \vec{v}) \times \|\vec{v}\|
$$

On peut projeter l'un sur l'autre, au choix. C'est la méthode la plus rapide dans une figure avec des angles droits.

## 3. Propriétés

- **Symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$.
- **Bilinéarité** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$.
- $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$.

En physique, la bilinéarité dit que le travail de la résultante des forces est la somme des travaux des forces.

## 4. Dans une base orthonormée

Si $\vec{u}(x ; y)$ et $\vec{v}(x' ; y')$ :

$$
\vec{u} \cdot \vec{v} = x x' + y y' \qquad \|\vec{u}\| = \sqrt{x^2 + y^2}
$$

**Orthogonalité** : $\vec{u}$ et $\vec{v}$ sont orthogonaux si et seulement si $x x' + y y' = 0$.

**Angle** : en comparant les deux expressions, $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \|\vec{v}\|}$.

## 5. Al-Kashi et parallélogramme

Dans un triangle $ABC$, avec $a = BC$, $b = AC$, $c = AB$ et $\hat{A}$ l'angle en $A$ :

$$
a^2 = b^2 + c^2 - 2bc \cos\hat{A}
$$

C'est une **généralisation du théorème de Pythagore** : si $\hat{A} = 90°$, le cosinus est nul et on retrouve $a^2 = b^2 + c^2$.

**Égalité du parallélogramme** : $\|\vec{u} + \vec{v}\|^2 + \|\vec{u} - \vec{v}\|^2 = 2\left(\|\vec{u}\|^2 + \|\vec{v}\|^2\right)$.

## Exemple guidé

Dans un repère orthonormé, $A(1 ; 2)$, $B(4 ; 3)$, $C(2 ; 5)$. Le triangle est-il rectangle en $A$ ? Quel est l'angle $\widehat{BAC}$ ?

1. **Vecteurs** : $\overrightarrow{AB}(3 ; 1)$, $\overrightarrow{AC}(1 ; 3)$.
2. **Produit scalaire** : $3 \times 1 + 1 \times 3 = 6 \neq 0$ : pas rectangle en $A$.
3. **Normes** : $\sqrt{10}$ chacune. $\cos\theta = \dfrac{6}{10} = 0{,}6$, donc $\theta \approx 53{,}1°$.

## Deuxième exemple guidé, commenté

**a) Le travail d'une force.** Tu tires une valise avec une force de 50 N, la poignée faisant un angle de 30° avec le sol, sur 20 m. Le travail de ta force est le produit scalaire de la force et du déplacement :

$$
W = \vec{F} \cdot \overrightarrow{AB} = 50 \times 20 \times \cos 30° \approx 866 \text{ J}
$$

*Commentaire* : si tu tirais parallèlement au sol, le travail serait $50 \times 20 = 1\,000$ J. L'angle fait « perdre » une partie de ta force, celle qui soulève la valise au lieu de la faire avancer. Le poids, vertical, fait un angle de 90° avec le déplacement horizontal : son travail est nul.

**b) Al-Kashi.** Dans un triangle, $AC = 5$, $AB = 8$ et l'angle en $A$ vaut 60°. Calcule $BC$.

$$
BC^2 = 5^2 + 8^2 - 2 \times 5 \times 8 \times \cos 60° = 25 + 64 - 40 = 49 \qquad \text{donc} \qquad BC = 7
$$

*Commentaire* : Pythagore ne s'applique pas, le triangle n'est pas rectangle. Al-Kashi le remplace dès qu'on connaît deux côtés et l'angle compris entre eux.

**c) Choisir la bonne formule.** Avec des coordonnées, on prend $xx' + yy'$. Avec des longueurs et un angle, on prend $\|\vec{u}\| \times \|\vec{v}\| \times \cos\theta$. Avec une figure pleine d'angles droits (carré, rectangle), la projection est souvent la plus rapide. Les trois donnent le même nombre : savoir passer de l'une à l'autre permet de calculer un angle inconnu.

## Les pièges

- Croire que le résultat est un vecteur.
- Oublier que le cosinus peut être négatif.
- Utiliser $x x' + y y'$ dans un repère qui n'est pas orthonormé.
