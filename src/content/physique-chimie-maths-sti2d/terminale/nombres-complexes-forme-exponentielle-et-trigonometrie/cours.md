---
titre: "Comment les nombres complexes simplifient-ils les signaux sinusoïdaux ?"
court: "Forme exponentielle et trigonométrie"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : exponentielle complexe e^(iθ) = cos θ + i sin θ, forme exponentielle r e^(iθ), produit et quotient, formules d'addition et de duplication du cosinus et du sinus, linéarisation de cos² et sin², primitives, transformation de a cos(ωt) + b sin(ωt) en A cos(ωt + φ), équations du premier degré et z² = a dans ℂ, translations, homothéties et rotations, régime sinusoïdal. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 19
publie: 2026-11-28T18:19:00
video:
  youtube: ""
piege: "**Avec la forme exponentielle, les modules se multiplient et les arguments s'additionnent.** r e^(iθ) × r' e^(iθ') = r r' e^(i(θ + θ')). On n'additionne jamais les modules, et on ne multiplie jamais les arguments."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/nombres-complexes-forme-exponentielle-et-trigonometrie-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/nombres-complexes-forme-exponentielle-et-trigonometrie-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/nombres-complexes-forme-exponentielle-et-trigonometrie-exercices.pdf
---

## Ce que tu vas comprendre

En première, un nombre complexe s'écrivait $a + ib$ ou $r(\cos\theta + i\sin\theta)$. En terminale, une écriture beaucoup plus pratique apparaît : la **forme exponentielle** $re^{i\theta}$. Elle rend les produits immédiats, redonne les **formules de trigonométrie**, et permet de transformer la somme de deux signaux sinusoïdaux en un seul. On voit aussi quelles **transformations géométriques** correspondent aux opérations sur les complexes.

## L'idée : la flèche qui tourne

Un nombre complexe est une flèche. La forme exponentielle dit : « une flèche de longueur $r$ tournée d'un angle $\theta$ ». Multiplier par $e^{i\alpha}$, c'est tourner la flèche de $\alpha$. Un signal sinusoïdal, c'est une flèche qui tourne à vitesse constante, et dont on regarde l'ombre sur l'axe horizontal.

## Les mots du sujet

<div class="encadre">

- **Exponentielle complexe** : $e^{i\theta} = \cos\theta + i\sin\theta$, nombre de module 1 et d'argument $\theta$.
- **Forme exponentielle** d'un complexe non nul : $z = re^{i\theta}$, avec $r = |z| > 0$ et $\theta = \arg z$.
- **Linéariser** : écrire une puissance de cosinus ou de sinus comme une somme de cosinus simples.

</div>

## 1. Forme exponentielle

$$
e^{i\theta} \times e^{i\theta'} = e^{i(\theta + \theta')} \qquad \frac{1}{e^{i\theta}} = e^{-i\theta} \qquad \overline{e^{i\theta}} = e^{-i\theta}
$$

