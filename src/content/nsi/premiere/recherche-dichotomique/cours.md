---
titre: "La recherche dichotomique"
court: "Recherche dichotomique"
description: "Recherche séquentielle et recherche dichotomique dans un tableau trié, algorithme avec bornes gauche et droite, terminaison avec un variant, coût logarithmique comparé au coût linéaire, expliqués avec le jeu du nombre mystère. Exercices corrigés. Spécialité NSI de première."
ordre: 13
publie: 2026-11-28T14:13:00
video:
  youtube: ""
piege: "**La dichotomie ne marche que sur un tableau trié.** Sur un tableau en désordre, éliminer une moitié n'a aucun sens : on peut rater la valeur."
pdf:
  cours: /pdf/nsi/premiere/recherche-dichotomique-cours.pdf
  fiche: /pdf/nsi/premiere/recherche-dichotomique-fiche.pdf
  exercices: /pdf/nsi/premiere/recherche-dichotomique-exercices.pdf
suivant: algorithmes-gloutons
---

## Le problème

Chercher un mot dans un dictionnaire papier de 60 000 mots en lisant depuis la première page, c'est des heures. Personne ne fait ça : on ouvre au milieu et on choisit une moitié. Combien d'étapes faut-il vraiment, et comment être sûr qu'on ne rate jamais le mot ?

## L'idée : le nombre mystère

Je pense à un nombre entre 1 et 100. Tu proposes 50 ; je réponds « plus grand ». Tu proposes 75 ; « plus petit ». À chaque question, tu élimines la moitié des possibilités restantes : 100, puis 50, puis 25, 12, 6, 3, 1. En 7 questions au plus, tu trouves. Cette stratégie ne marche que parce que les nombres sont **rangés dans l'ordre** : la réponse « plus grand » a un sens.

## La recherche séquentielle

La méthode la plus simple parcourt le tableau du début à la fin, en comparant chaque élément à la valeur cherchée :

```python
def recherche(t, x):
    for i in range(len(t)):
        if t[i] == x:
            return i
    return -1
```

Dans le pire des cas (valeur absente ou en dernière position), on regarde les $n$ éléments : le **coût est linéaire**, proportionnel à la taille du tableau. Son avantage : elle fonctionne sur n'importe quel tableau, trié ou non.

## La recherche dichotomique

<div class="encadre">

Dans un tableau **trié**, on compare la valeur cherchée à l'élément du **milieu**, puis on ne garde que la moitié où elle peut se trouver. On recommence jusqu'à la trouver ou jusqu'à ce que la zone soit vide.

</div>

```python
def dichotomie(t, x):
    g, d = 0, len(t) - 1
    while g <= d:
        m = (g + d) // 2
        if t[m] == x:
            return m
        if t[m] < x:
            g = m + 1
        else:
            d = m - 1
    return -1
```

Les indices `g` (gauche) et `d` (droite) délimitent la zone où la valeur peut encore se trouver. Le milieu est calculé avec une division entière `//`, car un indice doit être entier. Si `t[m]` est trop petit, la valeur ne peut être qu'à droite du milieu : on déplace `g` juste après `m`. Sinon, on déplace `d` juste avant. La fonction renvoie l'indice trouvé, ou `-1` si la valeur est absente.

## Prouver que l'algorithme est correct

Pour être sûr que la dichotomie ne rate pas l'élément cherché, on utilise un **invariant** : une propriété vraie avant la boucle et qui reste vraie à chaque tour.

Ici : *si la valeur cherchée est dans le tableau, elle se trouve entre les indices `g` et `d`.*

- Au départ, `g = 0` et `d = len(t) - 1` : la zone couvre tout le tableau, l'invariant est vrai.
- À chaque tour, si `t[m]` est trop petit, tous les éléments à gauche de `m` sont encore plus petits, **parce que le tableau est trié** : la valeur ne peut être qu'à droite, et `g = m + 1` garde l'invariant vrai. Même raisonnement de l'autre côté.
- Quand la boucle s'arrête avec `g > d`, la zone est vide : d'après l'invariant, la valeur n'est pas dans le tableau, et renvoyer `-1` est juste.

## Prouver qu'elle se termine

Une boucle `while` peut tourner indéfiniment. On montre qu'elle s'arrête avec un **variant** : une quantité entière positive qui diminue strictement à chaque tour. Ici, c'est la taille de la zone, `d - g + 1`. Comme on retire au moins le milieu à chaque tour, elle diminue strictement ; en fait, elle est au moins divisée par deux. Un entier positif ne peut pas diminuer indéfiniment : elle finit par devenir nulle, et la boucle s'arrête.

C'est pour cela que le `+ 1` et le `- 1` sont indispensables. Avec `g = m` au lieu de `g = m + 1`, quand `g` et `d` sont voisins, le milieu vaut `g` et la zone ne rétrécit plus : boucle infinie.

## Combien ça coûte

À chaque tour, la zone est divisée par 2. Pour $n$ éléments, il faut au plus environ $\log_2 n$ tours : le **coût est logarithmique**. $\log_2 n$ est le nombre de fois qu'on peut diviser $n$ par 2 avant d'arriver à 1.

<div class="encadre">

| $n$ | séquentielle | dichotomique |
|---|---|---|
| 1 000 | 1 000 | 10 |
| 1 000 000 | 1 000 000 | 20 |
| 1 milliard | 1 milliard | 30 |

</div>

<mark>Multiplier la taille par 1 000 n'ajoute qu'une dizaine d'étapes</mark>, et doubler la taille n'en ajoute qu'une seule. Attention cependant : trier le tableau coûte bien plus cher qu'une recherche. La dichotomie est rentable quand on trie une fois et qu'on cherche souvent, comme dans un dictionnaire ou un annuaire.

## Exemple guidé

On cherche 23 dans le tableau trié `t = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (indices 0 à 9).

| Zone | Milieu | Décision |
|---|---|---|
| g = 0, d = 9 | t[4] = 16 | 23 > 16 : g = 5 |
| g = 5, d = 9 | t[7] = 56 | 23 < 56 : d = 6 |
| g = 5, d = 6 | t[5] = 23 | trouvé |

1. **Premier tour** : $m = (0 + 9) // 2 = 4$. 16 est trop petit, 23 est forcément à droite : on garde les indices 5 à 9.
2. **Deuxième tour** : $m = (5 + 9) // 2 = 7$. 56 est trop grand : on garde les indices 5 et 6.
3. **Troisième tour** : $m = (5 + 6) // 2 = 5$, et `t[5]` vaut 23.
4. **Conclusion** : <mark>la fonction renvoie 5 après trois comparaisons</mark>, là où la recherche séquentielle en aurait fait six.

Si on avait cherché 24, le troisième tour aurait donné `g = 6`, puis le milieu `t[6] = 38` aurait donné `d = 5` : zone vide, la fonction renvoie `-1`.

## Retour au problème

$2^{16} = 65\,536$, plus que 60 000. <mark>Seize étapes suffisent pour trouver n'importe quel mot</mark>, puisqu'on divise par deux à chaque fois. C'est ce que tu fais, en moins rigoureux, quand tu ouvres le dictionnaire au milieu. Et l'invariant garantit qu'on ne saute jamais le mot cherché.

## Les pièges

- Tableau non trié : le résultat est faux, sans aucun message d'erreur.
- Écrire `g = m` au lieu de `g = m + 1` : la boucle peut ne jamais s'arrêter.
- Écrire `while g < d` au lieu de `g <= d` : on oublie de tester la dernière case.
- Trier un tableau juste pour une seule recherche coûte plus cher que la recherche séquentielle.
