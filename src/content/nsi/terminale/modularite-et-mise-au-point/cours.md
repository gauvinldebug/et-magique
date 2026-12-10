---
titre: "Modularité et mise au point"
court: "Modularité et tests"
description: "Découper un programme en fonctions et en modules, import et bibliothèques, API et documentation, spécification avec docstring, tests avec assert et doctest, gestion des erreurs avec try et except, expliqués avec des briques de construction aux formes standard. Exercices corrigés. Spécialité NSI de terminale."
ordre: 18
publie: 2026-11-28T13:18:00
video:
  youtube: ""
piege: "**Un test qui passe ne prouve pas que le programme est juste.** Il montre seulement qu'il est juste sur ce cas : il faut tester les cas limites (liste vide, zéro, valeurs négatives)."
pdf:
  cours: /pdf/nsi/terminale/modularite-et-mise-au-point-cours.pdf
  fiche: /pdf/nsi/terminale/modularite-et-mise-au-point-fiche.pdf
  exercices: /pdf/nsi/terminale/modularite-et-mise-au-point-exercices.pdf
---

## Le problème

Un programme de 3 000 lignes dans un seul fichier, sans fonctions : impossible de trouver une erreur, de le partager entre plusieurs développeurs ou d'en réutiliser un morceau dans un autre projet. Chaque correction risque d'en casser autre chose, sans que personne s'en aperçoive. Comment construire un gros programme qui reste fiable ?

## L'idée : les briques standard

Avec des briques de construction aux attaches standard, tu assembles une maison sans savoir comment chaque brique a été fabriquée. Il suffit que chacune respecte sa forme. Et si une brique est abîmée, tu la remplaces par une autre de même forme sans démolir la maison. En programmation, une brique est une fonction ou un module, et sa forme, c'est sa **spécification**.

## Découper en fonctions et en modules

<div class="encadre">

- Une **fonction** fait une seule tâche précise.
- Un **module** est un fichier `.py` qui regroupe des fonctions sur un même thème.
- On l'utilise avec `import`.

</div>

Une fonction courte, qui fait une seule chose, se comprend, se teste et se corrige facilement. Quand une fonction dépasse une vingtaine de lignes ou fait plusieurs choses à la fois, c'est souvent le signe qu'il faut la découper.

```python
# fichier geometrie.py
from math import pi

def aire_disque(r):
    """Renvoie l'aire d'un disque de rayon r (r >= 0)."""
    return pi * r ** 2
```

```python
# fichier principal
import geometrie
print(geometrie.aire_disque(2))
```

## Importer un module

Python fournit de nombreux modules prêts à l'emploi, la **bibliothèque standard**. Il existe deux façons de les importer :

```python
import math
math.sqrt(16)            # 4.0

from random import randint
randint(1, 6)            # un entier entre 1 et 6
```

Avec `import math`, on écrit le nom du module devant chaque fonction : on sait toujours d'où elle vient. Avec `from random import randint`, on utilise directement `randint`, mais attention à ne pas créer soi-même une fonction du même nom. Son propre module s'importe de la même façon : un fichier `outils.py` placé dans le même dossier s'importe avec `import outils`. On découpe ainsi un projet en parties indépendantes, testées séparément et réutilisables.

## Une API, c'est un contrat

L'ensemble des fonctions qu'un module met à disposition, avec pour chacune ses paramètres, ce qu'elle renvoie et ses conditions d'utilisation, forme son **API** (interface de programmation). L'utilisateur n'a pas besoin de lire le code : `help(math.sqrt)` lui suffit. C'est un contrat entre celui qui écrit le module et celui qui s'en sert. On peut donc **changer l'implémentation**, par exemple rendre le code plus rapide, sans casser les programmes qui l'utilisent, tant que l'interface reste la même.

## Spécifier

La **docstring** (entre triples guillemets, juste sous `def`) est la spécification de la fonction. Elle dit ce que fait la fonction, ce qu'elle attend (les **préconditions**, par exemple « r >= 0 ») et ce qu'elle garantit (les **postconditions**, par exemple « le résultat est positif »). Écrire la spécification avant le code oblige à se demander ce que la fonction doit faire dans tous les cas, y compris les cas bizarres.

## Tester

```python
def moyenne(t):
    """Renvoie la moyenne d'une liste non vide de nombres."""
    assert len(t) > 0, "liste vide"
    return sum(t) / len(t)

assert moyenne([10, 20]) == 15
assert moyenne([7]) == 7
```

`assert condition` ne fait rien si la condition est vraie, et arrête le programme avec une `AssertionError` sinon. <mark>On écrit les tests avant ou pendant le code, en pensant aux cas limites</mark> : liste d'un seul élément, liste vide, zéro, valeurs négatives. Les tests servent surtout plus tard : après chaque modification, on les relance, et un test qui échoue signale tout de suite une **régression**, c'est-à-dire quelque chose qui marchait et qui ne marche plus.

