---
titre: "Les arbres binaires"
court: "Arbres binaires"
description: "Vocabulaire des arbres binaires (racine, nœud, feuille, sous-arbres, taille, hauteur), implémentation en Python, calcul récursif de la taille et de la hauteur, parcours préfixe, infixe, suffixe et en largeur, expliqués avec un arbre généalogique à l'envers. Exercices corrigés. Spécialité NSI de terminale."
ordre: 4
publie: 2026-11-28T13:04:00
video:
  youtube: ""
piege: "**Hauteur : vérifier la convention de l'énoncé.** Selon les sujets, un arbre réduit à sa racine a une hauteur de 0 ou de 1. Le résultat change d'une unité."
pdf:
  cours: /pdf/nsi/terminale/arbres-binaires-cours.pdf
  fiche: /pdf/nsi/terminale/arbres-binaires-fiche.pdf
  exercices: /pdf/nsi/terminale/arbres-binaires-exercices.pdf
suivant: arbres-binaires-de-recherche
---

## Le problème

Un tournoi à élimination directe, l'organisation des dossiers d'un ordinateur, une expression comme $(3 + 4) \times 2$ : ces données ne sont pas rangées en ligne, elles se ramifient. Si on les écrit dans une liste, on perd l'essentiel : qui affronte qui, quel dossier contient quoi, quelle opération se fait en premier. Il faut une structure qui garde ces embranchements.

## L'idée : l'arbre généalogique à l'envers

Pense à un arbre généalogique dessiné à l'envers : un ancêtre en haut, et chacun a au plus deux enfants en dessous. Pour connaître toute la famille, il suffit de connaître l'ancêtre et les familles de ses deux enfants. Chacune de ces familles est elle-même un petit arbre généalogique : la définition se répète à chaque étage. C'est cette idée qui rend les arbres si faciles à manipuler avec des fonctions récursives.

## Le vocabulaire

<div class="encadre">

Un **arbre binaire** est soit **vide**, soit un **nœud** (la **racine**) qui porte une valeur et deux sous-arbres binaires : le **sous-arbre gauche** et le **sous-arbre droit**.

- Une **feuille** est un nœud dont les deux sous-arbres sont vides.
- La **taille** est le nombre de nœuds.
- La **hauteur** est le nombre de nœuds sur le plus long chemin de la racine à une feuille (convention : arbre vide de hauteur 0, racine seule de hauteur 1).

</div>

Les nœuds qui ne sont pas des feuilles sont appelés **nœuds internes**. Le nœud situé juste au-dessus d'un autre est son **père**, et ceux juste en dessous sont ses **fils**. Gauche et droite comptent : un nœud qui n'a qu'un fils gauche et un nœud qui n'a qu'un fils droit donnent deux arbres différents.

## En Python

On représente un nœud par un objet qui a trois attributs : sa valeur, son sous-arbre gauche et son sous-arbre droit. L'arbre vide est représenté par `None`.

```python
class Noeud:
    def __init__(self, valeur, gauche=None, droit=None):
        self.valeur = valeur
        self.gauche = gauche
        self.droit = droit

# l'expression (3 + 4) * 2
a = Noeud("*", Noeud("+", Noeud(3), Noeud(4)), Noeud(2))
```

La racine porte la dernière opération effectuée, `*`. Son sous-arbre gauche représente $3 + 4$, son sous-arbre droit le nombre 2. Les nombres sont tous dans des feuilles, les opérateurs dans les nœuds internes.

## Taille, hauteur, feuilles : le même schéma récursif

Puisqu'un arbre est fait d'une racine et de deux sous-arbres, presque toutes les fonctions suivent le même plan : un cas de base pour l'arbre vide, puis un calcul qui combine les résultats des deux sous-arbres.

```python
def taille(a):
    if a is None:
        return 0
    return 1 + taille(a.gauche) + taille(a.droit)

def hauteur(a):
    if a is None:
        return 0
    return 1 + max(hauteur(a.gauche), hauteur(a.droit))

def nb_feuilles(a):
    if a is None:
        return 0
    if a.gauche is None and a.droit is None:
        return 1
    return nb_feuilles(a.gauche) + nb_feuilles(a.droit)
```

Pour la taille, on compte la racine (le `1`) plus les nœuds des deux côtés. Pour la hauteur, on ajoute la racine au plus haut des deux sous-arbres, d'où le `max`. Sur l'arbre de $(3 + 4) \times 2$, on trouve une taille de 5, une hauteur de 3 et 3 feuilles.

