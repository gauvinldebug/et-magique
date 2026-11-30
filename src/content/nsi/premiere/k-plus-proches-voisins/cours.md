---
titre: "Les k plus proches voisins"
court: "k plus proches voisins"
description: "Algorithme des k plus proches voisins (k-NN) pour classer une donnée nouvelle, calcul de distance entre deux points, tri des distances, vote majoritaire, influence du choix de k, applications en apprentissage automatique, expliqués avec le principe « dis-moi qui sont tes voisins ». Exercices corrigés. Spécialité NSI de première."
ordre: 15
publie: 2026-11-28T14:15:00
video:
  youtube: ""
piege: "**Le résultat dépend du choix de k.** Avec k = 1, un seul voisin atypique décide de tout ; avec un k trop grand, la classe la plus nombreuse l'emporte partout. On choisit souvent un k impair pour éviter les égalités."
pdf:
  cours: /pdf/nsi/premiere/k-plus-proches-voisins-cours.pdf
  fiche: /pdf/nsi/premiere/k-plus-proches-voisins-fiche.pdf
  exercices: /pdf/nsi/premiere/k-plus-proches-voisins-exercices.pdf
---

## Le problème

On connaît la taille et le poids de 200 chiens, avec leur race. Un nouveau chien arrive : 45 cm, 14 kg. De quelle race est-il probablement ? On n'a pas de règle écrite, seulement des exemples.

## L'idée : dis-moi qui sont tes voisins

Pour deviner le quartier préféré d'un nouvel élève, regarde où vont ses trois amis les plus proches : il ira probablement au même endroit. L'algorithme des **k plus proches voisins** classe une donnée nouvelle d'après les données connues qui lui ressemblent le plus.

## L'algorithme

<div class="encadre">

Pour classer une nouvelle donnée :

1. calculer sa **distance** à chacune des données connues ;
2. garder les **k** plus proches ;
3. lui attribuer la **classe majoritaire** parmi ces k voisins.

</div>

## La distance

Avec deux caractéristiques $(x_1, y_1)$ et $(x_2, y_2)$, on prend en général la distance euclidienne :

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
$$

## En Python

```python
from math import sqrt

def distance(a, b):
    return sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

def knn(donnees, nouveau, k):
    """donnees : liste de (point, classe)."""
    tri = sorted(donnees, key=lambda d: distance(d[0], nouveau))
    votes = {}
    for point, classe in tri[:k]:
        votes[classe] = votes.get(classe, 0) + 1
    return max(votes, key=votes.get)
```

## Le choix de k

- $k = 1$ : très sensible à une donnée isolée ou à une erreur de mesure.
- $k$ trop grand : on finit par donner la classe la plus fréquente, quelle que soit la donnée.
- On prend souvent un $k$ **impair** (3, 5, 7) pour éviter les égalités entre deux classes.

<mark>Cet algorithme ne construit aucune règle : il compare simplement aux exemples.</mark> C'est une méthode d'**apprentissage automatique** : plus les exemples sont nombreux et fiables, meilleures sont les prédictions.



## Normaliser les données

Si on compare des élèves par leur taille en centimètres (de 150 à 190) et leur moyenne sur 20 (de 5 à 18), la distance est dominée par la taille : un écart de 10 cm pèse autant qu'un écart de 10 points de moyenne, qui est pourtant énorme. On **normalise** chaque caractéristique pour la ramener entre 0 et 1 :

$$x' = \dfrac{x - x_{\min}}{x_{\max} - x_{\min}}$$

Ainsi, chaque critère pèse autant dans le calcul de la distance.

## Classer ou prédire une valeur

- En **classification**, on prédit une **catégorie** : on prend la classe majoritaire parmi les $k$ voisins (espèce de fleur, chat ou chien, spam ou non).
- En **régression**, on prédit un **nombre** : on prend la **moyenne** des valeurs des $k$ voisins (prix d'un appartement d'après les appartements semblables).

## Évaluer l'algorithme

On partage les données connues en deux : une partie pour **apprendre**, une partie pour **tester**. On classe les données de test comme si on ne connaissait pas leur réponse, puis on compte les bonnes prédictions. Ce **taux de réussite** permet de comparer plusieurs valeurs de $k$.

## Le coût

Pour classer un seul nouvel élément, il faut calculer sa distance à **toutes** les données connues, puis trier. Avec un million de données, cela fait un million de calculs pour chaque prédiction. L'algorithme est simple, mais lent sur de très grands jeux de données.

## Exemple guidé

On connaît cinq chiens (taille en cm, poids en kg) : $(40, 10)$ beagle, $(42, 13)$ beagle, $(47, 16)$ cocker, $(55, 25)$ labrador, $(58, 30)$ labrador. Le nouveau chien mesure 45 cm et pèse 14 kg. On prend $k = 3$.

1. **Distances** au point $(45, 14)$ : beagle $(40, 10)$ : $\sqrt{25 + 16} \approx 6{,}4$ ; beagle $(42, 13)$ : $\sqrt{9 + 1} \approx 3{,}2$ ; cocker : $\sqrt{4 + 4} \approx 2{,}8$ ; labradors : environ $14{,}9$ et $20{,}6$.
2. **Les 3 plus proches** : le cocker ($2{,}8$), puis les deux beagles ($3{,}2$ et $6{,}4$).
3. **Vote** : deux beagles contre un cocker.
4. **Conclusion** : <mark>le nouveau chien est classé beagle</mark>. Avec $k = 1$, il aurait été classé cocker : le choix de $k$ compte.

```python
chiens = [((40, 10), "beagle"), ((42, 13), "beagle"), ((47, 16), "cocker"),
          ((55, 25), "labrador"), ((58, 30), "labrador")]
knn(chiens, (45, 14), 3)   # 'beagle'
knn(chiens, (45, 14), 1)   # 'cocker'
```

## Les pièges

- Caractéristiques d'échelles très différentes (centimètres et kilogrammes) : la plus grande écrase l'autre. On les ramène à des échelles comparables.
- Le résultat est une prédiction probable, pas une certitude.
- Calculer toutes les distances coûte cher quand il y a des millions d'exemples.
