---
titre: "Calculabilité et décidabilité"
court: "Calculabilité"
description: "Programme vu comme une donnée, problème de l'arrêt et démonstration par l'absurde de son indécidabilité, notion de problème décidable, machine de Turing et thèse de Church-Turing, expliqués avec un détecteur de mensonges qu'on interroge sur lui-même. Exercices corrigés. Spécialité NSI de terminale."
ordre: 16
publie: 2026-11-28T13:16:00
video:
  youtube: ""
piege: "**Indécidable ne veut pas dire « on n'a pas encore trouvé ».** Il est prouvé qu'aucun programme, même futur, ne peut résoudre le problème de l'arrêt pour tous les programmes."
pdf:
  cours: /pdf/nsi/terminale/calculabilite-cours.pdf
  fiche: /pdf/nsi/terminale/calculabilite-fiche.pdf
  exercices: /pdf/nsi/terminale/calculabilite-exercices.pdf
suivant: paradigmes-de-programmation
---

## Le problème

Il serait formidable d'avoir un outil qui lit n'importe quel programme et annonce : « attention, il va tourner en boucle à l'infini ». On le chercherait en vain : on peut prouver qu'il n'existera jamais.

## L'idée : le détecteur interrogé sur lui-même

Imagine un détecteur qui prédit toujours ce que tu vas faire. Tu décides de faire exactement le contraire de sa prédiction. S'il dit « tu vas t'arrêter », tu continues ; s'il dit « tu vas continuer », tu t'arrêtes. Quelle que soit sa réponse, il a tort. Un tel détecteur infaillible ne peut donc pas exister.

## Un programme est une donnée

Un programme est un texte : on peut le donner en entrée à un autre programme. C'est ce que font un compilateur, un interpréteur Python ou un antivirus, qui lisent du code.

En Python, une fonction est elle-même une valeur : on peut la passer à une autre fonction, qui l'exécute ou l'examine.

```python
def appliquer_deux_fois(f, x):
    return f(f(x))

def double(n):
    return 2 * n

appliquer_deux_fois(double, 5)   # 20
```

On peut aller plus loin et lire le **texte** d'un programme. Le module `inspect` donne le code source d'une fonction sous forme de chaîne de caractères :

```python
import inspect
code = inspect.getsource(double)
print(code.count("\n"))   # nombre de lignes : 2
```

<mark>Un programme peut donc recevoir un autre programme en entrée, le lire, le transformer ou le lancer.</mark> Rien n'empêche même de donner un programme à lui-même : c'est exactement ce qu'utilise la démonstration qui suit.

## Le problème de l'arrêt

<div class="encadre">

Existe-t-il une fonction `arret(prog, x)` qui, pour **tout** programme `prog` et toute entrée `x`, renvoie `True` si `prog(x)` s'arrête et `False` s'il boucle indéfiniment ?

</div>

**Réponse : non.** Supposons qu'elle existe, et écrivons :

```python
def paradoxe(prog):
    if arret(prog, prog):
        while True:
            pass
    else:
        return
```

Que fait `paradoxe(paradoxe)` ?

- Si `arret(paradoxe, paradoxe)` vaut `True`, `paradoxe` entre dans une boucle infinie : il ne s'arrête pas. Contradiction.
- Si elle vaut `False`, `paradoxe` s'arrête aussitôt. Contradiction encore.

<mark>Dans les deux cas, c'est absurde : la fonction `arret` ne peut pas exister.</mark>

Pourquoi passer `prog` à lui-même dans `arret(prog, prog)` ? Parce que c'est la seule façon de fabriquer un programme qui « interroge le détecteur sur lui-même », comme dans l'image du début. La démonstration n'utilise rien d'autre que l'hypothèse « `arret` existe » : c'est un **raisonnement par l'absurde**. L'hypothèse mène à une contradiction, donc elle est fausse.

## Décidable, indécidable

