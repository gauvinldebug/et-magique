---
titre: "Algorithmique : les listes en Python"
court: "Listes en Python"
description: "Mathématiques terminale bac pro, groupements A, B et C : générer une liste en extension, par ajouts successifs et en compréhension, accéder à un élément par son indice, ajouter, supprimer, extraire, parcourir une liste et itérer des instructions, lien avec les ensembles et la logique. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**En Python, le premier élément d'une liste a l'indice 0.** Dans `notes = [12, 8, 15]`, `notes[1]` vaut **8**, pas 12, et `notes[3]` provoque une erreur, car le dernier indice est 2. Une liste de $n$ éléments va de l'indice 0 à l'indice $n - 1$."
pdf:
  cours: /pdf/maths-pro/terminale/listes-en-python-cours.pdf
  fiche: /pdf/maths-pro/terminale/listes-en-python-fiche.pdf
  exercices: /pdf/maths-pro/terminale/listes-en-python-exercices.pdf
---

## Ce que tu vas comprendre

Les notes d'une classe, les relevés d'un capteur heure par heure, les termes d'une suite : on manipule souvent **beaucoup de valeurs à la fois**. Une variable ne contient qu'une valeur ; une **liste** en contient autant qu'on veut, dans un ordre précis. Ce chapitre t'apprend à créer des listes de trois façons, à y lire, ajouter ou retirer des éléments, et à les parcourir avec une boucle pour calculer une moyenne, chercher un maximum ou compter.

## L'idée : un casier numéroté

Une liste ressemble à une rangée de casiers numérotés. Chaque casier contient une valeur. Pour la retrouver, on donne le numéro du casier, appelé **indice**. Petite particularité de Python : la numérotation commence à **0**.

## Les mots du sujet

<div class="encadre">

- **Liste** : suite ordonnée de valeurs, écrite entre crochets : `[12, 8, 15]`.
- **Élément** : une des valeurs de la liste.
- **Indice** : position d'un élément, à partir de 0.
- **Longueur** : nombre d'éléments, donnée par `len(liste)`.
- **Parcourir** : passer en revue tous les éléments, un par un, avec une boucle `for`.

</div>

## 1. Générer une liste

**En extension** : on écrit tous les éléments.

```python
jours = ["lundi", "mardi", "mercredi"]
mesures = [21.5, 22.0, 23.4, 22.8]
```

**Par ajouts successifs** : on part d'une liste vide et on ajoute avec `append`.

```python
carres = []
for k in range(1, 6):
    carres.append(k**2)
print(carres)   # [1, 4, 9, 16, 25]
```

**En compréhension** : on décrit la règle en une ligne, comme on décrit un ensemble en mathématiques, $\{k^2 \mid k \in \{1 ; 2 ; 3 ; 4 ; 5\}\}$.

```python
carres = [k**2 for k in range(1, 6)]
multiples = [k for k in range(1, 21) if k % 3 == 0]
print(multiples)   # [3, 6, 9, 12, 15, 18]
```

La condition `if k % 3 == 0` (« le reste de la division par 3 est nul ») joue le rôle de la propriété qui définit l'ensemble : on garde seulement les multiples de 3.

## 2. Accéder aux éléments et les modifier

Avec `notes = [12, 8, 15, 10]` :

| Instruction | Effet | Résultat |
|---|---|---|
| `notes[0]` | premier élément | `12` |
| `notes[-1]` | dernier élément | `10` |
| `len(notes)` | longueur | `4` |
| `notes[1] = 9` | remplace le 2e élément | `[12, 9, 15, 10]` |
| `notes.append(14)` | ajoute à la fin | `[12, 9, 15, 10, 14]` |
| `notes.remove(15)` | supprime la valeur 15 | `[12, 9, 10, 14]` |
| `del notes[0]` | supprime l'élément d'indice 0 | `[9, 10, 14]` |
| `notes[0:2]` | extrait les indices 0 et 1 | `[9, 10]` |

Dans l'extraction `liste[a:b]`, l'indice `b` est **exclu**, comme dans `range(a, b)`.

## 3. Parcourir une liste

**Par les valeurs** :

```python
notes = [12, 8, 15, 10]
total = 0
for n in notes:
    total = total + n
print(total / len(notes))   # 11.25
```

**Par les indices**, utile quand on a besoin de la position :

```python
for i in range(len(notes)):
    print("Élève", i + 1, ":", notes[i])
```

## 4. Itérer des instructions : trois algorithmes classiques

**Chercher le maximum** :

```python
maxi = notes[0]
for n in notes:
    if n > maxi:
        maxi = n
```

**Compter les éléments qui vérifient une condition** :

```python
compteur = 0
for n in notes:
    if n >= 10:
        compteur = compteur + 1
```

**Générer les termes d'une suite**, par exemple géométrique de premier terme 500 et de raison 1,1, pour les placer dans un nuage de points :

```python
u = [500]
for n in range(1, 8):
    u.append(u[-1] * 1.1)
```

## Exemple guidé

Un capteur relève la température d'une chambre froide toutes les heures : `t = [3.1, 3.4, 4.2, 5.6, 4.8, 3.9, 3.2, 2.9]`. La température doit rester sous 5 °C.

1. **Nombre de relevés** : `len(t)` vaut 8.
2. **Moyenne** : on additionne avec une boucle, total 31,1, moyenne $31{,}1 \div 8 \approx 3{,}89$ °C.
3. **Maximum** : la boucle de recherche donne 5,6 °C.
4. **Relevés hors norme**, en compréhension : `[x for x in t if x > 5]` donne `[5.6]`.
5. **Heure de l'alerte** : on parcourt par les indices et on affiche `i` quand `t[i] > 5` : c'est l'indice 3, donc le **4e** relevé.
6. **Conclusion** : une seule mesure dépasse le seuil ; la moyenne reste correcte, mais l'alerte doit être signalée.

## Les pièges

- Oublier que les indices commencent à **0**.
- Demander un indice égal à la longueur : `notes[len(notes)]` provoque une erreur.
- Confondre `remove(valeur)`, qui retire une **valeur**, et `del liste[i]`, qui retire une **position**.
- Oublier les crochets : `notes = 12, 8, 15` ne crée pas une liste.
- Oublier que `range(1, 6)` s'arrête à 5.
