---
titre: Mouvement et deuxième loi de Newton
court: Mouvement et lois de Newton
description: Vecteurs position, vitesse et accélération, mouvements rectilignes et circulaires, repère de Frenet et deuxième loi de Newton, expliqués avec le passager d'une voiture. Exercices corrigés. Terminale spécialité physique-chimie.
ordre: 9
publie: 2026-11-24T01:08:00
video:
  youtube: ""
piege: "**Un mouvement circulaire à vitesse constante est accéléré.** La valeur de la vitesse ne change pas, mais sa direction change à chaque instant : l'accélération vaut $\\frac{v^2}{R}$ et pointe vers le centre."
pdf:
  cours: /pdf/physique/terminale/mouvement-et-newton-cours.pdf
  fiche: /pdf/physique/terminale/mouvement-et-newton-fiche.pdf
  exercices: /pdf/physique/terminale/mouvement-et-newton-exercices.pdf
suivant: mouvement-dans-un-champ-uniforme
---

## Le problème

En Première, on a relié la **variation** du vecteur vitesse aux forces ([Variation de la vitesse et forces](/physique/premiere/mouvement-et-forces/cours/)). En Terminale, on va plus loin : on veut prévoir la trajectoire et la vitesse d'un objet à **chaque instant**. Pour cela, il faut un outil mathématique, la dérivée, et une loi physique, la deuxième loi de Newton.

## L'idée : le passager de la voiture

Assis à l'avant d'une voiture, les yeux fermés, tu sens trois choses :

- la voiture **accélère** : tu es plaqué contre le siège ;
- elle **freine** : tu pars vers l'avant ;
- elle **tourne**, même sans changer de vitesse au compteur : tu es poussé sur le côté.

Dans les trois cas, le vecteur vitesse de la voiture change, en valeur ou en direction. C'est exactement ce que mesure l'**accélération**. Quand la voiture roule tout droit à vitesse constante, tu ne sens rien : l'accélération est nulle.

## Position, vitesse, accélération

Dans un repère $(O ; \vec{i}, \vec{j}, \vec{k})$ lié au référentiel d'étude, le point $M$ a pour vecteur position $\overrightarrow{OM}(\corange{t})$.

<div class="encadre">

$$
\cbleu{\vec{v}}(\corange{t}) = \frac{\mathrm{d}\overrightarrow{OM}}{\mathrm{d}t} \qquad\qquad \cbleu{\vec{a}}(\corange{t}) = \frac{\mathrm{d}\vec{v}}{\mathrm{d}t}
$$

En coordonnées : $v_x = \dfrac{\mathrm{d}x}{\mathrm{d}t}$, $a_x = \dfrac{\mathrm{d}v_x}{\mathrm{d}t}$, et de même selon $y$ et $z$. Unités : $\mathrm{m \cdot s^{-1}}$ et $\mathrm{m \cdot s^{-2}}$.

</div>

Le vecteur vitesse est **tangent** à la trajectoire. Dans le sens inverse, quand on connaît l'accélération, on retrouve la vitesse puis la position par **primitives**, en utilisant les conditions initiales.

## Les mouvements à connaître

| Mouvement | Accélération | Équations (selon $x$) |
|---|---|---|
| rectiligne uniforme | $\vec{a} = \vec{0}$ | $x(t) = v_0\,t + x_0$ |
| rectiligne uniformément varié | $\vec{a}$ constant, colinéaire à $\vec{v}$ | $v(t) = a\,t + v_0$, $\ x(t) = \frac{1}{2}a\,t^2 + v_0\,t + x_0$ |
| circulaire uniforme | $a = \dfrac{v^2}{R}$, vers le centre | $v$ constante, $R$ rayon |

## Le repère de Frenet

Pour un mouvement circulaire, on utilise un repère qui suit le point : $\vec{u}_T$ tangent à la trajectoire (dans le sens du mouvement), $\vec{u}_N$ dirigé vers le centre.

<div class="encadre">

Pour un mouvement circulaire de rayon $R$ :

$$
\vec{a} = \frac{\mathrm{d}v}{\mathrm{d}t}\,\vec{u}_T + \frac{v^2}{R}\,\vec{u}_N
$$

</div>

- La composante **tangentielle** $\frac{\mathrm{d}v}{\mathrm{d}t}$ dit si la voiture accélère ou freine.
- La composante **normale** $\frac{v^2}{R}$ dit qu'elle tourne. Elle n'est jamais nulle sur un cercle.

Si le mouvement est circulaire **uniforme**, $\frac{\mathrm{d}v}{\mathrm{d}t} = 0$ et l'accélération est **centripète**, de valeur $\frac{v^2}{R}$.

## Les lois de Newton

