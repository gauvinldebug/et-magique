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

Pour calculer $5! = 5 \times 4 \times 3 \times 2 \times 1$, on peut écrire une boucle. Mais on peut aussi remarquer que $5! = 5 \times 4!$ : le problème contient une version plus petite de lui-même. Beaucoup de problèmes ont cette forme : la somme d'une liste, c'est le premier élément plus la somme du reste ; un dossier contient des fichiers et d'autres dossiers. Comment exploiter cette structure dans un programme ?

## L'idée : les poupées russes

Pour savoir combien il y a de poupées, tu ouvres la première : il y en a une de plus que dans celle qu'elle contient. Tu recommences avec la suivante, jusqu'à la plus petite, qui ne s'ouvre pas. C'est elle qui donne la première réponse, « une seule poupée », et toutes les autres se calculent en remontant : deux, trois, quatre…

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

Le code suit la définition mathématique : $0! = 1$ et $n! = n \times (n-1)!$. On ne décrit pas comment faire le calcul pas à pas, on dit seulement comment ramener le problème à un problème plus petit.

## La pile d'appels

Quand `factorielle(3)` s'exécute, elle ne peut pas finir tout de suite : elle a besoin de `factorielle(2)`. Elle se met en attente. `factorielle(2)` attend à son tour `factorielle(1)`, qui attend `factorielle(0)`. Ces appels en attente sont rangés les uns sur les autres dans la **pile d'appels**, comme des assiettes.

Le cas de base, `factorielle(0)`, répond 1 sans rien attendre. Alors la pile se vide en sens inverse : `factorielle(1)` calcule $1 \times 1 = 1$, puis `factorielle(2)` calcule $2 \times 1 = 2$, puis `factorielle(3)` calcule $3 \times 2 = 6$. Le dernier appel lancé est le premier à finir.

<mark>Chaque appel en attente occupe de la mémoire.</mark> Python limite la pile à environ 1 000 appels : au-delà, il lève une `RecursionError`. Une fonction récursive sur une liste de 10 000 éléments, qui s'appelle une fois par élément, dépasse cette limite.

## Écrire une fonction récursive en trois questions

1. **Quel est le cas de base ?** Le cas le plus simple, où l'on connaît la réponse sans appel récursif : liste vide, $n = 0$, chaîne d'un caractère.
2. **Comment réduire le problème ?** Le ramener à un problème **plus petit** du même type : la liste sans son premier élément, $n - 1$, $n // 10$.
3. **Comment combiner ?** Construire la réponse à partir de celle du problème plus petit, en faisant confiance à l'appel récursif.

```python
def somme(t):
    if t == []:                 # 1. cas de base
        return 0
    return t[0] + somme(t[1:])  # 2. réduire, 3. combiner
```

La troisième question est la plus déroutante : il faut supposer que `somme(t[1:])` renvoie bien la somme du reste, sans dérouler tous les appels dans sa tête. Si le cas de base est juste et que chaque étape est juste, la fonction entière l'est.

## Prouver que ça s'arrête

Pour montrer qu'une fonction récursive termine, on cherche une quantité entière positive qui **diminue strictement** à chaque appel : $n$ pour la factorielle, la longueur de la liste pour `somme`. Une suite d'entiers positifs strictement décroissante ne peut pas durer indéfiniment : elle finit par atteindre le cas de base. Un appel comme `f(n + 1)`, ou un cas de base que la quantité saute (tester `n == 0` alors qu'on enlève 2 à chaque fois à partir d'un nombre impair), donne une récursion infinie.

## Un exemple plus malin : la puissance rapide

La récursivité permet aussi d'écrire des algorithmes efficaces. On utilise $x^n = (x^{n/2})^2$ si $n$ est pair, et $x^n = x \times x^{n-1}$ sinon.

```python
def puissance(x, n):
    if n == 0:
        return 1
    if n % 2 == 0:
        p = puissance(x, n // 2)
        return p * p
    return x * puissance(x, n - 1)
```

On stocke `puissance(x, n // 2)` dans `p` pour ne la calculer qu'une fois. Pour $n = 1\,000$, il faut une vingtaine d'appels au lieu de mille multiplications.

## Récursif ou itératif

Toute fonction récursive peut s'écrire avec une boucle, et inversement.

```python
def fact_iter(n):
    r = 1
    for k in range(2, n + 1):
        r = r * k
    return r
```

La version récursive est souvent plus **courte et plus proche de la définition** ; elle devient presque indispensable pour les structures elles-mêmes récursives, comme les arbres. La version itérative consomme moins de mémoire, car elle n'empile pas d'appels : on la préfère quand le nombre d'appels risque de dépasser la limite de la pile.

## Attention aux calculs répétés

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

Cette fonction est juste, mais très lente. Pour calculer `fib(5)`, elle calcule `fib(3)` deux fois, `fib(2)` trois fois… car les deux appels récursifs refont le même travail. Le nombre d'appels **explose** : `fib(40)` en demande des centaines de millions. La **mémoïsation**, vue avec la programmation dynamique, garde les résultats déjà calculés pour ne pas les refaire.

## Exemple guidé

Écris une fonction récursive qui calcule la somme des chiffres d'un entier positif, puis déroule-la pour 2026.

```python
def somme_chiffres(n):
    if n < 10:                               # cas de base : un seul chiffre
        return n
    return n % 10 + somme_chiffres(n // 10)  # dernier chiffre + le reste
```

1. **Les trois questions** : cas de base, un nombre à un chiffre ; réduire, enlever le dernier chiffre avec `n // 10` ; combiner, ajouter ce dernier chiffre, `n % 10`.
2. `somme_chiffres(2026)` renvoie `6 + somme_chiffres(202)`.
3. `somme_chiffres(202)` renvoie `2 + somme_chiffres(20)`, qui renvoie `0 + somme_chiffres(2)`.
4. `somme_chiffres(2)` est le cas de base : il renvoie `2`. La pile se vide : $0 + 2 = 2$, puis $2 + 2 = 4$, puis $6 + 4 = 10$.
5. **Terminaison** : pour $n \ge 10$, $n // 10 < n$ ; l'entier diminue strictement et finit sous 10.
6. **Conclusion** : <mark>`somme_chiffres(2026)` vaut 10</mark>, avec quatre appels empilés.

## Retour au problème

$5! = 5 \times 4!$ se traduit directement en code : un cas de base, $0! = 1$, et un appel sur un problème plus petit. La pile d'appels fait le reste du travail en remontant. Retiens le prix : de la mémoire pour chaque appel en attente, et parfois des calculs répétés.

## Les pièges

- Oublier le cas de base, ou un appel qui ne s'en rapproche pas (`f(n + 1)`) : la récursion ne s'arrête pas.
- Oublier le `return` devant l'appel récursif : la fonction renvoie `None`.
- Récursif ne veut pas dire plus rapide : la version naïve de Fibonacci recalcule les mêmes valeurs des millions de fois.
- Trop d'appels imbriqués (plus d'environ 1 000 en Python) provoquent une `RecursionError`.
