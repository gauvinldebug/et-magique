---
titre: "Algorithmique et programmation en Python"
court: "Algorithmique et Python"
description: "Mathématiques seconde bac pro, algorithmique et programmation : analyser et décomposer un problème, variables et types (entiers, flottants, chaînes de caractères, booléens), affectation, séquences d'instructions, instructions conditionnelles (if, else), boucles bornées (for) et non bornées (while), fonctions, arguments et valeurs renvoyées, modifier, compléter et concevoir un programme simple. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**En Python, le signe = ne veut pas dire « égal ».** `x = x + 1` n'est pas une équation impossible : c'est une **affectation**, qui signifie « calcule `x + 1` et range le résultat dans `x` ». Pour **tester** une égalité, on écrit `==`."
pdf:
  cours: /pdf/maths-pro/seconde/algorithmique-et-programmation-cours.pdf
  fiche: /pdf/maths-pro/seconde/algorithmique-et-programmation-fiche.pdf
  exercices: /pdf/maths-pro/seconde/algorithmique-et-programmation-exercices.pdf
---

## Ce que tu vas comprendre

Un programme, c'est une suite d'instructions précises qu'un ordinateur exécute sans réfléchir. Les machines à commande numérique, les automates, les tableurs fonctionnent ainsi. Ce chapitre t'apprend à **décomposer** un problème, à utiliser des **variables**, des **conditions**, des **boucles** et des **fonctions** en **Python**, pour automatiser des calculs.

## L'idée : une recette pour une machine très obéissante

Une recette dit : « mets 200 g de farine, ajoute 3 œufs, mélange **jusqu'à** ce que la pâte soit lisse, **si** elle est trop épaisse, ajoute du lait ». Un programme fait pareil, avec des **variables** (les ingrédients), des **boucles** (« jusqu'à ») et des **conditions** (« si »). La différence : l'ordinateur ne devine rien, chaque instruction doit être exacte.

## Les mots du sujet

<div class="encadre">

- **Algorithme** : suite finie d'instructions qui résout un problème.
- **Variable** : case mémoire qui porte un nom et contient une valeur.
- **Affectation** : action de ranger une valeur dans une variable (`prix = 25`).
- **Instruction conditionnelle** : instruction exécutée seulement si une condition est vraie (`if`).
- **Boucle bornée** : répétition un nombre de fois connu à l'avance (`for`).
- **Boucle non bornée** : répétition tant qu'une condition est vraie (`while`).
- **Fonction** : bloc d'instructions nommé, qui reçoit des **arguments** et **renvoie** un résultat (`return`).

</div>

## 1. Variables et types

| Type | Python | Exemple |
|---|---|---|
| **Entier** | `int` | `nb_pieces = 120` |
| **Flottant** (nombre à virgule) | `float` | `prix = 12.5` (point, pas virgule) |
| **Chaîne de caractères** | `str` | `client = "Dupont"` |
| **Booléen** | `bool` | `conforme = True` (ou `False`) |

Les opérations : `+`, `-`, `*` (multiplier), `/` (diviser), `**` (puissance : `3**2` vaut 9).

```python
prix_ht = 80
tva = 0.2
prix_ttc = prix_ht * (1 + tva)
print(prix_ttc)
```

Ce programme affiche `96.0`. L'ordre compte : on ne peut pas utiliser `prix_ht` avant de lui avoir donné une valeur.

## 2. Les instructions conditionnelles

```python
if note >= 10:
    print("Admis")
else:
    print("Non admis")
```

- la condition se termine par `:` ;
- les instructions du bloc sont **décalées** (indentation de 4 espaces) : c'est ce décalage qui indique à Python ce qui dépend de la condition ;
- comparaisons : `==` (égal), `!=` (différent), `<`, `<=`, `>`, `>=`.

On peut enchaîner plusieurs cas avec `elif` (« sinon si »).

## 3. Les boucles

**Boucle bornée** : on connaît le nombre de répétitions.

```python
for i in range(5):
    print(i)
```

affiche 0, 1, 2, 3, 4 (`range(5)` va de 0 à 4).

**Boucle non bornée** : on répète **tant que** la condition est vraie.

```python
capital = 1000
annees = 0
while capital < 1200:
    capital = capital * 1.05
    annees = annees + 1
print(annees)
```

Ce programme compte le nombre d'années nécessaires pour qu'un capital placé à 5 % par an dépasse 1 200 € : il affiche `4`. Attention : si la condition reste toujours vraie, la boucle ne s'arrête jamais.

## 4. Les fonctions

Une fonction regroupe des instructions réutilisables :

```python
def prix_ttc(prix_ht, taux):
    return prix_ht * (1 + taux)
```

- `def` définit la fonction, `prix_ht` et `taux` sont ses **arguments** ;
- `return` **renvoie** le résultat.

On l'**appelle** ensuite autant de fois qu'on veut : `prix_ttc(80, 0.2)` renvoie `96.0`, `prix_ttc(50, 0.055)` renvoie `52.75`.

**Programmation modulaire** : on découpe un problème compliqué en petites fonctions simples, que l'on assemble.

## 5. Analyser un problème

Avant d'écrire, on répond à trois questions :

1. **Quelles données** à l'entrée ? (les arguments)
2. **Quel résultat** à la sortie ? (ce qui est renvoyé)
3. **Quelles étapes** entre les deux ? Faut-il répéter (boucle) ? choisir (condition) ?

## Exemple guidé

On veut une fonction qui donne le tarif d'une livraison : 15 € jusqu'à 10 km, puis 1,20 € par kilomètre supplémentaire, avec un tarif gratuit si la commande dépasse 500 €.

1. **Entrées** : la distance `d` (km) et le montant `m` de la commande (€).
2. **Sortie** : le prix de la livraison.
3. **Étapes** : d'abord tester la gratuité, puis la distance.

```python
def livraison(d, m):
    if m > 500:
        return 0
    elif d <= 10:
        return 15
    else:
        return 15 + 1.2 * (d - 10)
```

4. **Tests** : `livraison(8, 200)` renvoie 15 ; `livraison(25, 200)` renvoie $15 + 1{,}2 \times 15 = 33$ ; `livraison(25, 600)` renvoie 0.

## Les pièges

- Confondre `=` (affectation) et `==` (comparaison).
- Oublier les deux-points `:` ou l'**indentation**.
- Écrire une virgule au lieu d'un point dans un nombre (`12,5` au lieu de `12.5`).
- Croire que `range(5)` va jusqu'à 5 : il s'arrête à 4.
- Écrire une boucle `while` dont la condition ne devient jamais fausse.
