---
titre: "Comment transformer une température en tension mesurable ?"
court: "Capteur et conditionneur"
description: "Sciences physiques et chimiques en laboratoire, première STL : grandeurs d'entrée et de sortie d'un capteur et d'un conditionneur, capteur résistif (thermistance CTN, Pt100, photorésistance), caractéristique de transfert, sensibilité, loi des nœuds, loi des mailles et loi d'Ohm, pont diviseur de tension, amplificateur linéaire intégré (ALI) en montage non inverseur, rapport d'amplification, saturation, caractéristique de l'ensemble capteur-conditionneur, détermination de la grandeur d'entrée et propagation de l'incertitude par la sensibilité, temps de réponse. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 16
publie: 2026-11-28T19:16:00
video:
  youtube: ""
piege: "**Un capteur résistif ne donne pas de tension tout seul.** Une thermistance change de résistance avec la température, mais un CAN ne mesure que des tensions. Il faut un conditionneur, par exemple un pont diviseur alimenté, pour obtenir une tension qui dépend de la température."
pdf:
  cours: /pdf/spcl/premiere/capteur-conditionneur-et-caracteristique-de-transfert-cours.pdf
  fiche: /pdf/spcl/premiere/capteur-conditionneur-et-caracteristique-de-transfert-fiche.pdf
  exercices: /pdf/spcl/premiere/capteur-conditionneur-et-caracteristique-de-transfert-exercices.pdf
suivant: convertisseur-analogique-numerique-quantum-et-resolution
---

## Ce que tu vas comprendre

Le premier bloc d'une chaîne de mesure, le **capteur**, transforme une grandeur physique en grandeur électrique. Mais cette grandeur électrique est souvent une résistance, ou une tension trop faible. Le **conditionneur** la rend exploitable. Ce chapitre t'apprend à lire une **caractéristique de transfert**, à calculer une **sensibilité**, à concevoir un **pont diviseur de tension** pour un capteur résistif, à utiliser un **amplificateur linéaire intégré** et à remonter de la tension mesurée à la grandeur d'entrée, avec son incertitude.

## L'idée : l'interprète

Le capteur parle « résistance », le convertisseur ne comprend que « tension ». Le conditionneur est l'interprète : il traduit, et si l'interlocuteur parle trop bas, il répète plus fort (il amplifie). Une bonne traduction est fidèle : à chaque température correspond une tension unique.

## Les mots du sujet

<div class="encadre">

- **Grandeur d'entrée** : la grandeur physique mesurée (température, éclairement, pression).
- **Grandeur de sortie** : la grandeur électrique produite (résistance, tension, intensité).
- **Caractéristique de transfert** : courbe représentant la grandeur de sortie en fonction de la grandeur d'entrée.
- **Sensibilité** $s$ : variation de la sortie divisée par la variation de l'entrée, $s = \dfrac{\Delta(\text{sortie})}{\Delta(\text{entrée})}$. Pour une caractéristique linéaire, c'est le coefficient directeur.
- **ALI** (amplificateur linéaire intégré) : composant électronique qui, câblé avec des résistances, amplifie une tension.

</div>

## 1. Quelques capteurs résistifs

- **Thermistance CTN** : sa résistance **diminue** quand la température augmente, fortement et de manière non linéaire.
- **Sonde Pt100** : résistance de platine de 100 Ω à 0 °C, qui **augmente** presque linéairement avec la température ($R \approx 100 \times (1 + 3{,}85 \times 10^{-3}\,\theta)$).
- **Photorésistance** : sa résistance diminue quand l'éclairement augmente.
- **Jauge de contrainte** : sa résistance varie quand elle est étirée.

## 2. Tracer une caractéristique

On place le capteur dans des conditions connues (bain thermostaté à différentes températures, par exemple), on mesure sa grandeur de sortie à l'ohmmètre ou au voltmètre, et on trace la courbe. Si elle est linéaire sur la plage utile, on la modélise par une droite ; sinon, on peut travailler sur une portion presque linéaire.

## 3. Les lois du circuit

Pour analyser un conditionneur, on utilise :

- la **loi des nœuds** : la somme des courants entrant dans un nœud égale la somme des courants sortants ;
- la **loi des mailles** : la somme algébrique des tensions le long d'une maille est nulle ;
- la **loi d'Ohm** : $U = R\,I$.

## 4. Le pont diviseur de tension

On place le capteur de résistance $R_c$ en série avec une résistance fixe $R$, le tout alimenté par une tension continue $E$. Le même courant $I = \dfrac{E}{R + R_c}$ traverse les deux. La tension aux bornes de la résistance fixe vaut :

$$
U_s = \frac{R}{R + R_c} \times E
$$

Quand $R_c$ varie, $U_s$ varie : la résistance est traduite en tension. On choisit $R$ du même ordre que $R_c$ au milieu de la plage de mesure, pour que la variation de $U_s$ soit la plus grande possible. Les valeurs à retenir sont celles qui **optimisent la sensibilité** sur la plage utile.

## 5. L'amplification par un ALI

Si la variation de $U_s$ est faible, on l'amplifie. Dans le montage **non inverseur**, l'ALI et deux résistances $R_1$ et $R_2$ donnent :

$$
U_{\text{ampli}} = \left(1 + \frac{R_2}{R_1}\right) U_s
$$

Le facteur $A = 1 + \dfrac{R_2}{R_1}$ est le **rapport d'amplification** ; on le mesure en comparant tensions d'entrée et de sortie à l'oscilloscope ou au voltmètre.

**Saturation** : la sortie de l'ALI ne peut pas dépasser ses tensions d'alimentation (par exemple ± 12 V, ou 0 à 5 V). Si $A \times U_s$ dépasse cette limite, la sortie reste bloquée à sa valeur maximale : l'information est perdue. On choisit $A$ pour que la sortie reste dans la plage d'entrée du CAN.

## 6. L'ensemble capteur-conditionneur

On trace la caractéristique de **l'ensemble** : tension de sortie du conditionneur en fonction de la grandeur d'entrée. Si elle est linéaire, $U = s\,\theta + U_0$. Pour une mesure :

$$
\theta = \frac{U - U_0}{s}
$$

**Incertitudes** : l'incertitude sur la tension se traduit en incertitude sur la grandeur d'entrée par la sensibilité :

$$
u(\theta) = \frac{u(U)}{s}
$$

Une grande sensibilité donne une petite incertitude sur $\theta$.

## 7. Le temps de réponse

On plonge brusquement le capteur d'un bain froid dans un bain chaud et on enregistre la tension. Le temps de réponse est souvent défini comme la durée pour atteindre 90 % ou 95 % de la variation finale. Il dépend de la masse du capteur et du contact thermique.

## Exemple guidé

Une sonde Pt100 est montée en pont diviseur avec $R = 100$ Ω sous $E = 5{,}0$ V, puis amplifiée. La caractéristique de l'ensemble est $U = 0{,}040\,\theta + 1{,}20$ (U en V, θ en °C). On mesure $U = 2{,}64$ V avec $u(U) = 0{,}01$ V.

1. **Température** : $\theta = (2{,}64 - 1{,}20)/0{,}040 = 36$ °C.
2. **Sensibilité** : $s = 0{,}040$ V/°C.
3. **Incertitude** : $u(\theta) = 0{,}01/0{,}040 = 0{,}25$ °C, soit environ 0,3 °C.

## Les pièges

- Brancher un capteur résistif directement sur un CAN sans alimentation.
- Choisir une résistance fixe très différente de celle du capteur : la tension varie peu.
- Amplifier trop : la sortie sature.
- Oublier que l'incertitude se divise par la sensibilité.
