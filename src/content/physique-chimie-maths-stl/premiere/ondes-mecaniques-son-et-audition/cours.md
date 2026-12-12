---
titre: "Comment le son voyage-t-il jusqu'à notre oreille ?"
court: "Ondes mécaniques et son"
description: "Physique-chimie et mathématiques, première STL : onde mécanique progressive à une dimension, ondes longitudinales et transversales, retard, distance et célérité, ondes sonores et ultrasonores, milieu matériel nécessaire, pression acoustique, onde sinusoïdale (amplitude, période, fréquence, longueur d'onde, célérité), λ = v·T, célérité du son dans les gaz, liquides et solides, mesure de distance par temps de vol, niveau d'intensité sonore en dB, fréquences audibles, courbe audiométrique, risque auditif. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 15
publie: 2026-11-28T18:15:00
video:
  youtube: ""
piege: "**Une onde transporte de l'énergie, pas de la matière.** Quand le son se propage, l'air vibre sur place, de quelques micromètres, autour de sa position ; ce n'est pas l'air de la bouche qui voyage jusqu'à l'oreille. De même, une vague fait monter et descendre un bouchon sans l'emporter vers la plage."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/ondes-mecaniques-son-et-audition-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/ondes-mecaniques-son-et-audition-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/ondes-mecaniques-son-et-audition-exercices.pdf
suivant: ondes-electromagnetiques-spectres-et-photons
---

## Ce que tu vas comprendre

