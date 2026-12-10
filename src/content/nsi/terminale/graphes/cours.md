---
titre: "Les graphes"
court: "Graphes"
description: "Graphes orientés et non orientés, sommets, arêtes et arcs, voisins, degré, chemins et cycles, graphes pondérés, représentation par matrice d'adjacence et par liste d'adjacence (dictionnaire), expliqués avec un plan de métro. Exercices corrigés. Spécialité NSI de terminale."
ordre: 6
publie: 2026-11-28T13:06:00
video:
  youtube: ""
piege: "**Dans un graphe non orienté, chaque arête apparaît deux fois** dans la liste d'adjacence : A est voisin de B et B est voisin de A. Oublier l'un des deux crée un sens unique."
pdf:
  cours: /pdf/nsi/terminale/graphes-cours.pdf
  fiche: /pdf/nsi/terminale/graphes-fiche.pdf
  exercices: /pdf/nsi/terminale/graphes-exercices.pdf
suivant: parcours-de-graphes
---

## Le problème

Un réseau social, des villes reliées par des routes, des pages web reliées par des liens : on veut savoir qui est relié à qui, trouver un chemin, détecter un cycle. Ni une liste ni un arbre ne représentent bien ces liens dans tous les sens.

## L'idée : le plan de métro

Un plan de métro, ce sont des stations et des lignes qui les relient. Peu importe la distance réelle sur la carte : ce qui compte, c'est quelles stations sont reliées. Un graphe, c'est exactement ça.

## Le vocabulaire

<div class="encadre">

Un **graphe** est formé de **sommets** reliés par des **arêtes**.

- Dans un graphe **orienté**, les liens ont un sens : on parle d'**arcs** (A → B n'implique pas B → A).
- Deux sommets reliés sont **voisins** (ou adjacents).
- Le **degré** d'un sommet est son nombre de voisins.
- Un **chemin** est une suite de sommets reliés deux à deux ; un **cycle** est un chemin qui revient à son départ.
- Un graphe est **pondéré** quand chaque arête porte une valeur (distance, durée, coût).

</div>

**Orienté ou non ?** Tout dépend de la nature du lien. Sur un réseau où l'amitié est réciproque, si A est ami avec B, B est ami avec A : le graphe est **non orienté**. Sur un réseau où l'on « suit » des comptes, A peut suivre B sans que B suive A : le graphe est **orienté**. De même, un plan de rues avec des sens interdits est un graphe orienté.

**Pondéré ou non ?** Pour savoir seulement si deux villes sont reliées, l'arête suffit. Pour trouver le trajet le plus court, il faut connaître la longueur de chaque route : on place un **poids** sur chaque arête. C'est ce que font les protocoles de routage étudiés dans le chapitre sur les réseaux, où le poids est un coût lié au débit de la liaison.

**Connexe.** Un graphe non orienté est **connexe** quand on peut aller de n'importe quel sommet à n'importe quel autre en suivant des arêtes. Un réseau informatique doit être connexe, sinon certaines machines ne peuvent pas communiquer.

## Matrice d'adjacence

Les sommets sont numérotés de 0 à $n - 1$. La case $(i, j)$ vaut 1 s'il y a une arête de $i$ vers $j$, 0 sinon.

$$
M = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}
$$

Ici, 0 est relié à 1 et à 2. Pour un graphe non orienté, la matrice est **symétrique**.

## Liste d'adjacence

Pour chaque sommet, on stocke la liste de ses voisins, en Python avec un dictionnaire :

```python
g = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}
len(g["A"])   # degré de A : 2
```

## Graphes orientés et pondérés en Python

Les deux représentations s'adaptent sans difficulté.

Pour un graphe **orienté**, on n'écrit l'arc que dans un sens. La matrice n'est alors plus symétrique en général, et dans la liste d'adjacence, `g["A"]` contient seulement les sommets vers lesquels part une flèche depuis A.

```python
suit = {
    "A": ["B"],      # A suit B
    "B": [],         # B ne suit personne
    "C": ["A", "B"],
}
```