## Lire un message d'erreur

```
Traceback (most recent call last):
  File "jeu.py", line 12, in <module>
    score = points / nb_parties
ZeroDivisionError: division by zero
```

On lit **de bas en haut** : la dernière ligne donne le type d'erreur et son explication, juste au-dessus se trouve la ligne fautive avec son numéro. Ici, `nb_parties` valait 0. Les erreurs les plus fréquentes :

- `NameError` : variable mal orthographiée ou non définie ;
- `TypeError` : opération entre types incompatibles, comme `"3" + 4` ;
- `IndexError` : indice hors du tableau ;
- `KeyError` : clé absente d'un dictionnaire.

## Gérer les erreurs prévisibles

Certaines erreurs ne viennent pas d'un bug, mais de l'extérieur : un utilisateur qui tape « seize » au lieu de 16, un fichier absent. On les traite au lieu de laisser le programme planter :

```python
try:
    age = int(input("Ton âge : "))
except ValueError:
    print("Il faut un nombre entier.")
```

Python essaie le bloc `try`. Si une `ValueError` se produit, il exécute le bloc `except` au lieu de s'arrêter. On réserve `try` aux erreurs qu'on **sait** pouvoir arriver, et on précise toujours le type d'erreur attendu. Un `except` utilisé pour cacher un bug ne fait que le rendre plus difficile à trouver.

Inversement, une fonction peut **lever** elle-même une erreur avec `raise` quand on l'utilise mal, ce qui donne un message clair à celui qui l'appelle.

## Document : le premier « bug »

<figure class="document">
<a href="/documents/nsi/terminale/modularite-et-mise-au-point-1.webp"><img src="/documents/nsi/terminale/modularite-et-mise-au-point-1.webp" width="960" height="759" alt="Page d&#x27;un cahier de bord de 1947 avec des notes manuscrites ; un papillon de nuit est scotché au milieu de la page" loading="lazy" decoding="async"></a>
<figcaption><strong>Le cahier de bord de l'ordinateur Mark II, 9 septembre 1947.</strong> Conservé au musée national d'histoire américaine, Smithsonian. <span class="credit">US Naval Surface Warfare Center, Dahlgren. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:First_Computer_Bug,_1947.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : à l'université Harvard, l'équipe qui fait tourner le calculateur Mark II, à laquelle appartient Grace Hopper, cherche pourquoi la machine se trompe. Elle trouve un papillon de nuit coincé dans un relais. L'insecte est scotché dans le cahier, avec la mention « first actual case of bug being found » : premier vrai cas de « bug » trouvé.

**Ce qu'il faut comprendre** : le mot *bug* (« insecte ») désignait déjà une panne chez les ingénieurs, d'où la blague. Depuis, chercher et corriger les erreurs d'un programme s'appelle le **débogage**. Aujourd'hui, les bugs ne viennent presque jamais d'un insecte, mais d'une erreur de logique : d'où l'intérêt de découper son code en fonctions courtes, de les spécifier et de les tester une par une.

## Exemple guidé

Écris une fonction `moyenne` spécifiée, testée, et qui signale clairement une mauvaise utilisation, puis range-la dans un module.

```python
# fichier stats.py
def moyenne(notes):
    """Renvoie la moyenne d'une liste non vide de nombres."""
    if len(notes) == 0:
        raise ValueError("liste vide")
    return sum(notes) / len(notes)

assert moyenne([10, 20]) == 15
assert moyenne([12]) == 12
```

1. **La docstring** dit ce que la fonction attend et ce qu'elle renvoie : quelqu'un d'autre peut l'utiliser sans lire le code.
2. **Les assertions** testent un cas normal et un cas limite (une seule note). Si on modifie la fonction plus tard, elles signalent tout de suite une régression.
3. **Le cas interdit** (liste vide) lève une `ValueError` explicite, plutôt qu'un `ZeroDivisionError` obscur au milieu d'un autre calcul.
4. **Le module** : dans un autre fichier, `from stats import moyenne` suffit pour s'en servir, et un appelant prudent peut rattraper l'erreur avec `try` et `except ValueError`.
5. **Conclusion** : <mark>une brique fiable a une spécification, des tests et des erreurs claires.</mark>

## Retour au problème

<mark>Les 3 000 lignes deviennent des modules de fonctions courtes, chacune spécifiée et testée.</mark> Une erreur se cherche dans une fonction précise, chaque développeur travaille sur son module en respectant les API des autres, et les tests relancés à chaque modification signalent ce qui a été cassé.

## Les pièges

- Ne tester que des cas « normaux » : les erreurs se cachent dans les cas limites.
- Comparer des flottants avec `==` dans un test : `0.1 + 0.2 == 0.3` est faux.
- Un `except` sans type d'erreur attrape tout, même les fautes de frappe : préciser l'erreur attendue.
- Lire un message d'erreur de haut en bas : l'information utile est en bas.
