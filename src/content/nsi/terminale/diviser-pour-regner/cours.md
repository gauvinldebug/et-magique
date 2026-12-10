---
titre: "Diviser pour régner"
court: "Diviser pour régner"
description: "Méthode diviser pour régner en trois étapes (diviser, résoudre, combiner), tri fusion et fusion de deux listes triées, coût en n log n comparé au tri par insertion, recherche dichotomique récursive, expliqués avec un tas de copies à trier à plusieurs. Exercices corrigés. Spécialité NSI de terminale."
ordre: 13
publie: 2026-11-28T13:13:00
video:
  youtube: ""
piege: "**La fusion de deux listes triées ne consiste pas à les mettre bout à bout.** Il faut comparer les premiers éléments à chaque étape pour garder l'ordre."
pdf:
  cours: /pdf/nsi/terminale/diviser-pour-regner-cours.pdf
  fiche: /pdf/nsi/terminale/diviser-pour-regner-fiche.pdf
  exercices: /pdf/nsi/terminale/diviser-pour-regner-exercices.pdf
suivant: programmation-dynamique
---

## Le problème

Trier un million de valeurs avec le tri par insertion demande, dans le pire des cas, de l'ordre de $10^{12}$ comparaisons : plusieurs heures de calcul. Pourtant, le tri intégré de Python range ce million de valeurs en moins d'une seconde. Son secret n'est pas un ordinateur plus rapide, c'est une meilleure méthode : ne jamais attaquer le gros problème de front.

## L'idée : trier les copies à plusieurs

Un professeur doit classer 200 copies par ordre alphabétique. Seul, il les insérerait une à une dans un tas déjà rangé, en cherchant à chaque fois la bonne place : c'est long. Il préfère couper le tas en deux et confier chaque moitié à un collègue. Chaque collègue fait de même, et ainsi de suite, jusqu'à des tas d'une seule copie. Un tas d'une copie est déjà trié : il n'y a rien à faire.

Ensuite, on remonte. Deux collègues qui ont chacun un tas trié les réunissent en un seul tas trié. Pour cela, ils n'ont pas besoin de tout relire : il suffit de regarder la copie du dessus de chaque tas et de poser la première dans l'ordre alphabétique. Le travail difficile, trier, est remplacé par un travail facile, réunir deux tas déjà rangés.

## La méthode

<div class="encadre">

**Diviser pour régner** se fait en trois étapes :

1. **diviser** le problème en sous-problèmes plus petits, de même nature ;
2. **résoudre** chaque sous-problème, le plus souvent par un appel récursif, jusqu'à un cas de base qu'on sait traiter directement ;
3. **combiner** les solutions des sous-problèmes pour obtenir celle du problème de départ.

</div>

La méthode n'est intéressante que si l'étape « combiner » coûte peu. Dans le tri fusion, c'est le cas : réunir deux listes triées est rapide. C'est toute la différence avec un découpage qui ne ferait que déplacer la difficulté.

## La fusion de deux listes triées

Le cœur du tri fusion est la fonction qui réunit deux listes **déjà triées** en une seule liste triée. On garde un indice `i` dans la liste `a` et un indice `j` dans la liste `b`. À chaque tour, on compare `a[i]` et `b[j]`, on recopie le plus petit dans le résultat et on avance dans la liste d'où il vient.

```python
def fusion(a, b):
    res = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            res.append(a[i])
            i += 1
        else:
            res.append(b[j])
            j += 1
    return res + a[i:] + b[j:]
```

Quand l'une des deux listes est épuisée, la boucle s'arrête. Les éléments qui restent dans l'autre sont déjà triés et tous plus grands que ceux déjà placés : on les ajoute à la fin d'un coup, c'est le rôle de `a[i:] + b[j:]` (l'une des deux tranches est vide).

Par exemple, `fusion([1, 4, 7], [2, 3, 9, 10])` compare 1 et 2 (on prend 1), puis 4 et 2 (on prend 2), 4 et 3 (on prend 3), 4 et 9 (on prend 4), 7 et 9 (on prend 7). La première liste est vide : on ajoute 9 et 10. Résultat : $[1, 2, 3, 4, 7, 9, 10]$, en seulement 5 comparaisons. <mark>Une fusion de deux listes qui totalisent $n$ éléments coûte au plus $n$ comparaisons.</mark>

## Le tri fusion

Le tri fusion applique la méthode à la lettre : diviser la liste en deux moitiés, trier chaque moitié par un appel récursif, fusionner les deux moitiés triées.

```python
def tri_fusion(t):
    if len(t) <= 1:          # cas de base : déjà trié
        return t
    m = len(t) // 2          # diviser
    gauche = tri_fusion(t[:m])   # résoudre
    droite = tri_fusion(t[m:])
    return fusion(gauche, droite)   # combiner
```

Le cas de base est essentiel : une liste vide ou d'un seul élément est triée, on la renvoie telle quelle. Sans lui, la fonction se couperait en deux indéfiniment. Chaque appel travaille sur une liste deux fois plus courte : la taille diminue strictement, donc la récursion se termine.

