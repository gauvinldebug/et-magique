---
titre: "Raisonner les consommations électriques"
court: "Consommations électriques"
description: "Bac STAV, module S1 : énergie et puissance électriques, loi d'Ohm, dipôles actifs et passifs, loi des nœuds et loi des mailles, effet Joule, régime continu et régime sinusoïdal (période, fréquence, valeur efficace), transport et distribution de l'électricité, protection des personnes et des biens dans une installation. Exercices corrigés. Bac STAV, module S1."
ordre: 6
publie: 2026-11-28T20:02:00
video:
  youtube: ""
piege: "**Le kWh n'est pas une puissance, c'est une énergie.** Un appareil de 2 kW (sa puissance) qui fonctionne 3 heures consomme 6 kWh (une énergie). On paie l'énergie, mais on choisit l'abonnement selon la puissance."
pdf:
  cours: /pdf/ressources-alimentation/premiere/raisonner-les-consommations-electriques-cours.pdf
  fiche: /pdf/ressources-alimentation/premiere/raisonner-les-consommations-electriques-fiche.pdf
  exercices: /pdf/ressources-alimentation/premiere/raisonner-les-consommations-electriques-exercices.pdf
suivant: la-lumiere-source-et-energie
---

## Ce que tu vas comprendre

Un bloc de traite, un tank à lait, une pompe d'irrigation, l'éclairage d'une serre : sur une exploitation, l'électricité est partout et la facture peut être lourde. Pour la réduire, il faut savoir lire une plaque signalétique, calculer une consommation, comprendre pourquoi un câble chauffe et comment l'installation protège les personnes.

## L'idée : le réseau d'eau

Imagine l'électricité comme de l'eau dans des tuyaux. La **tension** (en volts) est la **pression** qui pousse l'eau ; l'**intensité** (en ampères) est le **débit** ; un appareil qui freine le courant est un tuyau étroit, une **résistance**. La **puissance**, c'est la pression multipliée par le débit : ce qui fait tourner le moulin.

## Les grandeurs électriques

<div class="encadre">

- La **tension** $U$ se mesure en volts (V) avec un **voltmètre** branché en **dérivation**.
- L'**intensité** $I$ se mesure en ampères (A) avec un **ampèremètre** branché en **série**.
- **Loi d'Ohm** pour un conducteur ohmique : $U = R \times I$, avec $R$ en ohms ($\Omega$).
- **Puissance** en régime continu : $P = U \times I$, en watts (W).
- **Énergie** : $E = P \times \Delta t$, en joules (si $\Delta t$ en s) ou en **kilowattheures** (si $P$ en kW et $\Delta t$ en h). $1$ kWh $= 3{,}6 \times 10^6$ J.

</div>

Un **dipôle actif** fournit de l'énergie électrique (pile, batterie, panneau solaire, alternateur) ; un **dipôle passif** en reçoit (lampe, moteur, résistance de chauffage).

## Les lois des circuits

- **Loi des nœuds** : en un point où plusieurs fils se rejoignent, la somme des intensités qui arrivent égale la somme des intensités qui repartent.
- **Loi des mailles** : dans une boucle fermée, les tensions s'équilibrent. Dans un circuit série simple, la tension du générateur se partage entre les récepteurs.

Dans une installation domestique ou agricole, les appareils sont branchés en **dérivation** : chacun reçoit la même tension (230 V), et l'intensité totale est la somme des intensités de chaque appareil. Plus on branche d'appareils, plus le courant dans le câble principal augmente.

## L'effet Joule

Un conducteur traversé par un courant **s'échauffe** : c'est l'**effet Joule**. La puissance dissipée vaut $P = R \times I^2$.

C'est utile dans un radiateur, un chauffe-eau, un grille-pain. C'est une **perte** dans les câbles et les moteurs. Un câble trop fin pour le courant qui le traverse chauffe dangereusement : c'est une cause d'incendie dans les bâtiments agricoles.

## Le régime sinusoïdal

Le courant du réseau n'est pas continu : il est **alternatif sinusoïdal**. À l'oscilloscope, la tension dessine une sinusoïde.

<div class="encadre">

- La **période** $T$ est la durée d'un motif ; la **fréquence** $f = \dfrac{1}{T}$ est le nombre de motifs par seconde. En Europe : $f = 50$ Hz, donc $T = 20$ ms.
- La **valeur efficace** est la valeur d'une tension continue qui produirait le **même effet Joule**. Les 230 V du réseau sont une valeur efficace ; c'est elle qu'affichent le voltmètre et l'ampèremètre en position alternative (AC).

</div>

En régime sinusoïdal, $P = U \times I$ n'est pas toujours vérifiée : pour un moteur, la puissance réelle est plus faible. On écrit $P = U \times I \times k$, où $k$ est le **facteur de puissance** (au plus 1).

## Transporter et distribuer l'électricité

L'électricité est produite dans les centrales, puis transportée sur de longues distances en **très haute tension** (jusqu'à 400 000 V). Des **transformateurs** élèvent la tension avant le transport et l'abaissent près des utilisateurs (20 000 V, puis 230 V ou 400 V).

Pourquoi ? Pour une même puissance transportée, une tension plus élevée permet un courant plus faible, donc beaucoup moins de pertes par effet Joule dans les lignes, puisque ces pertes dépendent de $I^2$.

Une exploitation peut être raccordée en **monophasé** (230 V, pour les usages courants) ou en **triphasé** (400 V, pour les gros moteurs : broyeurs, pompes, ventilation).

## Se protéger

<div class="etape o">

- Le **disjoncteur** (ou le fusible) coupe le courant en cas de **surintensité** ou de **court-circuit** : il protège les **biens** (câbles, appareils).
- Le **disjoncteur différentiel** 30 mA coupe dès qu'une partie du courant s'échappe vers la terre, par exemple à travers une personne : il protège les **personnes**.
- La **prise de terre** évacue le courant de fuite des carcasses métalliques. En milieu humide (salle de traite, serre), ces protections sont vitales.

</div>

## Exemple guidé

Un tank à lait de 3 kW fonctionne 6 heures par jour. Le kWh coûte 0,25 €. Quelle est sa consommation annuelle et son coût ? Quelle intensité traverse son câble, alimenté en 230 V (on prend $k = 1$) ?

1. **Énergie par jour** : $E = 3 \times 6 = 18$ kWh.
2. **Par an** : $18 \times 365 = 6\,570$ kWh.
3. **Coût** : $6\,570 \times 0{,}25 \approx 1\,643$ €.
4. **Intensité** : $I = \dfrac{P}{U} = \dfrac{3\,000}{230} \approx 13$ A.
5. **Conclusion** : <mark>environ 6 600 kWh et 1 640 € par an, avec un courant d'environ 13 A</mark>. Un pré-refroidisseur de lait, qui utilise l'eau du puits, peut réduire nettement cette consommation.

## Les pièges

- **Confondre kW (puissance) et kWh (énergie).**
- **Brancher un ampèremètre en dérivation** : il se branche en série.
- **Croire que la haute tension sert à « aller plus vite »** : elle sert à réduire le courant, donc les pertes.
- **Penser que le disjoncteur protège les personnes** : c'est le différentiel qui détecte les fuites.
- **Oublier de passer les minutes en heures** pour un calcul en kWh.
