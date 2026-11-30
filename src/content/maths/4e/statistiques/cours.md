---
titre: "Statistiques"
court: "Statistiques"
description: "Effectifs et fréquences, moyenne simple et moyenne pondérée, médiane, étendue, lire un diagramme, comparer deux séries, expliqués avec les notes d'un bulletin et leurs coefficients. Exercices corrigés. 4e maths."
ordre: 12
suivant: probabilites
publie: 2026-11-28T15:40:00
video:
  youtube: ""
piege: "**La moyenne pondérée ne se calcule pas en divisant par le nombre de notes.** On divise par la somme des coefficients. Un 18 coefficient 3 compte comme trois 18."
pdf:
  cours: /pdf/maths/4e/statistiques-cours.pdf
  fiche: /pdf/maths/4e/statistiques-fiche.pdf
  exercices: /pdf/maths/4e/statistiques-exercices.pdf
---

## Le problème

Sur ton bulletin, tu as 12 en contrôle coefficient 3, et 18 et 15 en devoirs maison coefficient 1. Pourquoi ta moyenne n'est-elle pas $\dfrac{12 + 18 + 15}{3} = 15$ ? Et que dit la médiane que la moyenne ne dit pas ?

## L'idée : le bulletin et ses coefficients

Un coefficient dit combien de fois une note compte. Le 12 coefficient 3 compte comme si tu avais eu trois fois 12. Tu as donc l'équivalent de 5 notes : 12, 12, 12, 18 et 15. Ta moyenne est $\dfrac{36 + 18 + 15}{5} = 13{,}8$.

## Effectifs et fréquences

<div class="encadre">

L'**effectif** d'une valeur est le nombre de fois où elle apparaît ; l'**effectif total** est le nombre de données.
La **fréquence** est $\dfrac{\text{effectif}}{\text{effectif total}}$, entre 0 et 1, souvent en pourcentage.

</div>

## La moyenne

<div class="encadre">

**Moyenne simple** : $\dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}$.
**Moyenne pondérée** : chaque valeur est multipliée par son effectif (ou coefficient) :
$$\bar{x} = \frac{\cbleu{n_1} x_1 + \cbleu{n_2} x_2 + \dots}{\cbleu{n_1} + \cbleu{n_2} + \dots}$$

</div>

La moyenne est sensible aux **valeurs extrêmes** : dans une entreprise où neuf salariés gagnent 1 800 € et le patron 20 000 €, la moyenne est 3 620 €, alors que presque personne ne gagne autant.

## La médiane

<div class="encadre">

La **médiane** partage la série, **rangée dans l'ordre croissant**, en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié supérieures ou égales.

</div>

<div class="etape o">

- **Range** les valeurs dans l'ordre croissant.
- **Effectif impair** $N$ : la médiane est la valeur de rang $\dfrac{N + 1}{2}$.
- **Effectif pair** $N$ : on prend la moyenne des valeurs de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.

</div>

Dans l'entreprise, la médiane est 1 800 € : elle résiste aux valeurs extrêmes.

## L'étendue

L'**étendue** est la différence entre la plus grande et la plus petite valeur. Elle mesure la **dispersion** : deux classes peuvent avoir la même moyenne, l'une avec des notes toutes proches de 10, l'autre avec des 2 et des 18.


## Calculer une moyenne à partir d'un tableau

Quand les données sont regroupées dans un tableau d'effectifs, on ne recopie pas chaque valeur : on multiplie chaque valeur par son effectif.

<div class="encadre">

| Note | 8 | 10 | 12 | 15 |
|---|---|---|---|---|
| Effectif | 2 | 5 | 4 | 1 |

</div>

$$\text{moyenne} = \dfrac{8 \times 2 + 10 \times 5 + 12 \times 4 + 15 \times 1}{2 + 5 + 4 + 1} = \dfrac{129}{12} = 10{,}75$$

C'est une **moyenne pondérée** : chaque valeur pèse selon son effectif, comme un coefficient au bulletin.

## Trouver la médiane pas à pas

1. On **range** les valeurs dans l'ordre croissant.
2. On compte l'effectif total $N$.
3. Si $N$ est **impair**, la médiane est la valeur du milieu, au rang $\dfrac{N+1}{2}$.
4. Si $N$ est **pair**, on prend la moyenne des deux valeurs du milieu, aux rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.

Pour le tableau ci-dessus, $N = 12$ : on regarde les 6e et 7e valeurs. Les 2 premières valent 8, les 5 suivantes 10 (rangs 3 à 7). Les 6e et 7e valent donc 10 : **la médiane est 10**.

## Moyenne ou médiane ?

La moyenne est **sensible aux valeurs extrêmes** ; la médiane non. Dans une entreprise de 10 salariés gagnant 1 800 € et un patron à 20 000 €, la moyenne dépasse 3 200 € alors que la médiane reste à 1 800 €, plus représentative de ce que gagne un salarié.

## Exemple guidé

Notes d'un élève : 8, 14, 11, 17, 9, 13.

1. Ordre croissant : 8, 9, 11, 13, 14, 17. Effectif : 6.
2. Moyenne : $\dfrac{72}{6} = 12$.
3. Médiane : moyenne des 3e et 4e valeurs, $\dfrac{11 + 13}{2} = 12$.
4. Étendue : $17 - 8 = 9$.

## Retour au problème

Somme pondérée : $12 \times 3 + 18 \times 1 + 15 \times 1 = 69$. Somme des coefficients : 5. <mark>Moyenne : 13,8</mark>. Le contrôle pèse plus lourd, donc la moyenne se rapproche de 12.

## Les pièges

- Pour la médiane, **range** d'abord les valeurs.
- Dans une moyenne pondérée, divise par la somme des **coefficients**, pas par le nombre de notes.
- Une même moyenne peut cacher des séries très différentes : regarde aussi l'étendue.
