---
titre: Mouvement dans un champ uniforme
court: Mouvement dans un champ uniforme
description: Chute libre avec vitesse initiale, équations horaires, trajectoire parabolique, particule chargée dans un champ électrique uniforme et accélérateur linéaire, expliqués avec deux ombres. Exercices corrigés. Terminale spécialité physique-chimie.
ordre: 10
publie: 2026-11-24T01:09:00
video:
  youtube: ""
piege: "**Au sommet de la trajectoire, la vitesse n'est pas nulle.** Seule sa composante verticale s'annule ; la composante horizontale, elle, n'a pas changé depuis le lancer."
pdf:
  cours: /pdf/physique/terminale/mouvement-dans-un-champ-uniforme-cours.pdf
  fiche: /pdf/physique/terminale/mouvement-dans-un-champ-uniforme-fiche.pdf
  exercices: /pdf/physique/terminale/mouvement-dans-un-champ-uniforme-exercices.pdf
suivant: planetes-et-satellites
---

## Le problème

Un basketteur tire en suspension. Le ballon décrit une courbe, monte, redescend, et rentre (ou pas) dans le panier. Peut-on prévoir sa trajectoire à partir de la vitesse de tir ? Et pourquoi un électron dans un vieil écran de télévision suit-il une courbe de la même forme ?

## L'idée : deux ombres

Imagine le ballon éclairé par deux lampes.

- Une lampe **au plafond** projette son ombre sur le sol. Cette ombre avance en ligne droite, à **vitesse constante** : rien ne la pousse ni ne la freine horizontalement.
- Une lampe **sur le côté** projette son ombre sur un mur. Cette ombre monte, ralentit, s'arrête un instant, puis redescend de plus en plus vite : exactement comme une balle lancée **verticalement**.

<mark>Un mouvement parabolique, c'est deux mouvements simples qui se déroulent en même temps</mark> : un mouvement uniforme dans la direction perpendiculaire au champ, un mouvement uniformément accéléré dans la direction du champ.

## La chute libre dans le champ de pesanteur

Un objet est en **chute libre** s'il n'est soumis qu'à son poids. Dans un repère avec $\vec{j}$ vertical vers le haut, on lance le projectile depuis l'origine avec une vitesse $\vec{v}_0$ qui fait un angle $\alpha$ avec l'horizontale.

<div class="encadre">

**Deuxième loi de Newton** : $m\vec{a} = m\vec{g}$, donc $\vec{a} = \vec{g}$, indépendante de la masse.

$$
\begin{cases} a_x = 0 \\ a_y = -g \end{cases} \quad
\begin{cases} v_x = v_0 \cos\alpha \\ v_y = -g\,t + v_0 \sin\alpha \end{cases} \quad
\begin{cases} x = v_0 \cos\alpha \cdot t \\ y = -\frac{1}{2} g\,t^2 + v_0 \sin\alpha \cdot t \end{cases}
$$

</div>

Les équations en $x$ décrivent l'ombre sur le sol, celles en $y$ l'ombre sur le mur.

**Équation de la trajectoire.** On élimine le temps : $t = \dfrac{x}{v_0\cos\alpha}$, d'où

$$
\cbleu{y} = -\frac{g}{2\,v_0^2 \cos^2\alpha}\,\corange{x}^2 + \tan\alpha \cdot \corange{x}
$$

C'est une **parabole**. Le sommet (la flèche) est atteint quand $v_y = 0$ ; le point de chute, quand $y$ redevient égal à sa valeur de départ.

<div class="labo" data-labo="projectile"></div>

## Une particule chargée dans un champ électrique uniforme

Entre deux plaques parallèles distantes de $d$ et soumises à une tension $U$, règne un **champ électrique uniforme**, perpendiculaire aux plaques, dirigé de la plaque + vers la plaque −, de valeur

$$
E = \frac{U}{d} \qquad (\mathrm{V \cdot m^{-1}})
$$

Une particule de charge $q$ y subit la force $\vec{F} = q\vec{E}$. Son poids est **négligeable** devant cette force (on le vérifie en comparant les ordres de grandeur). La deuxième loi donne

$$
\vec{a} = \frac{q\,\vec{E}}{m}
$$

C'est la même situation que la chute libre : une accélération constante. Si la particule entre perpendiculairement au champ, elle suit une parabole, comme le ballon. Si elle entre parallèlement au champ, elle est accélérée en ligne droite.

