---
titre: "Parallélogrammes"
court: "Parallélogrammes"
description: "Définition du parallélogramme, propriétés des côtés, des angles et des diagonales, reconnaître un parallélogramme, rectangle, losange et carré comme parallélogrammes particuliers, aire, expliqués avec un rideau de fer qui se déforme. Exercices corrigés. 5e maths."
ordre: 11
suivant: prismes-et-cylindres
publie: 2026-11-28T15:28:00
video:
  youtube: ""
piege: "**Un quadrilatère avec deux côtés opposés de même longueur n'est pas forcément un parallélogramme.** Il faut que ces deux côtés soient aussi parallèles, ou que les deux paires de côtés opposés aient la même longueur."
pdf:
  cours: /pdf/maths/5e/parallelogrammes-cours.pdf
  fiche: /pdf/maths/5e/parallelogrammes-fiche.pdf
  exercices: /pdf/maths/5e/parallelogrammes-exercices.pdf
---

## Le problème

Une étagère pliante, un rideau de fer, une lampe d'architecte : leurs bras forment des quadrilatères qui se déforment sans jamais perdre leurs côtés parallèles. Comment prouver qu'un quadrilatère est un parallélogramme, et calculer son aire ?

## L'idée : le rideau de fer

Le rideau de fer d'un magasin est fait de losanges articulés. Quand on le tire, ils s'aplatissent ou s'ouvrent, mais leurs côtés opposés restent toujours parallèles. Ce sont des parallélogrammes qui changent de forme sans changer de nature.

## La définition

<div class="encadre">

Un **parallélogramme** est un quadrilatère dont les **côtés opposés sont parallèles deux à deux**.
$ABCD$ est un parallélogramme si $(AB) \parallel (DC)$ et $(AD) \parallel (BC)$.

</div>

Le nom se lit dans l'ordre des sommets, en tournant : dans $ABCD$, $A$ est opposé à $C$, et $B$ à $D$.

## Les propriétés

Si un quadrilatère est un parallélogramme, alors :

<div class="etape o">

- ses **diagonales se coupent en leur milieu** ;
- ses **côtés opposés ont la même longueur** ;
- ses **angles opposés ont la même mesure** ;
- deux **angles consécutifs** sont supplémentaires (leur somme fait 180°) ;
- il a un **centre de symétrie** : le point d'intersection des diagonales.

</div>

## Reconnaître un parallélogramme

Pour prouver qu'un quadrilatère est un parallélogramme, il suffit de montrer **une** des propriétés suivantes :

- ses côtés opposés sont parallèles deux à deux (définition) ;
- ses diagonales ont le même milieu ;
- ses côtés opposés ont la même longueur deux à deux (s'il n'est pas croisé) ;
- deux côtés opposés sont parallèles **et** de même longueur.

## Les parallélogrammes particuliers

| Figure | Propriété en plus |
|---|---|
| Rectangle | un angle droit |
| Losange | deux côtés consécutifs égaux |
| Carré | rectangle et losange |

Le **rectangle** a des diagonales de même longueur ; le **losange** a des diagonales perpendiculaires ; le **carré** cumule tout.

## L'aire

<div class="encadre">

$$\mathcal{A} = \cbleu{b} \times \corange{h}$$
où $b$ est la longueur d'un côté (la base) et $h$ la **hauteur** relative à ce côté : la distance entre ce côté et le côté opposé, mesurée perpendiculairement.

</div>

Pourquoi ? On découpe un triangle d'un côté et on le recolle de l'autre : on obtient un rectangle de mêmes base et hauteur.


## Rédiger une démonstration

Pour démontrer qu'un quadrilatère est un parallélogramme, on écrit trois phrases :

1. **Ce que l'on sait** : « Les diagonales $[AC]$ et $[BD]$ du quadrilatère $ABCD$ se coupent en leur milieu $O$. »
2. **La propriété utilisée** : « Or, si les diagonales d'un quadrilatère se coupent en leur milieu, alors c'est un parallélogramme. »
3. **La conclusion** : « Donc $ABCD$ est un parallélogramme. »

## Les propriétés en un tableau

<div class="encadre">

| Quadrilatère | Côtés | Diagonales | Angles |
|---|---|---|---|
| parallélogramme | opposés parallèles et égaux | même milieu | opposés égaux |
| rectangle | idem | même milieu, même longueur | quatre angles droits |
| losange | quatre côtés égaux | même milieu, perpendiculaires | opposés égaux |
| carré | quatre côtés égaux | même milieu, même longueur, perpendiculaires | quatre angles droits |

</div>

Le carré est à la fois un rectangle et un losange : il a toutes leurs propriétés.

## Les angles consécutifs

Dans un parallélogramme, deux angles **consécutifs** (qui se suivent) sont **supplémentaires** : leur somme vaut 180°. Si un angle mesure 70°, ses voisins mesurent 110°, et l'angle opposé 70°.

## Construire un parallélogramme

Avec trois sommets $A$, $B$, $C$ connus, on place $D$ de deux façons : en traçant la parallèle à $(AB)$ passant par $C$ et la parallèle à $(BC)$ passant par $A$, ou au compas, en reportant $AB$ depuis $C$ et $BC$ depuis $A$.

## Exemple guidé

$ABCD$ est un quadrilatère dont les diagonales $[AC]$ et $[BD]$ se coupent en $O$, avec $OA = OC = 4$ cm et $OB = OD = 3$ cm. De plus, $(AC) \perp (BD)$.

1. Les diagonales ont le même milieu $O$, donc $ABCD$ est un **parallélogramme**.
2. Ses diagonales sont perpendiculaires, donc c'est un **losange**.
3. Ses diagonales mesurent 8 cm et 6 cm : elles ne sont pas égales, ce n'est pas un carré.

## Retour au problème

Dans le rideau de fer, les barres sont fixées en leur milieu et aux extrémités : chaque losange garde des côtés égaux, donc reste un parallélogramme, quelle que soit l'ouverture. Seule sa **hauteur** change, et donc son aire : plus on tire, plus il s'aplatit et plus l'aire diminue.

## Les pièges

- L'aire n'est pas $\text{côté} \times \text{côté}$ : il faut la **hauteur**, perpendiculaire à la base.
- Un parallélogramme n'a pas d'axe de symétrie en général, seulement un centre.
- Dans une démonstration, cite toujours la propriété utilisée.
