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

Rendre la monnaie avec le moins de pièces possible, remplir un sac de randonnée avec les objets les plus utiles sans dépasser son poids, planifier un maximum de réunions dans une salle. Essayer toutes les combinaisons est souvent beaucoup trop long. Existe-t-il un raccourci ?

## L'idée : le plus gros bonbon d'abord

Un enfant devant un bocal prend toujours le plus gros bonbon qui reste, sans réfléchir à la suite. C'est rapide, et souvent pas mal. Mais parfois, en prenant le plus gros, il laisse un bocal où rien ne va ensemble. Un **algorithme glouton**, c'est cet enfant.

## Le principe

<div class="encadre">

Un **algorithme glouton** construit une solution étape par étape en faisant à chaque fois le **meilleur choix immédiat**, sans jamais revenir en arrière.

</div>

C'est rapide, mais le choix localement le meilleur ne mène pas toujours à la meilleure solution globale.

## Le rendu de monnaie

On rend la plus grosse pièce possible, tant qu'il reste quelque chose à rendre :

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

<mark>Avec les pièces en euros, le glouton donne toujours le minimum de pièces.</mark> Avec des pièces de 1, 3 et 4, pour rendre 6, il donne 4 + 1 + 1 alors que 3 + 3 suffit.

## Le sac à dos

Un sac supporte 10 kg. Objets : A (7 kg, valeur 42), B (5 kg, 30), C (5 kg, 30). Stratégie gloutonne : prendre d'abord les objets de meilleur rapport valeur/poids. Les trois ont un rapport de 6. Si on prend A en premier, il reste 3 kg : valeur totale 42. Mais B + C donnent 60.


## Un glouton ne garantit pas la meilleure solution

Un algorithme glouton fait, à chaque étape, le choix qui paraît le meilleur **sur le moment**, sans jamais revenir en arrière. C'est rapide, mais pas toujours optimal.

Avec les pièces d'euro (1, 2, 5, 10, 20, 50…), le glouton donne toujours le minimum de pièces : on dit que ce **système est canonique**. Mais imagine un pays avec des pièces de 1, 3 et 4 :

- pour rendre 6, le glouton prend 4, puis 1, puis 1 : **3 pièces** ;
- la meilleure solution est 3 + 3 : **2 pièces**.

Le glouton s'est piégé en prenant la plus grosse pièce trop tôt.

## Pourquoi on les utilise quand même

- Ils sont **simples** à écrire et **rapides** : un tri, puis un seul parcours.
- Ils donnent souvent une solution **correcte**, parfois optimale.
- Chercher la solution optimale peut demander d'essayer toutes les combinaisons, ce qui devient impossible : pour 50 objets, il y a $2^{50}$, plus d'un million de milliards, façons de remplir un sac.

## Le choix du critère glouton

Pour le sac à dos, plusieurs critères sont possibles : l'objet le plus précieux, le plus léger, ou celui qui a la meilleure **valeur par kilo**. Ce dernier est en général le plus efficace :

```python
objets.sort(key=lambda o: o[1] / o[0], reverse=True)  # (poids, valeur)
```

Il reste un glouton : il peut rater la meilleure combinaison. En terminale, la **programmation dynamique** permet de trouver la solution exacte.

## Exemple guidé

Rendre 8 € avec des pièces de 1, 4 et 6 € en utilisant l'algorithme glouton.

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

1. Le glouton prend d'abord la plus grosse pièce possible : 6, il reste 2.
2. Puis 1 et 1 : **3 pièces**.
3. Or $4 + 4$ fait 8 avec **2 pièces** : le glouton n'a pas trouvé l'optimum.

Avec les euros (1, 2, 5, 10, 20, 50…), le glouton donne toujours le minimum : le système est dit **canonique**.

## Retour au problème

<mark>Le glouton est un raccourci</mark> : à chaque étape, il fait le meilleur choix immédiat, sans revenir en arrière. C'est très rapide, mais pas toujours optimal. Il faut vérifier, ou prouver, qu'il convient au problème.

## Les pièges

- Croire que le glouton est toujours optimal.
- Oublier de trier les pièces ou les objets avant de commencer.
- Le glouton ne revient jamais sur un choix déjà fait.
