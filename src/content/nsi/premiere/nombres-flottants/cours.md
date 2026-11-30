---
titre: "Les nombres à virgule en machine"
court: "Nombres flottants"
description: "Représentation approchée des réels en machine, écriture binaire d'un nombre à virgule, nombres flottants et norme IEEE 754 (signe, exposant, mantisse), erreurs d'arrondi comme 0,1 + 0,2, comparaison de flottants avec une tolérance, expliqués avec une règle graduée qui n'a pas toutes les graduations. Exercices corrigés. Spécialité NSI de première."
ordre: 2
publie: 2026-11-28T14:02:00
video:
  youtube: ""
piege: "**On ne compare jamais deux flottants avec ==.** En Python, `0.1 + 0.2 == 0.3` vaut False : on teste plutôt `abs(a - b) < 1e-9`."
pdf:
  cours: /pdf/nsi/premiere/nombres-flottants-cours.pdf
  fiche: /pdf/nsi/premiere/nombres-flottants-fiche.pdf
  exercices: /pdf/nsi/premiere/nombres-flottants-exercices.pdf
suivant: booleens-et-texte
---

## Le problème

Tape `0.1 + 0.2` dans Python : il répond `0.30000000000000004`. Ce n'est pas un bug de Python : aucun ordinateur ne peut stocker exactement 0,1. Pourquoi ?

## L'idée : la règle graduée incomplète

Une règle graduée au millimètre ne permet pas de mesurer exactement 1/3 de centimètre : on lit la graduation la plus proche. La machine a des graduations très serrées, mais en nombre fini. Tout nombre qui ne tombe pas pile sur une graduation est arrondi à la plus proche.

## Les chiffres après la virgule en binaire

<div class="encadre">

Après la virgule, les bits valent $\frac12, \frac14, \frac18, \frac1{16}\dots$

$$
0{,}101_2 = \frac12 + \frac18 = 0{,}625
$$

</div>

Certains nombres simples en base 10 ont une écriture **infinie** en base 2, comme 1/3 en base 10 ($0{,}333\dots$). C'est le cas de 0,1 :

$$
0{,}1 = 0{,}000110011001100\dots_2
$$

Comme on ne garde qu'un nombre fini de bits, <mark>0,1 est stocké de façon approchée</mark>.

## Les flottants

Un nombre **flottant** (type `float` en Python) s'écrit comme en notation scientifique, mais en base 2 :

$$
x = \text{signe} \times 1{,}\text{mantisse} \times 2^{\text{exposant}}
$$

La norme **IEEE 754** en double précision utilise 64 bits : 1 bit de signe, 11 bits d'exposant, 52 bits de mantisse. Cela donne environ 15 à 17 chiffres significatifs.

## Les conséquences

- `0.1 + 0.2 == 0.3` vaut `False`.
- Les erreurs d'arrondi peuvent s'accumuler dans une longue boucle.
- Pour comparer, on teste si l'écart est très petit :

```python
abs((0.1 + 0.2) - 0.3) < 1e-9   # True
```

Pour l'argent, on compte souvent en **centimes entiers** pour éviter tout arrondi.


## Comment un flottant est rangé en mémoire

Un flottant s'écrit comme en notation scientifique, mais en base 2 :

$$x = (-1)^s \times m \times 2^e$$

- $s$ est le **bit de signe** (0 pour positif, 1 pour négatif) ;
- $m$ est la **mantisse**, un nombre entre 1 et 2 écrit en binaire ;
- $e$ est l'**exposant**, un entier.

Avec la norme **IEEE 754** en double précision (celle de Python), on utilise 64 bits : 1 pour le signe, 11 pour l'exposant, 52 pour la mantisse. Cela donne environ **15 à 16 chiffres significatifs** en décimal.

Exemple : $6{,}5 = 110{,}1_2 = 1{,}101_2 \times 2^2$. Signe 0, exposant 2, mantisse $1{,}101_2$.

## Les nombres qu'on ne peut pas écrire exactement

En base 10, $\frac{1}{3}$ ne tombe pas juste : $0{,}333\ldots$ En base 2, c'est $\frac{1}{10}$ qui ne tombe pas juste : $0{,}1$ s'écrit $0{,}000110011001100\ldots_2$, sans fin. La machine coupe au 52e bit : elle range une valeur **très proche** de 0,1, mais pas 0,1.

Conséquences :

- `0.1 + 0.2 == 0.3` vaut `False` ;
- l'addition n'est pas toujours **associative** : `(a + b) + c` et `a + (b + c)` peuvent différer ;
- un très grand et un très petit nombre additionnés peuvent donner le grand nombre seul.

## Comparer deux flottants

On ne teste jamais l'égalité de deux flottants avec `==`. On vérifie qu'ils sont **assez proches** :

```python
def presque_egal(a, b, eps=1e-9):
    return abs(a - b) < eps
```

Pour l'argent, on compte en **centimes entiers** : 0,10 € devient 10, et tous les calculs sont exacts.

## Exemple guidé

Écris 0,375 en binaire, puis explique pourquoi 0,1 ne s'écrit pas exactement.

1. **0,375** : on multiplie par 2 et on garde la partie entière à chaque fois. $0{,}375 \times 2 = 0{,}75$ (0), $0{,}75 \times 2 = 1{,}5$ (1), $0{,}5 \times 2 = 1$ (1). Donc $0{,}375 = 0{,}011_2$, car $\frac{1}{4} + \frac{1}{8} = 0{,}375$.
2. **0,1** : $0{,}2$ (0), $0{,}4$ (0), $0{,}8$ (0), $1{,}6$ (1), $1{,}2$ (1), puis on retombe sur $0{,}2$ : le motif $0011$ se répète **à l'infini**.
3. Un flottant n'a qu'un nombre fini de bits (52 pour la mantisse en double précision) : on doit **arrondir**.

Conséquence en Python : on ne teste jamais `x == 0.3`, mais `abs(x - 0.3) < 1e-9`.

## Retour au problème

<mark>0,1 a une écriture binaire infinie</mark>, comme $\frac{1}{3} = 0{,}333\ldots$ en décimal. L'ordinateur en garde une valeur approchée, et les petites erreurs de 0,1 et de 0,2 s'ajoutent.

## Les pièges

- Croire que l'erreur vient de Python : tous les langages ont le même comportement.
- Tester l'égalité de deux flottants avec `==`.
- Les entiers Python (`int`) sont exacts ; seuls les `float` sont approchés.
