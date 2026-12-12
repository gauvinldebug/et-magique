---
titre: "Comment calculer avec des nombres qui ont une partie imaginaire ?"
court: "Nombres complexes"
description: "Physique-chimie et mathématiques première STI2D, mathématiques : nombre i tel que i² = −1, forme algébrique, partie réelle et partie imaginaire, représentation dans le plan, affixe d'un point et d'un vecteur, somme, produit, quotient, conjugué, module, argument, forme trigonométrique, passage d'une forme à l'autre. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 17
publie: 2026-11-28T18:17:00
video:
  youtube: ""
piege: "**Pour diviser deux nombres complexes, on multiplie en haut et en bas par le conjugué du dénominateur.** On ne divise jamais séparément les parties réelles et imaginaires. Le conjugué fait disparaître i du dénominateur, car z × z̄ = a² + b², un réel positif."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/nombres-complexes-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/nombres-complexes-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/nombres-complexes-exercices.pdf
suivant: derivees-et-approximation-affine
---

## Ce que tu vas comprendre

En électricité, une tension sinusoïdale a une **amplitude** et un **décalage** : un seul nombre réel ne suffit pas à la décrire. Les **nombres complexes** portent ces deux informations à la fois. Ce chapitre les introduit sous **forme algébrique**, apprend à calculer avec eux, à les **représenter** dans le plan, et à les écrire sous **forme trigonométrique** avec un **module** et un **argument**.

## L'idée : une flèche dans le plan

Un nombre réel est un point sur une droite. Un nombre complexe est un point dans un **plan** : on peut avancer à droite ou à gauche (partie réelle) et aussi monter ou descendre (partie imaginaire). On peut aussi le voir comme une flèche partant de l'origine : sa **longueur** est le module, sa **direction** est l'argument.

## Les mots du sujet

<div class="encadre">

- **Nombre $i$** : nombre tel que $i^2 = -1$.
- **Forme algébrique** : $z = a + ib$ avec $a$ et $b$ réels ; $a = \text{Re}(z)$ partie réelle, $b = \text{Im}(z)$ partie imaginaire.
- **Conjugué** : $\bar{z} = a - ib$.
- **Module** : $|z| = \sqrt{a^2 + b^2}$, distance de l'origine au point.
- **Argument** : $\arg(z) = \theta$, angle entre l'axe des réels et la flèche, défini à $2\pi$ près (pour $z \neq 0$).

</div>

## Pourquoi inventer un nombre dont le carré vaut −1 ?

Aucun réel n'a un carré négatif : l'équation $x^2 = -1$ n'a pas de solution dans $\mathbb{R}$. Au XVIe siècle, des mathématiciens italiens ont pourtant remarqué qu'en faisant **comme si** une telle racine existait, leurs calculs aboutissaient à des résultats réels justes. Le nombre $i$ est né de cette astuce, et on s'est aperçu ensuite qu'il avait une interprétation géométrique très simple : multiplier par $i$, c'est **tourner d'un quart de tour**.

Vérifie-le : le point d'affixe 1 est sur l'axe horizontal. $1 \times i = i$ est sur l'axe vertical, un quart de tour plus loin. $i \times i = -1$ est encore un quart de tour plus loin, de l'autre côté. Deux quarts de tour font un demi-tour, ce qui retourne le nombre : c'est le sens de $i^2 = -1$.

En électricité, la lettre $i$ désigne déjà l'intensité : les électriciens notent donc ce nombre $j$. Les calculs sont identiques.

## 1. Calculs en forme algébrique

On calcule comme avec des expressions littérales, en remplaçant $i^2$ par $-1$.

- **Somme** : $(2 + 3i) + (1 - 5i) = 3 - 2i$.
- **Produit** : $(2 + 3i)(1 - 5i) = 2 - 10i + 3i - 15i^2 = 2 - 7i + 15 = 17 - 7i$.
- **Produit par le conjugué** : $z \bar{z} = (a + ib)(a - ib) = a^2 + b^2$, réel positif.
- **Quotient** : on multiplie par le conjugué du dénominateur :

