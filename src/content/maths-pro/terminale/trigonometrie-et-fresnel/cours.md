---
titre: "Trigonométrie : équations et représentation de Fresnel"
court: "Trigo et Fresnel"
description: "Mathématiques terminale bac pro, groupement A : grandeur sinusoïdale a sin(ωt + φ), amplitude, pulsation, période, phase à l'origine, vecteur de Fresnel et lien avec la courbe, somme de deux tensions de même fréquence, équations cos x = a et sin x = b sur ]−π ; π], équation sin(ωt + φ) = c sur un intervalle. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**L'équation sin x = b a en général deux solutions sur ]−π ; π].** La calculatrice ne donne que l'une d'elles, entre $-\\dfrac{\\pi}{2}$ et $\\dfrac{\\pi}{2}$. Pour $\\sin x = 0{,}5$, elle affiche $\\dfrac{\\pi}{6}$, mais $\\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$ est aussi solution. Le cercle trigonométrique permet de ne pas en oublier."
pdf:
  cours: /pdf/maths-pro/terminale/trigonometrie-et-fresnel-cours.pdf
  fiche: /pdf/maths-pro/terminale/trigonometrie-et-fresnel-fiche.pdf
  exercices: /pdf/maths-pro/terminale/trigonometrie-et-fresnel-exercices.pdf
suivant: listes-en-python
---

## Ce que tu vas comprendre

La tension du secteur, le courant dans un moteur, un signal audio : en électricité, beaucoup de grandeurs sont **sinusoïdales**. En première, tu as découvert le cercle trigonométrique et les fonctions sinus et cosinus. Ce chapitre t'apprend à représenter une tension sinusoïdale par un **vecteur de Fresnel**, à additionner deux tensions de même fréquence avec des vecteurs, et à résoudre des **équations trigonométriques** : « à quels instants la tension vaut-elle 100 V ? ».

## L'idée : une aiguille qui tourne

Imagine l'aiguille d'une horloge qui tourne à vitesse constante, mais dans le sens inverse. Sa projection sur un axe vertical monte, redescend, devient négative, remonte : c'est une **sinusoïde**. Le vecteur de Fresnel, c'est cette aiguille photographiée à l'instant $t = 0$ : sa **longueur** donne l'amplitude, son **angle** donne le décalage de départ.

## Les mots du sujet

<div class="encadre">

- **Grandeur sinusoïdale** : $u(t) = a \sin(\omega t + \varphi)$.
- **Amplitude** $a$ : valeur maximale (en V ou en A).
- **Pulsation** $\omega$ : vitesse de rotation, en rad/s. Elle est liée à la **période** $T$ et à la **fréquence** $f$ par $\omega = \dfrac{2\pi}{T} = 2\pi f$.
- **Phase à l'origine** $\varphi$ : angle de départ, en radians.
- **Vecteur de Fresnel** : vecteur de longueur $a$ qui fait l'angle $\varphi$ avec l'axe horizontal.

</div>

## 1. Grandeur sinusoïdale et vecteur de Fresnel

Exemple : $u(t) = 12 \sin(100\pi t + \dfrac{\pi}{3})$, en volts.

- Amplitude : 12 V, la tension varie entre $-12$ et $12$ V.
- Pulsation : $\omega = 100\pi$ rad/s, donc $f = \dfrac{100\pi}{2\pi} = 50$ Hz et $T = 0{,}02$ s.
- Phase à l'origine : $\dfrac{\pi}{3}$.

Son **vecteur de Fresnel** a pour longueur 12 et fait un angle de $\dfrac{\pi}{3}$ (60°) avec l'axe horizontal. Quand ce vecteur tourne à la vitesse $\omega$, sa projection sur l'axe vertical redonne $u(t)$ à chaque instant. À $t = 0$, $u(0) = 12 \sin\dfrac{\pi}{3} \approx 10{,}4$ V : c'est la hauteur de l'extrémité du vecteur.

**Lien avec la courbe** : plus $a$ est grand, plus la courbe est haute ; plus $\varphi$ est grand, plus la courbe est **en avance** (décalée vers la gauche).

## 2. Additionner deux grandeurs de même fréquence

Deux tensions de **même pulsation** s'additionnent en additionnant leurs **vecteurs de Fresnel**. Les vecteurs tournent ensemble, donc leur somme tourne aussi à la même vitesse.

Exemple : $u_1(t) = 3 \sin(\omega t)$ et $u_2(t) = 4 \sin(\omega t + \dfrac{\pi}{2})$.

- Vecteur de $u_1$ : longueur 3, angle 0, coordonnées $(3 ; 0)$.
- Vecteur de $u_2$ : longueur 4, angle $\dfrac{\pi}{2}$, coordonnées $(0 ; 4)$.
- Somme : $(3 ; 4)$, de longueur $\sqrt{9 + 16} = 5$ et d'angle $\varphi$ tel que $\tan \varphi = \dfrac{4}{3}$, soit $\varphi \approx 0{,}93$ rad.

