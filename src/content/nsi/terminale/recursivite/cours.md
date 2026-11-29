---
titre: "La récursivité"
court: "Récursivité"
description: "Fonction récursive, cas de base et appel récursif, pile d'appels, factorielle, somme, puissance rapide, dépassement de pile et terminaison, expliqués avec des poupées russes qu'on ouvre une à une. Exercices corrigés. Spécialité NSI de terminale."
ordre: 1
publie: 2026-11-28T13:01:00
video:
  youtube: ""
piege: "**Une fonction récursive sans cas de base ne s'arrête jamais.** Python finit par lever une RecursionError : la pile d'appels déborde."
pdf:
  cours: /pdf/nsi/terminale/recursivite-cours.pdf
  fiche: /pdf/nsi/terminale/recursivite-fiche.pdf
  exercices: /pdf/nsi/terminale/recursivite-exercices.pdf
suivant: programmation-objet
---

## Le problème

Pour calculer $5! = 5 \times 4 \times 3 \times 2 \times 1$, on peut écrire une boucle. Mais on peut aussi remarquer que $5! = 5 \times 4!$. Le problème contient une version plus petite de lui-même. Comment l'exploiter dans un programme ?

## L'idée : les poupées russes

Pour savoir combien il y a de poupées, tu ouvres la première : il y en a une de plus que dans celle qu'elle contient. Tu recommences avec la suivante, jusqu'à la plus petite, qui ne s'ouvre pas. C'est elle qui donne la première réponse, et toutes les autres se calculent en remontant.

## Une fonction qui s'appelle elle-même

<div class="encadre">

Une fonction est **récursive** quand elle s'appelle elle-même. Elle contient toujours :

- un **cas de base**, traité directement, sans appel récursif (la plus petite poupée) ;
- un **appel récursif** sur un problème **plus petit**, qui se rapproche du cas de base.

</div>

```python
def factorielle(n):
    if n == 0:          # cas de base
        return 1
    return n * factorielle(n - 1)   # appel récursif
```

## La pile d'appels

Quand `factorielle(3)` s'exécute, elle attend le résultat de `factorielle(2)`, qui attend celui de `factorielle(1)`, puis de `factorielle(0)`. Ces appels en attente sont empilés dans la **pile d'appels**. Le cas de base répond 1, puis les calculs se font en remontant : $1 \times 1 = 1$, $2 \times 1 = 2$, $3 \times 2 = 6$.

<mark>Chaque appel en attente occupe de la mémoire.</mark> Python limite la pile à environ 1 000 appels : au-delà, il lève une `RecursionError`.

## Un exemple plus malin : la puissance rapide

$x^n = (x^{n/2})^2$ si $n$ est pair, et $x^n = x \times x^{n-1}$ sinon.

```python
def puissance(x, n):
    if n == 0:
        return 1
    if n % 2 == 0:
        p = puissance(x, n // 2)
        return p * p
    return x * puissance(x, n - 1)
```

Pour $n = 1\,000$, on fait une vingtaine d'appels au lieu de mille multiplications.

## Prouver que ça s'arrête

Pour montrer qu'une fonction récursive termine, on trouve une quantité entière positive qui **diminue strictement** à chaque appel (ici $n$) : elle finit forcément par atteindre le cas de base.


## Exemple guidé

Écris une fonction récursive qui calcule la somme des chiffres d'un entier positif, puis déroule-la pour 2026.

```python
def somme_chiffres(n):
    if n < 10:                               # cas de base : un seul chiffre
        return n
    return n % 10 + somme_chiffres(n // 10)  # dernier chiffre + le reste
```

1. `somme_chiffres(2026)` renvoie `6 + somme_chiffres(202)`.
2. `somme_chiffres(202)` renvoie `2 + somme_chiffres(20)`.
3. `somme_chiffres(20)` renvoie `0 + somme_chiffres(2)`.
4. `somme_chiffres(2)` est le cas de base : il renvoie `2`. La pile se vide : $0 + 2 = 2$, puis $2 + 2 = 4$, puis $6 + 4 = 10$.
5. **Terminaison** : pour $n \ge 10$, $n // 10 < n$, l'entier diminue strictement et finit sous 10.
6. **Conclusion** : <mark>`somme_chiffres(2026)` vaut 10</mark>.

## Les pièges

- Oublier le cas de base, ou un appel qui ne s'en rapproche pas (`f(n + 1)`) : la récursion ne s'arrête pas.
- Oublier le `return` devant l'appel récursif : la fonction renvoie `None`.
- Récursif ne veut pas dire plus rapide : la version naïve de Fibonacci recalcule mille fois les mêmes valeurs.