$$
\frac{1 + 2i}{3 - i} = \frac{(1 + 2i)(3 + i)}{(3 - i)(3 + i)} = \frac{3 + i + 6i + 2i^2}{9 + 1} = \frac{1 + 7i}{10} = 0{,}1 + 0{,}7i
$$

Deux complexes sont égaux si et seulement si leurs parties réelles **et** leurs parties imaginaires sont égales.

**Conjugué et opérations** : $\overline{z + z'} = \bar{z} + \bar{z'}$ ; $\overline{z z'} = \bar{z}\, \bar{z'}$ ; $\overline{\left(\frac{z}{z'}\right)} = \dfrac{\bar{z}}{\bar{z'}}$.

## 2. Représentation géométrique

Dans un repère orthonormé direct, le point $M(a ; b)$ a pour **affixe** $z = a + ib$. Le vecteur $\overrightarrow{OM}$ aussi. L'axe des abscisses porte les réels, l'axe des ordonnées les **imaginaires purs** ($ib$).

- le conjugué $\bar{z}$ est le symétrique de $M$ par rapport à l'axe des réels ;
- l'affixe du vecteur $\overrightarrow{AB}$ est $z_B - z_A$ ;
- la distance $AB = |z_B - z_A|$.

## 3. Module et argument

Le module est la longueur $OM$ ; un argument $\theta$ est une mesure de l'angle $(\vec{u}, \overrightarrow{OM})$. On a :

$$
a = |z| \cos\theta \qquad b = |z| \sin\theta
$$

**Forme trigonométrique** :

$$
z = r(\cos\theta + i \sin\theta) \quad \text{avec } r = |z| > 0
$$

**Passer de l'algébrique au trigonométrique** : calculer $r = \sqrt{a^2 + b^2}$, puis chercher $\theta$ tel que $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$ (cercle trigonométrique).

**Propriétés du module** : $|z z'| = |z| \times |z'|$ et $\left|\dfrac{z}{z'}\right| = \dfrac{|z|}{|z'|}$.

## Exemple guidé

Écris $z = 1 + i\sqrt{3}$ sous forme trigonométrique.

1. **Module** : $r = \sqrt{1 + 3} = 2$.
2. **Argument** : $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = \dfrac{\sqrt{3}}{2}$, donc $\theta = \dfrac{\pi}{3}$.
3. **Forme** : $z = 2\left(\cos\dfrac{\pi}{3} + i \sin\dfrac{\pi}{3}\right)$.

## Deuxième exemple guidé, commenté

**a) Un quotient qui se simplifie.** Calcule $z = \dfrac{1 + i}{1 - i}$, puis son module.

On multiplie par le conjugué du dénominateur : $z = \dfrac{(1 + i)(1 + i)}{(1 - i)(1 + i)} = \dfrac{1 + 2i + i^2}{1 + 1} = \dfrac{2i}{2} = i$.

Module : $|z| = 1$. *Vérification avec les propriétés* : $|1 + i| = |1 - i| = \sqrt{2}$, donc $\left|\dfrac{1 + i}{1 - i}\right| = \dfrac{\sqrt{2}}{\sqrt{2}} = 1$. Les deux méthodes concordent.

**b) Impédance d'un circuit.** Une bobine en série avec une résistance a pour impédance complexe $Z = R + jL\omega$, avec $R = 30\ \Omega$ et $L\omega = 40\ \Omega$.

1. **Module** : $|Z| = \sqrt{30^2 + 40^2} = 50\ \Omega$. Sous une tension efficace de 230 V, l'intensité efficace vaut $\dfrac{230}{50} = 4{,}6$ A.
2. **Argument** : $\cos\theta = \dfrac{30}{50} = 0{,}6$ et $\sin\theta = 0{,}8 > 0$, donc $\theta \approx 53°$. C'est le **déphasage** entre la tension et l'intensité.

*Commentaire* : un seul nombre complexe contient deux informations physiques. Le module donne le rapport des amplitudes, l'argument donne le décalage dans le temps. C'est exactement pour cela que les complexes sont au programme de STI2D.

## Les pièges

- Écrire $i^2 = 1$.
- Diviser sans passer par le conjugué.
- Trouver l'argument avec le seul cosinus : il faut vérifier le signe du sinus.
