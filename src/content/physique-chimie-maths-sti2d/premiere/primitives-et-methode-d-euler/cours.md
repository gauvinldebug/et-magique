---
titre: "Comment retrouver une grandeur quand on connaît sa vitesse de variation ?"
court: "Primitives et méthode d'Euler"
description: "Physique-chimie et mathématiques première STI2D, mathématiques : définition d'une primitive, primitives qui diffèrent d'une constante, primitives d'un polynôme, primitives de A cos(ωt + φ) et A sin(ωt + φ), condition initiale, problème y' = f(t) avec y(t₀) = y₀, méthode d'Euler, construction point par point, algorithme en Python. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 19
publie: 2026-11-28T18:19:00
video:
  youtube: ""
piege: "**Une fonction n'a pas une primitive mais une infinité.** Deux primitives diffèrent d'une constante. Pour trouver la bonne, il faut une condition initiale, comme la position au départ. Oublier la constante, c'est supposer sans le dire que tout part de zéro."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/primitives-et-methode-d-euler-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/primitives-et-methode-d-euler-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/primitives-et-methode-d-euler-exercices.pdf
---

## Ce que tu vas comprendre

Dériver, c'est passer de la position à la vitesse. Mais souvent on connaît la vitesse (un compteur, un capteur) et on veut retrouver la **position**, ou on connaît une puissance et on veut l'**énergie**. C'est l'opération inverse : chercher une **primitive**. Ce chapitre apprend à calculer des primitives, à fixer la constante avec une **condition initiale**, et à construire une solution approchée par la **méthode d'Euler** quand on ne sait pas calculer.

## L'idée : refaire le trajet avec le compteur

Imagine qu'on t'a filmé le compteur de vitesse d'une voiture, mais pas la route. À chaque seconde, tu lis la vitesse et tu ajoutes la distance parcourue pendant cette seconde. Tu reconstruis ainsi le trajet. Il te faut quand même savoir d'où la voiture est partie : c'est la condition initiale.

## Les mots du sujet

<div class="encadre">

- **Primitive** de $f$ sur un intervalle $I$ : fonction $F$ dérivable sur $I$ telle que $F' = f$.
- **Condition initiale** : valeur imposée $y(t_0) = y_0$.
- **Problème de Cauchy** : trouver $y$ telle que $y' = f(t)$ et $y(t_0) = y_0$.
- **Méthode d'Euler** : construction approchée de la solution, par petits pas.

</div>

## 1. Toutes les primitives

Si $F$ est une primitive de $f$, alors $F + C$ en est une aussi pour toute constante $C$, puisque la dérivée d'une constante est nulle. Réciproquement (admis), **deux primitives de $f$ sur un intervalle diffèrent d'une constante**.

Interprétation : deux fonctions de même dérivée ont des courbes « parallèles », l'une obtenue à partir de l'autre par une translation verticale. Physiquement, deux voitures roulant à la même vitesse à chaque instant gardent le même écart.

## 2. Primitives usuelles

On lit à l'envers le tableau des dérivées :

| $f(t)$ | une primitive $F(t)$ |
|---|---|
| $k$ | $kt$ |
| $t^n$ ($n \geq 0$) | $\dfrac{t^{n+1}}{n+1}$ |
| $A\cos(\omega t + \varphi)$ | $\dfrac{A}{\omega}\sin(\omega t + \varphi)$ |
| $A\sin(\omega t + \varphi)$ | $-\dfrac{A}{\omega}\cos(\omega t + \varphi)$ |

Pour un **polynôme**, on prend une primitive de chaque terme : une primitive de $3t^2 - 4t + 5$ est $t^3 - 2t^2 + 5t$.

**Vérification** : on dérive le résultat, on doit retrouver $f$.

## 3. Fixer la constante

Un mobile a pour vitesse $v(t) = 2t + 3$ (m/s) et part de la position $x(0) = 10$ m. Les primitives de $v$ sont $x(t) = t^2 + 3t + C$. Avec $x(0) = 10$ : $C = 10$. Donc $x(t) = t^2 + 3t + 10$.

## 4. La méthode d'Euler

Quand on ne connaît pas de primitive explicite (par exemple pour $f(t) = \dfrac{1}{t}$ ou $\dfrac{1}{1 + t^2}$ à ce stade), on construit une approximation. L'idée est l'approximation affine : sur un petit pas $h$,

