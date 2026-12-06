---
titre: "Les paradigmes de programmation"
court: "Paradigmes"
description: "Paradigme impératif, paradigme fonctionnel (fonctions pures, absence d'effets de bord, fonctions passées en paramètre, map et filter), paradigme objet, choix du paradigme selon le problème, expliqués avec trois façons de donner une recette de cuisine. Exercices corrigés. Spécialité NSI de terminale."
ordre: 17
publie: 2026-11-28T13:17:00
video:
  youtube: ""
piege: "**Une fonction qui modifie une liste reçue en paramètre a un effet de bord.** Elle n'est pas pure : l'appeler deux fois peut donner deux résultats différents."
pdf:
  cours: /pdf/nsi/terminale/paradigmes-de-programmation-cours.pdf
  fiche: /pdf/nsi/terminale/paradigmes-de-programmation-fiche.pdf
  exercices: /pdf/nsi/terminale/paradigmes-de-programmation-exercices.pdf
suivant: modularite-et-mise-au-point
---

## Le problème

On peut calculer la somme des carrés des nombres pairs d'une liste de plusieurs façons : avec une boucle et une variable qu'on modifie, avec des fonctions qu'on enchaîne, ou avec des objets. Ce ne sont pas des détails de style : ce sont des manières différentes de penser un programme.

## L'idée : trois façons de donner une recette

- La recette **impérative** : « prends un bol, verse la farine, ajoute les œufs, mélange ». Une suite d'ordres qui modifient l'état de la cuisine.
- La recette **fonctionnelle** : « la pâte, c'est mélanger(farine, œufs) ». On décrit ce qu'on obtient en combinant des transformations.
- La recette **objet** : on a un objet Four, avec ses réglages et sa méthode `cuire`. On fait interagir des objets.

## Le paradigme impératif

<div class="encadre">

Le programme est une **suite d'instructions** qui modifient l'**état** (les variables).

</div>

```python
s = 0
for x in liste:
    if x % 2 == 0:
        s = s + x ** 2
```

## Le paradigme fonctionnel

<div class="encadre">

Le programme est une **composition de fonctions**. Les fonctions sont **pures** : même entrée, même sortie, et **aucun effet de bord** (rien n'est modifié hors de la fonction).

</div>

```python
pairs = filter(lambda x: x % 2 == 0, liste)
carres = map(lambda x: x ** 2, pairs)
s = sum(carres)
```

Les fonctions sont des valeurs comme les autres : on peut les **passer en paramètre** (`map` reçoit une fonction) ou les renvoyer.

<mark>Une fonction pure est facile à tester et à réutiliser : son résultat ne dépend que de ses paramètres.</mark>

### Les effets de bord, concrètement

Comparer ces deux fonctions qui ajoutent un élément :

```python
def ajoute_impur(liste, x):
    liste.append(x)        # modifie la liste reçue
    return liste

def ajoute_pur(liste, x):
    return liste + [x]     # fabrique une nouvelle liste
```

Avec `L = [1, 2]`, après `ajoute_impur(L, 3)`, la liste `L` elle-même vaut `[1, 2, 3]` : la fonction a changé une donnée qui ne lui appartenait pas. Après `ajoute_pur(L, 3)`, `L` vaut toujours `[1, 2]`. Dans un gros programme, <mark>une donnée modifiée à distance est une source de bugs très difficiles à retrouver</mark> : c'est ce que le paradigme fonctionnel évite.

### Écrire sa propre fonction d'ordre supérieur

Une fonction qui reçoit ou renvoie une fonction est dite **d'ordre supérieur**. `map` n'a rien de magique, on peut l'écrire soi-même :

```python
def appliquer(f, liste):
    return [f(x) for x in liste]

appliquer(abs, [-3, 1, -2])   # [3, 1, 2]
```

En fonctionnel, on remplace souvent les boucles par la **récursivité**, qui ne modifie aucune variable :

```python
def somme(liste):
    if liste == []:
        return 0
    return liste[0] + somme(liste[1:])
```

## Le paradigme objet

Le programme est un ensemble d'**objets** qui regroupent données et méthodes, et qui s'envoient des messages (voir le chapitre sur la programmation objet).

```python
class Compte:
    def __init__(self, titulaire):
        self.titulaire = titulaire
        self.solde = 0

    def deposer(self, montant):
        self.solde = self.solde + montant

c = Compte("Inès")
c.deposer(50)
```

L'objet `c` garde ses données (`titulaire`, `solde`) avec les seules méthodes qui ont le droit de les changer. C'est la bonne approche quand le programme manipule beaucoup d'**entités** qui ont chacune leur état : des comptes en banque, des personnages de jeu, des fenêtres à l'écran.

## Choisir

| Paradigme | Point fort |
|---|---|
| impératif | proche du fonctionnement de la machine, intuitif |
| fonctionnel | pas d'effets de bord, facile à tester, se parallélise bien |
| objet | modéliser des entités (personnages, comptes, fenêtres) |

En pratique, on choisit selon le problème :

- un **script** court qui traite un fichier, ligne après ligne : l'impératif suffit ;
- un **traitement de données** en chaîne (filtrer, transformer, agréger), ou un calcul à répartir sur plusieurs processeurs : le fonctionnel, parce que des fonctions pures peuvent tourner en parallèle sans se gêner ;
- une **application** avec beaucoup d'éléments qui interagissent (un jeu, une interface graphique) : l'objet.

Python permet les trois. Haskell est surtout fonctionnel ; C est impératif ; Java est très orienté objet.

## Exemple guidé

Calcule la somme des carrés des nombres pairs de `L = [1, 2, 3, 4]` dans deux paradigmes. Le résultat attendu est $2^2 + 4^2 = 20$.

```python
# impératif : une variable qu'on modifie
total = 0
for x in L:
    if x % 2 == 0:
        total = total + x * x

# fonctionnel : des fonctions qu'on enchaîne
total = sum(map(lambda x: x * x,
                filter(lambda x: x % 2 == 0, L)))
```

1. **Impératif** : on décrit les étapes, et l'état (`total`) change à chaque tour.
2. **Fonctionnel** : on décrit une transformation (filtrer, élever au carré, sommer). Aucune variable n'est modifiée, et `L` reste intacte.
3. En Python, la forme la plus lisible mélange les deux : `sum(x * x for x in L if x % 2 == 0)`.

## Retour au problème

<mark>Le même calcul s'écrit comme une suite d'ordres ou comme une composition de fonctions.</mark> L'objet, lui, servirait si ces nombres appartenaient à des entités avec leurs propres méthodes, comme des comptes ou des personnages.

## Les pièges

- Une fonction qui affiche, modifie une variable globale ou une liste reçue a un effet de bord.
- `map` et `filter` renvoient des objets à parcourir, pas des listes : `list(map(...))` pour les voir.
- Les paradigmes ne s'excluent pas : un même programme peut les mélanger.
