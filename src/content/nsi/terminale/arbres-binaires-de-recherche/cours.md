---
titre: "Les arbres binaires de recherche"
court: "Arbres de recherche"
description: "Arbre binaire de recherche (ABR), propriété d'ordre, recherche et insertion récursives, parcours infixe trié, coût lié à la hauteur, arbre équilibré ou filiforme, expliqués avec le jeu du plus grand ou plus petit. Exercices corrigés. Spécialité NSI de terminale."
ordre: 5
publie: 2026-11-28T13:05:00
video:
  youtube: ""
piege: "**Un ABR n'est pas toujours rapide.** Si on insère des valeurs déjà triées, l'arbre devient un long fil : chercher coûte autant que dans une liste."
pdf:
  cours: /pdf/nsi/terminale/arbres-binaires-de-recherche-cours.pdf
  fiche: /pdf/nsi/terminale/arbres-binaires-de-recherche-fiche.pdf
  exercices: /pdf/nsi/terminale/arbres-binaires-de-recherche-exercices.pdf
suivant: graphes
---

## Le problème

Un annuaire contient un million de noms. Les parcourir un à un pour en trouver un seul peut demander un million de comparaisons. Un tableau trié permet la recherche dichotomique, une vingtaine de comparaisons seulement, mais insérer un nouveau nom oblige à décaler tous ceux qui viennent après lui : jusqu'à un million de déplacements. Peut-on à la fois chercher vite et insérer vite ?

## L'idée : plus grand ou plus petit

Dans le jeu « je pense à un nombre entre 1 et 100 », chaque réponse « plus grand » ou « plus petit » élimine une partie des possibilités. Avec une bonne stratégie, sept questions suffisent. Un arbre binaire de recherche range les valeurs pour qu'à chaque nœud, on se pose exactement cette question : la valeur cherchée est-elle plus petite ou plus grande que celle du nœud ? Selon la réponse, on descend à gauche ou à droite, et on oublie tout le reste de l'arbre.

## La propriété d'ordre

<div class="encadre">

Un **arbre binaire de recherche** (ABR) est un arbre binaire où, pour chaque nœud de valeur $v$ :

- toutes les valeurs du sous-arbre gauche sont **inférieures** à $v$ ;
- toutes les valeurs du sous-arbre droit sont **supérieures** à $v$.

</div>

La propriété porte sur **tout** le sous-arbre, pas seulement sur les deux fils. Prenons une racine 8, un fils gauche 3 et, à droite de ce 3, la valeur 12. Chaque nœud est bien placé par rapport à son père (12 > 3), mais 12 se trouve dans le sous-arbre gauche de 8 alors qu'il est plus grand que 8 : ce n'est pas un ABR. Une recherche de 12 descendrait à droite de 8 et ne le trouverait jamais.

## Représenter un nœud

On représente un nœud par un objet à trois attributs : `valeur`, `gauche` et `droit`. Un sous-arbre vide vaut `None`.

```python
class Noeud:
    def __init__(self, valeur):
        self.valeur = valeur
        self.gauche = None
        self.droit = None
```

## Chercher une valeur

On part de la racine. Si l'arbre est vide, la valeur n'y est pas. Si la valeur du nœud est celle qu'on cherche, on a trouvé. Sinon, on descend du seul côté où elle peut se trouver.

```python
def appartient(a, x):
    if a is None:
        return False
    if x == a.valeur:
        return True
    if x < a.valeur:
        return appartient(a.gauche, x)
    return appartient(a.droit, x)
```

À chaque nœud, on élimine **tout un sous-arbre** sans le regarder. On suit donc un seul chemin de la racine vers le bas : <mark>le nombre de comparaisons est au plus égal à la hauteur de l'arbre.</mark>

## Insérer une valeur

Pour insérer, on descend exactement comme pour chercher. Quand on arrive à une place vide (`None`), c'est là que la nouvelle valeur doit aller : elle devient une feuille. Aucun autre nœud ne bouge.

```python
def inserer(a, x):
    if a is None:
        return Noeud(x)
    if x < a.valeur:
        a.gauche = inserer(a.gauche, x)
    else:
        a.droit = inserer(a.droit, x)
    return a
```

