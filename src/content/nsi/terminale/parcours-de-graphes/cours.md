---
titre: "Parcourir un graphe"
court: "Parcours de graphes"
description: "Parcours en largeur avec une file et parcours en profondeur avec une pile ou en récursif, sommets déjà visités, recherche d'un chemin, plus court chemin en nombre d'arêtes, détection de cycle, expliqués avec une tache d'encre et un explorateur de labyrinthe. Exercices corrigés. Spécialité NSI de terminale."
ordre: 7
publie: 2026-11-28T13:07:00
video:
  youtube: ""
piege: "**Sans mémoriser les sommets déjà visités, le parcours tourne en rond.** Dès qu'il y a un cycle, on revisite les mêmes sommets à l'infini."
pdf:
  cours: /pdf/nsi/terminale/parcours-de-graphes-cours.pdf
  fiche: /pdf/nsi/terminale/parcours-de-graphes-fiche.pdf
  exercices: /pdf/nsi/terminale/parcours-de-graphes-exercices.pdf
suivant: bases-de-donnees
---

## Le problème

Dans un réseau social, combien d'intermédiaires séparent deux personnes ? Dans un labyrinthe, existe-t-il une sortie ? Pour répondre, il faut visiter les sommets d'un graphe de façon organisée, sans en oublier et sans tourner en rond.

## L'idée : la tache d'encre et l'explorateur

Une goutte d'encre sur un buvard s'étale en cercles : d'abord les voisins immédiats, puis les voisins des voisins. C'est le **parcours en largeur**. Un explorateur dans un labyrinthe, lui, fonce dans un couloir jusqu'au bout, puis revient au dernier carrefour : c'est le **parcours en profondeur**.

## Le parcours en largeur (BFS)

<div class="encadre">

On utilise une **file** : on enfile le départ, puis tant que la file n'est pas vide, on défile un sommet et on enfile ses voisins **pas encore visités**.

</div>

```python
from collections import deque

def largeur(g, depart):
    visites = [depart]
    file = deque([depart])
    while file:
        s = file.popleft()
        for v in g[s]:
            if v not in visites:
                visites.append(v)
                file.append(v)
    return visites
```

<mark>Le parcours en largeur trouve le chemin le plus court en nombre d'arêtes</mark> : les sommets sont atteints par distance croissante au départ.

## Le parcours en profondeur (DFS)

On remplace la file par une **pile**, ou on écrit une fonction récursive :

```python
def profondeur(g, s, visites=None):
    if visites is None:
        visites = []
    visites.append(s)
    for v in g[s]:
        if v not in visites:
            profondeur(g, v, visites)
    return visites
```

Il sert à savoir si un chemin existe, à détecter un cycle ou à explorer un labyrinthe.

## À quoi ça sert

| Question | Parcours |
|---|---|
| le plus court chemin en nombre d'étapes | largeur |
| un chemin existe-t-il ? | l'un ou l'autre |
| explorer à fond une branche, détecter un cycle | profondeur |


## Représenter un graphe en Python

On utilise souvent un **dictionnaire de listes d'adjacence** : à chaque sommet, on associe la liste de ses voisins.

```python
g = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}
```

## Le parcours en largeur avec une file

```python
def largeur(g, depart):
    vus = [depart]
    file = [depart]
    while file:
        s = file.pop(0)
        for v in g[s]:
            if v not in vus:
                vus.append(v)
                file.append(v)
    return vus
```

On visite le départ, puis tous ses voisins, puis les voisins des voisins : `largeur(g, "A")` donne `A, B, C, D, E`. La **file** garantit qu'on traite les sommets par distance croissante au départ. C'est pourquoi le parcours en largeur trouve le **plus court chemin en nombre d'arêtes**.

## Le parcours en profondeur, en récursif

```python
def profondeur(g, s, vus=None):
    if vus is None:
        vus = []
    vus.append(s)
    for v in g[s]:
        if v not in vus:
            profondeur(g, v, vus)
    return vus
```

On s'enfonce le plus loin possible, puis on revient en arrière. La pile d'appels joue le rôle d'une **pile**.

## Détecter un cycle

Pendant un parcours en profondeur d'un graphe non orienté, si l'on rencontre un sommet **déjà visité** qui n'est pas celui dont on vient, le graphe contient un **cycle**. C'est utile pour vérifier qu'un plan de tâches n'a pas de dépendances circulaires.

## Exemple guidé

Graphe : `g = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": [], "E": []}`. Distance de A à chaque sommet par un parcours en largeur.

```python
from collections import deque

def distances(g, depart):
    dist = {depart: 0}
    file = deque([depart])
    while file:
        s = file.popleft()
        for v in g[s]:
            if v not in dist:
                dist[v] = dist[s] + 1
                file.append(v)
    return dist

distances(g, "A")
# {'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2}
```

1. On visite d'abord les voisins de A (distance 1), puis leurs voisins (distance 2).
2. Le dictionnaire `dist` sert aussi de liste des **déjà vus** : on ne visite jamais deux fois un sommet.

## Retour au problème

<mark>Le parcours en largeur donne le plus petit nombre d'intermédiaires</mark> entre deux personnes. Pour un labyrinthe, un parcours en largeur ou en profondeur dit s'il existe un chemin vers la sortie.

## Les pièges

- Oublier de marquer les sommets visités : boucle infinie dès qu'il y a un cycle.
- Le parcours en largeur donne le plus court chemin en **nombre d'arêtes**, pas en distance dans un graphe pondéré.
- L'ordre de visite dépend de l'ordre des voisins dans les listes.