Un problème est **décidable** s'il existe un algorithme qui répond correctement oui ou non pour toute entrée, en un temps fini. « Ce nombre est-il premier ? » est décidable. Le problème de l'arrêt est **indécidable**.

## Ce qu'est un calcul

En 1936, Alan Turing décrit une machine abstraite très simple : un ruban de cases, une tête de lecture, une table de règles. La **thèse de Church-Turing** affirme que tout ce qui est calculable par un algorithme l'est par une machine de Turing. Ton ordinateur, aussi puissant soit-il, ne calcule rien de plus : il calcule plus vite.

### Une machine de Turing qui ajoute 1

Voici une machine qui ajoute 1 à un nombre écrit en binaire. Le ruban contient `1011` (onze) et la tête démarre sur le dernier chiffre, à droite. Elle n'a qu'une règle en deux cas :

- si elle lit **1**, elle écrit **0** et se déplace d'une case à gauche (c'est la retenue) ;
- si elle lit **0** ou une case vide, elle écrit **1** et s'arrête.

1. Elle lit le dernier 1 : elle écrit 0, va à gauche. Ruban : `1010`.
2. Elle lit 1 : elle écrit 0, va à gauche. Ruban : `1000`.
3. Elle lit 0 : elle écrit 1 et s'arrête. Ruban : `1100`, c'est-à-dire douze.

C'est rudimentaire, et pourtant c'est le point de Turing : <mark>un calcul, c'est une suite de petites étapes mécaniques</mark> (lire, écrire, se déplacer, changer d'état). Tout algorithme peut être découpé ainsi.

## D'autres problèmes indécidables

Le problème de l'arrêt n'est pas une curiosité isolée. Beaucoup de questions sur le comportement des programmes s'y ramènent :

- **L'antivirus parfait** : savoir si un programme quelconque finira par effectuer une action dangereuse est indécidable. Les antivirus réels cherchent des signatures connues et des comportements suspects, avec des oublis et des fausses alertes.
- **L'équivalence** : savoir si deux programmes quelconques renvoient toujours le même résultat est indécidable. On ne peut que les tester sur des entrées, ou prouver l'équivalence au cas par cas.
- **Le code mort** : savoir si une ligne d'un programme sera un jour exécutée est indécidable en général.

## Calculable ne veut pas dire faisable

Un problème peut être décidable et rester hors de portée en pratique. Tester tous les mots de passe de 16 lettres minuscules, c'est $26^{16}$ essais : l'algorithme existe et finit en un temps fini, mais il faudrait des milliers de siècles. La **calculabilité** demande « est-ce possible, même en y mettant le temps ? » ; la **complexité** demande « combien de temps cela prend-il ? ». Ce sont deux questions différentes.

## Exemple guidé

Ce programme s'arrête-t-il pour tout entier $n \geq 1$ ?

```python
def syracuse(n):
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
```

1. **Pour $n = 6$** : 6, 3, 10, 5, 16, 8, 4, 2, 1. Il s'arrête après 8 étapes.
2. **Pour tous les entiers testés**, jusqu'à des milliards de milliards, il s'arrête aussi.
3. **Mais personne n'a démontré** qu'il s'arrête toujours : c'est la conjecture de Syracuse, ouverte depuis les années 1930.

Ce n'est pas une preuve d'indécidabilité : pour ce programme précis, la réponse existe peut-être. Mais l'exemple montre qu'aucune méthode simple ne permet de lire un programme de quatre lignes et d'en déduire s'il termine.

## Retour au problème

<mark>On peut prouver l'arrêt de certains programmes, un par un, mais aucun outil ne le fait pour tous.</mark> Les analyseurs de code existent quand même : ils signalent des boucles suspectes, avec des fausses alertes ou des oublis.

## Les pièges

- Indécidable ne signifie pas difficile ou lent : c'est impossible en général, par principe.
- On peut savoir si **certains** programmes s'arrêtent ; c'est pour **tous** les programmes que c'est impossible.
- Un problème indécidable n'a rien à voir avec un problème dont la réponse est inconnue aujourd'hui.
