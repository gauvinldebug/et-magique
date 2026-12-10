---
titre: "Fonctions, spécification et tests"
court: "Fonctions et tests"
description: "Variables et affectation, conditions, boucles for et while, fonctions avec paramètres et valeur de retour, différence entre return et print, spécification par docstring, préconditions avec assert, jeux de tests, expliqués avec une machine à café qui prend des pièces et rend une boisson. Exercices corrigés. Spécialité NSI de première."
ordre: 11
publie: 2026-11-28T14:11:00
video:
  youtube: ""
piege: "**`print` affiche, `return` renvoie.** Une fonction qui affiche son résultat sans le renvoyer renvoie `None` : on ne peut pas réutiliser ce résultat dans un calcul."
pdf:
  cours: /pdf/nsi/premiere/bases-de-la-programmation-cours.pdf
  fiche: /pdf/nsi/premiere/bases-de-la-programmation-fiche.pdf
  exercices: /pdf/nsi/premiere/bases-de-la-programmation-exercices.pdf
suivant: algorithmes-de-tri
---

## Le problème

Un programme de 200 lignes recopie trois fois le même calcul de moyenne. Il y a une erreur dedans : il faut la corriger à trois endroits, et on en oublie un. Pire, personne ne sait plus exactement ce que ce calcul attend comme données. Comment écrire un morceau de code une seule fois, s'en servir partout, et être sûr qu'il fait bien ce qu'on croit ?

## L'idée : la machine à café

Une machine à café prend des entrées (des pièces, un choix de boisson) et rend une sortie (un gobelet). Tu n'as pas besoin de savoir comment elle marche à l'intérieur, seulement ce qu'elle attend et ce qu'elle donne. Une **fonction**, c'est cette machine. L'étiquette collée dessus, « pièces de 10, 20 et 50 centimes uniquement », c'est sa **documentation**.

## Les briques de base

Avant les fonctions, quatre instructions suffisent à écrire la plupart des programmes :

```python
age = 16                    # affectation
if age >= 18:               # condition
    print("majeur")
else:
    print("mineur")
for i in range(3):          # boucle bornée : 0, 1, 2
    print(i)
n = 100
while n > 1:                # boucle non bornée
    n = n // 2
```

L'**affectation** range une valeur dans une variable. La **condition** choisit entre deux blocs selon qu'un test est vrai ou faux. En Python, c'est l'**indentation** (le décalage vers la droite) qui indique quelles lignes font partie du bloc. La boucle `for` répète un nombre de fois connu à l'avance ; la boucle `while` répète tant qu'une condition est vraie, sans savoir combien de tours il faudra. Ici, `n` passe de 100 à 50, 25, 12, 6, 3, puis 1 : six tours.

## Définir une fonction

<div class="encadre">

```python
def moyenne(a, b):
    """Renvoie la moyenne des nombres a et b."""
    return (a + b) / 2
```

`a` et `b` sont les **paramètres** ; `return` renvoie le résultat et **termine** la fonction.

</div>

On l'appelle avec des **arguments** : `m = moyenne(12, 15)` donne 13.5. Au moment de l'appel, `a` prend la valeur 12 et `b` la valeur 15. Les paramètres sont des noms provisoires : ils n'existent qu'à l'intérieur de la fonction, pendant l'appel.

## return n'est pas print

<mark>`return` donne le résultat au programme, `print` l'affiche seulement à l'écran.</mark> Avec `print`, tu vois bien 13.5 s'afficher, mais le programme ne peut rien en faire : `moyenne(12, 15) + 1` provoquerait une erreur, car une fonction sans `return` renvoie `None`. Avec `return`, le résultat peut être stocké, comparé, réutilisé dans un autre calcul.

## Documenter une fonction

La **chaîne de documentation** (docstring) se place juste sous la ligne `def`, entre triples guillemets. Elle dit ce que fait la fonction, ce qu'elle attend et ce qu'elle renvoie :

```python
def moyenne_liste(notes):
    """Renvoie la moyenne d'une liste de nombres non vide."""
    assert len(notes) > 0, "liste vide"
    return sum(notes) / len(notes)
```

`help(moyenne_liste)` affiche cette documentation. C'est l'étiquette de la machine à café : quelqu'un qui veut utiliser la fonction n'a pas à lire son code.

## Préconditions, postconditions et assert

- Une **précondition** est ce qui doit être vrai **avant** l'appel : ici, la liste n'est pas vide.
- Une **postcondition** est ce que la fonction garantit **après** : le résultat est compris entre la plus petite et la plus grande note.

L'instruction `assert condition, "message"` vérifie une condition et arrête le programme avec ce message si elle est fausse. Sans elle, `moyenne_liste([])` provoquerait une division par zéro, une erreur plus difficile à comprendre. On repère ainsi tôt une utilisation incorrecte, au lieu de la découvrir loin dans le programme.

## Écrire des jeux de tests

Un test compare le résultat obtenu au résultat attendu. On le fait aussi avec `assert` :

```python
assert moyenne_liste([10, 20]) == 15
assert moyenne_liste([12]) == 12          # un seul élément
assert moyenne_liste([0, 0, 0]) == 0      # que des zéros
```

On choisit des cas courants **et** des **cas limites** : liste d'un seul élément, valeurs nulles ou négatives, très grands nombres, valeur exactement sur une frontière. Un test qui passe ne prouve pas que la fonction est juste, mais un test qui échoue prouve qu'elle est fausse. Plus les tests sont variés, plus on a de chances d'attraper une erreur.

## Exemple guidé

Écris une fonction qui renvoie la partie entière de la racine carrée d'un entier positif, avec sa documentation, une précondition et des tests.

```python
def racine_entiere(n):
    """Renvoie le plus grand entier r tel que r * r <= n.
    n est un entier positif."""
    assert n >= 0, "n doit être positif"
    r = 0
    while (r + 1) * (r + 1) <= n:
        r = r + 1
    return r

assert racine_entiere(10) == 3
assert racine_entiere(0) == 0
assert racine_entiere(16) == 4
```

1. **Documenter** : la docstring dit ce qu'on renvoie et ce qu'on attend, un entier positif.
2. **Vérifier la précondition** : `assert n >= 0` arrête le programme si on appelle `racine_entiere(-5)`.
3. **La boucle** : tant que $(r + 1)^2 \le n$, on peut augmenter $r$. Pour $n = 10$ : $1 \le 10$, $4 \le 10$, $9 \le 10$, puis $16 > 10$, on s'arrête avec $r = 3$.
4. **Tester** : un cas courant (10), un cas limite (0) et un carré parfait (16), là où une erreur de `<` à la place de `<=` se verrait.
5. **Conclusion** : <mark>`racine_entiere(10)` renvoie 3</mark>, et les trois tests passent sans message.

## Retour au problème

<mark>Le calcul n'est écrit qu'une fois.</mark> Si on y trouve une erreur, on la corrige dans la fonction et tous les appels sont réparés d'un coup. La docstring dit à chacun comment s'en servir, l'assertion bloque les mauvaises utilisations, et les tests vérifient à chaque modification que rien n'a été cassé.

## Les pièges

- Confondre `=` (affectation) et `==` (comparaison).
- Afficher avec `print` au lieu de renvoyer avec `return`.
- Une boucle `while` dont la condition ne devient jamais fausse : boucle infinie.
- Oublier que `return` termine la fonction : les lignes placées après ne s'exécutent pas.
- Croire qu'un test qui passe prouve que la fonction est juste.
