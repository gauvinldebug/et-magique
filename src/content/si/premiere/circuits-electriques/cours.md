---
titre: "Les circuits électriques : lois de Kirchhoff et composants"
court: "Circuits électriques"
description: "Les circuits électriques en SI première : tension (grandeur effort) et intensité (grandeur flux), loi des nœuds et loi des mailles de Kirchhoff, loi d'Ohm, comportement de la bobine et du condensateur, sources parfaites, interrupteurs parfaits (diode, transistor), valeurs moyenne et efficace, monophasé et triphasé, principe de superposition. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 5
publie: 2026-11-28T22:01:00
video:
  youtube: ""
piege: "**Une tension se mesure entre deux points, une intensité en un point du circuit.** Le voltmètre se branche en dérivation, aux bornes du dipôle ; l'ampèremètre en série, dans la branche. Inverser les deux, c'est fausser la mesure ou griller l'appareil."
pdf:
  cours: /pdf/si/premiere/circuits-electriques-cours.pdf
  fiche: /pdf/si/premiere/circuits-electriques-fiche.pdf
  exercices: /pdf/si/premiere/circuits-electriques-exercices.pdf
suivant: liaisons-et-schema-cinematique
---

## Ce que tu vas comprendre

Dans un vélo électrique, un robot ou une trottinette, l'énergie passe par des circuits : batterie, convertisseur, moteur, capteurs. Pour prévoir la puissance consommée, choisir un fusible ou dimensionner un câble, l'ingénieur doit savoir calculer les courants et les tensions partout dans le circuit. Deux lois simples, celles de Kirchhoff, suffisent à presque tout.

## L'idée : un réseau de tuyaux

Imagine l'électricité comme de l'eau dans des tuyaux. L'**intensité** $I$, en ampères (A), c'est le **débit** : la quantité de charges qui passe par seconde. La **tension** $U$, en volts (V), c'est la **différence de pression** entre deux points, qui pousse l'eau à circuler. En SI, on dit que la tension est une **grandeur effort** et l'intensité une **grandeur flux**. Leur produit donne la puissance :

$$P = U \times I$$

avec $P$ en watts (W). C'est le même schéma qu'en mécanique, où la force (effort) multipliée par la vitesse (flux) donne une puissance.

## Les conventions

- On représente une tension par une **flèche** à côté du dipôle et une intensité par une flèche **sur le fil**.
- En **convention récepteur** (résistance, moteur), les flèches de $U$ et de $I$ sont **opposées** ; en **convention générateur** (pile, batterie), elles sont dans le **même sens**.
- Si le calcul donne une valeur négative, ce n'est pas une erreur : le courant circule simplement dans le sens contraire de la flèche choisie.

## La loi des nœuds

Un **nœud** est un point où se rejoignent au moins trois fils. Les charges ne s'accumulent pas : tout ce qui arrive repart.

<div class="encadre">

**Loi des nœuds** : la somme des intensités qui arrivent à un nœud est égale à la somme des intensités qui en partent.

$$\sum I_{\text{entrants}} = \sum I_{\text{sortants}}$$

</div>

Exemple : si 2 A arrivent à un nœud et que 0,5 A part dans une branche, il reste 1,5 A dans l'autre.

## La loi des mailles

Une **maille** est un chemin fermé dans le circuit. Quand on fait le tour d'une maille et qu'on revient au point de départ, on retrouve le même potentiel : les tensions se compensent.

<div class="encadre">

**Loi des mailles** : en parcourant une maille dans un sens choisi, la somme des tensions comptées positivement (flèche dans le sens du parcours) moins celles comptées négativement est nulle.

$$\sum \pm\, U_k = 0$$

</div>

Conséquence pratique : des dipôles **en dérivation** (branchés entre les deux mêmes points) ont la **même tension** ; des dipôles **en série** sont traversés par le **même courant**.

## Les lois de comportement des composants

<div class="encadre">

