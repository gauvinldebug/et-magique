---
titre: "Listes, piles et files"
court: "Listes, piles, files"
description: "Structures de données linéaires, interface et implémentation, pile (LIFO) avec empiler et dépiler, file (FIFO) avec enfiler et défiler, liste chaînée, applications : annuler, parenthèses, file d'attente, expliquées avec une pile d'assiettes et une file au self. Exercices corrigés. Spécialité NSI de terminale."
ordre: 3
publie: 2026-11-28T13:03:00
video:
  youtube: ""
piege: "**Pile et file ne retirent pas le même élément.** La pile rend le dernier arrivé (LIFO), la file rend le premier arrivé (FIFO)."
pdf:
  cours: /pdf/nsi/terminale/listes-piles-files-cours.pdf
  fiche: /pdf/nsi/terminale/listes-piles-files-fiche.pdf
  exercices: /pdf/nsi/terminale/listes-piles-files-exercices.pdf
suivant: arbres-binaires
---

## Le problème

Le bouton « Annuler » d'un traitement de texte doit défaire la dernière action, puis l'avant-dernière. Une imprimante partagée doit imprimer les documents dans l'ordre où ils sont arrivés. Il faut deux façons différentes de ranger des éléments.

## L'idée : la pile d'assiettes et la file du self

Sur une pile d'assiettes, on pose et on prend toujours sur le dessus : la dernière posée est la première reprise. Dans la file du self, on entre par l'arrière et on sort par l'avant : le premier arrivé est le premier servi.

## La pile (LIFO)

<div class="encadre">

Une **pile** (*Last In, First Out*) offre :

- `empiler(x)` : poser `x` au sommet ;
- `depiler()` : retirer et renvoyer le sommet ;
- `est_vide()`.

</div>

En Python, une liste fait une bonne pile : `append` pour empiler, `pop()` pour dépiler. Les deux se font en temps constant.

```python
pile = []
pile.append("taper")
pile.append("gras")
pile.pop()     # "gras" : on annule la dernière action
```

## La file (FIFO)

<div class="encadre">

Une **file** (*First In, First Out*) offre `enfiler(x)` à l'arrière, `defiler()` à l'avant, et `est_vide()`.

</div>

`liste.pop(0)` fonctionne, mais décale tous les éléments : c'est lent sur une grande file. On utilise `collections.deque` (`append` et `popleft`), ou deux piles.

## Interface et implémentation

<mark>L'interface dit ce qu'on peut faire, l'implémentation dit comment c'est codé.</mark> Une même interface de file peut être codée avec une liste Python, une `deque`, deux piles ou une liste chaînée. Le programme qui l'utilise n'a pas à changer.

## La liste chaînée

Chaque élément (un **maillon**) contient une valeur et un lien vers le maillon suivant. Ajouter en tête est immédiat ; accéder au 1000e élément oblige à suivre 1000 liens.


## Implémenter une pile et une file en Python

Une **pile** se fait simplement avec une liste Python, en ajoutant et en retirant **à la fin** :

```python
class Pile:
    def __init__(self):
        self.contenu = []
    def est_vide(self):
        return self.contenu == []
    def empiler(self, x):
        self.contenu.append(x)
    def depiler(self):
        return self.contenu.pop()
```

Pour une **file**, retirer au début d'une liste (`pop(0)`) oblige à décaler tous les éléments. Une astuce classique utilise **deux piles** : on empile les arrivées dans `entree` ; pour défiler, si `sortie` est vide, on y verse tout le contenu de `entree`, ce qui inverse l'ordre, puis on dépile `sortie`.

## À quoi servent-elles

<div class="encadre">

| Structure | Exemples d'usage |
|---|---|
| **pile** | bouton « annuler » d'un éditeur, historique « précédent » du navigateur, pile d'appels des fonctions, vérification des parenthèses |
| **file** | file d'impression, file d'attente des requêtes d'un serveur, parcours en largeur d'un graphe |

</div>

## Vérifier un parenthésage avec une pile

On lit l'expression caractère par caractère. Une parenthèse ouvrante est **empilée** ; une fermante doit correspondre au sommet, qu'on **dépile**. À la fin, la pile doit être vide.

```python
def bien_parenthese(texte):
    p = []
    paires = {")": "(", "]": "["}
    for c in texte:
        if c in "([":
            p.append(c)
        elif c in ")]":
            if p == [] or p.pop() != paires[c]:
                return False
    return p == []
```

`bien_parenthese("(a[b])")` renvoie `True`, `bien_parenthese("(a]")` renvoie `False`.

## Exemple guidé

Vérifier qu'une expression est bien parenthésée, comme `(a[b]c)`, avec une pile.

```python
def bien_parenthesee(s):
    pile = []
    paire = {")": "(", "]": "["}
    for c in s:
        if c in "([":
            pile.append(c)
        elif c in ")]":
            if not pile:
                return False
            if pile.pop() != paire[c]:
                return False
    return pile == []
```

1. Chaque ouvrante est **empilée**.
2. Chaque fermante doit correspondre au **sommet** de la pile, qu'on dépile.
3. À la fin, la pile doit être vide. Pour `"(]"`, le sommet `(` ne correspond pas à `]` : on renvoie `False`.

## Retour au problème

<mark>« Annuler » utilise une pile</mark> : la dernière action enregistrée est la première défaite. L'imprimante utilise une **file** : le premier document arrivé est le premier imprimé.

## Les pièges

- Confondre LIFO et FIFO.
- Dépiler une pile vide : il faut tester `est_vide()` avant.
- Croire qu'une liste Python est une liste chaînée : c'est un tableau dynamique.
