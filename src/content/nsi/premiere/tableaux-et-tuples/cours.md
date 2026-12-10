---
titre: "Tableaux et p-uplets"
court: "Tableaux et tuples"
description: "Les p-uplets (tuples) non modifiables et leur usage pour renvoyer plusieurs valeurs, les tableaux (listes Python) modifiables, indices, parcours, listes en compréhension, tableaux de tableaux pour les matrices, copie et alias, expliqués avec des casiers numérotés. Exercices corrigés. Spécialité NSI de première."
ordre: 4
publie: 2026-11-28T14:04:00
video:
  youtube: ""
piege: "**`b = a` ne copie pas la liste.** Les deux noms désignent le même tableau : modifier `b[0]` modifie aussi `a[0]`. Pour une vraie copie : `b = a.copy()` ou `b = list(a)`."
pdf:
  cours: /pdf/nsi/premiere/tableaux-et-tuples-cours.pdf
  fiche: /pdf/nsi/premiere/tableaux-et-tuples-fiche.pdf
  exercices: /pdf/nsi/premiere/tableaux-et-tuples-exercices.pdf
suivant: dictionnaires
---

## Le problème

Stocker les notes de 30 élèves dans 30 variables `n1`, `n2`… `n30` est ingérable : pour calculer la moyenne, il faudrait écrire les 30 noms, et ajouter un élève obligerait à modifier tout le programme. Autre souci : une fonction qui doit renvoyer à la fois un minimum et un maximum ne peut renvoyer qu'une seule valeur. Il nous faut des valeurs qui en regroupent plusieurs.

## L'idée : les casiers et l'enveloppe

Un **tableau**, c'est une rangée de casiers numérotés à partir de 0. On peut ouvrir le casier 3, changer son contenu, ajouter un casier au bout de la rangée. Un **p-uplet**, c'est une enveloppe scellée qui contient plusieurs valeurs : on peut lire ce qu'il y a dedans, mais pas le changer. Les deux regroupent des valeurs ; la différence est qu'on peut modifier l'un et pas l'autre.

## Les p-uplets (tuples)

<div class="encadre">

Un **p-uplet** est une suite **non modifiable** de valeurs, éventuellement de types différents : `point = (3, 5)`, `eleve = ("Léa", 16, "1re")`.

</div>

On lit une valeur par son indice : `eleve[0]` vaut `"Léa"`. Mais `eleve[1] = 17` provoque une erreur : le p-uplet est figé. C'est une protection : un enregistrement qui ne doit pas changer ne peut pas être modifié par accident.

Les p-uplets servent notamment à **renvoyer plusieurs valeurs** d'une fonction. On récupère ensuite chaque valeur dans sa propre variable, c'est le **déballage** :

```python
def min_max(t):
    return min(t), max(t)

a, b = min_max([4, 9, 1])   # a = 1, b = 9
```

## Les tableaux (listes Python)

<div class="encadre">

Un **tableau** est une suite **modifiable** de valeurs, accessibles par leur **indice**, de `0` à `len(t) - 1`.

</div>

En Python, les tableaux s'écrivent avec des crochets et s'appellent des listes :

```python
t = [12, 15, 9]
t[1] = 16          # modification : t vaut [12, 16, 9]
t.append(14)       # ajout à la fin : [12, 16, 9, 14]
for x in t:        # parcours des valeurs
    print(x)
for i in range(len(t)):   # parcours des indices
    print(i, t[i])
```

Le premier élément est `t[0]` et le dernier `t[len(t) - 1]`, qu'on peut aussi écrire `t[-1]`. Demander `t[len(t)]` provoque une erreur `IndexError` : ce casier n'existe pas. On parcourt les **valeurs** avec `for x in t` quand seule la valeur compte, et les **indices** avec `for i in range(len(t))` quand on a besoin de la position.

## Construire un tableau par compréhension

Plutôt qu'une boucle avec `append`, on peut décrire le tableau en une ligne :

```python
carres = [x ** 2 for x in range(5)]      # [0, 1, 4, 9, 16]
pairs = [x for x in t if x % 2 == 0]     # garde les pairs
```

