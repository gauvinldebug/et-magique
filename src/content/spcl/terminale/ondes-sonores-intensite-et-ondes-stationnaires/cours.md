---
titre: "Comment une guitare et une flûte produisent-elles leurs notes ?"
court: "Sons et ondes stationnaires"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : onde acoustique comme vibration et surpression, célérité du son dans les gaz, liquides et solides, son pur et son complexe, hauteur et timbre, spectre d'un son, intensité sonore et niveau d'intensité L = 10 log(I/I₀) en décibels, onde stationnaire comme superposition de deux ondes progressives, nœuds et ventres, distance λ/2 entre deux nœuds, modes propres d'une corde fixée aux deux extrémités, fréquence f_n = n·v/(2L), colonne d'air ouverte ou fermée, instruments à cordes et à vent. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 12
publie: 2026-11-28T19:12:00
video:
  youtube: ""
piege: "**Deux sons de même intensité ne s'ajoutent pas en décibels.** Deux sources de 60 dB donnent 63 dB, pas 120 dB : on additionne les intensités, et doubler l'intensité ajoute seulement 3 dB."
pdf:
  cours: /pdf/spcl/terminale/ondes-sonores-intensite-et-ondes-stationnaires-cours.pdf
  fiche: /pdf/spcl/terminale/ondes-sonores-intensite-et-ondes-stationnaires-fiche.pdf
  exercices: /pdf/spcl/terminale/ondes-sonores-intensite-et-ondes-stationnaires-exercices.pdf
suivant: ondes-electromagnetiques-rayonnement-et-photometrie
---

## Ce que tu vas comprendre

Le son est une onde mécanique : il ne se propage pas dans le vide. Ce chapitre précise sa nature (vibration et **surpression**), sa **célérité** selon le milieu, ce qui distingue deux sons (**hauteur**, **timbre**, **niveau sonore**), puis explique comment les instruments produisent des notes précises grâce aux **ondes stationnaires** dans une corde ou une colonne d'air.

## L'idée : la corde à sauter

Deux enfants tiennent une corde à sauter et l'agitent au bon rythme : la corde forme un fuseau qui oscille sur place, avec deux points fixes aux mains. Rien ne semble avancer. Pourtant, ce fuseau est la somme d'ondes qui vont et viennent d'une main à l'autre. C'est une onde stationnaire.

## Les mots du sujet

<div class="encadre">

- **Surpression** $p$ : écart entre la pression locale et la pression moyenne de l'air ; le son est une onde de surpression.
- **Son pur** : son sinusoïdal, une seule raie dans son spectre (diapason). **Son complexe** : plusieurs raies (voix, instrument).
- **Hauteur** : liée à la fréquence du fondamental ; un son aigu a une fréquence élevée.
- **Timbre** : lié aux amplitudes relatives des harmoniques ; il distingue deux instruments jouant la même note.
- **Intensité sonore** $I$ (W/m²) : puissance reçue par unité de surface. **Seuil d'audibilité** $I_0 = 10^{-12}$ W/m².

</div>

## 1. Nature et célérité

