---
titre: "Comment décrire un mouvement avec des nombres ?"
court: "Position, vitesse et accélération"
description: "Physique-chimie et mathématiques, première STL : référentiel, trajectoire, coordonnées de la position, vitesse moyenne, vecteur vitesse et ses coordonnées vx = dx/dt et vy = dy/dt, accélération pour un mouvement rectiligne, mouvement rectiligne à accélération constante, loi horaire, construction des positions par la méthode d'Euler, influence du pas de temps, ordres de grandeur. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 11
publie: 2026-11-28T18:11:00
video:
  youtube: ""
piege: "**La vitesse moyenne n'est pas la vitesse à un instant.** Une voiture qui fait 100 km en 2 h a une vitesse moyenne de 50 km/h, mais elle a pu rouler à 130 km/h sur autoroute et s'arrêter aux feux. La vitesse instantanée est la limite de la vitesse moyenne sur un intervalle de plus en plus court : c'est une dérivée."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/mouvement-position-vitesse-et-acceleration-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/mouvement-position-vitesse-et-acceleration-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/mouvement-position-vitesse-et-acceleration-exercices.pdf
suivant: forces-et-lois-de-newton
---

## Ce que tu vas comprendre

Pour étudier la chute d'une goutte, la trajectoire d'un ballon ou le déplacement d'une cellule au microscope, il faut traduire le mouvement en nombres. Ce chapitre précise le **référentiel**, relie **position**, **vitesse** et **accélération** par la **dérivée**, et montre comment retrouver les positions à partir des vitesses par la **méthode d'Euler**.

## L'idée : le carnet de bord

Un navigateur note toutes les heures sa position sur la carte. Entre deux relevés, il en déduit sa vitesse. S'il connaît sa vitesse, il peut à l'inverse prévoir où il sera dans une heure : c'est la **navigation à l'estime**. Plus il fait ses calculs souvent, plus sa prévision est précise.

## Les mots du sujet

<div class="encadre">

- **Référentiel** : objet de référence par rapport auquel on étudie le mouvement, muni d'un repère et d'une horloge (le sol, le laboratoire : référentiel terrestre).
- **Point matériel** : modèle d'un objet réduit à un point, dont on étudie un seul point.
- **Trajectoire** : ensemble des positions successives.
- **Loi horaire** : expression de la position en fonction du temps, $x(t)$.
- **Vitesse** $\vec v$ (m/s) et **accélération** $a$ (m/s²).

</div>

## 1. Le référentiel compte

Un passager assis dans un train est **immobile** dans le référentiel du train et **en mouvement** dans le référentiel terrestre. On choisit toujours le référentiel avant de décrire un mouvement.

## 2. De la position à la vitesse

Dans un repère, la position est donnée par ses coordonnées $x(t)$ et $y(t)$.

**Vitesse moyenne** entre deux instants : $v_x \approx \dfrac{\Delta x}{\Delta t}$.

**Vitesse instantanée** : quand $\Delta t$ devient très petit, ce taux de variation tend vers le **nombre dérivé** :

$$
v_x = \frac{dx}{dt} \qquad v_y = \frac{dy}{dt}
$$

Le vecteur vitesse est **tangent à la trajectoire**, dans le sens du mouvement. Sa norme vaut $v = \sqrt{v_x^2 + v_y^2}$.

À partir d'une chronophotographie ou d'un pointage vidéo, on calcule les vitesses avec un tableur : $v_{x,i} \approx \dfrac{x_{i+1} - x_{i-1}}{t_{i+1} - t_{i-1}}$.

## 3. L'accélération

Pour un mouvement **rectiligne** selon l'axe $x$, l'accélération est la dérivée de la vitesse :

$$
a = \frac{dv}{dt}
$$

- $a = 0$ : mouvement **uniforme** (vitesse constante).
- $a$ constante et non nulle : mouvement **uniformément varié**, accéléré ou freiné.

## 4. Mouvement rectiligne à accélération constante

Si $a$ est constante, avec une vitesse initiale $v_0$ et une position initiale $x_0$ :

$$
v(t) = a\,t + v_0 \qquad x(t) = \frac{1}{2} a\,t^2 + v_0\,t + x_0
$$

On passe de $a$ à $v$, puis de $v$ à $x$, en cherchant des **primitives**.

Ordres de grandeur : marcheur 1,5 m/s ; voiture sur autoroute 36 m/s ; freinage d'urgence d'une voiture −8 m/s² ; chute libre 9,8 m/s².

## 5. La méthode d'Euler

Si on connaît la vitesse $v(t)$ mais pas la loi $x(t)$, on reconstruit les positions **pas à pas**, avec un petit intervalle $\Delta t$ :

$$
x(t + \Delta t) \approx x(t) + v(t) \times \Delta t
$$

On part de la position initiale et on répète. Plus le pas $\Delta t$ est **petit**, plus l'approximation est **précise**, mais plus il faut de calculs : c'est le rôle d'un tableur ou d'un programme.

## Exemple guidé

Un vélo démarre d'un feu ($x_0 = 0$, $v_0 = 0$) avec une accélération constante de 1,2 m/s² pendant 5,0 s.

1. **Vitesse finale** : $v = 1{,}2 \times 5{,}0 = 6{,}0$ m/s, soit 21,6 km/h.
2. **Distance** : $x = \dfrac{1}{2} \times 1{,}2 \times 5{,}0^2 = 15$ m.
3. **Par Euler** avec $\Delta t = 1$ s, en utilisant la vitesse au début de chaque pas : $x(1) = 0$, $x(2) = 1{,}2$, $x(3) = 3{,}6$, $x(4) = 7{,}2$, $x(5) = 12$ m.
4. **Comparaison** : Euler donne 12 m au lieu de 15 m ; avec $\Delta t = 0{,}1$ s, on trouverait environ 14,7 m. Plus le pas est petit, plus on se rapproche de la valeur exacte.

## Deuxième exemple guidé, commenté

Une voiture roule à 20 m/s (72 km/h) et freine avec une accélération constante de $-5{,}0$ m/s².

1. **Durée du freinage** : $v(t) = 20 - 5{,}0\,t$ s'annule pour $t = 4{,}0$ s.
2. **Distance** : $x(t) = 20t - 2{,}5\,t^2$, donc $x(4{,}0) = 80 - 40 = 40$ m.
3. **Vérification** : sur une figure vitesse-temps, la distance est l'aire du triangle de base 4,0 s et de hauteur 20 m/s : $\dfrac{4{,}0 \times 20}{2} = 40$ m.

*Commentaire* : le signe de l'accélération dit tout. Opposé à celui de la vitesse, il indique un freinage. La vérification par l'aire sous la courbe de vitesse est une bonne habitude : elle ne demande aucune formule et attrape les erreurs de signe.

*Ce que ça change sur la route* : à cela s'ajoute la distance parcourue pendant le temps de réaction (environ 1 s, donc 20 m de plus). À 72 km/h, il faut environ 60 m pour s'arrêter. À vitesse doublée, la distance de freinage est multipliée par quatre.

## Les pièges

- Oublier de préciser le référentiel.
- Confondre vitesse moyenne et vitesse instantanée.
- Oublier le facteur $\dfrac{1}{2}$ dans $x(t)$.
- Prendre un pas trop grand dans la méthode d'Euler.