Cela se lit presque comme en maths : « l'ensemble des $x^2$ pour $x$ de 0 à 4 ». La partie `if` est facultative : elle filtre les valeurs à garder.

## Les tableaux de tableaux

Une grille (morpion, image, matrice) est un tableau de lignes, chaque ligne étant elle-même un tableau :

```python
grille = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
grille[1][1]   # ligne 1, puis colonne 1 : vaut 1
```

Le premier indice choisit la ligne, le second la case dans cette ligne. Pour créer une grille vide de 3 × 3, on écrit `[[0] * 3 for _ in range(3)]`.

## Alias et copie

<mark>`b = a` ne crée pas de nouveau tableau : `a` et `b` sont deux noms pour le même.</mark> Si on écrit `b[0] = 99`, `a[0]` vaut aussi 99. Pour obtenir un tableau indépendant, on écrit `b = a.copy()`.

Le même piège existe avec les grilles : `[[0] * 3] * 3` crée trois fois **la même** ligne. Modifier `grille[0][0]` modifie alors la première case des trois lignes. La version par compréhension, elle, crée trois lignes différentes.

## Les parcours classiques

Beaucoup d'algorithmes sur les tableaux suivent le même schéma : une variable qu'on initialise, puis qu'on met à jour à chaque tour de boucle.

```python
def maximum(t):
    m = t[0]
    for x in t:
        if x > m:
            m = x
    return m
```

On part de la première valeur, et chaque fois qu'on trouve plus grand, on le retient. La somme, la moyenne, le minimum ou le comptage des valeurs qui vérifient une condition s'écrivent de la même façon. Le coût est **proportionnel à la taille** du tableau : chaque valeur est examinée une fois.

## Le coût des opérations

<div class="encadre">

| Opération | Coût |
|---|---|
| lire ou écrire `t[i]` | constant |
| `t.append(x)` | constant |
| `x in t` | proportionnel à la taille |
| `t.insert(0, x)` | proportionnel à la taille |

</div>

Accéder à une case par son indice est immédiat, quelle que soit la taille. En revanche, chercher si une valeur est présente oblige à regarder les cases une à une, et insérer au début oblige à décaler toutes les autres : sur un tableau d'un million de cases, c'est un million d'opérations.

## Tuple ou liste ?

On utilise un **p-uplet** pour un enregistrement de taille fixe dont chaque partie a un sens différent, `("Léa", 16, "1re")`, et qui ne doit pas changer. On utilise une **liste** pour une collection d'éléments de même nature dont le nombre varie : les notes d'une classe, les scores d'une partie.

## Exemple guidé

Écris une fonction qui renvoie à la fois la plus petite et la plus grande note d'un tableau non vide, sans utiliser `min` ni `max`.

```python
def min_max(notes):
    mini = notes[0]
    maxi = notes[0]
    for n in notes:
        if n < mini:
            mini = n
        if n > maxi:
            maxi = n
    return (mini, maxi)

bas, haut = min_max([14, 9, 17, 11])
```

1. **Initialiser** avec la première note : `mini` et `maxi` valent 14.
2. **9** : plus petit que 14, `mini` devient 9.
3. **17** : plus grand que 14, `maxi` devient 17. **11** ne change rien.
4. **Renvoyer** le p-uplet `(mini, maxi)` et le déballer dans `bas` et `haut`.
5. **Conclusion** : <mark>`bas` vaut 9 et `haut` vaut 17</mark>, en un seul parcours du tableau.

## Retour au problème

<mark>Les 30 notes tiennent dans un seul tableau, et le p-uplet renvoie le minimum et le maximum ensemble.</mark> Ajouter un 31e élève se fait avec un `append`, sans changer une ligne de la fonction.

## Les pièges

- Le dernier indice est `len(t) - 1`, pas `len(t)`.
- `b = a` est un alias, pas une copie.
- `[[0] * 3] * 3` partage la même ligne trois fois.
- Un p-uplet ne se modifie pas : `t[0] = ...` provoque une erreur.