| Composant | Loi | Ce qu'il fait |
|---|---|---|
| **résistance** $R$ (Ω) | $U = R\,I$ (loi d'Ohm) | transforme l'énergie en chaleur |
| **bobine** $L$ (H) | $u = L\,\dfrac{di}{dt}$ | s'oppose aux variations du courant |
| **condensateur** $C$ (F) | $i = C\,\dfrac{du}{dt}$ | s'oppose aux variations de la tension |

</div>

La bobine et le condensateur **stockent** de l'énergie : la bobine sous forme magnétique, le condensateur sous forme électrique. En régime continu établi, une bobine se comporte comme un **fil**, un condensateur comme un **interrupteur ouvert**.

Deux résistances en **série** s'additionnent : $R_{\text{éq}} = R_1 + R_2$. En **dérivation**, ce sont les inverses qui s'additionnent : $\dfrac{1}{R_{\text{éq}}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$.

## Sources et interrupteurs parfaits

- Une **source parfaite de tension** impose sa tension quel que soit le courant demandé (modèle d'une batterie en bon état).
- Une **source parfaite de courant** impose son courant quelle que soit la tension.
- Un **interrupteur parfait** est soit fermé (tension nulle à ses bornes), soit ouvert (courant nul). Il ne consomme donc aucune puissance.
- La **diode** est un interrupteur commandé par le circuit : elle laisse passer le courant dans un seul sens.
- Le **transistor** est un interrupteur commandé par un signal : une petite commande (venant d'une carte microcontrôleur) ouvre ou ferme un circuit de puissance, par exemple celui d'un moteur.

## Signaux continus et alternatifs

- Une grandeur **périodique** se répète toutes les **périodes** $T$ (en s) ; sa **fréquence** vaut $f = \dfrac{1}{T}$ (en Hz). Le réseau électrique français est à 50 Hz.
- La **valeur moyenne** est ce que mesure un multimètre en position continue (DC). Une tension sinusoïdale a une moyenne nulle.
- La **valeur efficace** est la valeur continue qui produirait le même échauffement dans une résistance. Pour une sinusoïde d'amplitude $U_{\max}$ :

$$U_{\text{eff}} = \dfrac{U_{\max}}{\sqrt{2}}$$

Les 230 V du secteur sont une valeur efficace : l'amplitude vaut environ 325 V.

- Le réseau domestique est **monophasé** (une phase et un neutre). L'industrie utilise le **triphasé** : trois tensions décalées d'un tiers de période, qui transportent plus de puissance avec moins de cuivre et font tourner facilement les moteurs.

## Le principe de superposition

Dans un circuit qui ne contient que des composants linéaires (résistances, bobines, condensateurs), l'effet de plusieurs sources est la **somme** des effets de chaque source prise seule, les autres étant éteintes (source de tension remplacée par un fil, source de courant par un interrupteur ouvert). Cela permet de découper un problème compliqué en problèmes simples.

## Exemple guidé

Une batterie de 12 V alimente deux lampes en dérivation, de résistances $R_1 = 6\ \Omega$ et $R_2 = 12\ \Omega$. Calcule le courant dans chaque lampe, le courant fourni et la puissance de la batterie.

1. **Tension** : les lampes sont en dérivation sur la batterie, donc chacune reçoit 12 V (loi des mailles).
2. **Loi d'Ohm** : $I_1 = \dfrac{12}{6} = 2$ A et $I_2 = \dfrac{12}{12} = 1$ A.
3. **Loi des nœuds** : la batterie fournit $I = I_1 + I_2 = 3$ A.
4. **Puissance** : $P = U \times I = 12 \times 3 = 36$ W.
5. **Vérification** : $R_{\text{éq}} = \dfrac{6 \times 12}{6 + 12} = 4\ \Omega$ et $\dfrac{12}{4} = 3$ A.
6. **Conclusion** : <mark>2 A dans la première lampe, 1 A dans la seconde, 3 A fournis par la batterie, qui délivre 36 W</mark>.

## Les pièges

- **Additionner des tensions en dérivation** : elles sont égales, ce sont les courants qui s'additionnent.
- **Oublier le signe** dans la loi des mailles : une flèche contre le sens du parcours compte négativement.
- **Confondre amplitude et valeur efficace** : 230 V n'est pas la tension maximale du secteur.
- **Croire qu'un condensateur laisse passer le continu** : en régime établi, il bloque le courant.
- **Mal brancher les appareils** : voltmètre en dérivation, ampèremètre en série.
