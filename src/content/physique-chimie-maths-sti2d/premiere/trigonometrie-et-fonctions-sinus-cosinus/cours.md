---
titre: "Comment décrire un phénomène qui tourne ou qui oscille ?"
court: "Trigonométrie et fonctions circulaires"
description: "Physique-chimie et mathématiques première STI2D, mathématiques : cercle trigonométrique, radian, conversions degrés-radians, angle orienté et mesure principale, cosinus et sinus d'un réel, valeurs remarquables, angles associés, équations cos x = a et sin x = a, fonctions sinus et cosinus (périodicité, parité, variations), fonctions A cos(ωt + φ) et A sin(ωt + φ), amplitude, période, phase à l'origine. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 15
publie: 2026-11-28T18:15:00
video:
  youtube: ""
piege: "**La calculatrice doit être en mode radian pour les fonctions de t.** Dans A sin(ωt + φ), l'angle ωt + φ est en radians. En mode degré, sin(π) ne donne pas 0 mais 0,0548… On vérifie le mode avant chaque calcul."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/trigonometrie-et-fonctions-sinus-cosinus-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/trigonometrie-et-fonctions-sinus-cosinus-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/trigonometrie-et-fonctions-sinus-cosinus-exercices.pdf
suivant: produit-scalaire
---

## Ce que tu vas comprendre

Un moteur qui tourne, une tension du secteur, une onde sonore, un piston qui va et vient : tous ces phénomènes **se répètent**. Les fonctions **sinus** et **cosinus** sont l'outil mathématique pour les décrire. Ce chapitre construit ces fonctions à partir du **cercle trigonométrique**, introduit le **radian**, et étudie les fonctions $t \mapsto A\cos(\omega t + \varphi)$ utilisées partout en physique.

## L'idée : la valve d'une roue de vélo

Regarde la valve d'une roue qui tourne. Vue de côté, elle monte et descend ; vue de dessus, elle va et vient. Sa hauteur, c'est le **sinus** de l'angle de rotation ; son décalage horizontal, c'est le **cosinus**. Un mouvement circulaire régulier, vu de profil, devient une oscillation : la sinusoïde.

## Les mots du sujet

<div class="encadre">

- **Cercle trigonométrique** : cercle de centre $O$ et de rayon 1, parcouru dans le sens inverse des aiguilles d'une montre (sens **direct**).
- **Radian** : unité d'angle ; un tour complet vaut $2\pi$ rad, un demi-tour $\pi$ rad. $180° = \pi$ rad.
- **Cosinus et sinus** d'un réel $x$ : abscisse et ordonnée du point $M$ du cercle associé à $x$.
- **Mesure principale** d'un angle : celle qui est dans $]-\pi ; \pi]$.
- **Période** $T$ : durée au bout de laquelle une fonction se répète ; **pulsation** $\omega = \dfrac{2\pi}{T}$.

</div>

## 1. Le radian et le cercle

Conversion : $\alpha_{\text{rad}} = \alpha_{\text{deg}} \times \dfrac{\pi}{180}$. Ainsi $90° = \dfrac{\pi}{2}$, $60° = \dfrac{\pi}{3}$, $45° = \dfrac{\pi}{4}$, $30° = \dfrac{\pi}{6}$.

À tout réel $x$, on associe un point $M$ du cercle en enroulant la droite des réels autour du cercle. Les réels $x$ et $x + 2k\pi$ ($k$ entier) donnent **le même point** : on tourne de $k$ tours en plus.

$$
\cos^2 x + \sin^2 x = 1 \qquad -1 \leq \cos x \leq 1 \qquad -1 \leq \sin x \leq 1
$$

**Valeurs remarquables** :

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $0$ |

## 2. Angles associés

En lisant les symétries sur le cercle :

- $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$ (symétrie par rapport à l'axe des abscisses) ;
- $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$ ;
- $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$ ;
- $\cos\left(\frac{\pi}{2} - x\right) = \sin x$ et $\sin\left(\frac{\pi}{2} - x\right) = \cos x$ ;
- $\cos\left(\frac{\pi}{2} + x\right) = -\sin x$ et $\sin\left(\frac{\pi}{2} + x\right) = \cos x$.

**Équations** : $\cos x = a$ (avec $-1 \leq a \leq 1$) a deux solutions par tour, symétriques par rapport à l'axe des abscisses : $x = \alpha$ ou $x = -\alpha$, à $2k\pi$ près. $\sin x = a$ : $x = \alpha$ ou $x = \pi - \alpha$, à $2k\pi$ près. Exemple : $\cos x = \dfrac{1}{2}$ donne $x = \dfrac{\pi}{3}$ ou $x = -\dfrac{\pi}{3}$ sur $]-\pi ; \pi]$.

## 3. Les fonctions sinus et cosinus

- **Périodiques** de période $2\pi$ : $\cos(x + 2\pi) = \cos x$.
- **Parité** : cosinus est **paire** (courbe symétrique par rapport à l'axe des ordonnées), sinus est **impaire** (symétrique par rapport à l'origine).
- **Variations** sur $[0 ; \pi]$ : cosinus décroît de 1 à −1 ; sinus croît de 0 à 1 sur $\left[0 ; \frac{\pi}{2}\right]$ puis décroît jusqu'à 0.
- La courbe de cosinus est celle de sinus décalée de $\dfrac{\pi}{2}$ vers la gauche, car $\cos x = \sin\left(x + \frac{\pi}{2}\right)$.

## 4. Les fonctions $t \mapsto A\cos(\omega t + \varphi)$

En physique, un signal sinusoïdal s'écrit :

$$
s(t) = A \cos(\omega t + \varphi) \quad \text{ou} \quad A \sin(\omega t + \varphi)
$$

- $A > 0$ : **amplitude**, valeur maximale ;
- $\omega$ en rad/s : **pulsation**, liée à la période par $T = \dfrac{2\pi}{\omega}$ et à la fréquence par $\omega = 2\pi f$ ;
- $\omega t + \varphi$ : **phase instantanée** ; $\varphi$ : **phase à l'origine** (valeur de la phase à $t = 0$).

La courbe oscille entre $-A$ et $A$ et se répète toutes les $T$ secondes.

## Exemple guidé

La tension du secteur s'écrit $u(t) = 325 \sin(100\pi t)$.

1. **Amplitude** : 325 V.
2. **Pulsation** : $\omega = 100\pi$ rad/s ; **période** $T = \dfrac{2\pi}{100\pi} = 0{,}02$ s ; **fréquence** 50 Hz.
3. **Première annulation après 0** : $100\pi t = \pi$, soit $t = 0{,}01$ s.

## Les pièges

- Calculer en mode degré.
- Oublier qu'une équation $\cos x = a$ a deux solutions par tour.
- Confondre pulsation $\omega$ et fréquence $f$ : $\omega = 2\pi f$.
