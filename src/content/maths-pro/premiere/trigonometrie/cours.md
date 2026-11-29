---
titre: "Trigonométrie : cercle trigonométrique et fonction sinus (groupements A et B)"
court: "Trigonométrie"
description: "Mathématiques première bac pro, groupements A et B : cercle trigonométrique, enroulement de la droite des réels, radian, conversions degrés et radians, cosinus et sinus d'un réel, valeurs particulières (0, π/6, π/4, π/3, π/2, π), angles opposés, supplémentaires et complémentaires, propriétés de −x, π − x, π + x, π/2 − x, π/2 + x, cos² x + sin² x = 1, courbe de la fonction sinus, périodicité, courbe de la fonction cosinus. Exercices corrigés. Mathématiques, première bac pro."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**La calculatrice doit être dans la bonne unité.** $\\sin(30)$ vaut 0,5 en mode **degrés**, mais environ $-0{,}988$ en mode **radians**. Avant tout calcul de trigonométrie, vérifie le mode (DEG ou RAD) affiché à l'écran."
pdf:
  cours: /pdf/maths-pro/premiere/trigonometrie-cours.pdf
  fiche: /pdf/maths-pro/premiere/trigonometrie-fiche.pdf
  exercices: /pdf/maths-pro/premiere/trigonometrie-exercices.pdf
---

## Ce que tu vas comprendre

Le courant alternatif, le mouvement d'un piston, la rotation d'une roue, les marées : ces phénomènes **se répètent** régulièrement. Pour les modéliser, on utilise les fonctions **sinus** et **cosinus**. Ce chapitre présente le **cercle trigonométrique**, une nouvelle unité d'angle, le **radian**, les valeurs du cosinus et du sinus, et la **courbe** de la fonction sinus.

## L'idée : un point qui tourne sur une roue

Imagine une valve sur une roue de vélo de rayon 1. Quand la roue tourne, la **hauteur** de la valve monte, descend, remonte… et revient toujours au même endroit après un tour. Cette hauteur, en fonction de l'angle parcouru, c'est le **sinus**. Sa position horizontale, c'est le **cosinus**.

## Les mots du sujet

<div class="encadre">

- **Cercle trigonométrique** : cercle de centre l'origine $O$ et de rayon 1, parcouru dans le sens inverse des aiguilles d'une montre (sens **direct**).
- **Radian** : unité d'angle telle qu'un tour complet mesure $2\pi$ radians ; un angle plat mesure $\pi$ radians.
- **Point image** d'un réel $x$ : point $M$ du cercle obtenu en enroulant la droite des réels sur le cercle à partir du point $I(1 ; 0)$.
- **Cosinus** de $x$ : abscisse de $M$ ; **sinus** de $x$ : ordonnée de $M$.
- **Fonction périodique** de période $T$ : fonction qui reprend les mêmes valeurs tous les $T$.

</div>

## 1. Le radian

Degrés et radians sont **proportionnels** : $180° = \pi$ rad.

$$\text{angle en radians} = \text{angle en degrés} \times \frac{\pi}{180}$$

| Degrés | 0° | 30° | 45° | 60° | 90° | 180° | 360° |
|---|---|---|---|---|---|---|---|
| Radians | 0 | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ | $2\pi$ |

Avantage du radian : sur le cercle de rayon 1, la mesure en radians est exactement la **longueur de l'arc** parcouru.

## 2. Cosinus et sinus d'un réel

On enroule la droite des réels sur le cercle : le réel $x$ arrive au point $M$. Alors $M$ a pour coordonnées $(\cos x ; \sin x)$.

Propriétés immédiates :

- $-1 \leq \cos x \leq 1$ et $-1 \leq \sin x \leq 1$ ;
- $\cos^2 x + \sin^2 x = 1$ (Pythagore dans le cercle de rayon 1) ;
- ajouter $2\pi$ fait faire un tour complet : $\cos(x + 2\pi) = \cos x$, $\sin(x + 2\pi) = \sin x$.

**Valeurs à connaître** :

| $x$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | 1 | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | 0 | $-1$ |
| $\sin x$ | 0 | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | 1 | 0 |

Pour $x$ entre 0 et $\frac{\pi}{2}$, on retrouve les **lignes trigonométriques** du collège : dans un triangle rectangle d'hypoténuse 1, le cosinus est le côté adjacent et le sinus le côté opposé.

## 3. Angles associés

Le cercle étant symétrique, on lit :

| Réel | Symétrie | Cosinus | Sinus |
|---|---|---|---|
| $-x$ (opposé) | par rapport à l'axe des abscisses | $\cos x$ | $-\sin x$ |
| $\pi - x$ (supplémentaire) | par rapport à l'axe des ordonnées | $-\cos x$ | $\sin x$ |
| $\pi + x$ | par rapport à l'origine | $-\cos x$ | $-\sin x$ |
| $\frac{\pi}{2} - x$ (complémentaire) | par rapport à la droite $y = x$ | $\sin x$ | $\cos x$ |
| $\frac{\pi}{2} + x$ | | $-\sin x$ | $\cos x$ |

Exemple : $\sin\left(\frac{5\pi}{6}\right) = \sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \frac{1}{2}$.

## 4. La fonction sinus et la fonction cosinus

En reportant, pour chaque réel $x$, la valeur $\sin x$, on construit point par point la **sinusoïde** :

- elle oscille entre $-1$ et $1$ ;
- elle est **périodique** de période $2\pi$ : le motif se répète tous les $2\pi$ ;
- elle passe par $0$ en $0$, $\pi$, $2\pi$… ; maximum 1 en $\frac{\pi}{2}$, minimum $-1$ en $\frac{3\pi}{2}$.

La courbe de la fonction **cosinus** est la **même** sinusoïde décalée : $\cos x = \sin\left(x + \frac{\pi}{2}\right)$. On l'obtient en translatant la courbe du sinus de $\frac{\pi}{2}$ vers la gauche. Elle vaut 1 en 0.

## Exemple guidé

La valve d'une roue de rayon 1 (unité : 30 cm) part du point $I(1 ; 0)$ et tourne dans le sens direct.

1. **Après un quart de tour** : angle $\frac{\pi}{2}$, point $(0 ; 1)$ : la valve est en haut.
2. **Après 60°** : $\frac{60\pi}{180} = \frac{\pi}{3}$ rad ; coordonnées $\left(\frac{1}{2} ; \frac{\sqrt{3}}{2}\right) \approx (0{,}5 ; 0{,}866)$. Hauteur réelle au-dessus de l'axe : $0{,}866 \times 30 \approx 26$ cm.
3. **Après 150°** : $\frac{5\pi}{6}$ ; $\cos = -\frac{\sqrt{3}}{2}$, $\sin = \frac{1}{2}$ : la valve est à gauche, à mi-hauteur.
4. **Après 390°** : $390° = 360° + 30°$ : même position qu'après 30°, car la fonction est périodique.
5. **Vérification** : $\cos^2\frac{\pi}{3} + \sin^2\frac{\pi}{3} = \frac{1}{4} + \frac{3}{4} = 1$.

## Les pièges

- Utiliser la calculatrice dans le mauvais **mode** (degrés au lieu de radians).
- Inverser cosinus (abscisse) et sinus (ordonnée).
- Oublier que le sens **direct** est le sens inverse des aiguilles d'une montre.
- Croire qu'un sinus peut dépasser 1.
- Se tromper de signe pour $\pi - x$ ou $\pi + x$ : dessiner le cercle.
