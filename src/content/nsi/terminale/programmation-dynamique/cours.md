---
titre: "La programmation dynamique"
court: "Programmation dynamique"
description: "Sous-problèmes qui se répètent, suite de Fibonacci naïve et mémoïsée, dictionnaire de mémoïsation, méthode ascendante avec un tableau, problème du rendu de monnaie optimal, comparaison avec l'algorithme glouton, expliqués avec un carnet où l'on note les calculs déjà faits. Exercices corrigés. Spécialité NSI de terminale."
ordre: 14
publie: 2026-11-28T13:14:00
video:
  youtube: ""
piege: "**La programmation dynamique ne sert que si les sous-problèmes se répètent.** Pour le tri fusion, chaque moitié est différente : mémoriser ne ferait rien gagner."
pdf:
  cours: /pdf/nsi/terminale/programmation-dynamique-cours.pdf
  fiche: /pdf/nsi/terminale/programmation-dynamique-fiche.pdf
  exercices: /pdf/nsi/terminale/programmation-dynamique-exercices.pdf
suivant: recherche-textuelle
---

## Le problème

La suite de Fibonacci : $F_0 = 0$, $F_1 = 1$, $F_n = F_{n-1} + F_{n-2}$. La fonction récursive directe met plusieurs secondes pour $F_{40}$ et des années pour $F_{100}$. Pourtant le calcul à la main est rapide. Où passe le temps ?

## L'idée : le carnet de calculs

Pour calculer $F_{40}$, la fonction naïve calcule $F_{38}$ dans une branche, puis le recalcule entièrement dans une autre, et ainsi de suite : des milliards de fois les mêmes calculs. Avec un carnet où l'on note chaque résultat la première fois, on n'a jamais à le refaire : on regarde dans le carnet.

## Le principe

<div class="encadre">

La **programmation dynamique** s'applique quand un problème se découpe en **sous-problèmes qui se répètent**. On calcule chaque sous-problème **une seule fois** et on **mémorise** son résultat.

</div>

## Version descendante : la mémoïsation

```python
memo = {}

def fibo(n):
    if n <= 1:
        return n
    if n not in memo:
        memo[n] = fibo(n - 1) + fibo(n - 2)
    return memo[n]
```

Chaque valeur de 0 à $n$ est calculée une fois : environ $n$ opérations au lieu d'un nombre qui double à chaque rang.

## Version ascendante : le tableau

On part des petits cas et on remplit un tableau jusqu'au cas voulu :

```python
def fibo(n):
    f = [0, 1]
    for i in range(2, n + 1):
        f.append(f[i - 1] + f[i - 2])
    return f[n]
```

## Le rendu de monnaie optimal

Avec des pièces de 1, 6 et 10, comment rendre 12 avec le moins de pièces ? L'algorithme glouton prend d'abord la plus grosse pièce : 10 + 1 + 1, soit 3 pièces. Or 6 + 6 n'en utilise que 2.

En programmation dynamique, `nb[s]` est le nombre minimal de pièces pour la somme `s` :

```python
def rendu(pieces, somme):
    nb = [0] + [float("inf")] * somme
    for s in range(1, somme + 1):
        for p in pieces:
            if p <= s:
                nb[s] = min(nb[s], nb[s - p] + 1)
    return nb[somme]
```

<mark>On essaie toutes les pièces pour chaque somme, mais chaque sous-somme n'est calculée qu'une fois.</mark>

**Suivons le tableau à la main.** On remplit `nb` de 0 à 12. Pour les sommes de 1 à 5, seule la pièce de 1 est utilisable : `nb[s] = s`. Pour 6, on peut prendre une pièce de 6 et il reste 0 : `nb[6] = nb[0] + 1 = 1`. Les sommes de 7 à 9 valent alors 2, 3 et 4 (une pièce de 6 plus des pièces de 1). Pour 10, la pièce de 10 donne `nb[10] = 1`. Pour 11 : avec la pièce de 10, il reste 1, d'où `nb[1] + 1 = 2`. Enfin pour 12, on compare trois possibilités :

- avec une pièce de 1, il reste 11 : `nb[11] + 1 = 3` ;
- avec une pièce de 6, il reste 6 : `nb[6] + 1 = 2` ;
- avec une pièce de 10, il reste 2 : `nb[2] + 1 = 3`.

