---
titre: "Combien de temps une pile peut-elle alimenter un appareil ?"
court: "Énergie électrique et générateurs"
description: "Physique-chimie et mathématiques, terminale STL : loi des nœuds, loi des mailles, loi d'Ohm, puissance fournie par un générateur et reçue par un récepteur P = UI, énergie électrique E = P·Δt, effet Joule et applications, rendement d'un moteur à courant continu, source idéale de tension, quantité d'électricité Q = I·Δt, capacité d'une pile ou d'un accumulateur en mA·h, énergie disponible E = U·Q, durée de fonctionnement, caractéristique intensité-tension d'un panneau photovoltaïque, sécurité électrique. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**La capacité d'une batterie en mA·h n'est pas une énergie.** C'est une quantité d'électricité. Pour obtenir l'énergie, on multiplie par la tension : une batterie de 3 000 mA·h sous 3,7 V stocke 3,0 A·h × 3,7 V = 11,1 W·h, environ 40 kJ. Deux batteries de même capacité mais de tensions différentes ne stockent pas la même énergie."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/energie-electrique-circuits-et-generateurs-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/energie-electrique-circuits-et-generateurs-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/energie-electrique-circuits-et-generateurs-exercices.pdf
suivant: flux-eclairement-photovoltaique-et-laser
---

## Ce que tu vas comprendre

Au laboratoire, presque tous les appareils sont électriques : agitateurs, spectrophotomètres, centrifugeuses, capteurs. Ce chapitre rappelle les **lois des circuits**, la **puissance** et l'**énergie** électriques, l'**effet Joule**, puis s'intéresse aux **générateurs** : quantité d'électricité, énergie disponible dans une pile ou un accumulateur, durée de fonctionnement et comportement d'un **panneau photovoltaïque**.

## L'idée : la citerne d'eau

Une citerne en hauteur alimente un moulin. La hauteur de la citerne joue le rôle de la **tension**, le débit d'eau celui de l'**intensité**, et la quantité d'eau stockée celui de la **quantité d'électricité**. L'énergie disponible dépend à la fois de la hauteur et de la quantité d'eau : c'est pareil pour une batterie, avec sa tension et sa capacité.

## Les mots du sujet

<div class="encadre">

- **Intensité** $I$ (A) : débit de charges électriques. **Tension** $U$ (V) : différence de potentiel entre deux points.
- **Loi des nœuds** : la somme des intensités qui arrivent à un nœud égale la somme de celles qui en repartent.
- **Loi des mailles** : dans une maille, la somme algébrique des tensions est nulle.
- **Loi d'Ohm** pour un conducteur ohmique de résistance $R$ (Ω) : $U = R\,I$.
- **Quantité d'électricité** $Q$ (C ou A·h) : $Q = I \times \Delta t$ ; 1 A·h = 3 600 C.

</div>

## 1. Puissance et énergie

Un générateur **fournit** la puissance $P = U\,I$ ; un récepteur la **reçoit**. Sur une durée $\Delta t$ :

$$
E = P \times \Delta t = U\,I\,\Delta t
$$

En joules si $\Delta t$ est en secondes, en W·h si $\Delta t$ est en heures.

## 2. L'effet Joule

Un conducteur traversé par un courant chauffe : l'énergie électrique est convertie en énergie thermique. Pour un conducteur ohmique :

$$
P_J = R\,I^2 = \frac{U^2}{R}
$$

Applications utiles : radiateur, bouilloire, plaque chauffante, fusible. Inconvénients : pertes dans les câbles et les moteurs, risque d'incendie si un câble est trop fin pour l'intensité.

## 3. Le rendement d'un moteur

Un moteur à courant continu reçoit $P_{\text{élec}} = U\,I$ et fournit une puissance mécanique $P_{\text{méca}}$ (par exemple en soulevant une masse $m$ à vitesse $v$ : $P_{\text{méca}} = m\,g\,v$). Son rendement :

$$
\eta = \frac{P_{\text{méca}}}{U\,I}
$$

Le reste est dissipé par effet Joule dans le bobinage et par frottements.

## 4. Les générateurs

Une **source idéale de tension** maintient la même tension quelle que soit l'intensité débitée. Une pile réelle s'en approche pour de faibles intensités, puis sa tension baisse.

**Énergie disponible** dans une pile ou un accumulateur de tension à vide $U$ et de capacité $Q$ :

$$
E = U \times Q
$$

**Durée de fonctionnement** avec un appareil qui consomme l'intensité $I$ :

$$
\Delta t = \frac{Q}{I}
$$

On lit ces caractéristiques sur la documentation : tension nominale, capacité en mA·h, intensité maximale, nombre de cycles. Une **pile à combustible** fonctionne tant qu'on l'alimente en dihydrogène et dioxygène.

## 5. Le panneau photovoltaïque

Sa **caractéristique** $I = f(U)$ n'est pas celle d'une source idéale : l'intensité est presque constante pour les faibles tensions, puis chute brusquement près de la tension à vide. La puissance $P = U\,I$ passe par un **maximum** : c'est le point de fonctionnement optimal, que les onduleurs recherchent en permanence. La caractéristique dépend de l'**éclairement** et de la **température**.

## 6. Sécurité

On réalise un montage **hors tension**, on vérifie le schéma avant de brancher, on choisit le **calibre** adapté de l'ampèremètre (branché en **série**) et du voltmètre (branché en **dérivation**), on ne manipule jamais avec les mains mouillées.

## Exemple guidé

Un capteur de température connecté consomme 25 mA sous 3,7 V. Il est alimenté par un accumulateur de 2 000 mA·h.

1. **Durée** : $\Delta t = \dfrac{2\,000}{25} = 80$ h, soit un peu plus de 3 jours.
2. **Énergie stockée** : $E = 3{,}7 \times 2{,}0 = 7{,}4$ W·h $= 7{,}4 \times 3\,600 \approx 2{,}7 \times 10^4$ J.
3. **Puissance consommée** : $P = 3{,}7 \times 0{,}025 \approx 0{,}093$ W.
4. **Amélioration** : en mettant le capteur en veille 90 % du temps, l'intensité moyenne serait d'environ 2,5 mA et l'autonomie dépasserait un mois.

## Les pièges

- Confondre capacité (mA·h) et énergie (W·h).
- Oublier de convertir les mA en A et les heures en secondes.
- Brancher un ampèremètre en dérivation.
- Croire qu'un panneau solaire se comporte comme une pile.
