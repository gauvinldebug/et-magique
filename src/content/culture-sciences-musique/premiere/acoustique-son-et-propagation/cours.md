---
titre: "Acoustique 1 : le son, sa hauteur et son intensité"
court: "Son, hauteur, intensité"
description: "Culture et sciences de la musique, première S2TMD : acoustique musicale, vibration, onde sonore, propagation dans l'air, vitesse du son, absence de son dans le vide, période, fréquence en hertz, hauteur, la 440 Hz, octave, domaine audible, infrasons et ultrasons, longueur d'onde, intensité sonore, niveau en décibels, échelle logarithmique, addition de sources, sonomètre. Exercices corrigés. Culture et sciences de la musique, première S2TMD."
ordre: 10
publie: 2026-11-28T23:10:00
video:
  youtube: ""
piege: "**Les décibels ne s'additionnent pas.** Deux sources de 80 dB ensemble ne font pas 160 dB mais environ 83 dB : doubler l'intensité ajoute seulement 3 dB. Le décibel suit une échelle logarithmique."
pdf:
  cours: /pdf/culture-sciences-musique/premiere/acoustique-son-et-propagation-cours.pdf
  fiche: /pdf/culture-sciences-musique/premiere/acoustique-son-et-propagation-fiche.pdf
  exercices: /pdf/culture-sciences-musique/premiere/acoustique-son-et-propagation-exercices.pdf
suivant: acoustique-timbre-et-salles
---

## Ce que tu vas comprendre

Le programme demande de comprendre le son **en physicien** autant qu'en musicien. Ce chapitre explique ce qu'est un son, comment il se propage, ce qui fixe sa **hauteur** (la fréquence) et sa **force** (l'intensité, mesurée en décibels). Tu sauras faire les calculs simples demandés et les relier à ce que tu entends.

## L'idée : un son est une vibration qui voyage

Quand une corde vibre, elle pousse et tire l'air autour d'elle. Les molécules d'air se compriment et se détendent de proche en proche : une **onde sonore** se propage jusqu'à ton oreille. Ce n'est pas l'air qui voyage de la guitare à toi, c'est la **perturbation**, comme une ola dans un stade.

## Les mots du sujet

<div class="encadre">

- **Onde sonore** : propagation d'une vibration dans un milieu matériel (air, eau, solide).
- **Période** $T$ : durée d'une vibration complète, en secondes.
- **Fréquence** $f$ : nombre de vibrations par seconde, en hertz (Hz) ; $f = \dfrac{1}{T}$.
- **Hauteur** : sensation grave ou aiguë, liée à la fréquence.
- **Longueur d'onde** $\lambda$ : distance parcourue par l'onde pendant une période, en mètres.
- **Intensité sonore** $I$ : puissance reçue par unité de surface, en W/m².
- **Niveau d'intensité** $L$ : grandeur en décibels (dB) qui traduit l'intensité sur une échelle adaptée à l'oreille.

</div>

## 1. Production et propagation

Tout son naît d'une **vibration** : corde (guitare, violon), colonne d'air (flûte, trompette), membrane (tambour), lame (xylophone), cordes vocales. Une **caisse de résonance** amplifie la vibration.

Le son a besoin d'un **milieu matériel** pour se propager. Dans le **vide**, il n'y a pas de son : c'est pourquoi l'espace est silencieux. Sa **vitesse** dépend du milieu :

| Milieu | Vitesse approximative |
|---|---|
| air à 20 °C | 340 m/s |
| eau | 1 500 m/s |
| acier | 5 000 m/s |

Dans l'air, le son est bien plus lent que la lumière : on voit l'éclair avant d'entendre le tonnerre. On peut calculer une durée de trajet : $t = \dfrac{d}{v}$.

## 2. Fréquence et hauteur

Plus la vibration est rapide, plus la **fréquence** est grande et plus le son est **aigu**. La note **la 3** du diapason vibre à **440 Hz** : c'est la référence pour accorder les instruments.

- Monter d'une **octave**, c'est **doubler** la fréquence : la 3 à 440 Hz, la 4 à 880 Hz, la 2 à 220 Hz.
- L'oreille humaine entend environ de **20 Hz à 20 000 Hz**. En dessous : **infrasons** ; au-dessus : **ultrasons** (les chiens et les chauves-souris en perçoivent une partie).
- Avec l'âge, on perd d'abord les aigus.

## 3. Longueur d'onde

La **longueur d'onde** relie vitesse et fréquence :

$$\lambda = \frac{v}{f}$$

Pour un la à 440 Hz dans l'air : $\lambda = \dfrac{340}{440} \approx 0{,}77$ m. Une note très grave de 34 Hz a une longueur d'onde de 10 m : c'est pourquoi les basses traversent les murs et contournent les obstacles, alors que les aigus sont plus facilement arrêtés.

## 4. Intensité et décibels

L'oreille perçoit des intensités qui vont de 1 à mille milliards. Pour garder des nombres simples, on utilise le **niveau d'intensité** $L$ en **décibels** :

$$L = 10 \log\left(\frac{I}{I_0}\right) \quad \text{avec } I_0 = 10^{-12} \text{ W/m}^2$$

$I_0$ est le **seuil d'audibilité** (0 dB). À retenir :

| Situation | Niveau approximatif |
|---|---|
| seuil d'audibilité | 0 dB |
| chuchotement | 30 dB |
| conversation | 60 dB |
| rue animée | 80 dB |
| concert amplifié | 100 à 105 dB |
| seuil de douleur | 120 dB |

## 5. Les règles de calcul des décibels

- **Doubler l'intensité** (deux sources identiques) ajoute **3 dB** : 80 dB + 80 dB donnent environ 83 dB.
- **Multiplier l'intensité par 10** ajoute **10 dB**.
- L'oreille juge un son environ **deux fois plus fort** quand le niveau augmente d'environ **10 dB**.
- Le niveau se mesure avec un **sonomètre**. On utilise souvent des dB(A), pondérés pour imiter la sensibilité de l'oreille, moins sensible aux graves.

## Exemple guidé

Un guitariste joue un la 2 à 220 Hz. Deux amplis identiques produisent chacun 90 dB au premier rang.

1. **Période** : $T = \dfrac{1}{220} \approx 0{,}0045$ s, soit 4,5 ms.
2. **Octave au-dessus** : $2 \times 220 = 440$ Hz, c'est le la 3.
3. **Longueur d'onde** : $\lambda = \dfrac{340}{220} \approx 1{,}55$ m.
4. **Niveau total** : deux sources identiques ajoutent 3 dB, soit **93 dB**, et non 180 dB.

## Les pièges

- Additionner des décibels comme des nombres ordinaires.
- Croire que le son se propage dans le vide.
- Confondre fréquence (hauteur) et intensité (force).
- Oublier qu'une octave correspond à un doublement de fréquence, pas à une addition.
