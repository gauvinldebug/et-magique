---
titre: Primitives, intégrales et calculs d'aires
court: Intégrales et aires
description: Primitives usuelles, intégrale d'une fonction et aire sous la courbe, relation de Chasles, linéarité, valeur moyenne et aire entre deux courbes, expliquées avec le compteur kilométrique d'une voiture, avec des exercices corrigés pas à pas. Terminale maths complémentaires.
ordre: 4
publie: 2026-11-23T02:13:00
video:
  youtube: ""
piege: >-
  **Une intégrale n'est une aire que si la fonction est positive.** Si la courbe passe sous l'axe, l'intégrale compte cette partie en **négatif**. Pour une aire entre deux courbes, on intègre toujours « celle du dessus moins celle du dessous ».
pdf:
  cours: /pdf/maths/maths-complementaires/integrales-et-aires-cours.pdf
  fiche: /pdf/maths/maths-complementaires/integrales-et-aires-fiche.pdf
  exercices: /pdf/maths/maths-complementaires/integrales-et-aires-exercices.pdf
suivant: lois-de-probabilite
---

## Le problème

Une voiture roule à 20 m/s et freine. Sa vitesse est $v(t) = 20 - 4t$ (en m/s), où $t \in [0\,;5]$ est en secondes. Quelle distance parcourt-elle avant de s'arrêter ?

## L'idée : le compteur kilométrique

Sur le tableau de bord, il y a deux cadrans. Le **compteur de vitesse** dit à quelle allure tu roules, à chaque instant. Le **compteur kilométrique** accumule tout ce que tu as parcouru.

Passer de la vitesse à la distance, c'est **accumuler** : additionner « vitesse × petit temps » sur tout le trajet. Sur le graphique de la vitesse, ce cumul, c'est l'**aire sous la courbe**. C'est exactement une **intégrale**.

## Primitives

<div class="encadre">

$F$ est une **primitive** de $f$ si $F' = f$. Deux primitives diffèrent d'une constante.

| $f(x)$ | une primitive $F(x)$ |
|---|---|
| $k$ | $kx$ |
| $x^n$ | $\frac{x^{n+1}}{n + 1}$ |
| $\frac{1}{x}$ ($x > 0$) | $\ln x$ |
| $e^{ax}$ | $\frac{1}{a}e^{ax}$ |

</div>

## Intégrale

<div class="encadre">

Si $f$ est continue sur $[a\,;b]$ et $F$ en est une primitive :

$$
\corange{\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a)}.
$$

- Si $f \ge 0$, c'est l'**aire** (en unités d'aire) entre la courbe, l'axe des abscisses et les droites $x = a$, $x = b$.
- **Linéarité** : $\int_a^b (f + g) = \int_a^b f + \int_a^b g$ et $\int_a^b kf = k\int_a^b f$.
- **Chasles** : $\int_a^b f + \int_b^c f = \int_a^c f$.

</div>

**Valeur moyenne** de $f$ sur $[a\,;b]$ : $\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,\mathrm{d}x$.

**Aire entre deux courbes** : si $f \ge g$ sur $[a\,;b]$, l'aire vaut $\int_a^b (f - g)$.

<div class="labo" data-labo="rectangles"></div>


## Trouver une primitive

On utilise le tableau à l'envers, terme par terme, grâce à la linéarité :

- une primitive de $3x^2 - 4x + 5$ est $x^3 - 2x^2 + 5x$ ;
- une primitive de $e^{-0{,}5x}$ est $\frac{1}{-0{,}5}e^{-0{,}5x} = -2e^{-0{,}5x}$ ;
- une primitive de $\frac{2}{x}$ sur $]0\,;+\infty[$ est $2\ln x$.

On **vérifie** toujours en dérivant : on doit retrouver la fonction de départ.

Si l'on impose une condition, comme $F(0) = 3$, on choisit la constante : $F(x) = x^3 - 2x^2 + 5x + C$ avec $F(0) = C = 3$.

## Exemple guidé

Calcule l'aire du domaine compris entre les courbes de $f(x) = 4 - x^2$ et $g(x) = x + 2$, entre leurs points d'intersection.

1. **Intersections** : $4 - x^2 = x + 2$, soit $x^2 + x - 2 = 0$, donc $x = -2$ ou $x = 1$.
2. **Position** : en $x = 0$, $f(0) = 4 > g(0) = 2$, donc $f \ge g$ sur $[-2\,;1]$.
3. **Différence** : $f(x) - g(x) = -x^2 - x + 2$, de primitive $H(x) = -\frac{x^3}{3} - \frac{x^2}{2} + 2x$.
4. **Calcul** : $H(1) = -\frac{1}{3} - \frac{1}{2} + 2 = \frac{7}{6}$ et $H(-2) = \frac{8}{3} - 2 - 4 = -\frac{10}{3}$.
5. **Conclusion** : <mark>l'aire vaut $\frac{7}{6} + \frac{10}{3} = \frac{27}{6} = 4{,}5$ unités d'aire</mark>.

## Retour au problème

La vitesse s'annule en $t = 5$. Une primitive de $v$ est $D(t) = 20t - 2t^2$, donc

$$
\int_0^5 (20 - 4t)\,\mathrm{d}t = D(5) - D(0) = 100 - 50 = 50.
$$

<mark>La voiture parcourt 50 mètres avant de s'arrêter</mark>. C'est l'aire du triangle sous la droite : $\frac{5 \times 20}{2} = 50$.

La suite : les [lois de probabilité](/maths/maths-complementaires/lois-de-probabilite/cours/). Pour aller plus loin : l'[intégration de spécialité](/maths/terminale/integration/cours/).

## Les pièges

- **Oublier que l'intégrale d'une fonction négative est négative** : une aire, elle, est toujours positive.
- **Calculer $F(a) - F(b)$** au lieu de $F(b) - F(a)$.
- **Se tromper de primitive de $e^{ax}$** : on divise par $a$, on ne multiplie pas.
- **Oublier de vérifier** une primitive en la dérivant.
- **Confondre valeur moyenne et moyenne des bornes** : on divise l'intégrale par la longueur $b - a$.
