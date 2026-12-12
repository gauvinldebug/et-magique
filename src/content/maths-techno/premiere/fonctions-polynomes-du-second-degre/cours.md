---
titre: "Comment étudier une fonction polynôme du second degré ?"
court: "Polynômes du second degré"
description: "Mathématiques première voie technologique, analyse : fonctions x ↦ ax², x ↦ ax² + b et x ↦ a(x − x₁)(x − x₂), paraboles, sens d'ouverture, axe de symétrie, sommet et extremum, racines, signe d'un polynôme factorisé, vérifier une racine, factoriser connaissant une racine, équation x² = c. Exercices corrigés. Mathématiques première technologique."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Les racines d'un polynôme factorisé se lisent avec le signe opposé.** Pour f(x) = 2(x − 3)(x + 1), les racines sont 3 et −1 (on résout x − 3 = 0 et x + 1 = 0), pas −3 et 1. Et le coefficient a = 2 ne change pas les racines : il fixe seulement l'ouverture de la parabole."
pdf:
  cours: /pdf/maths-techno/premiere/fonctions-polynomes-du-second-degre-cours.pdf
  fiche: /pdf/maths-techno/premiere/fonctions-polynomes-du-second-degre-fiche.pdf
  exercices: /pdf/maths-techno/premiere/fonctions-polynomes-du-second-degre-exercices.pdf
suivant: fonctions-polynomes-du-troisieme-degre
---

## Ce que tu vas comprendre

La trajectoire d'un ballon, la forme d'une antenne parabolique, le bénéfice d'une entreprise selon le prix de vente : toutes ces situations sont modélisées par des **fonctions polynômes du second degré**, dont la courbe est une **parabole**. Ce chapitre apprend à reconnaître la parabole associée à une expression, à trouver son axe de symétrie, son sommet, ses racines et le signe de la fonction.

## L'idée : le pont et la vallée

Une parabole a la forme d'un **pont** (ouverte vers le bas) ou d'une **vallée** (ouverte vers le haut). Elle est parfaitement **symétrique** : le sommet est au milieu, sur l'axe de symétrie. Si l'on connaît les deux pieds du pont, ses racines, le sommet est exactement au milieu.

## Les mots du sujet

<div class="encadre">

- **Fonction polynôme du second degré** : fonction qui peut s'écrire $f(x) = ax^2 + bx + c$ avec $a \ne 0$.
- **Parabole** : courbe d'une telle fonction.
- **Racine** : valeur de $x$ telle que $f(x) = 0$ ; graphiquement, abscisse d'un point d'intersection avec l'axe des abscisses.
- **Sommet** : point le plus haut ou le plus bas de la parabole ; son ordonnée est le **maximum** ou le **minimum** (extremum) de $f$.

</div>

## 1. La fonction $x \mapsto ax^2$

- Si $a > 0$ : parabole tournée vers le **haut** (vallée), minimum 0 en $x = 0$.
- Si $a < 0$ : parabole tournée vers le **bas** (pont), maximum 0 en $x = 0$.
- Plus $|a|$ est grand, plus la parabole est **resserrée**.
- Le sommet est l'origine ; l'axe de symétrie est l'axe des ordonnées.

## 2. La fonction $x \mapsto ax^2 + b$

Sa courbe est celle de $x \mapsto ax^2$ **translatée verticalement** de $b$. Le sommet est le point $(0 ; b)$ ; l'axe de symétrie reste l'axe des ordonnées.

Exemple : $f(x) = -x^2 + 4$, parabole tournée vers le bas, de sommet $(0 ; 4)$. Ses racines vérifient $x^2 = 4$ : $x = 2$ ou $x = -2$.

**Résoudre $x^2 = c$** avec $c > 0$ : deux solutions, $\sqrt{c}$ et $-\sqrt{c}$.

## 3. La forme factorisée $x \mapsto a(x - x_1)(x - x_2)$