La source (membrane d'un haut-parleur, corde vocale) comprime et dilate l'air de proche en proche : l'onde est **longitudinale**. Elle se propage d'autant plus vite que le milieu est **rigide** :

| Milieu | Célérité |
|---|---|
| air (20 °C) | 343 m/s |
| eau | 1 500 m/s |
| acier | 5 000 à 6 000 m/s |

Dans un gaz, la célérité augmente avec la **température**.

## 2. Hauteur et timbre

On visualise le signal avec un microphone et un oscilloscope, puis son **spectre** avec un logiciel. La fréquence du fondamental donne la **hauteur** ; la répartition des harmoniques donne le **timbre**. Un la₃ de piano et de flûte ont le même fondamental (440 Hz) mais des spectres différents.

## 3. Le niveau d'intensité sonore

L'oreille perçoit des intensités de $10^{-12}$ à environ 1 W/m². On utilise une échelle logarithmique :

$$
L = 10 \log\frac{I}{I_0} \quad (\text{en dB})
$$

Repères : chuchotement 30 dB, conversation 60 dB, rue animée 80 dB, seuil de danger 85 dB, concert 110 dB, seuil de douleur 120 dB. Multiplier l'intensité par 10 ajoute 10 dB ; la doubler ajoute 3 dB.

## 4. L'onde stationnaire

Quand une onde progressive se réfléchit à l'extrémité d'un milieu, l'onde réfléchie se superpose à l'onde incidente. Dans certaines conditions, le résultat est une **onde stationnaire** : le milieu vibre sur place, avec

- des **nœuds** : points immobiles ;
- des **ventres** : points d'amplitude maximale.

Deux nœuds (ou deux ventres) consécutifs sont séparés de $\dfrac{\lambda}{2}$. Contrairement à une onde progressive, une onde stationnaire ne transporte pas d'énergie d'un bout à l'autre.

## 5. Les modes propres d'une corde

Une corde de longueur $L$ fixée à ses deux extrémités a un **nœud à chaque bout**. Seules les ondes stationnaires dont un nombre entier de fuseaux tient dans $L$ sont possibles :

$$
L = n \times \frac{\lambda_n}{2} \quad \Rightarrow \quad f_n = n \times \frac{v}{2L}
$$

- $n = 1$ : **mode fondamental**, un fuseau, $f_1 = v/(2L)$ ;
- $n = 2, 3, \dots$ : **harmoniques**, de fréquences $f_n = n\,f_1$.

La célérité sur la corde augmente avec la **tension** et diminue avec la masse linéique : on accorde une guitare en tendant les cordes ; une corde plus courte (doigt sur une frette) donne une note plus aiguë.

## 6. Les modes propres d'une colonne d'air

Dans un tuyau, l'air vibre. Une extrémité **fermée** impose un **nœud** de vibration ; une extrémité **ouverte**, un **ventre**.

- Tuyau **ouvert aux deux bouts** (flûte traversière) : ventres aux deux bouts, $L = n\,\dfrac{\lambda}{2}$, donc $f_n = n\,\dfrac{v}{2L}$ ; tous les harmoniques sont présents.
- Tuyau **fermé à un bout** (clarinette, en première approximation) : nœud d'un côté, ventre de l'autre, $L = (2n - 1)\,\dfrac{\lambda}{4}$, donc $f = (2n-1)\,\dfrac{v}{4L}$ ; seuls les harmoniques **impairs** existent, et le fondamental est **deux fois plus grave** qu'un tuyau ouvert de même longueur.

## 7. Le principe des instruments

Un instrument associe un **excitateur** (doigt, archet, souffle, anche), un **résonateur** dont les modes propres fixent les notes (corde, colonne d'air), et souvent une **caisse de résonance** qui transmet efficacement la vibration à l'air. Le musicien change la note en modifiant la longueur vibrante (frettes, trous, pistons) ou la tension.

## Exemple guidé

Une corde de guitare de 65,0 cm donne un fondamental de 110 Hz (la₁).

1. **Longueur d'onde du fondamental** : $\lambda_1 = 2L = 1{,}30$ m.
2. **Célérité** : $v = \lambda_1 f_1 = 1{,}30 \times 110 = 143$ m/s.
3. **Harmonique 3** : $f_3 = 330$ Hz, trois fuseaux de 21,7 cm.
4. **Frette au milieu** : $L = 32{,}5$ cm, fondamental 220 Hz, une octave plus haut.

## Les pièges

- Additionner des décibels comme des intensités.
- Placer un nœud à l'extrémité ouverte d'un tuyau.
- Croire qu'un tuyau fermé a tous les harmoniques.
- Confondre la célérité du son dans l'air avec celle de l'onde sur la corde.
