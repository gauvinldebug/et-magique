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

Dans un réseau social, combien d'intermédiaires séparent deux personnes ? Dans un labyrinthe, existe-t-il une sortie ? Un GPS de métro doit trouver le trajet avec le moins de stations. Pour répondre, il faut visiter les sommets d'un graphe de façon organisée : sans en oublier, et sans tourner en rond dès que le graphe contient un cycle.

## L'idée : la tache d'encre et l'explorateur

Une goutte d'encre sur un buvard s'étale en cercles : d'abord les voisins immédiats, puis les voisins des voisins, et ainsi de suite. C'est le **parcours en largeur**. Un explorateur dans un labyrinthe, lui, fonce dans un couloir jusqu'au bout, puis revient au dernier carrefour pour essayer un autre couloir : c'est le **parcours en profondeur**. Les deux finissent par tout visiter, mais pas dans le même ordre, et ils ne répondent pas aux mêmes questions.

## Représenter un graphe en Python

On utilise souvent un **dictionnaire de listes d'adjacence** : à chaque sommet, on associe la liste de ses voisins.

```python
g = {"A": ["B", "C"], "B": ["A", "D"],
     "C": ["A", "D"], "D": ["B", "C", "E"],
     "E": ["D"]}
```

Ce graphe n'est pas orienté : si B est voisin de A, A est aussi voisin de B. Il contient un cycle, A, B, D, C, puis retour en A. Un parcours qui ne retiendrait pas les sommets déjà vus tournerait indéfiniment dans ce cycle.

## Le parcours en largeur, avec une file

<div class="encadre">

On utilise une **file** (premier entré, premier sorti) : on enfile le départ, puis tant que la file n'est pas vide, on défile un sommet et on enfile ses voisins **pas encore visités**.

</div>

```python
from collections import deque

def largeur(g, depart):
    vus = [depart]
    file = deque([depart])
    while file:
        s = file.popleft()
        for v in g[s]:
            if v not in vus:
                vus.append(v)
                file.append(v)
    return vus
```

`deque` est une file efficace : `popleft` retire le premier élément sans décaler les autres, contrairement à `pop(0)` sur une liste. On marque un sommet comme vu **au moment où on l'enfile**, pas quand on le défile : sinon, il pourrait entrer deux fois dans la file.

Sur le graphe `g`, `largeur(g, "A")` donne `A, B, C, D, E`. On défile A et on enfile B et C. On défile B : son voisin A est déjà vu, on enfile D. On défile C : A et D sont déjà vus. On défile D et on enfile E. La file garantit que les sommets sont traités **par distance croissante** au départ : d'abord ceux à une arête, puis ceux à deux arêtes. <mark>Le parcours en largeur trouve le plus court chemin en nombre d'arêtes.</mark>

## Le parcours en profondeur, en récursif

On s'enfonce le plus loin possible, puis on revient en arrière. La version récursive est la plus courte :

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

Sur le graphe `g`, `profondeur(g, "A")` donne `A, B, D, C, E` : depuis A on va en B, de B en D, de D en C (premier voisin non vu), puis C n'a plus de voisin nouveau, on revient en D et on va en E. Ce retour en arrière est assuré par la **pile d'appels** : chaque appel en attente garde la mémoire du carrefour où il faudra revenir. On peut aussi écrire ce parcours sans récursion, en remplaçant la file du parcours en largeur par une **pile**.

Le paramètre `vus=None` évite un piège de Python : une liste écrite directement comme valeur par défaut (`vus=[]`) serait partagée entre tous les appels successifs de la fonction.

## Détecter un cycle

Pendant un parcours en profondeur d'un graphe non orienté, si l'on rencontre un sommet **déjà visité** qui n'est pas celui dont on vient, c'est qu'il existe un autre chemin pour y arriver : le graphe contient un **cycle**. Pour un graphe orienté, on cherche un sommet déjà rencontré dans la branche en cours d'exploration. C'est utile, par exemple, pour vérifier qu'un plan de tâches n'a pas de dépendances circulaires (A attend B, qui attend C, qui attend A).

## Quel parcours pour quelle question

<div class="encadre">

| Question | Parcours |
|---|---|
| plus court chemin en étapes | largeur |
| un chemin existe-t-il ? | l'un ou l'autre |
| explorer une branche, cycle | profondeur |

</div>

## Exemple guidé

Graphe orienté : `g = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": [], "E": []}`. Calcule la distance de A à chaque sommet par un parcours en largeur.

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
```

1. **Départ** : `dist = {"A": 0}`, la file contient A.
2. On défile **A** : B et C reçoivent la distance 1 et entrent dans la file.
3. On défile **B** : D reçoit la distance 2. On défile **C** : D est déjà dans `dist`, on ne change rien ; E reçoit la distance 2.
4. On défile D, puis E : ils n'ont pas de voisin, la file est vide.
5. **Conclusion** : <mark>`distances(g, "A")` vaut `{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 2}`</mark>. Le dictionnaire `dist` sert aussi de liste des **déjà vus** : aucun sommet n'est traité deux fois, et sa première distance est la plus petite.

## Retour au problème

<mark>Le parcours en largeur donne le plus petit nombre d'intermédiaires</mark> entre deux personnes, ou le trajet de métro avec le moins de stations. Pour un labyrinthe, un parcours en largeur ou en profondeur dit s'il existe un chemin vers la sortie ; le parcours en profondeur imite l'explorateur qui suit un couloir jusqu'au bout.

## Les pièges

- Oublier de marquer les sommets visités : boucle infinie dès qu'il y a un cycle.
- Le parcours en largeur donne le plus court chemin en **nombre d'arêtes**, pas en kilomètres dans un graphe pondéré.
- L'ordre de visite dépend de l'ordre des voisins dans les listes : deux réponses différentes peuvent être justes.
- Confondre les structures : file pour la largeur, pile (ou récursion) pour la profondeur.
