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

Un programme de 200 lignes recopie trois fois le même calcul de moyenne. Il y a une erreur dedans : il faut la corriger à trois endroits, et on en oublie un. Comment écrire un morceau de code une fois et s'en servir partout ?

## L'idée : la machine à café

Une machine à café prend des entrées (des pièces, un choix de boisson) et rend une sortie (un gobelet). Tu n'as pas besoin de savoir comment elle marche à l'intérieur, seulement ce qu'elle attend et ce qu'elle donne. Une **fonction**, c'est cette machine.

## Les briques de base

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

`for` répète un nombre connu de fois ; `while` répète tant qu'une condition est vraie.

## Définir une fonction

<div class="encadre">

```python
def moyenne(a, b):
    """Renvoie la moyenne des nombres a et b."""
    return (a + b) / 2
```

`a` et `b` sont les **paramètres** ; `return` renvoie le résultat et **termine** la fonction.

</div>

On l'appelle avec des **arguments** : `m = moyenne(12, 15)` donne 13.5.

## return n'est pas print

<mark>`return` donne le résultat au programme, `print` l'affiche seulement à l'écran.</mark> Une fonction sans `return` renvoie `None`.

## Spécifier et tester

La **docstring** dit ce que fait la fonction. Une **précondition** dit ce qu'elle exige de ses entrées ; on peut la vérifier avec `assert` :

```python
def racine_entiere(n):
    """Renvoie le plus grand entier r tel que r * r <= n. n est un entier positif."""
    assert n >= 0, "n doit être positif"
    r = 0
    while (r + 1) * (r + 1) <= n:
        r = r + 1
    return r

assert racine_entiere(10) == 3
assert racine_entiere(0) == 0
assert racine_entiere(16) == 4
```

Un bon jeu de tests contient des cas courants **et** des cas limites (0, valeur exacte, valeur négative).


## Documenter une fonction

La **chaîne de documentation** (docstring) se place juste sous la ligne `def`. Elle dit ce que fait la fonction, ce qu'elle attend et ce qu'elle renvoie :

```python
def moyenne(notes):
    """Renvoie la moyenne d'une liste de nombres non vide."""
    assert len(notes) > 0, "liste vide"
    return sum(notes) / len(notes)
```

`help(moyenne)` affiche cette documentation.

## Préconditions et postconditions

- Une **précondition** est ce qui doit être vrai **avant** l'appel : ici, la liste n'est pas vide.
- Une **postcondition** est ce qui est garanti **après** : le résultat est compris entre le minimum et le maximum des notes.

L'instruction `assert` vérifie une condition et arrête le programme avec un message si elle est fausse. On s'en sert pour repérer tôt une utilisation incorrecte, plutôt qu'une erreur incompréhensible plus loin.

## Écrire des jeux de tests

Un test compare le résultat obtenu au résultat attendu. On choisit des cas variés :

```python
assert moyenne([10, 20]) == 15
assert moyenne([12]) == 12          # un seul élément
assert moyenne([0, 0, 0]) == 0      # que des zéros
```

On pense aux **cas limites** : liste d'un seul élément, valeurs nulles ou négatives, très grands nombres. Un test qui passe ne prouve pas que la fonction est juste, mais un test qui échoue prouve qu'elle est fausse.

## Exemple guidé

Écrire une fonction qui calcule la moyenne de trois notes, puis l'utiliser pour trois élèves.

```python
def moyenne3(a, b, c):
    """Renvoie la moyenne des nombres a, b et c."""
    return (a + b + c) / 3

assert moyenne3(10, 12, 14) == 12

m1 = moyenne3(12, 15, 9)    # 12.0
m2 = moyenne3(8, 11, 14)    # 11.0
m3 = moyenne3(17, 13, 15)   # 15.0
```

1. **Définir** : `a`, `b`, `c` sont les paramètres, des noms provisoires pour les valeurs qu'on donnera.
2. **Renvoyer** : `return` rend le résultat au programme, qui peut le stocker ou le réutiliser. Un `print` l'afficherait seulement.
3. **Tester** : l'assertion vérifie un cas dont on connaît la réponse.
4. **Appeler** : chaque appel remplace les paramètres par les vraies notes.

## Retour au problème

<mark>Le calcul n'est écrit qu'une fois.</mark> Si on y trouve une erreur, par exemple une division par 2 au lieu de 3, on la corrige dans la fonction et les trois appels sont réparés d'un coup.

## Les pièges

- Confondre `=` (affectation) et `==` (comparaison).
- Afficher au lieu de renvoyer.
- Une boucle `while` dont la condition ne devient jamais fausse : boucle infinie.
