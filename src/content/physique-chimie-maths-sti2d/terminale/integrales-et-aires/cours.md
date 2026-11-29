---
titre: "Comment calculer une aire sous une courbe et une valeur moyenne ?"
court: "Intégrales"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : intégrale d'une fonction positive comme aire sous la courbe, notation ∫, méthode des rectangles et sommes Σ f(xᵢ)Δx, fonctions de signe quelconque, bornes inversées, linéarité, positivité, croissance, relation de Chasles, valeur moyenne, fonction intégrale F(x) = ∫ f(t)dt et sa dérivée, calcul avec une primitive, aire entre deux courbes, méthode de Monte-Carlo. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 14
publie: 2026-11-28T18:14:00
video:
  youtube: ""
piege: "**L'intégrale d'une fonction négative est négative, mais une aire est toujours positive.** Si la courbe passe sous l'axe, on découpe l'intervalle là où la fonction change de signe et on prend l'opposé des morceaux négatifs pour obtenir l'aire géométrique."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/integrales-et-aires-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/integrales-et-aires-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/integrales-et-aires-exercices.pdf
suivant: fonction-exponentielle
---

## Ce que tu vas comprendre

En physique, beaucoup de grandeurs s'obtiennent comme une **aire sous une courbe** : l'énergie sous la courbe de la puissance, la distance sous la courbe de la vitesse, la charge sous la courbe de l'intensité. Ce chapitre définit l'**intégrale**, montre comment l'approcher par la **méthode des rectangles**, comment la calculer exactement avec une **primitive**, et comment l'utiliser pour une **valeur moyenne**.

## L'idée : le carrelage

Pour mesurer la surface d'un sol aux bords courbes, on le recouvre de carreaux étroits et on les compte. Plus les carreaux sont fins, plus on colle au bord. L'intégrale, c'est la surface exacte qu'on obtiendrait avec des carreaux infiniment fins.

## Les mots du sujet

<div class="encadre">

- **Intégrale** de $f$ entre $a$ et $b$ : $\displaystyle\int_a^b f(x)\,dx$. Pour $f$ positive et $a < b$, c'est l'**aire** du domaine entre la courbe, l'axe des abscisses et les droites $x = a$ et $x = b$, en unités d'aire.
- **Variable muette** : dans $\displaystyle\int_a^b f(t)\,dt$, la lettre $t$ peut être remplacée par n'importe quelle autre.
- **Valeur moyenne** de $f$ sur $[a ; b]$ : $\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$.

</div>

## 1. Aire et méthode des rectangles

On découpe $[a ; b]$ en $n$ intervalles de largeur $\Delta x = \dfrac{b - a}{n}$ et on additionne les aires des rectangles de hauteur $f(x_i)$ :

$$
\sum_{i=1}^{n} f(x_i)\,\Delta x \approx \int_a^b f(x)\,dx
$$

Quand $n$ devient très grand, la somme se rapproche de l'intégrale. Le signe $\int$ est un S allongé, pour « somme », et $dx$ rappelle le $\Delta x$ devenu infiniment petit.

```python
def rectangles(f, a, b, n):
    dx = (b - a) / n
    s = 0
    for i in range(n):
        s = s + f(a + i * dx) * dx
    return s
```

Cas simples : l'intégrale d'une constante est l'aire d'un **rectangle**, celle d'une fonction affine positive l'aire d'un **trapèze**.

**Monte-Carlo** : on tire au hasard un grand nombre de points dans un rectangle contenant la courbe ; la proportion de points sous la courbe, multipliée par l'aire du rectangle, estime l'intégrale.

## 2. Fonctions de signe quelconque et propriétés

Si $f$ est négative sur $[a ; b]$, $\displaystyle\int_a^b f(x)\,dx$ est l'**opposé** de l'aire. Pour une fonction qui change de signe, les aires au-dessus de l'axe comptent positivement, celles en dessous négativement. On pose aussi $\displaystyle\int_b^a f = -\int_a^b f$.

- **Linéarité** : $\displaystyle\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\displaystyle\int_a^b k f = k\int_a^b f$.
- **Positivité** : si $f \geq 0$ sur $[a ; b]$, alors $\displaystyle\int_a^b f \geq 0$.
- **Croissance** : si $f \leq g$, alors $\displaystyle\int_a^b f \leq \int_a^b g$.
- **Chasles** : $\displaystyle\int_a^c f = \int_a^b f + \int_b^c f$.

## 3. Le calcul exact avec une primitive

La fonction $F_a(x) = \displaystyle\int_a^x f(t)\,dt$ (aire de $a$ jusqu'à $x$) a pour dérivée $f$ : c'est une **primitive** de $f$. En effet, quand $x$ augmente de $\Delta x$, l'aire augmente d'une bande presque rectangulaire de hauteur $f(x)$. On en déduit :

$$
\int_a^b f(x)\,dx = F(b) - F(a) = \big[F(x)\big]_a^b
$$

pour **n'importe quelle** primitive $F$ de $f$.

Exemple : $\displaystyle\int_0^2 3x^2\,dx = \big[x^3\big]_0^2 = 8 - 0 = 8$.

## 4. Valeur moyenne et aire entre deux courbes

La valeur moyenne $\mu$ est la hauteur du rectangle de base $b - a$ qui a la même aire que le domaine sous la courbe. En électricité, la **puissance active** est la valeur moyenne de la puissance instantanée sur une période.

**Aire entre deux courbes** : si $f \geq g$ sur $[a ; b]$, l'aire entre elles vaut $\displaystyle\int_a^b \big(f(x) - g(x)\big)\,dx$.

## Exemple guidé

La puissance d'un appareil vaut $p(t) = 200 + 30t$ (en W, $t$ en heures) entre 0 et 4 h. Quelle énergie consomme-t-il et quelle est sa puissance moyenne ?

1. **Primitive** : $E(t) = 200t + 15t^2$.
2. **Énergie** : $\displaystyle\int_0^4 p(t)\,dt = 800 + 240 = 1\,040$ Wh.
3. **Puissance moyenne** : $\dfrac{1\,040}{4} = 260$ W.

## Les pièges

- Confondre intégrale et aire quand la fonction est négative.
- Écrire $F(a) - F(b)$ au lieu de $F(b) - F(a)$.
- Oublier de diviser par $b - a$ pour une valeur moyenne.