## L'accélérateur linéaire

Une particule chargée, accélérée par une tension $U$ entre deux plaques percées, gagne de l'énergie cinétique. Le travail de la force électrique vaut $W = q\,U$. Le théorème de l'énergie cinétique donne

$$
\frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 = q\,U_{AB}
$$

Partant du repos, un électron accéléré sous une tension de quelques milliers de volts atteint des dizaines de milliers de kilomètres par seconde. C'est le principe des accélérateurs linéaires utilisés en radiothérapie.

## Aspects énergétiques

En chute libre, la seule force est le poids, force conservative : l'énergie mécanique $E_m = \frac{1}{2}mv^2 + mgy$ se conserve. On retrouve ainsi une vitesse sans passer par les équations horaires.

## Document : une chronophotographie

<figure class="document">
<a href="/documents/physique/terminale/mouvement-dans-un-champ-uniforme-1.webp"><img src="/documents/physique/terminale/mouvement-dans-un-champ-uniforme-1.webp" width="960" height="618" alt="Chronophotographie d&#x27;une balle de basket qui rebondit : les positions successives de la balle dessinent deux arches de plus en plus basses sur fond noir" loading="lazy" decoding="async"></a>
<figcaption><strong>Une balle qui rebondit, photographiée à intervalles de temps réguliers.</strong> <span class="credit">Photographie : Michael Maggs, retouche Richard Bartz. <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="license noopener">CC BY-SA 3.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Bouncing_ball_strobe_edit.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : l'appareil photo a enregistré la balle plusieurs fois par seconde, à intervalles réguliers. Entre deux rebonds, les positions forment une **parabole**. En haut de l'arche, les images sont serrées : la balle va lentement. En bas, elles sont espacées : elle va vite. La deuxième arche est plus basse que la première.

**Ce qu'il faut comprendre** : entre deux rebonds, la balle est en chute libre dans le champ de pesanteur uniforme. Horizontalement, aucune force n'agit, donc l'écart horizontal entre deux images reste à peu près le même. Verticalement, le poids accélère la balle vers le bas. La combinaison des deux donne la parabole. À chaque rebond, la balle perd de l'énergie mécanique, transformée en chaleur et en son : elle remonte moins haut.

## Exemple guidé

Un ballon est lancé depuis 2,0 m de haut, à $v_0 = 10\ \mathrm{m/s}$, avec un angle de $45°$. On néglige l'air. Établis les équations horaires et la hauteur maximale.

1. **La deuxième loi de Newton** : seul le poids agit, donc $\vec{a} = \vec{g}$. Soit $a_x = 0$ et $a_y = -g$.
2. **On intègre une fois** : $v_x = v_0\cos\alpha \approx 7{,}07\ \mathrm{m/s}$ (constante) et $v_y = -gt + v_0\sin\alpha$.
3. **On intègre encore** : $x(t) = v_0\cos\alpha\,t$ et $y(t) = -\frac{1}{2}gt^2 + v_0\sin\alpha\,t + 2{,}0$.
4. **Le sommet** : $v_y = 0$ pour $t_S = \dfrac{v_0\sin\alpha}{g} \approx 0{,}72\ \mathrm{s}$. On y trouve $y_S = 2{,}0 + \dfrac{(v_0\sin\alpha)^2}{2g} \approx 2{,}0 + 2{,}55 = 4{,}55\ \mathrm{m}$.

En éliminant $t$ entre $x$ et $y$, on obtient l'équation de la trajectoire, une parabole.

## Retour au problème

<mark>Connaissant la vitesse et l'angle de tir, on calcule toute la trajectoire</mark>, et donc si le ballon passe dans le cercle. L'électron, dans un champ électrique uniforme, subit une force constante comme le ballon subit son poids : sa trajectoire est aussi une parabole.

## Les pièges

- Au sommet, $v_y = 0$ mais $v_x = v_0\cos\alpha$ : la vitesse **n'est pas nulle**.
- Le mouvement ne dépend **pas** de la masse en chute libre.
- Avec $\vec{j}$ vers le haut, $a_y = -g$ : le signe dépend de l'orientation de l'axe.
- Pour une particule chargée, le poids est en général négligeable devant $q\vec{E}$ : il faut le justifier.
