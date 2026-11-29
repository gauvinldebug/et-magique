---
titre: "Fonctions polynômes de degré 2"
court: "Polynômes de degré 2"
description: "Mathématiques première bac pro, groupements A, B et C : fonction polynôme de degré 2 f(x) = ax² + bx + c, parabole, signe de a, sommet, axe de symétrie, ordonnée à l'origine, nombre de solutions de f(x) = 0 lu sur la courbe, racine d'un polynôme, forme factorisée a(x − x1)(x − x2), factoriser à partir des racines, racines et signe d'un polynôme factorisé, deuxième solution connaissant la première. Exercices corrigés. Mathématiques, première bac pro."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Un polynôme de degré 2 n'est pas toujours positif.** Son signe dépend du signe de $a$ et de la position de $x$ par rapport aux racines : il a le **signe de** $a$ **à l'extérieur** des racines, et le **signe contraire entre** les racines. Pour $f(x) = -2(x - 1)(x - 5)$, $f(3) = 8 > 0$ alors que $a < 0$."
pdf:
  cours: /pdf/maths-pro/premiere/polynomes-du-second-degre-cours.pdf
  fiche: /pdf/maths-pro/premiere/polynomes-du-second-degre-fiche.pdf
  exercices: /pdf/maths-pro/premiere/polynomes-du-second-degre-exercices.pdf
suivant: derivee-et-variations
---

## Ce que tu vas comprendre

La trajectoire d'un jet d'eau, la forme d'un câble entre deux pylônes (approximativement), le bénéfice d'une entreprise selon la quantité produite : beaucoup de phénomènes suivent une **parabole**. Ce chapitre présente les **fonctions polynômes de degré 2**, leurs **éléments caractéristiques** (sommet, axe de symétrie, sens de la parabole), leurs **racines** et leur **signe** quand elles sont données sous **forme factorisée**.

## L'idée : une parabole entièrement décrite par ses points clés

Une parabole, c'est un U (ou un U renversé). Dès que tu connais **le sens** (vers le haut ou vers le bas), **les deux points où elle coupe l'axe horizontal** et **son sommet**, tu peux la dessiner sans calculer cent points.

## Les mots du sujet

<div class="encadre">

- **Fonction polynôme de degré 2** : fonction définie sur $\mathbb{R}$ par $f(x) = ax^2 + bx + c$, avec $a \neq 0$.
- **Parabole** : courbe représentative d'une telle fonction.
- **Sommet** : point le plus bas (si $a > 0$) ou le plus haut (si $a < 0$) de la parabole.
- **Axe de symétrie** : droite verticale passant par le sommet.
- **Racine** : nombre $x_0$ tel que $f(x_0) = 0$ ; c'est l'abscisse d'un point où la parabole coupe l'axe des abscisses.
- **Forme factorisée** : écriture $f(x) = a(x - x_1)(x - x_2)$, où $x_1$ et $x_2$ sont les racines.

</div>

## 1. La parabole et le signe de a

| | $a > 0$ | $a < 0$ |
|---|---|---|
| Forme | U, tournée vers le haut | ∩, tournée vers le bas |
| Sommet | minimum | maximum |
| Variations | décroissante puis croissante | croissante puis décroissante |

Autres éléments :

- l'**ordonnée à l'origine** est $f(0) = c$ : la parabole coupe l'axe vertical en $(0 ; c)$ ;
- plus $|a|$ est grand, plus la parabole est **resserrée**.

## 2. Combien de solutions à f(x) = 0 ?

On lit sur la courbe le nombre de points communs avec l'axe des abscisses :

| La parabole… | Nombre de racines |
|---|---|
| coupe l'axe en deux points | **deux** racines |
| touche l'axe en son sommet | **une** racine (dite double) |
| ne rencontre pas l'axe | **aucune** racine réelle |

## 3. Tester une racine, factoriser

**Tester** si $x_0$ est racine : on calcule $f(x_0)$ ; c'est une racine si et seulement si $f(x_0) = 0$.