Une vague sur l'eau, une secousse le long d'une corde, la voix d'un ami : ce sont des **ondes mécaniques**. Ce chapitre décrit leur propagation, définit les grandeurs d'une onde **sinusoïdale**, explique le fonctionnement du **son** et des **ultrasons** (jusqu'à la mesure de distances), puis aborde l'**audition** : niveau sonore, fréquences audibles et **risque auditif**.

## L'idée : la ola dans un stade

Dans une ola, chaque spectateur se lève puis se rassoit, sans quitter sa place. Pourtant la vague fait le tour du stade. Une onde mécanique fonctionne pareil : chaque portion du milieu bouge un peu autour de sa position et transmet le mouvement à sa voisine.

## Les mots du sujet

<div class="encadre">

- **Onde mécanique progressive** : propagation d'une perturbation dans un milieu matériel, sans transport de matière mais avec transport d'énergie.
- **Onde transversale** : le milieu bouge **perpendiculairement** à la direction de propagation (corde). **Longitudinale** : il bouge **parallèlement** (son, ressort comprimé).
- **Célérité** $v$ (m/s) : vitesse de propagation de l'onde.
- **Retard** $\tau$ : durée que met la perturbation pour aller d'un point à un autre, $\tau = \dfrac{d}{v}$.
- **Niveau d'intensité sonore** $L$ : grandeur en décibels (dB) qui traduit la sensation de « force » d'un son.

</div>

## 1. Propagation et retard

Un point M situé à la distance $d$ de la source reproduit le mouvement de la source avec un **retard** :

$$
\tau = \frac{d}{v}
$$

Représenter l'onde à différents instants, c'est dessiner la corde (ou le milieu) comme sur des photos successives : la forme se décale de $v \times \Delta t$ à chaque intervalle $\Delta t$.

## 2. Onde sinusoïdale

Si la source vibre de façon sinusoïdale, chaque point du milieu vibre avec la même **période** $T$ et la même **fréquence** $f = \dfrac{1}{T}$. L'onde présente aussi une **périodicité dans l'espace** : la **longueur d'onde** $\lambda$, distance entre deux points qui vibrent de la même façon (deux crêtes successives).

$$
\lambda = v \times T = \frac{v}{f}
$$

L'**amplitude** est l'écart maximal par rapport à la position d'équilibre (ou à la pression moyenne pour le son).

## 3. Le son et les ultrasons

Le son est une onde **longitudinale** de compression et de dilatation du milieu : la **pression acoustique** oscille autour de la pression moyenne. Il a besoin d'un **milieu matériel** : il ne se propage pas dans le vide.

| Milieu | Célérité du son |
|---|---|
| Air (20 °C) | environ 340 m/s |
| Eau | environ 1 500 m/s |
| Acier | environ 5 000 à 6 000 m/s |

**Fréquences** : l'oreille humaine perçoit de **20 Hz à 20 kHz** ; en dessous, les infrasons ; au-dessus, les **ultrasons**, utilisés en échographie, en sonar, en nettoyage et pour mesurer des distances.

**Temps de vol** : un émetteur envoie une salve ultrasonore, elle se réfléchit sur un obstacle et revient au récepteur après une durée $\Delta t$. La distance vaut :

$$
d = \frac{v \times \Delta t}{2}
$$

le facteur 2 venant de l'aller-retour.

## 4. Niveau sonore et audition

La perception d'un son dépend de deux grandeurs : son **niveau d'intensité sonore** (en dB, mesuré au sonomètre) et sa **fréquence**.

| Source | Niveau |
|---|---|
| Seuil d'audibilité | 0 dB |
| Conversation | 60 dB |
| Rue animée | 80 dB |
| Concert, boîte de nuit | 100 à 110 dB |
| Seuil de douleur | 120 dB |

Une **courbe audiométrique** donne, pour chaque fréquence, le niveau minimal qu'une personne entend. L'oreille est **plus sensible** entre 1 et 5 kHz ; les sons très graves ou très aigus doivent être plus forts pour être perçus. Avec l'âge ou après une exposition au bruit, la courbe remonte surtout dans les aigus.

**Risque auditif** : il dépend du **niveau** et de la **durée** d'exposition. Au-delà de 80 dB pendant plusieurs heures, l'oreille interne peut être lésée de façon **irréversible** (acouphènes, surdité). Protections : bouchons, casque antibruit, limiter la durée, s'éloigner des enceintes, baisser le volume du casque.

## Exemple guidé

Un capteur à ultrasons de 40 kHz mesure un aller-retour de 5,8 ms dans l'air ($v = 340$ m/s).

1. **Distance** : $d = \dfrac{340 \times 5{,}8 \times 10^{-3}}{2} \approx 0{,}99$ m.
2. **Période** : $T = \dfrac{1}{40\,000} = 25$ µs.
3. **Longueur d'onde** : $\lambda = \dfrac{340}{40\,000} = 8{,}5$ mm.
4. **Intérêt** : ces ultrasons sont inaudibles (40 kHz > 20 kHz) et leur petite longueur d'onde permet de détecter des objets de quelques centimètres.

## Deuxième exemple guidé, commenté

**a) La note la.** Un diapason émet un la à 440 Hz dans l'air ($v = 340$ m/s). Sa longueur d'onde vaut $\lambda = \dfrac{v}{f} = \dfrac{340}{440} \approx 0{,}77$ m.

*Commentaire* : le son audible a des longueurs d'onde de l'ordre du mètre, comparables aux obstacles du quotidien. C'est pourquoi on entend une personne derrière un mur ou une porte entrouverte : le son contourne les obstacles, alors que la lumière, de longueur d'onde bien plus petite, ne le fait pas.

**b) Un concert.** Le niveau sonore près des enceintes atteint 100 dB ; on admet qu'au-delà de 85 dB, une exposition prolongée abîme l'oreille. Combien de fois l'intensité sonore est-elle plus grande ?

Un écart de 15 dB correspond à un facteur $10^{15/10} = 10^{1{,}5} \approx 32$ sur l'intensité.

*Commentaire* : l'oreille perçoit le son sur une échelle logarithmique. Quinze décibels « seulement » représentent une intensité 32 fois plus grande. C'est pour cela que la durée d'exposition sans danger diminue très vite avec le niveau, et que les bouchons d'oreille en concert ne sont pas un luxe.

## Les pièges

- Oublier de diviser par 2 l'aller-retour.
- Croire que le son se propage dans le vide.
- Confondre période (dans le temps) et longueur d'onde (dans l'espace).
- Penser que l'oreille « s'habitue » au bruit fort sans dommage.