La fonction renvoie l'arbre, ce qui permet d'écrire `racine = inserer(racine, 7)`, y compris quand l'arbre de départ est vide. C'est la grande différence avec le tableau trié : insérer ne demande aucun décalage, seulement la descente jusqu'à la bonne place.

## Le minimum et le maximum

Le plus petit élément est tout **à gauche** : depuis la racine, on descend à gauche tant qu'il existe un fils gauche. Le dernier nœud atteint est le minimum. Il n'est pas forcément une feuille : il peut avoir un fils droit. De même, le plus grand est tout à droite. Aucune comparaison avec les autres valeurs n'est nécessaire, la forme de l'arbre fait le travail.

## Le parcours infixe trie

Le parcours infixe visite le sous-arbre gauche, puis la racine, puis le sous-arbre droit. Dans un ABR, tout ce qui est à gauche est plus petit que la racine, et tout ce qui est à droite est plus grand. Le parcours infixe d'un ABR donne donc les valeurs **dans l'ordre croissant**. C'est aussi un bon test : si le parcours infixe d'un arbre n'est pas trié, ce n'est pas un ABR.

## Le coût dépend de la forme

Tout repose sur la hauteur. Un arbre **équilibré** de $n$ nœuds a une hauteur proche de $\log_2 n$ : environ 20 pour un million de valeurs, car $2^{20}$ dépasse le million. Mais la forme de l'arbre dépend de l'ordre d'insertion. Si l'on insère 1, puis 2, puis 3, puis 4… chaque nouvelle valeur est plus grande que toutes les autres et part à droite de la précédente : l'arbre est **filiforme**, ce n'est plus qu'une liste, de hauteur $n$.

<div class="encadre">

| Forme ($n$ nœuds) | Hauteur | Recherche dans un million |
|---|---|---|
| équilibré | ≈ $\log_2 n$ | ≈ 20 comparaisons |
| filiforme | $n$ | jusqu'à un million |

</div>

Insérer les valeurs dans un ordre mélangé donne en général un arbre assez équilibré. Il existe aussi des arbres qui se **rééquilibrent** seuls après chaque insertion, en faisant tourner quelques nœuds : ils garantissent une hauteur en $\log_2 n$ (ils sont hors programme).

## Exemple guidé

On insère dans un arbre vide, dans cet ordre : 8, 3, 10, 1, 6, 14, 4. Puis on cherche 4, puis 7.

1. **8** devient la racine. **3** < 8 : il va à gauche. **10** > 8 : il va à droite.
2. **1** est plus petit que 8, puis que 3 : il va à gauche de 3. **6** : plus petit que 8, plus grand que 3, il va à droite de 3.
3. **14** : à droite de 8, puis à droite de 10. **4** : à gauche de 8, à droite de 3, à gauche de 6.
4. **Chercher 4** : 4 < 8, on descend à gauche ; 4 > 3, à droite ; 4 < 6, à gauche ; trouvé. Quatre comparaisons, au lieu de sept en lisant toutes les valeurs.
5. **Chercher 7** : 7 < 8 à gauche, 7 > 3 à droite, 7 > 6 à droite… place vide : 7 n'est pas dans l'arbre. C'est d'ailleurs à cette place qu'on l'insérerait.
6. **Conclusion** : la hauteur de l'arbre est 4 (en comptant les nœuds du chemin le plus long, 8, 3, 6, 4), et <mark>le parcours infixe donne 1, 3, 4, 6, 8, 10, 14 : la liste triée.</mark>

## Retour au problème

Dans un arbre équilibré d'un million de noms, la hauteur est d'environ 20. <mark>Chercher ou insérer coûte une vingtaine de comparaisons</mark>, sans rien décaler : on ajoute juste une feuille au bon endroit. À condition d'éviter d'insérer les noms déjà triés, ce qui rendrait l'arbre filiforme.

## Les pièges

- La propriété d'ordre porte sur **tout** le sous-arbre, pas seulement sur les fils directs.
- Insérer des valeurs déjà triées donne un arbre filiforme : la recherche redevient aussi lente que dans une liste.
- Le minimum est le nœud le plus à gauche, pas forcément une feuille.
- Vérifie la convention de hauteur de l'énoncé : selon les sujets, un arbre réduit à sa racine a une hauteur de 1 ou de 0.