Le minimum est 2 : c'est bien 6 + 6. Le glouton s'est trompé parce qu'il a choisi la pièce de 10 sans regarder ce qu'il restait ensuite ; la programmation dynamique, elle, compare toutes les dernières pièces possibles en s'appuyant sur des résultats déjà sûrs.

## Un autre exemple : compter les chemins dans une grille

Un robot part du coin en haut à gauche d'une grille de $n$ lignes et $m$ colonnes. Il ne peut aller que **vers la droite** ou **vers le bas**. Combien de chemins mènent au coin en bas à droite ?

**Les sous-problèmes.** Pour arriver dans la case $(i, j)$, le robot vient soit de la case au-dessus $(i-1, j)$, soit de la case à gauche $(i, j-1)$. Donc :
$$\text{chemins}(i, j) = \text{chemins}(i-1, j) + \text{chemins}(i, j-1).$$

Sur la première ligne et la première colonne, il n'y a qu'un seul chemin.

```python
def nb_chemins(n, m):
    t = [[1] * m for _ in range(n)]
    for i in range(1, n):
        for j in range(1, m):
            t[i][j] = t[i - 1][j] + t[i][j - 1]
    return t[n - 1][m - 1]
```

Pour une grille $3 \times 3$, on trouve 6 chemins. La version récursive naïve recalculerait les mêmes cases des milliers de fois sur une grande grille ; le tableau calcule chaque case **une seule fois**, soit $n \times m$ opérations.

## Reconnaître un problème de programmation dynamique

Deux signes doivent être réunis.

1. **La solution se construit à partir de solutions de sous-problèmes plus petits.** Le meilleur rendu pour 12 s'obtient à partir du meilleur rendu pour 11, 6 ou 2. Le nombre de chemins vers une case s'obtient à partir des deux cases voisines. On écrit cette relation sous forme d'une formule, comme $F_n = F_{n-1} + F_{n-2}$ : c'est le cœur du travail.
2. **Les mêmes sous-problèmes reviennent plusieurs fois.** C'est ce qui distingue la programmation dynamique de « diviser pour régner ». Dans le tri fusion, les deux moitiés d'un tableau sont indépendantes : on ne les recalcule jamais. Dans Fibonacci, $F_{38}$ sert à la fois pour $F_{40}$ et pour $F_{39}$ : sans mémoire, on le recalcule.

Une fois la relation trouvée, il reste à choisir entre la version **descendante** (récursive avec mémo, proche de la formule) et la version **ascendante** (boucle qui remplit un tableau dans l'ordre, sans risque de dépasser la limite de récursion de Python).

## Exemple guidé

On monte un escalier de 5 marches, une ou deux marches à la fois. Combien y a-t-il de façons de monter ?

1. **Découper** : pour arriver à la marche $n$, le dernier pas vient de $n - 1$ ou de $n - 2$. Donc $w(n) = w(n - 1) + w(n - 2)$, avec $w(1) = 1$ et $w(2) = 2$.
2. **Remplir le tableau** dans l'ordre croissant : $w(3) = 2 + 1 = 3$, $w(4) = 3 + 2 = 5$, $w(5) = 5 + 3 = 8$. Il y a 8 façons.

3. **En Python** :

```python
def escalier(n):
    w = [0, 1, 2] + [0] * n
    for k in range(3, n + 1):
        w[k] = w[k - 1] + w[k - 2]
    return w[n]
```

Chaque case est calculée une seule fois, à partir de deux cases déjà remplies.

## Retour au problème

La récursion directe recalcule sans cesse les mêmes valeurs : pour $F_5$, elle fait déjà 15 appels. <mark>En notant chaque résultat, $F_{100}$ ne demande que 100 additions</mark>, exactement comme à la main.

## Les pièges

- Appliquer la mémoïsation à un problème dont les sous-problèmes ne se répètent pas : aucun gain.
- Croire que le glouton donne toujours la meilleure réponse au rendu de monnaie : cela dépend des pièces.
- Une variable `memo` partagée garde ses valeurs d'un appel à l'autre : c'est voulu, mais attention si le problème change.
