---
titre: Énergie cinétique, potentielle et mécanique
court: Énergie mécanique
description: Énergie cinétique, travail d'une force constante, théorème de l'énergie cinétique, énergie potentielle de pesanteur, conservation et dissipation de l'énergie mécanique, avec l'image de deux seaux d'eau. Exercices corrigés. Première spécialité physique-chimie.
ordre: 12
publie: 2026-11-24T01:31:00
video:
  youtube: ""
piege: "**Dans $E_c = \\frac{1}{2}mv^2$, la vitesse est au carré.** Rouler deux fois plus vite, c'est quatre fois plus d'énergie cinétique, donc environ quatre fois plus de distance pour freiner."
pdf:
  cours: /pdf/physique/premiere/energie-mecanique-cours.pdf
  fiche: /pdf/physique/premiere/energie-mecanique-fiche.pdf
  exercices: /pdf/physique/premiere/energie-mecanique-exercices.pdf
suivant: ondes-mecaniques
---

## Le problème

Un skateur s'élance du haut d'une rampe. En bas, il va vite. Il remonte de l'autre côté, ralentit, s'arrête un instant, redescend. S'il ne pousse jamais, il remonte un peu moins haut à chaque aller-retour. Quelque chose se transforme, et quelque chose se perd.

## L'idée : deux seaux d'eau

Imagine deux seaux. L'un s'appelle **hauteur**, l'autre **vitesse**. Le skateur verse sans cesse l'eau de l'un dans l'autre :

- en descendant, le seau hauteur se vide dans le seau vitesse ;
- en remontant, c'est l'inverse.

La quantité totale d'eau, c'est l'**énergie mécanique**. Sans frottement, elle ne change jamais. Avec des frottements, <mark>un peu d'eau fuit à chaque transvasement</mark> : elle ne disparaît pas, elle chauffe les roues et l'air.

## L'énergie cinétique

<div class="encadre">

Un système de masse $m$ en translation à la vitesse $v$ possède l'énergie cinétique

$$
E_c = \frac{1}{2}\,\corange{m}\,\cbleu{v}^2
$$

$E_c$ en joules, $m$ en kilogrammes, $v$ en $\mathrm{m \cdot s^{-1}}$.

</div>

## Le travail d'une force

Une force fait varier l'énergie d'un système quand son point d'application se déplace. Pour une force $\vec{F}$ constante, sur un déplacement rectiligne de A à B :

$$
W_{AB}(\vec{F}) = \vec{F} \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha
$$

avec $\alpha$ l'angle entre la force et le déplacement.

- $\alpha < 90°$ : travail **moteur** (positif), la force aide le mouvement.
- $\alpha = 90°$ : travail **nul**, la force ne change pas l'énergie.
- $\alpha > 90°$ : travail **résistant** (négatif), la force freine.

**Travail du poids.** Avec un axe $z$ vertical vers le haut : $W_{AB}(\vec{P}) = m\,g\,(z_A - z_B)$. Il ne dépend que de la différence d'altitude, pas du chemin suivi.

**Travail d'une force de frottement** constante, opposée au déplacement : $W_{AB}(\vec{f}) = -f \times AB$.

## Le théorème de l'énergie cinétique

<div class="encadre">

La variation d'énergie cinétique d'un système entre A et B est égale à la somme des travaux des forces qui s'exercent sur lui :

$$
E_c(B) - E_c(A) = \sum W_{AB}(\vec{F})
$$

</div>

## L'énergie potentielle de pesanteur

Le poids a une propriété précieuse : son travail ne dépend pas du chemin. On dit que c'est une force **conservative**. On lui associe une énergie stockée, l'énergie potentielle de pesanteur :

$$
E_{pp} = m\,g\,z
$$

avec $z$ l'altitude, l'axe étant vertical vers le haut. Le choix de l'origine de $z$ est libre : seules les variations de $E_{pp}$ comptent. On a $W_{AB}(\vec{P}) = -\Delta E_{pp} = E_{pp}(A) - E_{pp}(B)$.

## L'énergie mécanique

<div class="encadre">

$$
E_m = E_c + E_{pp}
$$

- Si le système n'est soumis qu'à des forces conservatives (ou à des forces qui ne travaillent pas), **$E_m$ se conserve**.
- Si des forces non conservatives travaillent (frottements), $\Delta E_m = W(\text{forces non conservatives})$. Avec des frottements, $E_m$ **diminue** : l'énergie perdue est dissipée en énergie thermique.

