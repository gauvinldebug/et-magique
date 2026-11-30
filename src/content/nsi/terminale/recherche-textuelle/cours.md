---
titre: "La recherche textuelle"
court: "Recherche textuelle"
description: "Recherche d'un motif dans un texte, algorithme naïf et son coût, algorithme de Boyer-Moore-Horspool avec comparaison de droite à gauche et table des décalages, exemples en génomique et dans un éditeur de texte, expliqués avec un pochoir que l'on fait glisser sur une page. Exercices corrigés. Spécialité NSI de terminale."
ordre: 15
publie: 2026-11-28T13:15:00
video:
  youtube: ""
piege: "**Boyer-Moore compare le motif de droite à gauche**, mais le fait glisser de gauche à droite sur le texte. Inverser l'un des deux sens fausse les décalages."
pdf:
  cours: /pdf/nsi/terminale/recherche-textuelle-cours.pdf
  fiche: /pdf/nsi/terminale/recherche-textuelle-fiche.pdf
  exercices: /pdf/nsi/terminale/recherche-textuelle-exercices.pdf
suivant: calculabilite
---

## Le problème

Chercher un mot avec Ctrl+F dans un livre, ou une séquence de 20 lettres dans un génome de 3 milliards de bases. L'idée simple, essayer toutes les positions, devient trop lente sur de très longs textes.

## L'idée : le pochoir qui glisse

On fait glisser un pochoir portant le motif le long de la page. Méthode naïve : on avance toujours d'une case. Méthode maline : on regarde la lettre de la page sous le **bout** du pochoir. Si cette lettre n'existe pas dans le motif, aucune position qui la recouvre ne peut marcher : on saute d'un coup toute la longueur du pochoir.

## La recherche naïve

```python
def recherche_naive(texte, motif):
    n, m = len(texte), len(motif)
    positions = []
    for i in range(n - m + 1):
        j = 0
        while j < m and texte[i + j] == motif[j]:
            j += 1
        if j == m:
            positions.append(i)
    return positions
```

Dans le pire des cas, environ $n \times m$ comparaisons.

## Boyer-Moore-Horspool

<div class="encadre">

1. On aligne le motif au début du texte et on compare **de droite à gauche**.
2. Si tout correspond, on a trouvé une occurrence.
3. Sinon, on regarde la lettre du texte alignée avec la **dernière** case du motif, et on décale le motif selon la **table des décalages**.

</div>

La table donne, pour chaque lettre, sa distance à la fin du motif (dernière case exclue). Une lettre absente du motif fait décaler de toute la longueur $m$.

Pour le motif `CGAT` :

| Lettre | C | G | A | autre (dont T) |
|---|---|---|---|---|
| Décalage | 3 | 2 | 1 | 4 |

<mark>Plus le motif est long et l'alphabet varié, plus les sauts sont grands</mark> : on lit souvent moins d'une lettre sur deux du texte.



## Le coût de la recherche naïve

Pour chercher un motif de longueur $m$ dans un texte de longueur $n$, la méthode naïve essaie chaque position de départ, soit environ $n$ positions, et compare jusqu'à $m$ caractères à chacune. Dans le pire cas, cela fait de l'ordre de $n \times m$ comparaisons. Pour un génome de 3 milliards de lettres et un motif de 20 lettres, c'est beaucoup.

## L'idée de Boyer-Moore : comparer à l'envers et sauter

Boyer-Moore compare le motif au texte **en partant de la fin du motif**. Quand un caractère ne correspond pas, on regarde le caractère du texte en face de la dernière lettre du motif :

- s'il **n'apparaît pas** dans le motif, on peut décaler le motif de toute sa longueur, puisqu'aucune position intermédiaire ne peut convenir ;
- s'il apparaît, on décale le motif pour aligner sa **dernière occurrence** dans le motif avec ce caractère.

On précalcule ces décalages dans une **table des sauts**, une seule fois.

```python
def table_sauts(motif):
    m = len(motif)
    d = {}
    for i in range(m - 1):
        d[motif[i]] = m - 1 - i
    return d
```

Pour le motif `"CHAT"`, la table donne `C : 3`, `H : 2`, `A : 1`, et toute autre lettre provoque un saut de 4.

## Pourquoi c'est rapide

Sur un texte ordinaire, la plupart des caractères du texte n'apparaissent pas dans le motif : l'algorithme avance par bonds de $m$ caractères. Plus le motif est **long**, plus les sauts sont grands, et plus la recherche est rapide. C'est l'inverse de l'intuition : chercher un long mot va plus vite que chercher un mot court.

## Exemple guidé

Cherche le motif `CGAT` dans le texte `ACGTTCGATC` avec Horspool (positions numérotées à partir de 0).

1. **Position 0** : sous le motif, `ACGT`. On compare de droite à gauche : `T` = `T`, puis `G` ≠ `A`. Échec. La lettre du texte sous la dernière case est `T` : décalage 4.
2. **Position 4** : sous le motif, `TCGA`. Dernière case : `A` ≠ `T`. Échec. La lettre sous la dernière case est `A` : décalage 1.
3. **Position 5** : sous le motif, `CGAT`. Les quatre lettres correspondent.
4. **Conclusion** : <mark>le motif est trouvé en position 5, après seulement 3 alignements</mark>, contre 6 pour la méthode naïve qui avance case par case.

## Les pièges

- Comparer de gauche à droite dans Boyer-Moore : la règle des décalages ne marche plus.
- Dans la table, la dernière lettre du motif n'est pas prise en compte (sinon décalage nul).
- Une lettre absente du motif donne le décalage maximal $m$, pas 1.
