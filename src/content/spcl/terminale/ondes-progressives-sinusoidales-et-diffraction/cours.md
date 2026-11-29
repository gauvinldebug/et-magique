---
titre: "Comment une vibration voyage-t-elle sans transporter de matière ?"
court: "Ondes progressives et diffraction"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : propagation d'une perturbation dans un milieu élastique, modèle microscopique, ondes transversales et longitudinales, vibration du milieu et propagation de l'onde, retard et célérité, graphes temporel et spatial, onde progressive sinusoïdale (fréquence, période, longueur d'onde, amplitude), relation λ = v·T, double périodicité, puissance transportée proportionnelle au carré de l'amplitude, onde périodique, spectre, fondamental et harmoniques, composante continue, diffraction, angle d'ouverture θ = λ/a, diagramme de directivité. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 11
publie: 2026-11-28T19:11:00
video:
  youtube: ""
piege: "**Une onde transporte de l'énergie, pas de matière.** Quand une vague passe, un bouchon monte et descend mais reste sur place. Ce qui se déplace à la célérité v, c'est la perturbation, pas l'eau."
pdf:
  cours: /pdf/spcl/terminale/ondes-progressives-sinusoidales-et-diffraction-cours.pdf
  fiche: /pdf/spcl/terminale/ondes-progressives-sinusoidales-et-diffraction-fiche.pdf
  exercices: /pdf/spcl/terminale/ondes-progressives-sinusoidales-et-diffraction-exercices.pdf
suivant: ondes-sonores-intensite-et-ondes-stationnaires
---

## Ce que tu vas comprendre

Le son, les vagues, les ondes sismiques, les ultrasons de l'échographie : toutes ces ondes obéissent aux mêmes lois. Ce chapitre explique comment une **perturbation se propage** de proche en proche, distingue ondes **transversales** et **longitudinales**, définit **retard** et **célérité**, puis étudie l'onde **sinusoïdale** et sa double périodicité, le **spectre** d'une onde périodique, et la **diffraction**.

## L'idée : la ola dans un stade

Dans une ola, chaque spectateur se lève puis se rassoit sans quitter sa place. Pourtant, la vague fait le tour du stade. Chaque spectateur imite son voisin avec un petit retard : c'est exactement ainsi qu'une onde se propage dans un milieu.

## Les mots du sujet

<div class="encadre">

- **Onde mécanique progressive** : propagation d'une perturbation dans un milieu matériel, sans transport de matière, avec transport d'énergie.
- **Onde transversale** : la perturbation est perpendiculaire à la direction de propagation (corde, vagues). **Onde longitudinale** : elle est parallèle (son, ressort comprimé).
- **Célérité** $v$ : vitesse de propagation de la perturbation, en m/s.
- **Retard** $\tau$ : durée que met la perturbation pour aller d'un point à un autre, $\tau = \dfrac{d}{v}$.
- **Longueur d'onde** $\lambda$ : distance parcourue par l'onde pendant une période.

</div>

## 1. Le modèle microscopique

Un milieu élastique (corde, ressort, air) se modélise par une chaîne de particules liées par des ressorts. Quand on déplace une particule, elle entraîne sa voisine avec un léger décalage, qui entraîne la suivante, etc. La célérité dépend des propriétés du milieu : **inertie** (masse) et **rigidité** (raideur des liaisons). Une corde plus tendue ou plus légère transmet plus vite.

## 2. Retard et célérité

Le point M reproduit le mouvement de la source S avec le retard $\tau = SM/v$ :

$$
y_M(t) = y_S(t - \tau)
$$

Pour mesurer une célérité, on enregistre la perturbation en deux points séparés d'une distance $d$ connue, on mesure le retard à l'oscilloscope et on calcule $v = d/\tau$.

## 3. Deux représentations

- **Graphe temporel** : la grandeur en **un point** en fonction du **temps** ; on y lit la période $T$.
- **Graphe spatial** : l'aspect du milieu à **un instant** en fonction de la **position** ; on y lit la longueur d'onde $\lambda$.

## 4. L'onde progressive sinusoïdale

Si la source vibre sinusoïdalement, chaque point vibre sinusoïdalement. L'onde est doublement périodique :

- dans le **temps**, de période $T$ (fréquence $f = 1/T$) ;
- dans l'**espace**, de période $\lambda$.

$$
\lambda = v \times T = \frac{v}{f}
$$

La fréquence est imposée par la **source** ; la célérité dépend du **milieu** ; la longueur d'onde en découle.

Deux points séparés d'un nombre entier de longueurs d'onde vibrent **en phase** ; séparés d'un nombre impair de demi-longueurs d'onde, ils vibrent en **opposition de phase**. C'est la méthode expérimentale pour mesurer $\lambda$ : on déplace un récepteur jusqu'à retrouver des signaux en phase.

## 5. L'énergie transportée

La **puissance moyenne** transportée par une onde est proportionnelle au **carré de l'amplitude** :

$$
P \propto A^2
$$

Doubler l'amplitude d'une onde multiplie par 4 la puissance qu'elle transporte.

## 6. Onde périodique et spectre

Une onde périodique non sinusoïdale (son d'un instrument, signal carré) peut être décomposée en une somme de sinusoïdes :

- le **fondamental**, de fréquence $f_1$ égale à la fréquence de l'onde ;
- les **harmoniques**, de fréquences $f_n = n \times f_1$.

Le **spectre en amplitude** représente l'amplitude de chaque composante en fonction de sa fréquence : des raies régulièrement espacées. Une raie à **fréquence nulle** correspond à une **composante continue** : la valeur moyenne du signal n'est pas nulle (signal décalé vers le haut).

## 7. La diffraction

Quand une onde rencontre une ouverture ou un obstacle de taille $a$ comparable à sa longueur d'onde (ou plus petite), elle s'**étale** derrière : c'est la diffraction. Le phénomène est **marqué** si $a \lesssim \lambda$ et négligeable si $a \gg \lambda$.

Pour une fente, le demi-angle de la tache centrale vaut :

$$
\theta \approx \frac{\lambda}{a} \quad (\theta \text{ en radians})
$$

Plus la fente est **étroite** ou la longueur d'onde **grande**, plus la diffraction est importante. On l'observe avec la lumière (fente de quelques dizaines de µm), les ultrasons (λ ≈ 8 mm à 40 kHz), les vagues (port, digue).

Un émetteur d'ultrasons de petite taille n'émet pas en un faisceau parfaitement droit : son **diagramme de directivité** (amplitude reçue en fonction de l'angle) montre l'étalement dû à la diffraction par sa face émettrice.

## Exemple guidé

Un émetteur d'ultrasons de 40,0 kHz. Deux récepteurs sont en phase, puis on recule l'un d'eux : on compte 10 retours en phase sur 8,5 cm.

1. **Longueur d'onde** : $\lambda = 8{,}5/10 = 0{,}85$ cm.
2. **Célérité** : $v = \lambda f = 0{,}0085 \times 40\,000 = 340$ m/s.
3. **Diffraction** par une ouverture de 2,0 cm : $\theta \approx 0{,}85/2{,}0 \approx 0{,}43$ rad, soit environ 24°.

## Les pièges

- Croire que la matière se déplace avec l'onde.
- Confondre période (lue sur le graphe temporel) et longueur d'onde (graphe spatial).
- Croire que la fréquence change quand l'onde passe d'un milieu à un autre : c'est la célérité et la longueur d'onde qui changent.
- Oublier que θ = λ/a est en radians.
