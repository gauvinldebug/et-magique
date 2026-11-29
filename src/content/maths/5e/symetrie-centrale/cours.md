---
titre: La symétrie centrale et le parallélogramme
court: Symétrie centrale
description: Le symétrique d'un point par rapport à un point, propriétés de la symétrie centrale, centre de symétrie d'une figure, le parallélogramme et ses propriétés, expliqués avec une figure qui fait un demi-tour, avec des exercices corrigés pas à pas. 5e maths.
ordre: 6
suivant: statistiques
publie: 2026-11-23T01:24:00
video:
  youtube: ""
piege: >-
  **Le symétrique de $A$ par rapport à $O$ n'est pas « en face » n'importe où : $O$ doit être le milieu exact de $[AA']$.** $A$, $O$ et $A'$ sont alignés, et $OA' = OA$. Ne confonds pas avec la symétrie axiale, qui retourne la figure comme un miroir.
pdf:
  cours: /pdf/maths/5e/symetrie-centrale-cours.pdf
  fiche: /pdf/maths/5e/symetrie-centrale-fiche.pdf
  exercices: /pdf/maths/5e/symetrie-centrale-exercices.pdf
---

## Le problème

Une carte à jouer, comme le roi de coeur, se lit dans les deux sens : si on la tourne d'un demi-tour, elle a exactement le même aspect. Pourquoi ? Et pourquoi les côtés opposés d'un parallélogramme ont-ils toujours la même longueur ?

## L'idée : le demi-tour

Plante une punaise au point $O$ sur une feuille transparente posée sur ta figure, puis fais tourner la feuille d'un **demi-tour** (180°) autour de la punaise. Chaque point se retrouve **de l'autre côté de $O$**, à la même distance.

C'est la **symétrie centrale de centre $O$**. Contrairement au miroir (symétrie axiale), la figure n'est pas retournée : elle a juste fait un demi-tour.

## Le symétrique d'un point

<div class="encadre">

Le symétrique du point $\cbleu{A}$ par rapport au point $O$ est le point $\corange{A'}$ tel que $O$ est le **milieu** du segment $[\cbleu{A}\corange{A'}]$.

Le symétrique de $O$ est $O$ lui-même.

</div>

**Construire** $A'$ : on trace la demi-droite $[AO)$, puis on reporte au compas la longueur $OA$ de l'autre côté de $O$.

## Les propriétés

<div class="encadre">

La symétrie centrale **conserve** :

- les **longueurs** : le symétrique d'un segment est un segment de même longueur ;
- les **angles** ;
- les **aires** et le **périmètre** ;
- l'**alignement**.

Le symétrique d'une droite est une droite **parallèle**.

</div>

## Centre de symétrie

<div class="encadre">

Un point $O$ est **centre de symétrie** d'une figure si la figure ne change pas quand on lui fait faire un demi-tour autour de $O$.

</div>

Exemples : le centre d'un cercle, le centre d'un rectangle, la lettre S, la lettre N, le chiffre 8. La lettre A n'en a pas.

## Le parallélogramme

<div class="encadre">

Un **parallélogramme** est un quadrilatère dont les côtés opposés sont **parallèles**. Il a un centre de symétrie : le point d'intersection de ses diagonales. Donc :

- ses **diagonales** se coupent en leur **milieu** ;
- ses **côtés opposés** ont la **même longueur** ;
- ses **angles opposés** sont égaux.

Inversement, un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme.

</div>


## Construire le symétrique d'une figure

Pour un **polygone**, on construit le symétrique de chaque sommet, puis on relie les points dans le même ordre. Pour un **cercle**, on construit le symétrique du centre et on garde le même rayon.

**Sur quadrillage**, on compte le déplacement de $A$ jusqu'à $O$ (par exemple 3 carreaux à droite et 2 vers le bas), puis on refait **le même déplacement** à partir de $O$ pour trouver $A'$.

## Symétrie axiale ou centrale ?

| | Symétrie axiale | Symétrie centrale |
|---|---|---|
| Ce qu'on utilise | une droite (l'axe) | un point (le centre) |
| Le geste | plier, comme un miroir | faire un demi-tour |
| La figure | est retournée | n'est pas retournée |
| Condition sur $[AA']$ | l'axe en est la médiatrice | le centre en est le milieu |

Les deux conservent les longueurs, les angles et les aires.

## Exemple guidé

Le point $O$ est le milieu de $[AC]$ et de $[BD]$, avec $AB = 5$ cm. Que peut-on dire de $ABCD$ et de la longueur $CD$ ?

1. **Symétrie** : dans la symétrie de centre $O$, $A$ a pour image $C$ et $B$ a pour image $D$.
2. **Image du segment** : le segment $[AB]$ a pour image le segment $[CD]$.
3. **Conservation** : la symétrie centrale conserve les longueurs, donc $CD = AB = 5$ cm.
4. **Nature** : les diagonales de $ABCD$ se coupent en leur milieu. <mark>$ABCD$ est un parallélogramme et $CD = 5$ cm</mark>.

## Retour au problème

Le roi de coeur a un **centre de symétrie** au milieu de la carte : un demi-tour échange le haut et le bas, et l'image est dessinée pour être la même. <mark>La carte se lit dans les deux sens</mark>.

Un demi-tour autour du centre du parallélogramme envoie chaque côté sur le côté opposé. Comme la symétrie conserve les longueurs, <mark>les côtés opposés ont la même longueur</mark>.

Pour la symétrie qui retourne comme un miroir, revois la [symétrie axiale de 6e](/maths/6e/symetrie-axiale/cours/).

## Les pièges

- **Confondre avec la symétrie axiale** : en symétrie centrale, on ne plie pas, on fait un demi-tour.
- **Reporter la longueur du mauvais côté** : $A'$ est de l'autre côté de $O$, sur la droite $(AO)$.
- **Croire que le symétrique d'une droite la coupe** : il lui est parallèle (ou confondu si elle passe par $O$).
- **Oublier que $O$ est son propre symétrique**.