Pour un graphe **pondéré**, la matrice contient le poids au lieu de 1 (et une valeur spéciale, souvent l'infini, quand il n'y a pas d'arête). Dans la liste d'adjacence, on associe à chaque voisin son poids, par exemple avec un dictionnaire de dictionnaires :

```python
routes = {
    "Lyon":   {"Paris": 465, "Marseille": 315},
    "Paris":  {"Lyon": 465},
    "Marseille": {"Lyon": 315},
}
routes["Lyon"]["Paris"]   # 465 km
```

## Laquelle choisir ?

| | Matrice | Liste d'adjacence |
|---|---|---|
| savoir si A et B sont reliés | immédiat | parcourir les voisins de A |
| mémoire | $n^2$ cases | proportionnelle au nombre d'arêtes |

La **matrice** répond instantanément à la question « A et B sont-ils reliés ? » : il suffit de lire la case `M[a][b]`. En revanche, elle réserve une case pour **chaque couple** de sommets, même quand ils ne sont pas reliés. Avec 1 000 sommets, cela fait un million de cases.

La **liste d'adjacence** ne stocke que les liens qui existent. Pour savoir si A et B sont voisins, il faut parcourir les voisins de A, ce qui est plus lent si A en a beaucoup. Mais pour énumérer les voisins d'un sommet, ce que font tous les parcours de graphe, elle est idéale : on les a directement, sans parcourir une ligne pleine de zéros.

<mark>Pour un grand graphe avec peu de liens (un réseau social), la liste d'adjacence est bien plus économe.</mark> Chaque personne a quelques centaines d'amis, pas des millions : une matrice serait remplie presque uniquement de zéros.

## Une propriété utile : la somme des degrés

Dans un graphe **non orienté**, chaque arête relie deux sommets : elle compte donc **deux fois** quand on additionne les degrés.

<div class="encadre">

Somme des degrés de tous les sommets $= 2 \times$ nombre d'arêtes.

</div>

Conséquences :

- la somme des degrés est toujours **paire** ;
- le nombre de sommets de degré impair est donc **pair**.

**Exemple.** Peut-on construire un réseau de 5 ordinateurs où chacun est relié à exactement 3 autres ? La somme des degrés vaudrait $5 \times 3 = 15$, qui est impair : c'est **impossible**.

En Python, avec une liste d'adjacence sous forme de dictionnaire :

```python
def nb_aretes(g):
    return sum(len(g[s]) for s in g) // 2
```

## Exemple guidé

Le graphe non orienté a quatre sommets et quatre arêtes : A–B, A–C, B–C, C–D. Représente-le des deux façons.

**Matrice d'adjacence** (ligne A, puis B, C, D) :

$$\begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$$

**Liste d'adjacence** :

```python
g = {"A": ["B", "C"],
     "B": ["A", "C"],
     "C": ["A", "B", "D"],
     "D": ["C"]}
```

1. La matrice est **symétrique**, car le graphe n'est pas orienté.
2. Le **degré** de C vaut 3 : c'est la somme de sa ligne, ou `len(g["C"])`.
3. A, B, C forment un **cycle** : on part de A et on y revient sans repasser par une arête.
4. La matrice a 16 cases pour 4 arêtes. Pour un réseau de millions de sommets peu reliés, la liste est bien plus légère.

## Retour au problème

<mark>Les sommets sont les personnes, les villes ou les pages, les arêtes sont les liens.</mark> Selon le problème, on choisit un graphe orienté ou non, pondéré ou non, puis une représentation : la matrice si l'on teste souvent l'existence d'un lien dans un petit graphe, la liste d'adjacence pour un grand graphe peu relié. Une fois le graphe en mémoire, chercher un chemin ou détecter un cycle devient un **parcours** du graphe, en largeur ou en profondeur : c'est l'objet du chapitre suivant.

## Les pièges

- Graphe non orienté : écrire chaque arête dans les deux sens.
- Un arbre est un graphe particulier (connexe, sans cycle) : tous les graphes ne sont pas des arbres.
- Le degré d'un sommet ne dit rien de la longueur des arêtes.