$$
y(t + h) \approx y(t) + h \times y'(t) = y(t) + h \times f(t)
$$

On part de $(t_0 ; y_0)$ et on répète :

$$
t_{k+1} = t_k + h \qquad y_{k+1} = y_k + h \times f(t_k)
$$

Plus le pas $h$ est petit, meilleure est l'approximation, mais plus il faut de calculs.

**En Python** :

```python
def euler(f, t0, y0, h, n):
    t, y = t0, y0
    points = [(t, y)]
    for k in range(n):
        y = y + h * f(t)
        t = t + h
        points.append((t, y))
    return points

print(euler(lambda t: 1 / t, 1, 0, 0.1, 10))
```

Avec $y' = \dfrac{1}{t}$ et $y(1) = 0$, on obtient une approximation de la fonction logarithme népérien, étudiée en terminale.

## Exemple guidé

Méthode d'Euler pour $y' = \dfrac{1}{1 + t^2}$, $y(0) = 0$, avec un pas $h = 0{,}5$, jusqu'à $t = 1$.

1. **Départ** : $t_0 = 0$, $y_0 = 0$, $f(0) = 1$.
2. **Pas 1** : $y_1 = 0 + 0{,}5 \times 1 = 0{,}5$ ; $t_1 = 0{,}5$ ; $f(0{,}5) = \dfrac{1}{1{,}25} = 0{,}8$.
3. **Pas 2** : $y_2 = 0{,}5 + 0{,}5 \times 0{,}8 = 0{,}9$ ; $t_2 = 1$.
4. **Comparaison** : la valeur exacte est $\dfrac{\pi}{4} \approx 0{,}785$ ; avec un pas plus fin, on s'en rapproche.

## Deuxième exemple guidé, commenté

Une balle est lancée verticalement vers le haut depuis 1,5 m, à 5 m/s. Son accélération vaut $a(t) = -9{,}8$ m/s² (axe vers le haut). Quelle hauteur maximale atteint-elle ?

1. **Vitesse** : $v$ est une primitive de $a$ : $v(t) = -9{,}8t + C_1$. Avec $v(0) = 5$, on obtient $C_1 = 5$, donc $v(t) = -9{,}8t + 5$.
2. **Position** : $z$ est une primitive de $v$ : $z(t) = -4{,}9t^2 + 5t + C_2$. Avec $z(0) = 1{,}5$, $C_2 = 1{,}5$.
3. **Sommet** : la balle monte tant que $v > 0$ et s'arrête de monter quand $v = 0$, soit $t = \dfrac{5}{9{,}8} \approx 0{,}51$ s.
4. **Hauteur** : $z(0{,}51) \approx -4{,}9 \times 0{,}26 + 5 \times 0{,}51 + 1{,}5 \approx 2{,}78$ m.

*Commentaire* : il y a **deux** constantes, une par primitive, et chacune est fixée par une condition initiale différente (la vitesse de départ, puis la hauteur de départ). Les oublier revient à faire partir toutes les balles du sol et à l'arrêt.

## Pourquoi Euler fonctionne, et quand il se trompe

La méthode d'Euler remplace, sur chaque petit pas, la courbe par sa tangente. Tant que la courbe est presque droite à l'échelle du pas, l'erreur est faible. Mais elle **s'accumule** : chaque point est calculé à partir du précédent, déjà légèrement faux.

Dans l'exemple guidé avec $h = 0{,}5$, on obtient 0,9 au lieu de 0,785 : l'écart est de 0,115. En prenant $h = 0{,}1$ (dix pas au lieu de deux), on trouve environ 0,81, et l'écart tombe vers 0,025. Diviser le pas par 5 a divisé l'erreur par environ 5 : pour Euler, l'erreur est à peu près **proportionnelle au pas**. C'est pourquoi on le programme en Python, qui fait sans peine des milliers de pas.

## Les pièges

- Oublier la constante d'intégration.
- Confondre primitive et dérivée de $\cos$ et $\sin$ (attention aux signes et au facteur $\dfrac{1}{\omega}$).
- Dans Euler, utiliser $f(t_{k+1})$ au lieu de $f(t_k)$.
