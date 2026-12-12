---
titre: "D'où vient l'énergie que l'on utilise et où part-elle ?"
court: "Énergie, puissance et chaînes énergétiques"
description: "Physique-chimie et mathématiques première STI2D, énergie : formes et sources d'énergie, relation entre puissance, énergie et durée, ordres de grandeur, conversions d'énergie, chaîne énergétique, stockage, conservation de l'énergie, rendement, ressources renouvelables. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Puissance et énergie ne sont pas la même grandeur.** La puissance (en watts) dit à quelle vitesse l'énergie est transférée ; l'énergie (en joules ou en kilowattheures) est la quantité totale transférée. Un radiateur de 2 kW allumé 3 heures consomme 6 kWh : on multiplie la puissance par la durée."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/energie-puissance-et-chaines-energetiques-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/energie-puissance-et-chaines-energetiques-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/energie-puissance-et-chaines-energetiques-exercices.pdf
suivant: energie-chimique-et-combustions
---

## Ce que tu vas comprendre

Chaque objet technique reçoit de l'énergie sous une forme et la rend sous une autre : un moteur électrique reçoit de l'énergie électrique et fournit un mouvement, une centrale brûle du gaz pour produire de l'électricité. Ce chapitre donne le vocabulaire et les calculs de base de toute la physique de STI2D : **formes d'énergie**, **puissance**, **chaîne énergétique** et **rendement**.

## L'idée : l'énergie comme de l'argent

L'énergie se comporte comme de l'argent sur des comptes : elle passe d'un compte à un autre (elle **se convertit**), mais elle ne se crée pas et ne disparaît pas. Une partie part toujours en « frais » que l'on ne voulait pas payer, le plus souvent de la chaleur perdue. La **puissance**, c'est le débit : combien d'euros passent par seconde.

## Les mots du sujet

<div class="encadre">

- **Forme d'énergie** : électrique, mécanique (cinétique, potentielle), thermique, chimique, rayonnante (lumière), nucléaire.
- **Source d'énergie** : ce qui fournit l'énergie (pétrole, Soleil, vent, uranium, batterie…).
- **Convertisseur** : système qui transforme une forme d'énergie en une autre (moteur, alternateur, panneau solaire, pile).
- **Puissance** $P$ en watts (W) : énergie transférée par seconde.
- **Rendement** $\eta$ : part de l'énergie reçue qui ressort sous la forme utile.

</div>

## 1. Énergie, puissance et durée

$$
E = P \times \Delta t
$$

- avec $P$ en watts et $\Delta t$ en secondes, $E$ est en **joules** (J) ;
- avec $P$ en kilowatts et $\Delta t$ en heures, $E$ est en **kilowattheures** (kWh).

$1 \text{ kWh} = 1\,000 \text{ W} \times 3\,600 \text{ s} = 3{,}6 \times 10^6 \text{ J}$.

Quand la puissance varie dans le temps, $P$ est la **dérivée** de l'énergie par rapport au temps : $P = \dfrac{dE}{dt}$. C'est le lien avec le chapitre sur les dérivées.

**Ordres de grandeur** à connaître : une LED quelques watts ; un ordinateur portable 50 W ; un four 2 à 3 kW ; une voiture 50 à 150 kW ; une éolienne terrestre 2 à 3 MW ; un réacteur nucléaire environ 1 GW ($10^9$ W).

## 2. Conversions et chaînes énergétiques

Principales conversions :

- **électromécanique** : moteur (électrique → mécanique), alternateur (mécanique → électrique) ;
- **photoélectrique** : panneau photovoltaïque (rayonnement → électrique) ;
- **électrochimique** : pile, batterie (chimique ↔ électrique) ;
- **thermodynamique** : moteur thermique, centrale (thermique → mécanique).

Une **chaîne énergétique** se schématise par des **rectangles** (les convertisseurs) reliés par des **flèches** (les transferts), chaque flèche portant le nom de la forme d'énergie. Les sources et réservoirs sont dans des **ovales**.

Exemple, un vélo à assistance électrique : batterie (ovale) → énergie électrique → moteur (rectangle) → énergie mécanique utile vers la roue, et énergie thermique perdue vers l'air.

**Stockage** : batteries (chimique), barrages de pompage (potentielle de pesanteur), volants d'inertie (cinétique), ballons d'eau chaude (thermique), supercondensateurs (électrique).

## 3. Conservation de l'énergie et rendement

Pour un système isolé, l'énergie totale se **conserve**. Pour un convertisseur :

$$
E_{\text{reçue}} = E_{\text{utile}} + E_{\text{perdue}}
\qquad
\eta = \frac{E_{\text{utile}}}{E_{\text{reçue}}} = \frac{P_{\text{utile}}}{P_{\text{reçue}}}
$$

$\eta$ est sans unité, compris entre 0 et 1 (souvent donné en %). Pour une **chaîne** de convertisseurs, les rendements se **multiplient** : $\eta = \eta_1 \times \eta_2 \times \dots$

## 4. Ressources renouvelables

Une ressource est **renouvelable** si elle se reconstitue naturellement assez vite à l'échelle d'une vie humaine : Soleil, vent, cours d'eau, biomasse, géothermie. Le pétrole, le gaz, le charbon et l'uranium sont **non renouvelables** : leur stock s'épuise. Les choix énergétiques engagent aussi le **climat**, car brûler des combustibles fossiles rejette du dioxyde de carbone.

## Exemple guidé

Un moteur électrique de treuil reçoit une puissance électrique de 1,5 kW et fournit une puissance mécanique de 1,2 kW. Il fonctionne 20 minutes.

1. **Rendement** : $\eta = \dfrac{1{,}2}{1{,}5} = 0{,}80$, soit 80 %.
2. **Énergie reçue** : $1{,}5 \text{ kW} \times \dfrac{1}{3} \text{ h} = 0{,}5$ kWh, soit $1{,}8 \times 10^6$ J.
3. **Énergie perdue** : $0{,}5 - 0{,}4 = 0{,}1$ kWh, dissipée en chaleur.

## Deuxième exemple guidé, commenté

**a) Le coût d'une cuisson.** Un four de 2,5 kW fonctionne 1 h 30. Le kilowattheure coûte 0,25 €.

L'énergie vaut $E = P \times \Delta t = 2{,}5 \times 1{,}5 = 3{,}75$ kWh, soit un coût de $3{,}75 \times 0{,}25 \approx 0{,}94$ €. *Commentaire* : on garde la puissance en kW et la durée en heures pour obtenir directement des kWh, l'unité de la facture. Passer par les joules serait juste, mais inutilement long.

**b) La veille, petite puissance, grande durée.** Une box internet consomme 10 W en permanence, toute l'année.

1. **Durée** : $24 \times 365 = 8\,760$ h.
2. **Énergie** : $10 \times 8\,760 = 87\,600$ Wh, soit 87,6 kWh.
3. **Coût** : $87{,}6 \times 0{,}25 \approx 22$ € par an.

*Commentaire* : la box consomme 250 fois moins de puissance que le four, mais elle fonctionne 5 800 fois plus longtemps. Au bout de l'année, elle coûte plus cher que beaucoup de cuissons. L'énergie, c'est **puissance × durée** : une petite puissance peut coûter cher si elle dure.

## Les pièges

- Confondre puissance (W) et énergie (J ou kWh).
- Oublier de convertir les minutes en heures ou en secondes.
- Additionner les rendements d'une chaîne au lieu de les multiplier.
- Trouver un rendement supérieur à 1 : c'est forcément une erreur.