## Pourquoi environ $n \log_2 n$ comparaisons

Représente les appels comme un arbre. En haut, une liste de $n$ éléments. Au niveau suivant, deux listes de $n/2$. Puis quatre listes de $n/4$, et ainsi de suite jusqu'à des listes d'un élément. Combien de fois peut-on diviser $n$ par 2 avant d'arriver à 1 ? Environ $\log_2 n$ fois : pour $n = 1\,024$, c'est 10 fois, car $2^{10} = 1\,024$.

À chaque niveau de cet arbre, les fusions traitent en tout les $n$ éléments, une seule fois chacun : au plus $n$ comparaisons par niveau. Avec $\log_2 n$ niveaux, on obtient un coût de l'ordre de $n \log_2 n$.

<div class="encadre">

| $n$ | insertion (≈ $n^2$) | fusion (≈ $n \log_2 n$) |
|---|---|---|
| 1 000 | 1 000 000 | 10 000 |
| 1 000 000 | $10^{12}$ | $2 \times 10^7$ |

</div>

Pour un million de valeurs, le tri fusion fait environ cinquante mille fois moins de comparaisons que le tri par insertion. C'est ce qui sépare quelques heures de quelques dixièmes de seconde. Le tri par insertion reste pourtant utile pour de très petites listes ou des listes presque triées : là, il ne fait presque rien.

## Un autre exemple : la recherche dichotomique

Chercher une valeur dans un tableau **trié**, c'est aussi diviser pour régner. On compare la valeur cherchée à l'élément du milieu ; selon le résultat, on ne garde que la moitié gauche ou la moitié droite, et on recommence.

```python
def dicho(t, x, debut, fin):
    if debut > fin:              # zone vide : absent
        return False
    m = (debut + fin) // 2
    if t[m] == x:
        return True
    if x < t[m]:
        return dicho(t, x, debut, m - 1)
    return dicho(t, x, m + 1, fin)
```

On l'appelle avec `dicho(t, x, 0, len(t) - 1)`. Ici, il n'y a rien à combiner : la réponse de la moitié gardée est la réponse finale. Comme on divise la zone par deux à chaque appel, il faut environ $\log_2 n$ appels : une vingtaine pour un million de valeurs.

## Un troisième exemple : l'exponentiation rapide

Pour calculer $x^n$, la méthode naïve fait $n - 1$ multiplications. Diviser pour régner utilise deux règles : $x^n = (x^{n/2})^2$ si $n$ est pair, et $x^n = x \times x^{n-1}$ si $n$ est impair. Le calcul de $x^{n/2}$ n'est fait qu'une fois, puis on le multiplie par lui-même. Pour $x^{1000}$, cela demande 15 multiplications au lieu de 999.

## Exemple guidé

Déroule `tri_fusion([5, 2, 8, 1, 9, 3])` et compte les comparaisons de la dernière fusion.

1. **Diviser** : $m = 3$, on obtient $[5, 2, 8]$ et $[1, 9, 3]$.
2. **Moitié gauche** : $[5, 2, 8]$ se coupe en $[5]$ et $[2, 8]$. $[2, 8]$ se coupe en $[2]$ et $[8]$, fusionnés en $[2, 8]$. Puis `fusion([5], [2, 8])` donne $[2, 5, 8]$.
3. **Moitié droite** : $[1, 9, 3]$ se coupe en $[1]$ et $[9, 3]$. $[9, 3]$ devient $[3, 9]$, puis `fusion([1], [3, 9])` donne $[1, 3, 9]$.
4. **Dernière fusion** : `fusion([2, 5, 8], [1, 3, 9])`. On compare 2 et 1 (on prend 1), 2 et 3 (2), 5 et 3 (3), 5 et 9 (5), 8 et 9 (8). La liste de gauche est vide : on ajoute 9.
5. **Conclusion** : <mark>on obtient $[1, 2, 3, 5, 8, 9]$ avec 5 comparaisons pour la dernière fusion.</mark> Chaque fusion ne compare que les têtes des deux listes, parce qu'elles sont déjà triées.

## Retour au problème

Le tri par insertion compare chaque nouvelle valeur à beaucoup de valeurs déjà rangées. Le tri fusion, lui, ne compare jamais que des têtes de listes triées, sur environ $\log_2 n$ niveaux. Pour un million de valeurs, on passe de $10^{12}$ à environ $2 \times 10^7$ comparaisons : c'est ce genre de méthode que les langages utilisent pour leurs tris intégrés.

## Les pièges

- Oublier le cas de base (liste de taille 0 ou 1) : la récursion ne s'arrête jamais.
- Fusionner en mettant les listes bout à bout : `[2, 5, 8] + [1, 3, 9]` n'est pas trié. Il faut comparer les têtes à chaque étape.
- Oublier d'ajouter le reste de la liste non épuisée à la fin de la fusion : des éléments disparaissent.
- La dichotomie ne marche que sur un tableau **trié**.
- Le tri fusion crée de nouvelles listes : il utilise plus de mémoire qu'un tri qui travaille en place.
