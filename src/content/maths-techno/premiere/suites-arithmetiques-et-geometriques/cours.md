---
titre: "Comment modéliser une évolution étape par étape avec une suite ?"
court: "Suites arithmétiques et géométriques"
description: "Mathématiques première voie technologique, analyse : suite numérique, modes de génération (fonctionnel, récurrence), notation u(n), représentation graphique par un nuage de points, suites arithmétiques (croissance linéaire) et géométriques (croissance exponentielle), raison, sens de variation, démontrer la nature d'une suite, algorithmes de calcul de termes et de seuil. Exercices corrigés. Mathématiques première technologique."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Une suite arithmétique ajoute toujours le même nombre, une suite géométrique multiplie toujours par le même nombre.** Une population qui augmente de 3 % par an n'est pas arithmétique : elle est multipliée par 1,03 chaque année, c'est une suite géométrique. Une hausse « de 50 € par an » est arithmétique ; une hausse « de 5 % par an » est géométrique."
pdf:
  cours: /pdf/maths-techno/premiere/suites-arithmetiques-et-geometriques-cours.pdf
  fiche: /pdf/maths-techno/premiere/suites-arithmetiques-et-geometriques-fiche.pdf
  exercices: /pdf/maths-techno/premiere/suites-arithmetiques-et-geometriques-exercices.pdf
suivant: fonctions-et-taux-de-variation
---

## Ce que tu vas comprendre

Un salaire qui augmente chaque année, une population de bactéries qui double toutes les heures, un capital placé à intérêts, le nombre d'abonnés d'une chaîne mois après mois : toutes ces situations évoluent **par étapes**. Une **suite** est la liste des valeurs successives. Ce chapitre présente les deux modèles les plus utilisés : la croissance **linéaire** (on ajoute toujours la même quantité) et la croissance **exponentielle** (on multiplie toujours par le même nombre).

## L'idée : l'escalier et la boule de neige

Une suite arithmétique est un **escalier** : chaque marche a la même hauteur. Une suite géométrique est une **boule de neige** qui roule : plus elle est grosse, plus elle ramasse de neige, car elle grossit toujours du même pourcentage.

## Les mots du sujet

<div class="encadre">

- **Suite** $u$ : liste de nombres $u(0), u(1), u(2), \dots$ ; $u(n)$ est le **terme de rang** $n$. On écrit aussi $u_n$.
- **Relation fonctionnelle** : $u(n)$ est donné directement en fonction de $n$, par exemple $u(n) = 3n + 2$.
- **Relation de récurrence** : chaque terme est calculé à partir du précédent, par exemple $u(n+1) = u(n) + 4$, avec un premier terme.
- **Raison** : nombre ajouté (suite arithmétique) ou multiplicateur (suite géométrique) à chaque étape.

</div>

## 1. Générer une suite

**Par une formule** : $u(n) = n^2 + 1$ donne $u(0) = 1$, $u(1) = 2$, $u(2) = 5$, $u(3) = 10$. On calcule directement n'importe quel terme.

**Par récurrence** : $u(0) = 2$ et $u(n+1) = 2u(n) - 1$ donnent $u(1) = 3$, $u(2) = 5$, $u(3) = 9$. Pour connaître $u(10)$, il faut calculer tous les termes précédents : un **tableur** ou un programme le fait instantanément.

**Représentation graphique** : on place les points de coordonnées $(n ; u(n))$. On obtient un **nuage de points** isolés, qu'on ne relie pas : la suite n'est définie que pour des entiers.

## 2. Les suites arithmétiques : croissance linéaire

Une suite est **arithmétique de raison $r$** si, pour tout $n$ :

$$
u(n+1) = u(n) + r
$$

On ajoute toujours la même quantité : l'**évolution absolue** est constante.

- $r > 0$ : suite **croissante** ; $r < 0$ : suite **décroissante** ; $r = 0$ : suite constante.
- Graphiquement, les points sont **alignés**.

**Démontrer** qu'une suite est arithmétique : on calcule $u(n+1) - u(n)$ et on vérifie que le résultat est un nombre fixe, ne dépendant pas de $n$. Exemple : $u(n) = 5n - 3$ ; $u(n+1) - u(n) = 5(n+1) - 3 - (5n - 3) = 5$. La suite est arithmétique de raison 5.

## 3. Les suites géométriques : croissance exponentielle

Une suite à termes strictement positifs est **géométrique de raison $q$** ($q > 0$) si, pour tout $n$ :

$$
u(n+1) = q \times u(n)
$$

On multiplie toujours par le même nombre : l'**évolution relative** (le pourcentage) est constante. Une hausse de $t$ % correspond à $q = 1 + \dfrac{t}{100}$.

- $q > 1$ : suite **croissante** ; $0 < q < 1$ : suite **décroissante** ; $q = 1$ : constante.
- Graphiquement, les points forment une courbe qui monte (ou descend) de plus en plus vite (ou de moins en moins vite).

**Démontrer** qu'une suite est géométrique : on calcule $\dfrac{u(n+1)}{u(n)}$ et on vérifie qu'il est constant.

## 4. Comparer les deux croissances

Un salarié a le choix entre deux contrats, à partir de 2 000 € par mois : A, +60 € par an ; B, +2,5 % par an.

| Année $n$ | 0 | 1 | 2 | 5 | 10 | 20 |
|---|---|---|---|---|---|---|
| A (arithmétique) | 2 000 | 2 060 | 2 120 | 2 300 | 2 600 | 3 200 |
| B (géométrique) | 2 000 | 2 050 | 2 101 | 2 263 | 2 560 | 3 277 |

Au début, A est plus avantageux ; à long terme, la croissance exponentielle finit **toujours** par dépasser la croissance linéaire.

## 5. Algorithmes

Calculer les termes et chercher un **seuil** (le premier rang où la suite dépasse une valeur) :

```python
def seuil(u0, q, S):
    n = 0
    u = u0
    while u <= S:
        u = q * u
        n = n + 1
    return n

print(seuil(2000, 1.025, 3000))
```

La fonction répète la multiplication tant que le terme ne dépasse pas le seuil, et renvoie le rang obtenu (ici 17).

## Exemple guidé

Une colonie compte 500 bactéries ; leur nombre augmente de 20 % par heure. Modéliser et calculer le nombre au bout de 3 heures.

1. **Modèle** : chaque heure, on multiplie par 1,2 : suite géométrique de premier terme $u(0) = 500$ et de raison $q = 1{,}2$.
2. **Calculs** : $u(1) = 600$, $u(2) = 720$, $u(3) = 864$.
3. **Conclusion** : environ **864 bactéries** au bout de 3 heures ; la suite est croissante car $q > 1$.

## Les pièges

- Confondre « + 5 % » (géométrique) et « + 5 unités » (arithmétique).
- Relier les points du graphique d'une suite.
- Conclure qu'une suite est arithmétique en vérifiant seulement sur deux ou trois termes : il faut un calcul général.