On admet que les propriétés de l'exponentielle réelle s'étendent. Pour $z = re^{i\theta}$ et $z' = r'e^{i\theta'}$ :

$$
z z' = r r' e^{i(\theta + \theta')} \qquad \frac{z}{z'} = \frac{r}{r'} e^{i(\theta - \theta')}
$$

Passer de $a + ib$ à $re^{i\theta}$ : $r = \sqrt{a^2 + b^2}$, $\theta$ tel que $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$. Exemple : $1 + i = \sqrt{2}\,e^{i\pi/4}$. Valeur célèbre : $e^{i\pi} = -1$.

## 2. Formules de trigonométrie

En développant $e^{i(a + b)} = e^{ia}e^{ib}$ et en identifiant parties réelles et imaginaires :

$$
\cos(a + b) = \cos a \cos b - \sin a \sin b \qquad \sin(a + b) = \sin a \cos b + \cos a \sin b
$$

Avec $b$ remplacé par $-b$, on obtient $\cos(a - b)$ et $\sin(a - b)$. Avec $a = b$, les formules de **duplication** :

$$
\cos(2a) = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a \qquad \sin(2a) = 2\sin a \cos a
$$

**Linéarisation** : $\cos^2 a = \dfrac{1 + \cos 2a}{2}$ et $\sin^2 a = \dfrac{1 - \cos 2a}{2}$. Application : une primitive de $\cos^2 t$ est $\dfrac{t}{2} + \dfrac{\sin 2t}{4}$. En électricité, la puissance $p = Ri^2$ avec $i = I\sqrt{2}\cos(\omega t)$ vaut $RI^2(1 + \cos 2\omega t)$, de moyenne $RI^2$.

## 3. Somme de deux signaux sinusoïdaux

Toute expression $a\cos(\omega t) + b\sin(\omega t)$ peut s'écrire $A\cos(\omega t + \varphi)$ :

$$
A = \sqrt{a^2 + b^2} \qquad \cos\varphi = \frac{a}{A} \qquad \sin\varphi = -\frac{b}{A}
$$

Cela se vérifie en développant $A\cos(\omega t + \varphi) = A\cos\varphi \cos\omega t - A\sin\varphi \sin\omega t$. Exemple : $\cos\omega t + \sin\omega t = \sqrt{2}\cos\left(\omega t - \dfrac{\pi}{4}\right)$.

## 4. Équations dans $\mathbb{C}$

- **Premier degré** : $az + b = 0$ donne $z = -\dfrac{b}{a}$, calculé avec le conjugué si besoin.
- **$z^2 = a$ avec $a$ réel** : si $a > 0$, $z = \pm\sqrt{a}$ ; si $a < 0$, $z = \pm i\sqrt{-a}$. Exemple : $z^2 = -9$ donne $z = 3i$ ou $z = -3i$.

## 5. Transformations du plan

Pour le point $M$ d'affixe $z$ :

- $z \mapsto z + b$ : **translation** de vecteur d'affixe $b$ ;
- $z \mapsto kz$ ($k$ réel non nul) : **homothétie** de centre $O$ et de rapport $k$ ;
- $z \mapsto e^{i\alpha}z$ : **rotation** de centre $O$ et d'angle $\alpha$.

## Exemple guidé

Écris $z = \sqrt{3} - i$ sous forme exponentielle, puis calcule $z^3$.

1. **Module** : $r = \sqrt{3 + 1} = 2$.
2. **Argument** : $\cos\theta = \dfrac{\sqrt{3}}{2}$, $\sin\theta = -\dfrac{1}{2}$, donc $\theta = -\dfrac{\pi}{6}$ : $z = 2e^{-i\pi/6}$.
3. **Puissance** : $z^3 = 8e^{-i\pi/2} = -8i$.

## Deuxième exemple guidé, commenté

**a) Additionner deux signaux.** Écris $s(t) = 3\cos(\omega t) + 4\sin(\omega t)$ sous la forme $A\cos(\omega t + \varphi)$.

1. **Amplitude** : $A = \sqrt{3^2 + 4^2} = 5$.
2. **Phase** : $\cos\varphi = \dfrac{3}{5} = 0{,}6$ et $\sin\varphi = -\dfrac{4}{5} = -0{,}8$. Le sinus est négatif : $\varphi \approx -0{,}93$ rad, soit environ $-53°$.
3. **Résultat** : $s(t) = 5\cos(\omega t - 0{,}93)$.

*Commentaire* : l'amplitude obtenue (5) est **plus petite** que la somme des amplitudes (3 + 4 = 7). Deux signaux décalés ne s'additionnent pas comme des nombres : leurs maximums n'arrivent pas au même instant. Les flèches de longueur 3 et 4, perpendiculaires, donnent une flèche de longueur 5, comme dans un triangle rectangle.

**b) Une rotation.** Le point $M$ d'affixe $z = 2 + 2i$ tourne de $\dfrac{\pi}{2}$ autour de $O$. Son image a pour affixe $e^{i\pi/2}z = i(2 + 2i) = 2i + 2i^2 = -2 + 2i$.

*Vérification* : $|-2 + 2i| = \sqrt{8} = |z|$, la distance à $O$ est conservée, comme il se doit pour une rotation.

**c) Une puissance.** Calcule $(1 + i)^8$. Développer serait long ; avec la forme exponentielle, $1 + i = \sqrt{2}\,e^{i\pi/4}$, donc $(1 + i)^8 = (\sqrt{2})^8\,e^{i 8\pi/4} = 16\,e^{2i\pi} = 16$. La forme exponentielle transforme les puissances en simples multiplications d'arguments.

## Les pièges

- Additionner les modules d'un produit.
- Oublier le signe moins dans $\sin\varphi = -\dfrac{b}{A}$.
- Confondre rotation ($e^{i\alpha}z$) et translation ($z + b$).
