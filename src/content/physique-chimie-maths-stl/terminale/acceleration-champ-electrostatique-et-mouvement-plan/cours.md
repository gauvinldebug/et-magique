---
titre: "Comment prévoir la trajectoire d'un objet lancé ou d'une particule chargée ?"
court: "Mouvement plan et champ électrostatique"
description: "Physique-chimie et mathématiques, terminale STL : vecteur accélération et ses coordonnées ax = dvx/dt et ay = dvy/dt, calcul des vitesses et accélérations à partir des positions, lois de Newton en mouvement plan, chute libre avec vitesse initiale (lois horaires, trajectoire parabolique), force électrostatique F = qE, champ électrostatique uniforme entre deux armatures planes E = U/d, mouvement d'une particule chargée, électrophorèse et vitesse en régime permanent. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Dans un tir parabolique, la vitesse horizontale reste constante.** Le poids est vertical : il ne modifie que la composante verticale de la vitesse. Une balle lancée horizontalement et une balle lâchée de la même hauteur touchent le sol en même temps."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/acceleration-champ-electrostatique-et-mouvement-plan-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/acceleration-champ-electrostatique-et-mouvement-plan-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/acceleration-champ-electrostatique-et-mouvement-plan-exercices.pdf
suivant: chute-avec-frottement-visqueux-et-regime-permanent
---

## Ce que tu vas comprendre

Un ballon de basket lancé vers le panier, une goutte d'encre dans une imprimante, des fragments d'ADN qui migrent dans un gel : tous ces mouvements se décrivent avec les **lois de Newton** dans un **plan**. Ce chapitre définit le **vecteur accélération**, établit les lois horaires de la **chute libre avec vitesse initiale**, introduit la **force** et le **champ électrostatique**, puis l'applique à l'**électrophorèse**.

## L'idée : deux mouvements superposés

Regarde l'ombre d'un ballon lancé : au sol, à midi, l'ombre avance à vitesse constante. Sur un mur, l'ombre monte puis redescend comme une balle lancée verticalement. Le mouvement réel est la **superposition** de ces deux mouvements simples, horizontal et vertical, qu'on étudie séparément.

## Les mots du sujet

<div class="encadre">

- **Vecteur accélération** $\vec a$ : dérivée du vecteur vitesse, $a_x = \dfrac{dv_x}{dt}$ et $a_y = \dfrac{dv_y}{dt}$ (m/s²).
- **Chute libre** : seul le poids agit, $\vec a = \vec g$.
- **Force électrostatique** subie par une charge $q$ dans un champ $\vec E$ : $\vec F = q\,\vec E$.
- **Champ électrostatique** $\vec E$ (V/m) : entre deux armatures planes parallèles soumises à une tension $U$ et distantes de $d$, il est **uniforme** et vaut $E = \dfrac{U}{d}$, dirigé de l'armature + vers l'armature −.
- **Régime permanent** : régime où la vitesse ne varie plus.

</div>

## 1. Le vecteur accélération

