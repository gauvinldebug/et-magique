---
titre: "Suites numériques et suites arithmétiques"
court: "Suites arithmétiques"
description: "Mathématiques première bac pro, groupements A, B et C : suite numérique, notation u(n) et u_n, terme de rang n, suite définie par u_n = f(n), sens de variation, suite arithmétique définie par u_{n+1} = u_n + r et son premier terme, expression du terme de rang n, lien avec les fonctions affines, nuage de points (n ; u_n), somme des n premiers termes. Exercices corrigés. Mathématiques, première bac pro."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Attention au rang du premier terme.** Si la suite commence à $u_0$, le terme $u_n$ est le $(n+1)$-ième et $u_n = u_0 + nr$. Si elle commence à $u_1$, alors $u_n = u_1 + (n - 1)r$. Le douzième mois d'un contrat qui commence en $u_1$ est $u_{12}$, mais il ne faut ajouter la raison que **11 fois**."
pdf:
  cours: /pdf/maths-pro/premiere/suites-arithmetiques-cours.pdf
  fiche: /pdf/maths-pro/premiere/suites-arithmetiques-fiche.pdf
  exercices: /pdf/maths-pro/premiere/suites-arithmetiques-exercices.pdf
suivant: resolution-graphique
---

## Ce que tu vas comprendre

Un loyer qui augmente de 20 € chaque année, un stock qui baisse de 35 pièces par jour, une épargne qui grossit chaque mois : quand une grandeur évolue **par étapes**, on la modélise par une **suite**. Ce chapitre présente les suites numériques, puis les **suites arithmétiques**, qui augmentent ou diminuent toujours **du même montant**, et la façon de calculer un terme éloigné ou une **somme** de termes.

## L'idée : un escalier aux marches identiques

Une suite arithmétique, c'est un escalier dont toutes les marches ont **la même hauteur**. Pour connaître la hauteur de la 30e marche, inutile de les monter une à une : on part du bas et on ajoute 29 fois la hauteur d'une marche.

## Les mots du sujet

<div class="encadre">

- **Suite numérique** $(u_n)$ : liste de nombres numérotés par des entiers naturels $n$.
- **Terme de rang** $n$ : le nombre $u_n$ (on l'écrit aussi $u(n)$).
- **Suite arithmétique** : suite où l'on passe d'un terme au suivant en ajoutant toujours le même nombre $r$, appelé **raison** : $u_{n+1} = u_n + r$.
- **Suite croissante** : chaque terme est supérieur ou égal au précédent ; **décroissante** : inférieur ou égal.

</div>

## 1. Les suites numériques

Une suite peut être définie :

- **par une formule** : $u_n = f(n)$, par exemple $u_n = n^2 + 1$ donne $u_0 = 1$, $u_1 = 2$, $u_2 = 5$, $u_3 = 10$ ;
- **par une relation entre deux termes consécutifs** et un premier terme, comme les suites arithmétiques.

Une suite modélise un phénomène **discret** (qui avance par étapes : jours, mois, années), alors qu'une fonction modélise un phénomène **continu**.

**Sens de variation** : on compare $u_{n+1}$ et $u_n$, ou on regarde les variations de $f$ si $u_n = f(n)$. On peut aussi calculer les premiers termes au tableur et observer.

**Représentation** : on place les points de coordonnées $(n ; u_n)$. On **ne relie pas** les points : entre deux rangs entiers, la suite n'existe pas.

## 2. Les suites arithmétiques

**Reconnaître** : on calcule les différences entre termes consécutifs ; si elles sont **toutes égales**, la suite est arithmétique et cette différence est la raison $r$.

Exemple : 120 ; 135 ; 150 ; 165 : différences 15, 15, 15 : suite arithmétique de raison 15.

**Terme de rang** $n$ :

$$u_n = u_0 + n \times r \qquad \text{ou} \qquad u_n = u_1 + (n - 1) \times r$$

**Sens de variation** :

| Raison | Suite |
|---|---|
| $r > 0$ | croissante |
| $r < 0$ | décroissante |
| $r = 0$ | constante |

**Lien avec les fonctions affines** : $u_n = u_0 + rn$ ressemble à $f(x) = ax + b$ avec $a = r$ et $b = u_0$. Les points $(n ; u_n)$ sont donc **alignés** sur une droite de coefficient directeur $r$.

## 3. La somme des termes

Pour additionner des termes consécutifs d'une suite arithmétique :

$$S = \text{nombre de termes} \times \frac{\text{premier terme} + \text{dernier terme}}{2}$$

Cette formule n'est pas à connaître par cœur : on peut aussi faire la somme au tableur (fonction `SOMME`) ou avec un programme. Elle vient d'une astuce : en écrivant la somme à l'endroit puis à l'envers, chaque paire « premier + dernier », « deuxième + avant-dernier »… a la même valeur.

Notation : la somme $u_1 + u_2 + \dots + u_n$ peut s'écrire $\displaystyle\sum_{i=1}^{n} u_i$.

## 4. Seuil : à partir de quel rang ?

On cherche souvent le premier rang $n$ à partir duquel la suite dépasse (ou passe sous) une valeur. Pour une suite arithmétique, on résout une inéquation du premier degré ; pour une autre suite, on utilise le tableur ou une boucle :

```python
u = 500
n = 0
while u > 100:
    u = u - 35
    n = n + 1
print(n)
```

Ce programme affiche le premier jour où un stock de 500 pièces, qui baisse de 35 par jour, passe à 100 ou moins : $n = 12$ (stock de 80).

## Exemple guidé

Léa, apprentie, met de côté 50 € le premier mois, puis 10 € de plus chaque mois que le précédent. On note $u_1 = 50$ la somme du premier mois.

1. **Nature** : on ajoute 10 chaque mois : suite arithmétique de premier terme $u_1 = 50$ et de raison $r = 10$.
2. **Terme général** : $u_n = 50 + (n - 1) \times 10 = 10n + 40$.
3. **Douzième mois** : $u_{12} = 10 \times 12 + 40 = 160$ €.
4. **Variation** : $r > 0$, la suite est croissante.
5. **Total sur un an** : $S = 12 \times \dfrac{50 + 160}{2} = 12 \times 105 = 1\,260$ €.
6. **Seuil** : elle mettra plus de 200 € de côté dans le mois quand $10n + 40 > 200$, soit $n > 16$, donc à partir du 17e mois.

## Les pièges

- Confondre le **rang** $n$ et la **valeur** $u_n$.
- Utiliser $u_0 + nr$ alors que la suite commence à $u_1$.
- Relier les points du nuage $(n ; u_n)$ comme une courbe.
- Penser que toute suite est arithmétique : vérifier que **toutes** les différences sont égales.
- Compter mal le **nombre de termes** dans une somme (de $u_1$ à $u_{12}$, il y en a 12).