- **Racines** : $x_1$ et $x_2$ (un produit est nul si l'un de ses facteurs est nul).
- **Axe de symétrie** : la droite verticale d'abscisse $\dfrac{x_1 + x_2}{2}$, au milieu des racines.
- **Sommet** : son abscisse est $\dfrac{x_1 + x_2}{2}$ ; son ordonnée s'obtient en calculant l'image.
- **Ouverture** : vers le haut si $a > 0$, vers le bas si $a < 0$.

## 4. Le signe d'un polynôme factorisé

$f(x) = a(x - x_1)(x - x_2)$ avec $x_1 < x_2$ est :

- **du signe de $a$** à l'extérieur des racines ($x < x_1$ ou $x > x_2$) ;
- **du signe contraire de $a$** entre les racines.

| $x$ | $-\infty$ | | $x_1$ | | $x_2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ si $a > 0$ | | + | 0 | − | 0 | + | |

On le retrouve avec un tableau de signes ou en regardant la parabole.

## 5. Racines et factorisation

**Vérifier qu'un nombre est racine** : on calcule son image. Pour $f(x) = x^2 - 5x + 6$, $f(2) = 4 - 10 + 6 = 0$ : 2 est racine.

**Factoriser connaissant une racine** : si $x_1$ est racine de $ax^2 + bx + c$, on peut écrire $f(x) = a(x - x_1)(x - x_2)$. On trouve $x_2$ en identifiant, par exemple, le terme constant : $a \times x_1 \times x_2 = c$. Pour $x^2 - 5x + 6$ : $1 \times 2 \times x_2 = 6$, donc $x_2 = 3$ et $f(x) = (x - 2)(x - 3)$. On vérifie en développant.

## Exemple guidé

Un ballon lancé suit la trajectoire $h(x) = -0{,}2(x - 0)(x - 20)$, où $x$ est la distance horizontale en mètres et $h$ la hauteur. Où retombe-t-il ? Quelle hauteur maximale atteint-il ?

1. **Racines** : 0 et 20 ; le ballon part de $x = 0$ et retombe à **20 m**.
2. **Axe de symétrie** : $x = \dfrac{0 + 20}{2} = 10$.
3. **Hauteur maximale** : $h(10) = -0{,}2 \times 10 \times (-10) = 20$ m. Comme $a = -0{,}2 < 0$, c'est bien un maximum.

## Deuxième exemple guidé, commenté

Une entreprise fabrique entre 0 et 50 objets par jour. Son bénéfice, en euros, est $B(x) = -2(x - 5)(x - 45)$.

1. **Racines** : $B(x) = 0$ pour $x = 5$ ou $x = 45$. Ce sont les quantités où l'entreprise ne gagne ni ne perd rien.
2. **Signe** : $a = -2 < 0$, la parabole est tournée vers le bas. $B(x)$ est donc **positif entre les racines** et négatif à l'extérieur. L'entreprise est rentable pour une production comprise entre 5 et 45 objets.
3. **Maximum** : il est atteint sur l'axe de symétrie, au milieu des racines, $x = \dfrac{5 + 45}{2} = 25$. Le bénéfice maximal vaut $B(25) = -2 \times 20 \times (-20) = 800$ €.

*Commentaire* : la forme factorisée donne tout sans développer. Les racines se lisent directement, le signe se déduit du signe de $a$, et le sommet est au milieu des racines. Si on développait ($B(x) = -2x^2 + 100x - 450$), on perdrait ces informations.

*Pourquoi le bénéfice baisse-t-il après 25 objets ?* Dans ce modèle, produire davantage oblige à baisser les prix ou à payer des heures supplémentaires : chaque objet en plus rapporte moins qu'il ne coûte.

## Les pièges

- Lire les racines avec le mauvais signe.
- Oublier que $a$ décide du sens d'ouverture, donc du signe à l'extérieur des racines.
- Croire que $x^2 = c$ n'a qu'une solution.
