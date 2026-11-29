---
titre: "L'énergie dans les locaux : isolation thermique"
court: "Isolation thermique"
description: "Bac STAV, module S1 : gérer l'énergie dans un local professionnel. Température et énergie interne, capacité thermique massique et ΔU = m × c × ΔT, sens des transferts thermiques, conduction, convection et rayonnement, flux thermique, résistance thermique d'une paroi et parois en série, bilan énergétique d'un bâtiment, diagnostic de performance énergétique. Exercices corrigés. Bac STAV, module S1."
ordre: 5
publie: 2026-11-28T20:01:00
video:
  youtube: ""
piege: "**On ne stocke pas de « chaleur ».** Un corps stocke de l'énergie interne ; la chaleur, c'est un transfert, qui va toujours spontanément du corps le plus chaud vers le plus froid. Dire qu'un isolant « bloque le froid » est faux : il freine la fuite de l'énergie vers l'extérieur."
pdf:
  cours: /pdf/ressources-alimentation/premiere/isolation-thermique-des-locaux-cours.pdf
  fiche: /pdf/ressources-alimentation/premiere/isolation-thermique-des-locaux-fiche.pdf
  exercices: /pdf/ressources-alimentation/premiere/isolation-thermique-des-locaux-exercices.pdf
suivant: raisonner-les-consommations-electriques
---

## Ce que tu vas comprendre

Une serre, une salle de traite, une chambre froide, un atelier de transformation : tous ces locaux doivent être gardés à la bonne température. Chauffer ou refroidir coûte cher, et une grande partie de l'énergie s'échappe par les murs, le toit et les fenêtres. Comment calcule-t-on l'énergie nécessaire, et comment limiter les pertes ?

## L'idée : la baignoire qui fuit

Un local chauffé, c'est une baignoire dont on veut garder le niveau. Le chauffage, c'est le robinet ; les murs, le toit et les fenêtres sont des fuites. Si les fuites sont grandes, il faut ouvrir le robinet en grand pour garder le même niveau.

**Isoler**, c'est boucher les fuites. On ne fabrique pas de chaleur en plus : on en perd moins, donc on peut fermer le robinet.

## Température et énergie interne

La **température** traduit l'**agitation** des particules qui composent la matière : plus elles s'agitent, plus la température est élevée. On la mesure en degrés Celsius (°C) ou en kelvins (K) : $T(\text{K}) = \theta(°\text{C}) + 273$.

Un corps qui reçoit de l'énergie s'échauffe : cette énergie est stockée sous forme d'**énergie interne** $U$.

<div class="encadre">

Sans changement d'état, la variation d'énergie interne d'un solide ou d'un liquide vaut

$$
\Delta U = m \times c \times \Delta T
$$

avec $m$ en kg, $\Delta T$ en °C (ou en K, c'est le même écart) et $c$ la **capacité thermique massique** en J/(kg·°C) : l'énergie qu'il faut pour échauffer 1 kg de 1 °C.

</div>

L'eau a une capacité thermique très élevée : $c = 4\,180$ J/(kg·°C). C'est pour cela qu'elle sert à stocker l'énergie (ballon d'eau chaude, radiateurs) et qu'elle met longtemps à refroidir.

## Les transferts thermiques

Un **transfert thermique** se fait toujours spontanément du corps **chaud** vers le corps **froid**, jusqu'à ce que les températures s'égalisent. Il existe trois modes :

<div class="encadre">

- **Conduction** : de proche en proche dans la matière, sans déplacement de matière (la chaleur traverse un mur, une casserole).
- **Convection** : par déplacement d'un fluide, l'air chaud monte, l'air froid descend (le radiateur chauffe une pièce).
- **Rayonnement** : par des ondes, même dans le vide (le Soleil chauffe une serre, une lampe infrarouge chauffe des porcelets).

</div>

Un matériau **conducteur** (métal, béton, verre) laisse bien passer les transferts par conduction ; un **isolant** (laine de verre, laine de bois, polystyrène, air immobile) les freine. On compare les matériaux avec leur **conductivité thermique** $\lambda$, en W/(m·°C) : plus elle est petite, plus le matériau est isolant.

## Flux thermique et résistance thermique

Le **flux thermique** $\Phi$ est la **puissance** transférée à travers une paroi, en watts (W). Il est d'autant plus grand que l'écart de température entre les deux faces est grand.

<div class="encadre">

La **résistance thermique** d'une paroi est

$$
R_\text{th} = \frac{\Delta T}{\Phi} \quad \text{(en °C/W, ou K/W)}
$$

Pour une paroi plane d'épaisseur $e$ (m), de surface $S$ (m²) et de conductivité $\lambda$ : $R_\text{th} = \dfrac{e}{\lambda \times S}$.

Pour plusieurs couches collées les unes aux autres, les résistances **s'additionnent** : $R_\text{totale} = R_1 + R_2 + \cdots$

</div>

On en déduit les pertes : $\Phi = \dfrac{\Delta T}{R_\text{th}}$. Une résistance thermique élevée, ce sont des fuites faibles.

## Le bilan énergétique d'un local

Pour garder une température constante, la puissance de chauffage doit **compenser** les pertes par les parois et par la ventilation. L'énergie consommée sur une durée $\Delta t$ vaut $E = \Phi \times \Delta t$.

Le **diagnostic de performance énergétique** (DPE) classe un bâtiment de A (très économe) à G (très énergivore) selon sa consommation d'énergie par m² et par an, et ses émissions de gaz à effet de serre. Il oriente les travaux : isoler les combles d'abord (l'air chaud monte), puis les murs, changer les fenêtres, réduire les infiltrations d'air.

Les **équipements** qui règlent l'ambiance d'un local sont les systèmes de chauffage (fioul, gaz, électricité, bois et biomasse), de froid (climatisation, chambres froides) et de ventilation.

## Exemple guidé

Le mur d'un atelier mesure 20 m². Il est fait de 20 cm de béton ($\lambda = 2{,}0$) doublé de 10 cm de laine de bois ($\lambda = 0{,}040$). Il fait 20 °C dedans et 0 °C dehors. Quelle puissance traverse le mur ? Et sans l'isolant ?

1. **Béton** : $R_1 = \dfrac{0{,}20}{2{,}0 \times 20} = 0{,}005$ °C/W.
2. **Isolant** : $R_2 = \dfrac{0{,}10}{0{,}040 \times 20} = 0{,}125$ °C/W.
3. **Total** : $R = 0{,}005 + 0{,}125 = 0{,}130$ °C/W.
4. **Pertes** : $\Phi = \dfrac{20}{0{,}130} \approx 154$ W. Sans isolant : $\Phi = \dfrac{20}{0{,}005} = 4\,000$ W.
5. **Conclusion** : <mark>avec 10 cm d'isolant, les pertes du mur passent de 4 000 W à environ 150 W, soit environ 26 fois moins</mark>.

## Les pièges

- **Parler d'« énergie thermique stockée »** : on dit énergie interne, et transfert thermique pour l'échange.
- **Croire que le froid se transmet** : c'est l'énergie qui part du chaud vers le froid.
- **Confondre conductivité et résistance** : un bon isolant a une conductivité faible et une résistance élevée.
- **Oublier de convertir les centimètres en mètres** dans $e / (\lambda S)$.
- **Appliquer $\Delta U = mc\Delta T$ pendant un changement d'état** : la glace qui fond reçoit de l'énergie sans changer de température.