Exemple : $f(x) = 2x^2 - 8x + 6$. $f(1) = 2 - 8 + 6 = 0$ : 1 est racine. $f(3) = 18 - 24 + 6 = 0$ : 3 est racine.

**Factoriser** : si $f$ a pour racines $x_1$ et $x_2$, alors

$$f(x) = a(x - x_1)(x - x_2)$$

avec le **même** $a$ que dans la forme développée. Ici : $f(x) = 2(x - 1)(x - 3)$. On vérifie en développant : $2(x^2 - 4x + 3) = 2x^2 - 8x + 6$.

**Trouver la deuxième racine** quand on en connaît une : en développant la forme factorisée, on voit que $a \times x_1 \times x_2 = c$. Donc $x_2 = \dfrac{c}{a \times x_1}$ (si $x_1 \neq 0$). Exemple : $g(x) = x^2 + 2x - 15$ a pour racine évidente 3 ($9 + 6 - 15 = 0$) ; l'autre est $x_2 = \dfrac{-15}{1 \times 3} = -5$.

Le calcul des racines par le **discriminant** n'est pas au programme : quand aucune racine n'est connue, on utilise un **solveur** ou un **balayage**.

## 4. Sommet et axe de symétrie

La parabole est symétrique : le sommet est **au milieu** des deux racines.

$$x_S = \frac{x_1 + x_2}{2}, \qquad y_S = f(x_S)$$

L'axe de symétrie est la droite verticale d'équation $x = x_S$.

Exemple : $f(x) = 2(x - 1)(x - 3)$ : $x_S = 2$, $y_S = 2 \times 1 \times (-1) = -2$. Sommet $(2 ; -2)$, c'est un minimum car $a = 2 > 0$.

## 5. Le signe d'un polynôme factorisé

On construit un **tableau de signes** avec les racines rangées dans l'ordre :

| $x$ | $-\infty$ | | $x_1$ | | $x_2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | | signe de $a$ | 0 | signe de $-a$ | 0 | signe de $a$ | |

Pour $f(x) = 2(x - 1)(x - 3)$ : $f(x) > 0$ sur $]-\infty ; 1[ \cup ]3 ; +\infty[$ et $f(x) < 0$ sur $]1 ; 3[$.

On peut aussi faire une ligne par facteur ($x - x_1$ et $x - x_2$) et appliquer la règle des signes d'un produit.

## Exemple guidé

Le bénéfice (en centaines d'euros) d'un atelier qui fabrique $x$ centaines de pièces est $B(x) = -0{,}5(x - 2)(x - 18)$, pour $x \in [0 ; 20]$.

1. **Racines** : $x = 2$ et $x = 18$ : bénéfice nul pour 200 et 1 800 pièces.
2. **Sens** : $a = -0{,}5 < 0$ : parabole vers le bas, le sommet est un **maximum**.
3. **Sommet** : $x_S = \dfrac{2 + 18}{2} = 10$ ; $B(10) = -0{,}5 \times 8 \times (-8) = 32$. Bénéfice maximal de 3 200 € pour 1 000 pièces.
4. **Signe** : $B(x) > 0$ entre les racines (signe de $-a$), donc sur $]2 ; 18[$.
5. **Ordonnée à l'origine** : $B(0) = -0{,}5 \times (-2) \times (-18) = -18$ : sans production, l'atelier perd 1 800 € (charges fixes).
6. **Conclusion** : l'atelier est rentable entre 200 et 1 800 pièces, avec un optimum à 1 000 pièces.

## Les pièges

- Oublier le coefficient $a$ devant la forme factorisée.
- Se tromper de signe des racines : $(x + 4)$ correspond à la racine $-4$.
- Croire que la parabole est toujours tournée vers le haut.
- Placer le sommet ailleurs qu'au **milieu** des racines.
- Inverser les signes dans le tableau : signe de $a$ **à l'extérieur** des racines.