À partir d'un enregistrement vidéo, on obtient les positions, puis avec un tableur les vitesses ($v_x \approx \Delta x / \Delta t$) et les accélérations ($a_x \approx \Delta v_x / \Delta t$). Inversement, connaissant l'accélération, on retrouve la vitesse puis la position par **primitives** (ou par la méthode d'Euler).

## 2. La chute libre avec vitesse initiale

Un objet est lancé depuis l'origine avec une vitesse $v_0$ faisant un angle $\alpha$ avec l'horizontale. Axe $x$ horizontal, axe $y$ vertical vers le haut. Seconde loi de Newton : $m\,\vec a = m\,\vec g$, donc $a_x = 0$ et $a_y = -g$.

Par primitives successives :

$$
v_x = v_0\cos\alpha \qquad v_y = -g\,t + v_0\sin\alpha
$$

$$
x(t) = v_0\cos\alpha \; t \qquad y(t) = -\frac{1}{2}g\,t^2 + v_0\sin\alpha \; t
$$

En éliminant $t$, on obtient une **parabole**. Le sommet est atteint quand $v_y = 0$.

## 3. Force et champ électrostatiques

Une particule de charge $q$ placée entre deux armatures subit $\vec F = q\,\vec E$ :

- si $q > 0$, la force a le **sens** du champ (vers l'armature −) ;
- si $q < 0$, elle est de sens **opposé** (vers l'armature +).

Pour un électron ou un ion, le poids est en général **négligeable** devant cette force. Une particule qui entre perpendiculairement au champ suit, comme en chute libre, une trajectoire **parabolique** : c'est le principe de la déviation dans les anciens écrans cathodiques et des imprimantes à jet d'encre.

## 4. L'électrophorèse

Dans un gel soumis à un champ électrique, des molécules chargées (protéines, fragments d'ADN) subissent la force électrique $F = |q|\,E$ et une **force de frottement** du gel, proportionnelle à leur vitesse, $f = k\,v$. Très vite, les deux forces se compensent : la vitesse devient constante, c'est le **régime permanent**.

$$
|q|\,E = k\,v_\ell \quad\Longrightarrow\quad v_\ell = \frac{|q|\,E}{k}
$$

Les molécules plus chargées ou plus petites (frottement plus faible) migrent plus vite : on les **sépare**. L'ADN, chargé négativement, migre vers la borne +.

## Exemple guidé

Un ballon est lancé depuis le sol avec $v_0 = 10$ m/s sous un angle de 45° ($g = 9{,}8$ m/s²).

1. **Composantes** : $v_{0x} = v_{0y} = 10 \cos 45° \approx 7{,}07$ m/s.
2. **Sommet** : $v_y = 0$ pour $t = \dfrac{7{,}07}{9{,}8} \approx 0{,}72$ s ; hauteur $y = -\dfrac{1}{2} \times 9{,}8 \times 0{,}72^2 + 7{,}07 \times 0{,}72 \approx 2{,}55$ m.
3. **Retour au sol** : $y = 0$ pour $t = 2 \times 0{,}72 = 1{,}44$ s.
4. **Portée** : $x = 7{,}07 \times 1{,}44 \approx 10{,}2$ m.

## Deuxième exemple guidé, commenté

Un électron, initialement presque immobile, est accéléré entre deux plaques parallèles distantes de 2,0 cm, soumises à une tension de 1 000 V. ($e = 1{,}6 \times 10^{-19}$ C, $m = 9{,}11 \times 10^{-31}$ kg.)

1. **Champ** : $E = \dfrac{U}{d} = \dfrac{1\,000}{0{,}020} = 5{,}0 \times 10^4$ V/m.
2. **Force** : $F = eE = 1{,}6 \times 10^{-19} \times 5{,}0 \times 10^4 = 8{,}0 \times 10^{-15}$ N.
3. **Accélération** : $a = \dfrac{F}{m} \approx 8{,}8 \times 10^{15}$ m/s². Elle est constante : le mouvement est rectiligne uniformément accéléré.
4. **Vitesse à la sortie** : avec $v^2 = 2ad$, $v = \sqrt{2 \times 8{,}8 \times 10^{15} \times 0{,}020} \approx 1{,}9 \times 10^7$ m/s.

*Commentaire* : l'accélération est environ $10^{15}$ fois plus grande que $g$. Le poids de l'électron est donc totalement négligeable devant la force électrique, et c'est ce qui justifie de ne garder que $\vec F = q\vec E$ dans le bilan. La vitesse obtenue vaut environ 6 % de celle de la lumière : on reste dans le domaine où la mécanique de Newton s'applique encore bien.

## Les pièges

- Faire agir le poids sur la composante horizontale.
- Oublier le signe de la charge pour le sens de la force.
- Confondre champ (en V/m) et tension (en V).
- Inclure le poids d'un électron alors qu'il est négligeable.
