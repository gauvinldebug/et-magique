---
titre: "Comment décrire et mesurer ce qui se passe dans un circuit électrique ?"
court: "Circuits et grandeurs électriques"
description: "Physique-chimie et mathématiques première STI2D, énergie électrique : schéma et symboles, conventions générateur et récepteur, tension et intensité, ampèremètre, voltmètre, oscilloscope, grandeurs périodiques, valeur moyenne, valeur efficace, composantes continue et alternative, grandeurs sinusoïdales, loi des nœuds, loi des mailles. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**La valeur efficace d'une tension sinusoïdale n'est pas son maximum.** Les 230 V du réseau sont une valeur efficace : la tension monte en réalité jusqu'à 230 × √2 ≈ 325 V. Et la valeur moyenne d'une tension alternative sinusoïdale est nulle, ce qui ne veut pas dire qu'elle ne transporte rien."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/circuits-et-grandeurs-electriques-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/circuits-et-grandeurs-electriques-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/circuits-et-grandeurs-electriques-exercices.pdf
suivant: puissance-electrique-loi-d-ohm-et-effet-joule
---

## Ce que tu vas comprendre

Les systèmes techniques sont pleins de circuits : alimentation d'un ordinateur, variateur d'un moteur, chargeur de batterie. Ce chapitre apprend à **schématiser** un circuit, à **orienter** tensions et intensités, à **mesurer** avec les bons appareils, à décrire les **signaux variables** (valeur moyenne, valeur efficace) et à utiliser les deux lois fondamentales : **loi des nœuds** et **loi des mailles**.

## L'idée : l'eau dans des tuyaux

Le courant électrique ressemble à de l'eau qui circule dans des tuyaux. L'**intensité**, c'est le débit d'eau. La **tension**, c'est la différence de pression entre deux points : c'est elle qui pousse l'eau. À un embranchement, ce qui arrive repart (loi des nœuds) ; sur une boucle fermée, en revenant au point de départ, on retrouve la même pression (loi des mailles).

## Les mots du sujet

<div class="encadre">

- **Intensité** $i$ en ampères (A) : débit de charges électriques ; se mesure avec un **ampèremètre** branché **en série**.
- **Tension** $u_{AB} = v_A - v_B$ en volts (V) : différence de potentiel entre deux points ; se mesure avec un **voltmètre** branché **en dérivation**.
- **Dipôle** : composant à deux bornes (résistor, bobine, condensateur, diode, moteur, pile).
- **Nœud** : point où se rejoignent au moins trois fils ; **maille** : boucle fermée du circuit.
- **Grandeur périodique** : qui se répète identique à elle-même toutes les périodes $T$ ; **fréquence** $f = \dfrac{1}{T}$ en hertz.

</div>

## 1. Schémas et conventions

On note en minuscules les **valeurs instantanées** ($u(t)$, $i(t)$), en majuscules les valeurs **moyennes** ($U_{moy}$) ou **efficaces** ($U$, $I$).

On représente $u_{AB}$ par une **flèche** dirigée vers $A$, et $i$ par une flèche sur le fil. Deux conventions :

- **convention récepteur** : flèches de $u$ et de $i$ en sens **opposés** ;
- **convention générateur** : flèches de $u$ et de $i$ dans le **même sens**.

Avec la convention choisie, la puissance $p = u \times i$ indique le comportement : en convention récepteur, $p > 0$ signifie que le dipôle **reçoit** de l'énergie ; $p < 0$ qu'il en **fournit**. Une batterie est générateur quand elle alimente un moteur, récepteur quand on la recharge.

Sur les schémas, on indique uniquement la borne **COM** des appareils de mesure. Un **oscilloscope** ou une carte d'acquisition mesure une **tension** : il se branche en dérivation.

## 2. Grandeurs périodiques

Pour une tension périodique de période $T$ :

- **valeur moyenne** $U_{moy}$ : moyenne de $u(t)$ sur une période ; géométriquement, l'aire algébrique sous la courbe sur une période, divisée par $T$. Elle se mesure en position **DC** du multimètre.
- **composante continue** : c'est $U_{moy}$ ; **composante alternative** : $u(t) - U_{moy}$, de valeur moyenne nulle.
- **valeur efficace** $U$ : valeur de la tension continue qui produirait le même échauffement dans une résistance. Elle se mesure en position **AC+DC** (ou TRMS).