## Taille et hauteur : un encadrement

Pour un arbre binaire de hauteur $h$ (en comptant la racine comme hauteur 1) et de taille $n$ :

$$h \leq n \leq 2^h - 1$$

- l'arbre le plus « mince » est **filiforme** : un seul nœud par niveau, $n = h$ ;
- l'arbre le plus « plein » est **complet** : tous les niveaux sont remplis. Le niveau 1 a 1 nœud, le niveau 2 en a 2, le niveau 3 en a 4… et au total $1 + 2 + 4 + \dots + 2^{h-1} = 2^h - 1$.

Avec 10 niveaux, un arbre peut donc contenir jusqu'à 1 023 nœuds. Inversement, ranger un million de nœuds demande au moins 20 niveaux, car $2^{20} - 1$ dépasse tout juste le million. C'est pour cela qu'un arbre bien rempli permet d'atteindre n'importe quel nœud en peu d'étapes.

## Les parcours

Parcourir un arbre, c'est visiter tous ses nœuds dans un ordre précis. Les trois parcours **en profondeur** descendent récursivement dans chaque sous-arbre ; ils ne diffèrent que par le moment où l'on traite la racine. Prenons l'arbre de racine `A`, de fils gauche `B` (lui-même père de `D` et `E`) et de fils droit `C`.

<div class="encadre">

| Parcours | Règle | Résultat |
|---|---|---|
| **préfixe** | racine, gauche, droite | A B D E C |
| **infixe** | gauche, racine, droite | D B E A C |
| **suffixe** | gauche, droite, racine | D E B C A |

</div>

En code, seule la place de la ligne qui traite la racine change :

```python
def prefixe(a):
    if a is not None:
        print(a.valeur)       # la racine d'abord
        prefixe(a.gauche)
        prefixe(a.droit)
```

Le parcours **en largeur** visite l'arbre niveau par niveau, de gauche à droite : A B C D E. Il n'est pas récursif : on range les nœuds à visiter dans une **file**. On défile un nœud, on le traite, et on enfile ses fils ; ainsi, tous les nœuds d'un niveau passent avant ceux du niveau suivant.

## Exemple guidé

Avec l'arbre `a` de l'expression $(3 + 4) \times 2$, écris une fonction qui calcule sa valeur, puis donne ses quatre parcours.

```python
def evalue(a):
    if a.gauche is None and a.droit is None:
        return a.valeur          # une feuille : un nombre
    g = evalue(a.gauche)
    d = evalue(a.droit)
    if a.valeur == "+":
        return g + d
    return g * d

evalue(a)   # 14
```

1. **Cas de base** : une feuille contient un nombre, on le renvoie.
2. **Cas récursif** : on évalue les deux sous-arbres, puis on applique l'opérateur de la racine. C'est un parcours **suffixe** : les enfants d'abord, la racine ensuite. `evalue(a)` calcule $3 + 4 = 7$, puis $7 \times 2 = 14$.
3. **Parcours** : préfixe `* + 3 4 2`, infixe `3 + 4 * 2`, suffixe `3 4 + 2 *`, largeur `* + 2 3 4`.
4. **Conclusion** : <mark>l'infixe perd les parenthèses</mark> (lu tel quel, `3 + 4 * 2` vaudrait 11), c'est pourquoi on les rajoute à l'affichage. L'écriture suffixe, elle, n'en a jamais besoin : c'est celle qu'utilisent certaines calculatrices.

## Retour au problème

<mark>L'arbre garde la structure que la liste écrasait</mark> : qui joue contre qui dans le tournoi, quel dossier contient quoi, quelle opération se fait en premier. Et comme chaque sous-arbre est lui-même un arbre, une fonction récursive de quelques lignes suffit pour le mesurer ou le parcourir.

## Les pièges

- La convention de hauteur varie selon les sujets (racine seule de hauteur 1 ou 0) : lis-la dans l'énoncé.
- Gauche et droit ne sont pas interchangeables : deux arbres miroirs sont différents.
- Oublier le cas de l'arbre vide dans une fonction récursive provoque une erreur sur `None.gauche`.
- Préfixe, infixe et suffixe se distinguent par la place de la **racine**, pas par l'ordre gauche-droite, qui reste toujours le même.