</div>

Exemple : une balle lâchée sans vitesse d'une hauteur $h$, sans frottement. En haut, $E_m = mgh$. En bas, $E_m = \frac{1}{2}mv^2$. Donc $v = \sqrt{2gh}$, indépendante de la masse. De 20 m, $v = \sqrt{2 \times 9{,}8 \times 20} \approx 20\ \mathrm{m \cdot s^{-1}}$, soit environ $72\ \mathrm{km \cdot h^{-1}}$.

<div class="labo" data-labo="energie"></div>

## Exemple guidé

Un skateur de 50 kg part sans vitesse du haut d'une rampe de 3,0 m. On néglige d'abord les frottements. Quelle est sa vitesse en bas ? Puis il ne remonte qu'à 2,7 m de l'autre côté : quelle énergie a-t-il perdue ?

1. **En haut** : $E_c = 0$ et $E_{pp} = mgh = 50 \times 9{,}8 \times 3{,}0 = 1\,470\ \mathrm{J}$.
2. **En bas**, sans frottements, l'énergie mécanique se conserve : $\frac{1}{2}mv^2 = mgh$, donc $v = \sqrt{2gh} = \sqrt{2 \times 9{,}8 \times 3{,}0} \approx 7{,}7\ \mathrm{m/s}$.
3. **De l'autre côté**, il s'arrête à 2,7 m : son énergie mécanique vaut $50 \times 9{,}8 \times 2{,}7 = 1\,323\ \mathrm{J}$.
4. **L'énergie perdue** : $1\,470 - 1\,323 = 147\ \mathrm{J}$. C'est le travail des frottements.

La masse disparaît du calcul de la vitesse : sans frottements, un skateur léger et un lourd arrivent en bas à la même vitesse.

## Deuxième exemple guidé, commenté : la distance de freinage

Une voiture de 1 000 kg roule à 50 km/h. Le conducteur freine : la route exerce sur les pneus une force de frottement constante de 7 000 N, opposée au mouvement. Quelle distance la voiture parcourt-elle avant de s'arrêter ? Et à 100 km/h ?

1. **La vitesse en m/s** : $50\ \mathrm{km/h} = \frac{50}{3{,}6} \approx 13{,}9\ \mathrm{m/s}$.
   *Commentaire : dans $E_c$, la vitesse est toujours en m/s. Avec des km/h, le résultat serait faux d'un facteur 13.*
2. **L'énergie cinétique au départ** : $E_c = \frac{1}{2} \times 1\,000 \times 13{,}9^2 \approx 96\,500\ \mathrm{J}$. À l'arrivée, la voiture est arrêtée : $E_c = 0$.
3. **Le théorème de l'énergie cinétique** : $\Delta E_c = W(\vec{f})$. La force est opposée au déplacement $d$, donc son travail est $-f \times d$. Le poids et la réaction de la route sont perpendiculaires au déplacement et ne travaillent pas. On écrit : $0 - 96\,500 = -7\,000 \times d$.
   *Commentaire : c'est le bon outil ici, puisqu'on connaît une force et qu'on cherche une distance, sans s'intéresser à la durée.*
4. **La distance** : $d = \frac{96\,500}{7\,000} \approx 14\ \mathrm{m}$.
5. **À 100 km/h** : la vitesse double, donc l'énergie cinétique est multipliée par 4, et la distance aussi : environ 55 m.
   *Commentaire : c'est la raison physique des limitations de vitesse près des écoles. Rouler deux fois plus vite, c'est quatre fois plus de distance pour s'arrêter, sans compter le temps de réaction.*

## Retour au problème

<mark>L'énergie potentielle se transforme en énergie cinétique, puis l'inverse.</mark> Ce qui se perd à chaque aller-retour part en chaleur à cause des frottements des roues et de l'air : l'énergie mécanique diminue, et il remonte un peu moins haut.

## Les pièges

- La vitesse est **au carré** dans $E_c$ et doit être en $\mathrm{m \cdot s^{-1}}$.
- Le travail du poids ne dépend que de la **différence d'altitude**.
- La réaction normale d'un support, perpendiculaire au déplacement, ne travaille pas.
- Avec des frottements, l'énergie mécanique **n'est pas conservée**, l'énergie totale si.