On étudie le mouvement du **centre de masse** du système, dans un référentiel **galiléen** (le référentiel terrestre l'est, approximativement, pour des expériences courtes).

<div class="encadre">

**Première loi (principe d'inertie).** Si $\sum \vec{F}_{\text{ext}} = \vec{0}$, le centre de masse est immobile ou en mouvement rectiligne uniforme, et réciproquement.

**Deuxième loi.** Pour un système de masse $m$ constante :

$$
\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G
$$

**Troisième loi.** Si A exerce une force sur B, B exerce sur A une force opposée : $\vec{F}_{A/B} = -\vec{F}_{B/A}$.

</div>

La deuxième loi est le pont entre les causes (les forces) et le mouvement (l'accélération). Démarche type :

1. définir le système et le référentiel galiléen ;
2. faire le bilan des forces ;
3. écrire $\sum \vec{F} = m\vec{a}$ et projeter sur les axes ;
4. intégrer deux fois avec les conditions initiales.

## Dans la vraie vie : pourquoi la ceinture et l'airbag sauvent

Une voiture roule à 50 km/h, soit environ $13{,}9$ m/s, et percute un mur. Le passager, de masse 70 kg, doit passer de $13{,}9$ m/s à 0. La deuxième loi de Newton dit que la force qu'il subit vaut $F = m\,a$, avec une accélération moyenne $a = \dfrac{\Delta v}{\Delta t}$. Tout dépend donc de la **durée** de l'arrêt.

1. **Sans ceinture**, sa tête heurte le tableau de bord et s'arrête en environ $0{,}01$ s : $F = 70 \times \dfrac{13{,}9}{0{,}01} \approx 97\,000$ N, l'équivalent du poids de près de 10 tonnes.
2. **Avec ceinture et airbag**, qui s'étirent et s'écrasent, l'arrêt dure environ $0{,}1$ s : $F = 70 \times \dfrac{13{,}9}{0{,}1} \approx 9\,700$ N, dix fois moins.

La variation de vitesse est la même dans les deux cas : on ne peut pas l'éviter. Ce qu'on peut changer, c'est le temps sur lequel elle se fait. C'est aussi pour cela que les voitures modernes ont un avant qui se déforme, que les tapis de gymnastique sont épais et qu'on plie les jambes en atterrissant d'un saut.

## Exemple guidé

Un mobile de 0,50 kg se déplace en ligne droite selon $x(t) = 2t^2 + 3t$ (en mètres). Calcule sa vitesse, son accélération et la force totale. Puis une voiture prend un virage de rayon 50 m à 20 m/s constants : que vaut son accélération ?

1. **La vitesse** est la dérivée de la position : $v(t) = 4t + 3$. À $t = 2\ \mathrm{s}$, $v = 11\ \mathrm{m/s}$.
2. **L'accélération** est la dérivée de la vitesse : $a = 4\ \mathrm{m/s^2}$, constante. Le mouvement est rectiligne uniformément accéléré.
3. **La deuxième loi de Newton** : $\sum F = ma = 0{,}50 \times 4 = 2{,}0\ \mathrm{N}$.
4. **Dans le virage** : la vitesse est constante en valeur, mais elle change de direction. Dans le repère de Frenet, $a_t = 0$ et $a_n = \dfrac{v^2}{R} = \dfrac{20^2}{50} = 8{,}0\ \mathrm{m/s^2}$, vers le centre du virage.

Une vitesse constante en valeur ne veut pas dire une accélération nulle : dans un virage, c'est la direction qui change.

## Retour au problème

<mark>La dérivée donne la vitesse et l'accélération à chaque instant</mark>, et la deuxième loi de Newton relie cette accélération aux forces. Dans l'autre sens, connaissant les forces, on remonte à l'accélération, puis à la vitesse et à la position.

## Document : les Principia de Newton

<figure class="document">
<a href="/documents/physique/terminale/mouvement-et-newton-1.webp"><img src="/documents/physique/terminale/mouvement-et-newton-1.webp" width="722" height="1000" alt="Page de titre d&#x27;un livre ancien en latin : Philosophiae Naturalis Principia Mathematica, Autore Is. Newton, Londini, 1687." loading="lazy" decoding="async"></a>
<figcaption><strong>La page de titre des Philosophiae Naturalis Principia Mathematica d'Isaac Newton, Londres, 1687.</strong> <span class="credit">Isaac Newton, Londres. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Newton%27s_Principia_title_page.png" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document.** Le titre signifie « Principes mathématiques de la philosophie naturelle ». À l'époque, la « philosophie naturelle » désigne ce que nous appelons la physique. Le livre est écrit en latin, la langue des savants dans toute l'Europe.

**Ce qu'il faut comprendre.** Dans ce livre, Newton énonce les **trois lois du mouvement** que tu étudies dans ce chapitre (principe d'inertie, deuxième loi $\sum \vec F = m\vec a$, actions réciproques) et la loi de la **gravitation universelle**. Pour la première fois, les mêmes lois expliquent la chute d'une pomme et le mouvement des planètes. Ces lois restent valables tant que les vitesses sont faibles devant celle de la lumière.

## Les pièges

- Accélération nulle ne veut pas dire vitesse nulle : un objet peut aller vite à vitesse constante, en ligne droite.
- Un virage à vitesse constante est **accéléré**.
- La deuxième loi s'applique dans un référentiel **galiléen**, au **centre de masse**.
- Les deux forces de la troisième loi s'appliquent sur **deux systèmes différents** : elles ne se compensent pas.
