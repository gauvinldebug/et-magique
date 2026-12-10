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

Tu cherches un mot avec Ctrl+F dans un livre de 500 pages. Un biologiste cherche une séquence de 20 lettres dans un génome humain de 3 milliards de bases. Un antivirus cherche des milliers de signatures dans chaque fichier. L'idée la plus simple, essayer toutes les positions une par une, fonctionne, mais devient trop lente sur de très longs textes. Peut-on chercher sans lire chaque lettre ?

## L'idée : le pochoir qui glisse

Imagine un pochoir portant le motif, que tu fais glisser le long de la page. La méthode naïve avance toujours d'une seule case. La méthode maline regarde la lettre de la page qui se trouve sous le **bout** du pochoir. Si cette lettre n'existe nulle part dans le motif, aucune position qui la recouvre ne peut convenir : on peut sauter d'un coup toute la longueur du pochoir. On ne lit même pas les lettres qu'on a sautées.

## La recherche naïve

On essaie chaque position de départ `i` dans le texte. À chaque position, on compare le motif au texte lettre par lettre, de gauche à droite, et on s'arrête dès qu'une lettre diffère.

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

La fonction renvoie la liste des positions où le motif apparaît. Elle est simple et toujours juste.

**Son coût.** Il y a environ $n$ positions de départ, et à chacune on peut comparer jusqu'à $m$ lettres. Dans le pire des cas, cela fait de l'ordre de $n \times m$ comparaisons. Pour un génome de 3 milliards de lettres et un motif de 20 lettres, cela peut atteindre 60 milliards de comparaisons. En pratique, on s'arrête souvent dès la première lettre, mais on passe quand même par **chaque** position du texte.

## L'algorithme de Boyer-Moore-Horspool

Cet algorithme, au programme dans sa version simplifiée due à Horspool (1980), repose sur deux idées.

<div class="encadre">

1. On aligne le motif sur le texte et on compare **de droite à gauche**, en commençant par la dernière lettre du motif.
2. Si toutes les lettres correspondent, on a trouvé une occurrence.
3. Sinon, on regarde la lettre du texte alignée avec la **dernière** case du motif, et on décale le motif vers la droite selon une **table des décalages** calculée à l'avance.

</div>

**Pourquoi comparer à partir de la fin ?** Parce que c'est la lettre du texte sous la fin du motif qui décide du saut. Si elle n'apparaît pas dans le motif, on sait tout de suite qu'on peut sauter de $m$ cases.

**La table des décalages.** Pour chaque lettre du motif (sauf la dernière case), on note sa distance à la fin du motif. Si une lettre apparaît plusieurs fois, on garde sa position la plus à droite, c'est-à-dire le plus petit décalage, pour ne jamais sauter par-dessus une occurrence. Une lettre absente du motif donne le décalage maximal, $m$.

Pour le motif `CGAT` ($m = 4$) :

| Lettre | C | G | A | autre (dont T) |
|---|---|---|---|---|
| Décalage | 3 | 2 | 1 | 4 |

Le `T` final n'est pas compté : sinon il donnerait un décalage de 0, et l'algorithme ne bougerait plus.

En Python, la table se calcule une seule fois, avant la recherche :

```python
def table_sauts(motif):
    m = len(motif)
    d = {}
    for i in range(m - 1):
        d[motif[i]] = m - 1 - i
    return d
```

Le parcours de gauche à droite garantit qu'une lettre répétée garde la valeur de sa dernière apparition. Pendant la recherche, `d.get(lettre, m)` donne le décalage, avec $m$ par défaut pour une lettre absente.

## Pourquoi c'est rapide

Sur un texte ordinaire, la plupart des lettres du texte n'apparaissent pas dans le motif, ou seulement au début. L'algorithme avance donc souvent par bonds de $m$ cases et ne lit qu'une petite partie du texte. <mark>Plus le motif est long et l'alphabet varié, plus les sauts sont grands.</mark> C'est l'inverse de l'intuition : chercher un long mot dans un livre va plus vite que chercher un mot court.

Avec un alphabet très réduit, comme les 4 lettres de l'ADN, les sauts sont plus petits, car presque toutes les lettres apparaissent dans le motif. L'algorithme reste correct, mais son avantage diminue. Dans le pire des cas, il ne fait pas mieux que la méthode naïve.

## Exemple guidé

Cherche le motif `CGAT` dans le texte `ACGTTCGATC` avec Horspool (positions numérotées à partir de 0).

1. **Position 0** : sous le motif, le texte affiche `ACGT`. On compare de droite à gauche : `T` = `T`, puis `G` ≠ `A`. Échec. La lettre du texte sous la dernière case est `T`, absente de la table : décalage 4.
2. **Position 4** : sous le motif, `TCGA`. Dernière case : `A` ≠ `T`. Échec immédiat. La lettre sous la dernière case est `A` : décalage 1.
3. **Position 5** : sous le motif, `CGAT`. Les quatre lettres correspondent : occurrence trouvée.
4. **Bilan** : <mark>le motif est trouvé en position 5 après seulement 3 alignements</mark>, contre 6 pour la méthode naïve, qui aurait testé les positions 0, 1, 2, 3, 4 et 5.

## Retour au problème

La recherche naïve passe par chaque position du texte : environ $n \times m$ comparaisons dans le pire cas. <mark>Boyer-Moore-Horspool saute les positions impossibles</mark> grâce à une table calculée une seule fois à partir du motif. C'est l'idée qu'utilisent, sous des formes plus évoluées, les fonctions de recherche des éditeurs de texte et des outils comme `grep`.

## Les pièges

- Comparer de gauche à droite dans Horspool : la règle des décalages repose sur la dernière lettre.
- Compter la dernière case du motif dans la table : son décalage serait 0.
- Donner un décalage de 1 à une lettre absente du motif : elle donne le décalage maximal $m$.
- Pour une lettre répétée dans le motif, garder sa position la plus à droite (le plus petit décalage).
