---
titre: "Réversibilité et stockage de l'énergie"
court: "Réversibilité et stockage"
description: "La chaîne de puissance en SI terminale : sens de transmission de la puissance, constituants réversibles et irréversibles (moteur, réducteur roue et vis sans fin, convertisseur, diode), fonctionnement moteur et générateur, freinage récupératif, stockage de l'énergie (batterie, supercondensateur, volant d'inertie, énergie potentielle), énergie cinétique et potentielle, bilan d'énergie et rendement global. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 7
publie: 2026-11-28T23:03:00
video:
  youtube: ""
piege: "**Une chaîne n'est réversible que si chacun de ses maillons l'est.** Un moteur électrique peut devenir génératrice, mais si un seul constituant de la chaîne, un réducteur à roue et vis sans fin irréversible ou un pont de diodes, bloque le retour, l'énergie ne remonte pas jusqu'à la batterie."
pdf:
  cours: /pdf/si/terminale/reversibilite-et-stockage-energie-cours.pdf
  fiche: /pdf/si/terminale/reversibilite-et-stockage-energie-fiche.pdf
  exercices: /pdf/si/terminale/reversibilite-et-stockage-energie-exercices.pdf
suivant: programmer-et-intelligence-artificielle
---

## Ce que tu vas comprendre

Quand une voiture électrique freine, son moteur recharge la batterie. Quand un ascenseur descend chargé, il peut renvoyer de l'énergie au réseau. Mais un portail à vis sans fin ne s'ouvre pas quand on le pousse à la main. Pourquoi certaines chaînes de puissance peuvent-elles fonctionner dans les deux sens et pas d'autres ? Et où stocke-t-on l'énergie récupérée ?

## L'idée : la rue à double sens

Une chaîne de puissance est une rue que l'énergie emprunte. Dans une **rue à double sens**, l'énergie va de la batterie vers la roue quand on accélère, et de la roue vers la batterie quand on freine. Il suffit qu'**un seul tronçon** soit à sens unique pour que le retour soit impossible.

## Le sens de transmission de la puissance

La puissance mécanique s'écrit $P = C \times \omega$ (couple en N·m, vitesse angulaire en rad/s) ou $P = F \times v$ ; la puissance électrique $P = U \times I$. Le **signe** de ce produit indique le sens :

- $P > 0$ : la puissance va de la source vers la charge, fonctionnement **moteur** ;
- $P < 0$ : la puissance remonte de la charge vers la source, fonctionnement **générateur** (ou frein).

On représente souvent ces cas dans un plan couple-vitesse en **quatre quadrants** : avancer ou reculer, en accélérant ou en freinant.

## Réversible ou irréversible

<div class="encadre">

| Constituant | Réversible ? |
|---|---|
| moteur à courant continu, moteur synchrone | oui : il devient génératrice s'il est entraîné |
| engrenage, poulie-courroie, pignon-crémaillère | oui |
| roue et vis sans fin à fort rapport | souvent non : la roue ne peut pas entraîner la vis |
| système vis-écrou à faible pas | souvent non |
| convertisseur (hacheur réversible, onduleur) | oui s'il est conçu pour |
| pont de diodes | non : le courant ne passe que dans un sens |

</div>

L'irréversibilité n'est pas toujours un défaut : un **portail** ou un **cric** à vis sans fin reste en position sans frein, même poussé par le vent ou la charge. C'est une sécurité.

## Le freinage récupératif

Quand un véhicule électrique ralentit, la roue entraîne le moteur, qui fonctionne en **génératrice**. Le convertisseur réversible renvoie le courant vers la batterie. L'énergie cinétique, au lieu d'être perdue en chaleur dans les freins, est en partie **récupérée**. Si la batterie est pleine, l'énergie est dissipée dans une résistance ou par les freins classiques.

## Les énergies mécaniques

- **Énergie cinétique** d'un solide en translation : $E_c = \dfrac{1}{2} m v^2$. En rotation : $E_c = \dfrac{1}{2} J \omega^2$, où $J$ est le moment d'inertie (kg·m²).
- **Énergie potentielle de pesanteur** : $E_p = m g h$.

Un **bilan d'énergie** s'écrit : énergie fournie = énergie utile + pertes. Le **rendement** d'un constituant est $\eta = \dfrac{P_{\text{sortie}}}{P_{\text{entrée}}}$ ; celui d'une chaîne est le **produit** des rendements : $\eta = \eta_1 \times \eta_2 \times \eta_3$.

## Stocker l'énergie

<div class="encadre">

| Stockage | Forme | Usage typique |
|---|---|---|
| **batterie** (lithium-ion, plomb) | chimique | véhicules, objets nomades : beaucoup d'énergie |
| **supercondensateur** | électrique | bus, grues : charges et décharges très rapides |
| **volant d'inertie** | cinétique de rotation | lissage de puissance, onduleurs |
| **réservoir en hauteur**, contrepoids | potentielle | stations de pompage, ascenseurs |
| **air comprimé**, ressort | potentielle élastique | outils, jouets |

</div>

On les compare par leur **énergie stockée** (combien) et leur **puissance** (à quelle vitesse on peut charger ou décharger). Une batterie stocke beaucoup mais se charge lentement ; un supercondensateur stocke peu mais encaisse un freinage brutal.

## Exemple guidé

Une voiture électrique de 1 500 kg roule à 72 km/h et freine jusqu'à l'arrêt. La chaîne de récupération (roue, réducteur, moteur en génératrice, convertisseur, batterie) a un rendement global de 0,6. Quelle énergie revient à la batterie ?

1. **Vitesse** : $72$ km/h $= 20$ m/s.
2. **Énergie cinétique** : $E_c = \dfrac{1}{2} \times 1\,500 \times 20^2 = 300\,000$ J.
3. **Énergie récupérée** : $0{,}6 \times 300\,000 = 180\,000$ J.
4. **Ordre de grandeur** : $180\,000$ J $= 0{,}05$ kWh, de quoi rouler quelques centaines de mètres.
5. **Conclusion** : <mark>180 kJ reviennent à la batterie ; cela n'est possible que parce que chaque constituant de la chaîne est réversible</mark>.

## Les pièges

- **Croire qu'un moteur suffit à rendre la chaîne réversible** : un seul constituant irréversible bloque tout.
- **Voir l'irréversibilité comme un défaut** : elle maintient une charge en position sans frein.
- **Oublier de convertir les km/h en m/s** dans $E_c$.
- **Additionner les rendements** au lieu de les multiplier.
- **Confondre énergie et puissance** d'un stockage : beaucoup d'énergie ne veut pas dire charge rapide.
