---
titre: "Les algorithmes gloutons"
court: "Algorithmes gloutons"
description: "Problèmes d'optimisation et principe glouton (faire à chaque étape le meilleur choix local), rendu de monnaie, problème du sac à dos, cas où le glouton est optimal et cas où il ne l'est pas, expliqués avec un enfant qui prend toujours le plus gros bonbon du bocal. Exercices corrigés. Spécialité NSI de première."
ordre: 14
publie: 2026-11-28T14:14:00
video:
  youtube: ""
piege: "**Un algorithme glouton ne donne pas toujours la meilleure solution.** Avec des pièces de 1, 3 et 4, il rend 6 en 4 + 1 + 1 (3 pièces) au lieu de 3 + 3 (2 pièces)."
pdf:
  cours: /pdf/nsi/premiere/algorithmes-gloutons-cours.pdf
  fiche: /pdf/nsi/premiere/algorithmes-gloutons-fiche.pdf
  exercices: /pdf/nsi/premiere/algorithmes-gloutons-exercices.pdf
suivant: k-plus-proches-voisins
---

## Le problème

Rendre la monnaie avec le moins de pièces possible, remplir un sac de randonnée avec les objets les plus utiles sans dépasser son poids, planifier le plus de réunions possible dans une seule salle. Ces problèmes ont un point commun : on pourrait essayer toutes les combinaisons et garder la meilleure, mais leur nombre explose. Pour 50 objets, il y a $2^{50}$ façons de remplir un sac, plus d'un million de milliards. Existe-t-il un raccourci ?

## L'idée : le plus gros bonbon d'abord

Un enfant devant un bocal prend toujours le plus gros bonbon qui reste, sans réfléchir à la suite. C'est rapide, et souvent pas mal. Mais parfois, en prenant le plus gros, il laisse un bocal où rien ne va ensemble, alors que deux bonbons moyens auraient fait mieux. Un **algorithme glouton**, c'est cet enfant.

## Le principe

<div class="encadre">

Un **algorithme glouton** construit une solution étape par étape en faisant à chaque fois le **meilleur choix immédiat**, selon un critère fixé, sans jamais revenir en arrière.

</div>

Le plus souvent, on commence par **trier** les éléments selon le critère (la plus grosse pièce, le meilleur rapport valeur/poids, la réunion qui finit le plus tôt), puis on les parcourt une seule fois en prenant tout ce qui est possible. C'est très rapide. Mais le choix qui paraît le meilleur sur le moment ne mène pas toujours à la meilleure solution globale.

## Le rendu de monnaie

On rend la plus grosse pièce possible, tant qu'il reste quelque chose à rendre, puis on passe à la pièce suivante :

```python
def rendu(somme, pieces):
    """pieces est triée par ordre décroissant."""
    res = []
    for p in pieces:
        while somme >= p:
            res.append(p)
            somme = somme - p
    return res

rendu(68, [50, 20, 10, 5, 2, 1])   # [50, 10, 5, 2, 1]
```

Pour 68 €, on prend 50 (il reste 18), 20 est trop gros, on prend 10 (il reste 8), puis 5, 2 et 1. Cinq pièces ou billets, et on ne peut pas faire mieux.

<mark>Avec les pièces en euros, le glouton donne toujours le minimum de pièces</mark> : on dit que ce système est **canonique**. Mais imagine un pays avec des pièces de 1, 3 et 4. Pour rendre 6, le glouton prend 4, puis 1, puis 1 : 3 pièces. Or $3 + 3$ n'en utilise que 2. Le glouton s'est piégé en prenant la plus grosse pièce trop tôt, et comme il ne revient jamais en arrière, il ne s'en aperçoit pas.

## Le sac à dos

Un sac supporte 10 kg. On veut emporter la plus grande valeur possible. Plusieurs critères gloutons sont possibles : prendre d'abord l'objet le plus précieux, ou le plus léger, ou celui qui a la meilleure **valeur par kilo**. Ce dernier est en général le plus efficace. Avec des objets représentés par des couples `(poids, valeur)` :

```python
def sac_glouton(objets, capacite):
    objets = sorted(objets, key=lambda o: o[1] / o[0], reverse=True)
    pris, poids = [], 0
    for o in objets:
        if poids + o[0] <= capacite:
            pris.append(o)
            poids = poids + o[0]
    return pris
```

Il reste un glouton, et il peut rater la meilleure combinaison. Objets : A (7 kg, valeur 42), B (5 kg, 30), C (5 kg, 30). Les trois ont le même rapport, 6 par kilo. Si le glouton prend A en premier, il reste 3 kg : rien d'autre ne rentre, valeur totale 42. Pourtant B et C ensemble pèsent 10 kg et valent 60. En terminale, la **programmation dynamique** permet de trouver la solution exacte.

## Planifier des réunions

Une salle, des demandes de réunion avec une heure de début et de fin, et on veut en accepter le plus possible sans chevauchement. Le bon critère n'est pas « la plus courte » ni « celle qui commence le plus tôt », mais **celle qui finit le plus tôt** : elle libère la salle au plus vite pour les suivantes. On trie les réunions par heure de fin, puis on accepte chacune qui commence après la fin de la dernière acceptée. Pour ce problème, on peut démontrer que ce glouton donne toujours le maximum de réunions : tous les gloutons ne sont pas des approximations.

## Pourquoi on les utilise quand même

- Ils sont **simples** à écrire et **rapides** : un tri, puis un seul parcours.
- Ils donnent souvent une solution **correcte**, parfois même optimale (euros, réunions).
- La solution optimale peut demander d'essayer toutes les combinaisons, ce qui devient impossible dès que le nombre d'éléments grandit.

## Exemple guidé

Rendre 8 € avec des pièces de 1, 4 et 6 € en utilisant l'algorithme glouton, puis comparer avec la meilleure solution.

```python
def rendu(somme, pieces):
    res = []
    for p in sorted(pieces, reverse=True):
        while somme >= p:
            res.append(p)
            somme = somme - p
    return res

rendu(8, [1, 4, 6])   # [6, 1, 1]
```

1. **Trier** : `sorted(pieces, reverse=True)` donne 6, 4, 1. Cette version trie elle-même les pièces, ce qui évite l'oubli.
2. **Pièce de 6** : $8 \ge 6$, on la prend, il reste 2. $2 < 6$, on passe.
3. **Pièce de 4** : $2 < 4$, on ne la prend pas.
4. **Pièce de 1** : on la prend deux fois, il reste 0. Total : **3 pièces**.
5. **Conclusion** : <mark>$4 + 4$ fait 8 avec seulement 2 pièces</mark>, le glouton n'a pas trouvé l'optimum. Le système {1, 4, 6} n'est pas canonique.

## Retour au problème

<mark>Le glouton est un raccourci</mark> : à chaque étape, il fait le meilleur choix immédiat, sans revenir en arrière. Il rend la monnaie en euros parfaitement et planifie les réunions au mieux, mais il peut se tromper sur un sac à dos ou avec d'autres pièces. Il faut donc vérifier, ou prouver, qu'il convient au problème.

## Les pièges

- Croire que le glouton est toujours optimal : un seul contre-exemple suffit à montrer le contraire.
- Oublier de trier les pièces ou les objets avant de commencer.
- Choisir un mauvais critère (pour les réunions, la plus courte n'est pas la bonne).
- Le glouton ne revient jamais sur un choix déjà fait.
