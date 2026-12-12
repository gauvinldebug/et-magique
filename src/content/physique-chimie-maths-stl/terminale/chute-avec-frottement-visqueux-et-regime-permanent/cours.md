---
titre: "Comment une bille atteint-elle sa vitesse limite dans un liquide ?"
court: "Frottement visqueux et régime permanent"
description: "Physique-chimie et mathématiques, terminale STL : chute verticale avec frottement proportionnel à la vitesse (f = kv), bilan des forces (poids, poussée d'Archimède, frottement), équation différentielle dv/dt = −(k/m)v + g', solution exponentielle, vitesse en régime permanent, temps caractéristique τ = m/k, lecture de τ sur la courbe (tangente à l'origine, 63 %), régime transitoire, mesure expérimentale de la vitesse limite. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Le temps caractéristique n'est pas la durée nécessaire pour atteindre la vitesse limite.** Au bout de τ, la vitesse vaut environ 63 % de la vitesse limite ; il faut environ 5τ pour l'atteindre à 1 % près. τ mesure la rapidité de la mise en régime, pas sa fin."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/chute-avec-frottement-visqueux-et-regime-permanent-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/chute-avec-frottement-visqueux-et-regime-permanent-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/chute-avec-frottement-visqueux-et-regime-permanent-exercices.pdf
suivant: chaines-energetiques-conservation-et-rendement
---

## Ce que tu vas comprendre

En première, tu as vu qu'une bille qui tombe dans un liquide visqueux finit par atteindre une **vitesse limite**. En terminale, on modélise complètement ce mouvement : on écrit l'**équation différentielle** que vérifie la vitesse, on la résout, on définit le **temps caractéristique** et on apprend à exploiter une courbe expérimentale. Le même modèle décrit la charge d'un condensateur ou la montée en température d'un objet.

## L'idée : rejoindre un tapis roulant

Tu sautes sur un tapis roulant à l'arrêt, puis le tapis démarre et t'entraîne. Au début ta vitesse augmente vite, puis de moins en moins, jusqu'à égaler celle du tapis. L'écart avec la vitesse finale diminue toujours de la même fraction par unité de temps : c'est une évolution **exponentielle** vers un **régime permanent**.

## Les mots du sujet

<div class="encadre">

- **Frottement visqueux** : force opposée à la vitesse et proportionnelle à elle, $\vec f = -k\,\vec v$ (valable aux faibles vitesses).
- **Régime transitoire** : phase où la vitesse varie. **Régime permanent** : la vitesse est constante, égale à $v_\ell$.
- **Temps caractéristique** $\tau$ : durée qui fixe la rapidité de la mise en régime permanent.

</div>

## 1. L'équation différentielle

On étudie une bille de masse $m$, lâchée sans vitesse dans un liquide, avec un axe vertical orienté vers le bas. Forces : poids $m g$ (vers le bas), poussée d'Archimède $\Pi$ (vers le haut, constante), frottement $k v$ (vers le haut). Seconde loi de Newton :

$$
m\,\frac{dv}{dt} = m g - \Pi - k\,v
$$

soit, en divisant par $m$ :

$$
\frac{dv}{dt} = -\frac{k}{m}\,v + \frac{m g - \Pi}{m}
$$

C'est une équation du type $y' = a\,y + b$ avec $a = -\dfrac{k}{m}$.

## 2. Régime permanent

Quand la vitesse ne varie plus, $\dfrac{dv}{dt} = 0$ :

$$
v_\ell = \frac{m g - \Pi}{k}
$$

La somme des forces est nulle : c'est le principe d'inertie.

## 3. Solution et temps caractéristique

En posant $\tau = \dfrac{m}{k}$, l'équation devient $\dfrac{dv}{dt} = -\dfrac{v}{\tau} + \dfrac{v_\ell}{\tau}$. Avec $v(0) = 0$, sa solution est :

$$
v(t) = v_\ell\left(1 - e^{-t/\tau}\right)
$$

- À $t = \tau$ : $v = v_\ell(1 - e^{-1}) \approx 0{,}63\,v_\ell$.
- À $t = 5\tau$ : $v \approx 0{,}99\,v_\ell$ : le régime permanent est pratiquement atteint.
- La **tangente à l'origine** a pour pente $\dfrac{v_\ell}{\tau}$ (l'accélération initiale) ; elle coupe l'asymptote $v = v_\ell$ à l'instant $t = \tau$.

Plus la bille est lourde ou le frottement faible, plus $\tau$ est grand : la mise en régime est lente.

## 4. Exploiter une expérience

On filme la chute, on pointe les positions, on calcule les vitesses avec un tableur et on trace $v(t)$.

1. Lire $v_\ell$ sur le palier.
2. Lire $\tau$ : instant où $v = 0{,}63\,v_\ell$, ou intersection de la tangente à l'origine avec le palier.
3. Comparer à la modélisation : la courbe $v_\ell(1 - e^{-t/\tau})$ doit se superposer aux points.

La **vitesse limite** se mesure facilement : on chronomètre le passage entre deux repères placés assez bas, une fois le régime permanent établi.

## Exemple guidé

Une bille de masse $m = 4{,}0$ g tombe dans une huile. Le frottement a pour coefficient $k = 0{,}080$ kg/s et $mg - \Pi = 3{,}2 \times 10^{-2}$ N.

1. **Vitesse limite** : $v_\ell = \dfrac{3{,}2 \times 10^{-2}}{0{,}080} = 0{,}40$ m/s.
2. **Temps caractéristique** : $\tau = \dfrac{4{,}0 \times 10^{-3}}{0{,}080} = 0{,}050$ s.
3. **Vitesse à 0,10 s** ($2\tau$) : $0{,}40 \times (1 - e^{-2}) \approx 0{,}35$ m/s.
4. **Régime permanent** atteint vers $5\tau = 0{,}25$ s : la mise en régime est très rapide.

## Deuxième exemple guidé, commenté

On modélise la chute d'un parachutiste de 80 kg (équipement compris) par un frottement $f = kv$, en négligeant la poussée d'Archimède de l'air.

1. **Sans parachute** ($k = 16$ kg/s) : vitesse limite $v_\ell = \dfrac{mg}{k} = \dfrac{80 \times 9{,}8}{16} = 49$ m/s, environ 176 km/h. Temps caractéristique $\tau = \dfrac{m}{k} = 5$ s : la vitesse limite est pratiquement atteinte au bout de 25 s.
2. **Parachute ouvert** ($k = 160$ kg/s) : $v_\ell = 4{,}9$ m/s, environ 18 km/h, et $\tau = 0{,}5$ s.

*Commentaire* : multiplier le coefficient de frottement par 10 divise la vitesse limite par 10 **et** raccourcit la mise en régime. Avec le parachute, la nouvelle vitesse limite est atteinte en quelques secondes, ce qui permet un atterrissage comparable à un saut de 1 m de haut.

*Limite du modèle* : dans l'air et à grande vitesse, le frottement est plutôt proportionnel à $v^2$. Le modèle linéaire donne les bons ordres de grandeur, mais pas la forme exacte de la courbe. Dans un liquide visqueux avec une petite bille, comme dans l'exemple précédent, il est en revanche très fidèle.

## Les pièges

- Oublier la poussée d'Archimède dans le bilan.
- Croire que la vitesse limite est atteinte à $t = \tau$.
- Écrire $\tau = \dfrac{k}{m}$ au lieu de $\dfrac{m}{k}$.
- Appliquer $f = kv$ à des vitesses élevées, où le frottement varie plutôt comme $v^2$.
