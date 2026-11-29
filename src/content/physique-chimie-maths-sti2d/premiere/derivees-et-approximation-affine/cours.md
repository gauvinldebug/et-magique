---
titre: "Comment mesurer la vitesse de variation d'une grandeur physique ?"
court: "Dérivées et approximation affine"
description: "Physique-chimie et mathématiques première STI2D, mathématiques : taux de variation, notations Δy/Δx, dy/dx et f'(x₀), nombre dérivé, approximation affine au voisinage d'un point, dérivées d'une somme, d'un produit, de l'inverse, d'un quotient, de xⁿ et 1/x, d'un polynôme, de sinus et cosinus, de f(ax + b) et de A cos(ωt + φ), étude du sens de variation. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 18
publie: 2026-11-28T18:18:00
video:
  youtube: ""
piege: "**La dérivée d'un produit n'est pas le produit des dérivées.** (uv)' = u'v + uv', pas u'v'. Par exemple, la dérivée de x × sin x est sin x + x cos x. De même pour le quotient : (u/v)' = (u'v − uv')/v², avec un moins et un carré."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/derivees-et-approximation-affine-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/derivees-et-approximation-affine-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/derivees-et-approximation-affine-exercices.pdf
suivant: primitives-et-methode-d-euler
---

## Ce que tu vas comprendre

En physique, on veut souvent savoir **à quelle vitesse** une grandeur change : vitesse d'un mobile, puissance (énergie par seconde), vitesse d'apparition d'un produit chimique. Le **nombre dérivé** répond à cette question. Ce chapitre précise les **notations** utilisées en physique, montre comment faire une **approximation affine**, et donne toutes les **formules de dérivation** du programme.

## L'idée : le compteur de vitesse

Si tu as fait 120 km en 2 heures, ta vitesse **moyenne** est de 60 km/h. Mais ton compteur affiche à chaque instant une vitesse **instantanée**, la vitesse moyenne sur un intervalle de temps infiniment court. Le nombre dérivé, c'est le compteur de vitesse d'une fonction.

## Les mots du sujet

<div class="encadre">

- **Taux de variation** entre $x_0$ et $x_0 + \Delta x$ : $\dfrac{\Delta y}{\Delta x} = \dfrac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$.
- **Nombre dérivé** en $x_0$ : limite du taux de variation quand $\Delta x$ tend vers 0, noté $f'(x_0)$, ou $\dfrac{dy}{dx}(x_0)$, ou $\dfrac{df}{dx}(x_0)$.
- **Fonction dérivée** $f'$ : fonction qui à $x$ associe $f'(x)$.
- **Approximation affine** : remplacer $f$ près de $x_0$ par sa tangente.

</div>

## 1. Les notations des physiciens

La notation $\dfrac{dy}{dx}$ rappelle que le nombre dérivé est un **taux de variation infinitésimal** : une petite variation $dy$ de la grandeur $y$ divisée par la petite variation $dx$ qui l'a causée. Pour une variable de temps :

$$
v = \frac{dx}{dt} \qquad a = \frac{dv}{dt} \qquad P = \frac{dE}{dt}
$$

## 2. L'approximation affine

Au voisinage de $x_0$, la courbe se confond presque avec sa **tangente** :

$$
f(x_0 + h) \approx f(x_0) + f'(x_0) \times h \qquad \text{soit} \qquad \Delta y \approx f'(x_0)\, \Delta x
$$

Exemple : $\sqrt{4{,}1}$. Avec $f(x) = \sqrt{x}$, $f'(x) = \dfrac{1}{2\sqrt{x}}$, $f(4) = 2$, $f'(4) = 0{,}25$ : $\sqrt{4{,}1} \approx 2 + 0{,}25 \times 0{,}1 = 2{,}025$ (valeur exacte 2,0248…).

En physique, cela permet d'estimer l'effet d'une petite variation d'une grandeur sur une autre.

## 3. Les formules de dérivation

**Fonctions de référence** :

| $f(x)$ | $f'(x)$ |
|---|---|
| $k$ (constante) | $0$ |
| $x^n$ ($n$ entier $\geq 1$) | $n x^{n-1}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ |
| $\cos x$ | $-\sin x$ |
| $\sin x$ | $\cos x$ |

Remarque : $\dfrac{1}{x} = x^{-1}$ et sa dérivée $-x^{-2}$ suit la même règle $n x^{n-1}$ avec $n = -1$.

**Opérations** ($u$ et $v$ dérivables, $k$ réel) :

$$
(u + v)' = u' + v' \qquad (ku)' = k u' \qquad (uv)' = u'v + uv'
$$

$$
\left(\frac{1}{v}\right)' = -\frac{v'}{v^2} \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
$$

La formule du produit se justifie avec le taux de variation : $\dfrac{u(x+h)v(x+h) - u(x)v(x)}{h}$ se découpe en deux morceaux qui tendent vers $u'v$ et $uv'$.

**Composée affine** : la dérivée de $x \mapsto f(ax + b)$ est $x \mapsto a\, f'(ax + b)$. D'où :

$$
\big(A\cos(\omega t + \varphi)\big)' = -A\omega \sin(\omega t + \varphi) \qquad \big(A\sin(\omega t + \varphi)\big)' = A\omega \cos(\omega t + \varphi)
$$

## 4. Sens de variation

Sur un intervalle : si $f' > 0$, $f$ est **croissante** ; si $f' < 0$, $f$ est **décroissante**. On étudie le signe de $f'$, on dresse le tableau de variations, et on repère les extremums là où $f'$ s'annule en changeant de signe.

## Exemple guidé

Un mobile a pour position $x(t) = 0{,}2 \sin(10t)$ (en m). Calcule sa vitesse et sa vitesse maximale.

1. **Dérivée** : $v(t) = 0{,}2 \times 10 \cos(10t) = 2\cos(10t)$ m/s.
2. **Maximum** : $\cos$ vaut au plus 1, donc $v_{max} = 2$ m/s.
3. **Instant** : atteinte quand $10t = 0$, soit au passage par la position centrale.

## Les pièges

- Écrire $(uv)' = u'v'$.
- Oublier le facteur $a$ dans la dérivée de $f(ax + b)$.
- Se tromper de signe : $(\cos)' = -\sin$.