Donc $u_1(t) + u_2(t) = 5 \sin(\omega t + 0{,}93)$. L'amplitude totale est 5 V, **pas** $3 + 4 = 7$ V : les deux tensions ne sont pas maximales au même moment.

En général, un vecteur de longueur $a$ et d'angle $\varphi$ a pour coordonnées $(a\cos\varphi \ ; \ a\sin\varphi)$.

## 3. Résoudre cos x = a et sin x = b sur ]−π ; π]

On s'aide du **cercle trigonométrique**.

**cos x = a** (avec $-1 \leq a \leq 1$) : on cherche les points du cercle d'**abscisse** $a$. Il y en a deux, **symétriques par rapport à l'axe horizontal** : si $\alpha$ est solution, $-\alpha$ aussi.

Exemple : $\cos x = 0{,}5$ donne $x = \dfrac{\pi}{3}$ ou $x = -\dfrac{\pi}{3}$.

**sin x = b** (avec $-1 \leq b \leq 1$) : on cherche les points d'**ordonnée** $b$. Ils sont **symétriques par rapport à l'axe vertical** : si $\alpha$ est solution, $\pi - \alpha$ aussi (ou $-\pi - \alpha$ si $\alpha$ est négatif).

Exemples : $\sin x = 0{,}5$ donne $x = \dfrac{\pi}{6}$ ou $x = \dfrac{5\pi}{6}$. $\sin x = -\dfrac{\sqrt{2}}{2}$ donne $x = -\dfrac{\pi}{4}$ ou $x = -\dfrac{3\pi}{4}$.

Cas particuliers : $\sin x = 1$ n'a qu'une solution, $\dfrac{\pi}{2}$ ; $\cos x = -1$ n'a que $\pi$. Si $a > 1$ ou $a < -1$, il n'y a **aucune** solution.

La calculatrice (touches $\cos^{-1}$, $\sin^{-1}$, en mode **radian**) donne une solution ; le cercle donne l'autre.

## 4. Résoudre sin(ωt + φ) = c

On pose $X = \omega t + \varphi$, on résout $\sin X = c$, puis on revient à $t$.

Exemple : $u(t) = 2 \sin(100\pi t)$. À quels instants de la première période ($0 \leq t \leq 0{,}02$) la tension vaut-elle 1 V ?

1. $2 \sin(100\pi t) = 1 \iff \sin(100\pi t) = 0{,}5$.
2. Quand $t$ va de 0 à 0,02, $X = 100\pi t$ va de 0 à $2\pi$. Sur cet intervalle, $\sin X = 0{,}5$ pour $X = \dfrac{\pi}{6}$ ou $X = \dfrac{5\pi}{6}$.
3. $100\pi t = \dfrac{\pi}{6}$ donne $t = \dfrac{1}{600} \approx 0{,}0017$ s ; $100\pi t = \dfrac{5\pi}{6}$ donne $t = \dfrac{5}{600} \approx 0{,}0083$ s.

## Exemple guidé

Le courant dans un circuit vaut $i(t) = 2 \sin(100\pi t - \dfrac{\pi}{6})$, en ampères.

1. **Caractéristiques** : amplitude 2 A, fréquence 50 Hz, phase à l'origine $-\dfrac{\pi}{6}$ (le courant est en **retard**).
2. **Vecteur de Fresnel** : longueur 2, angle $-\dfrac{\pi}{6}$ (−30°), coordonnées $(2\cos(-\dfrac{\pi}{6}) ; 2\sin(-\dfrac{\pi}{6})) = (\sqrt{3} ; -1) \approx (1{,}73 ; -1)$.
3. **Valeur à** $t = 0$ : $i(0) = 2 \sin(-\dfrac{\pi}{6}) = -1$ A, c'est l'ordonnée du vecteur.
4. **Instants où** $i(t) = 1$ A sur $[0 ; 0{,}02]$ : $\sin X = 0{,}5$ avec $X = 100\pi t - \dfrac{\pi}{6}$, qui va de $-\dfrac{\pi}{6}$ à $\dfrac{11\pi}{6}$. Solutions : $X = \dfrac{\pi}{6}$ ou $X = \dfrac{5\pi}{6}$.
5. **Retour à** $t$ : $100\pi t = \dfrac{\pi}{3}$ donne $t \approx 0{,}0033$ s ; $100\pi t = \pi$ donne $t = 0{,}01$ s.

## Les pièges

- Laisser la calculatrice en **degrés** alors que les angles sont en radians.
- Oublier la **deuxième** solution de $\sin x = b$ ou de $\cos x = a$.
- Additionner les **amplitudes** de deux tensions déphasées.
- Confondre pulsation $\omega$ et fréquence $f$ : $\omega = 2\pi f$.
- Oublier de revenir de $X$ à $t$ à la fin.
