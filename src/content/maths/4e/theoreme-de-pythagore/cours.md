---
titre: Le théorème de Pythagore et sa réciproque
court: Théorème de Pythagore
description: Le théorème de Pythagore pour calculer une longueur dans un triangle rectangle, la racine carrée, la réciproque pour prouver qu'un triangle est rectangle, expliqués avec un puzzle de carrés et une corde à nœuds, avec des exercices corrigés pas à pas. 4e maths.
ordre: 7
suivant: theoreme-de-thales-dans-le-triangle
publie: 2026-11-23T01:13:00
video:
  youtube: ""
piege: >-
  **L'hypoténuse est toujours le côté en face de l'angle droit, et c'est elle qui est seule.** $BC^2 = AB^2 + AC^2$ si l'angle droit est en $A$. Si on se trompe de côté, le résultat est faux sans qu'on s'en aperçoive.
pdf:
  cours: /pdf/maths/4e/theoreme-de-pythagore-cours.pdf
  fiche: /pdf/maths/4e/theoreme-de-pythagore-fiche.pdf
  exercices: /pdf/maths/4e/theoreme-de-pythagore-exercices.pdf
---

## Le problème

Un parc rectangulaire mesure 120 m de long et 50 m de large. Pour aller d'un coin au coin opposé, Inès longe les bords. Hugo, lui, coupe en diagonale. Combien de mètres Hugo gagne-t-il ?

## L'idée : le puzzle des carrés

Dessine un triangle rectangle, puis construis un carré sur chacun de ses trois côtés. Miracle : les deux petits carrés, découpés en morceaux, **remplissent exactement** le grand carré, celui construit sur le plus grand côté.

C'est le théorème de Pythagore : **l'aire du grand carré est la somme des aires des deux petits**. Et un carré construit sur un côté de longueur $a$ a pour aire $a^2$.

## Le vocabulaire

<div class="encadre">

Dans un triangle rectangle, le côté **opposé à l'angle droit** s'appelle l'**hypoténuse**. C'est le plus long des trois côtés.

</div>

## Le théorème de Pythagore

<div class="encadre">

Si le triangle $ABC$ est **rectangle en $A$**, alors
$$\cbleu{BC^2} = \corange{AB^2} + \corange{AC^2}.$$
Le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.

</div>

**La racine carrée** : si $BC^2 = 25$, alors $BC = \sqrt{25} = 5$ (une longueur est positive). La touche $\sqrt{\ }$ de la calculatrice donne une valeur exacte ou approchée.

**Calculer l'hypoténuse** : on **additionne** les carrés. **Calculer un autre côté** : on **soustrait**. Exemple : hypoténuse 10, un côté 6, l'autre vaut $\sqrt{100 - 36} = \sqrt{64} = 8$.

## La réciproque

<div class="encadre">

Dans un triangle $ABC$ dont $[BC]$ est le plus grand côté :

- si $BC^2 = AB^2 + AC^2$, alors le triangle est **rectangle en $A$** (réciproque) ;
- si $BC^2 \ne AB^2 + AC^2$, alors le triangle **n'est pas rectangle** (contraposée).

</div>

Les bâtisseurs de l'Antiquité utilisaient une **corde à 13 nœuds** régulièrement espacés : en formant un triangle de côtés 3, 4 et 5 intervalles, ils obtenaient un angle droit parfait, car $3^2 + 4^2 = 9 + 16 = 25 = 5^2$.

**Méthode** : on calcule séparément le carré du plus grand côté, et la somme des carrés des deux autres, puis on compare.


## Bien rédiger

Une rédaction complète comporte toujours trois temps : **ce qu'on sait**, **la propriété utilisée**, **le calcul**.

> Le triangle $EFG$ est rectangle en $E$, donc, d'après le théorème de Pythagore :
> $FG^2 = EF^2 + EG^2$.

Repère bien l'**hypoténuse** avant d'écrire l'égalité : c'est le côté en face de l'angle droit, et il est **seul** de son côté du signe égal.

## Valeur exacte, valeur approchée

Souvent, la racine carrée ne tombe pas juste. Si $BC^2 = 50$, alors $BC = \sqrt{50}$ : c'est la **valeur exacte**. La calculatrice donne $7{,}0710678\ldots$ : on écrit $BC \approx 7{,}07$ cm, **arrondi au centième**. On garde la valeur exacte le plus longtemps possible et on n'arrondit qu'à la fin.

## Document : la tablette Plimpton 322

<figure class="document">
<a href="/documents/maths/4e/theoreme-de-pythagore-1.webp"><img src="/documents/maths/4e/theoreme-de-pythagore-1.webp" width="960" height="665" alt="Tablette d&#x27;argile rectangulaire, cassée sur le bord gauche, couverte de colonnes de signes cunéiformes" loading="lazy" decoding="async"></a>
<figcaption><strong>La tablette Plimpton 322, Babylone, vers 1800 avant notre ère.</strong> Université Columbia, New York. <span class="credit">Auteur inconnu, université Columbia. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Plimpton_322.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : cette petite tablette d'argile, écrite en signes cunéiformes, contient un tableau de quatre colonnes de nombres, écrits en base 60. Les chercheurs y ont reconnu des listes de nombres entiers liés aux triangles rectangles, comme 119, 120 et 169 : on a bien $119^2 + 120^2 = 169^2$.

**Ce qu'il faut comprendre** : les scribes babyloniens connaissaient la relation entre les côtés d'un triangle rectangle **plus de mille ans avant Pythagore**, qui vivait vers 500 avant notre ère. On ne sait pas exactement à quoi servait cette tablette : table de calcul, exercices pour élèves ? Mais elle montre que le « théorème de Pythagore » a été découvert et utilisé bien avant d'être démontré par les Grecs.

## Exemple guidé

Le triangle $RST$ a pour côtés $RS = 8$ cm, $ST = 17$ cm et $RT = 15$ cm. Est-il rectangle ?

1. **Le plus grand côté** est $[ST]$ : s'il y a un angle droit, il est en $R$.
2. **Son carré** : $ST^2 = 17^2 = 289$.
3. **Somme des deux autres carrés** : $RS^2 + RT^2 = 64 + 225 = 289$.
4. **Comparer** : les deux résultats sont égaux.
5. **Conclusion** : d'après la réciproque du théorème de Pythagore, <mark>le triangle $RST$ est rectangle en $R$</mark>.

## Retour au problème

Le parc est un rectangle : la diagonale est l'hypoténuse d'un triangle rectangle de côtés 120 m et 50 m.

$$
d^2 = 120^2 + 50^2 = 14\,400 + 2\,500 = 16\,900 \quad \text{donc} \quad d = \sqrt{16\,900} = 130
$$

Inès parcourt $120 + 50 = 170$ m, Hugo 130 m. <mark>Hugo gagne 40 m</mark>.

En 3e, la [trigonométrie](/maths/3e/trigonometrie/cours/) permet de calculer des longueurs dans un triangle rectangle quand on connaît un angle.

## Les pièges

- **Utiliser le théorème dans un triangle non rectangle** : il ne marche que s'il y a un angle droit.
- **Mal placer l'hypoténuse** : elle est seule d'un côté de l'égalité.
- **Additionner au lieu de soustraire** pour un petit côté : $AB^2 = BC^2 - AC^2$.
- **Oublier la racine carrée** : $BC^2 = 25$ donne $BC = 5$, pas 25.
- **Arrondir trop tôt** : on arrondit seulement le résultat final.