Pour une tension **sinusoïdale** $u(t) = U_{max} \sin(\omega t)$ de pulsation $\omega = 2\pi f$ :

$$
U_{moy} = 0 \qquad U = \frac{U_{max}}{\sqrt{2}}
$$

Le réseau domestique : $U = 230$ V, $f = 50$ Hz, $U_{max} \approx 325$ V.

## 3. Loi des nœuds et loi des mailles

**Loi des nœuds** : la somme des intensités qui arrivent à un nœud est égale à la somme des intensités qui en repartent.

$$
i_1 = i_2 + i_3
$$

**Loi des mailles** : en parcourant une maille dans un sens choisi, la somme algébrique des tensions est nulle. On compte $+$ une tension dont la flèche est dans le sens du parcours, $-$ sinon.

$$
u_G - u_1 - u_2 = 0
$$

Ces lois restent vraies à **chaque instant**, même pour des signaux variables.

## 4. Sécurité électrique

Le danger vient du **courant** qui traverse le corps : quelques dizaines de milliampères peuvent être mortels. On ne travaille jamais sous tension, on vérifie l'absence de tension, on utilise des appareils et cordons isolés, et l'installation domestique est protégée par un **disjoncteur différentiel** de 30 mA.

## Exemple guidé

Un circuit : un générateur de tension $u_G = 12$ V alimente une lampe en série avec un ensemble de deux résistors en parallèle. On mesure $u_{lampe} = 7{,}5$ V, $i = 0{,}6$ A dans la branche principale et $i_1 = 0{,}25$ A dans un des résistors.

1. **Maille** : $u_G = u_{lampe} + u_R$, donc $u_R = 12 - 7{,}5 = 4{,}5$ V.
2. **Nœud** : $i = i_1 + i_2$, donc $i_2 = 0{,}6 - 0{,}25 = 0{,}35$ A.
3. **Puissance de la lampe** : $7{,}5 \times 0{,}6 = 4{,}5$ W reçus (convention récepteur, $p > 0$).

## Deuxième exemple guidé, commenté

**a) La tension du secteur.** La prise délivre une tension sinusoïdale de valeur efficace 230 V et de fréquence 50 Hz.

1. **Période** : $T = \dfrac{1}{f} = \dfrac{1}{50} = 0{,}020$ s, soit 20 ms.
2. **Valeur maximale** : $U_{max} = U_{eff} \times \sqrt{2} = 230 \times \sqrt{2} \approx 325$ V.

*Commentaire* : la tension n'est jamais « bloquée » à 230 V : elle oscille entre $-325$ V et $+325$ V, cinquante fois par seconde. La valeur efficace de 230 V est celle d'une tension continue qui chaufferait un radiateur de la même façon. C'est pourquoi un multimètre en position « AC » affiche 230 V.

**b) La multiprise surchargée.** Sur une multiprise de 16 A, on branche une bouilloire de 2 000 W, un radiateur de 2 000 W et un fer à repasser de 1 500 W.

1. **Puissance totale** : les appareils sont en **parallèle**, leurs puissances s'ajoutent : 5 500 W.
2. **Intensité** dans le câble de la multiprise : $I = \dfrac{5\,500}{230} \approx 23{,}9$ A.
3. **Conclusion** : c'est bien plus que les 16 A admis. Le câble chauffe, et c'est un risque d'incendie.

*Commentaire* : c'est la loi des nœuds en action : toutes les intensités des branches se rejoignent dans le fil principal. Chaque appareil, pris seul, est sans danger ; c'est leur somme qui pose problème. Le disjoncteur du tableau électrique est justement calibré pour couper avant que les câbles ne surchauffent.

## Les pièges

- Brancher un ampèremètre en dérivation : on le met en série.
- Confondre valeur maximale, valeur moyenne et valeur efficace.
- Oublier les signes dans la loi des mailles.
