---
titre: "L'électricité comme source d'énergie : piles et accumulateurs"
court: "Piles et accumulateurs"
description: "Bac STAV, module S1 : oxydant et réducteur, couple oxydant/réducteur et demi-équations, réaction d'oxydoréduction, échelle des potentiels standards, fonctionnement d'une pile, d'un accumulateur et d'une pile à combustible, charge et décharge, capacité en Ah, quantité d'électricité et constante de Faraday, énergie stockée et autonomie d'un véhicule électrique. Exercices corrigés. Bac STAV, module S1."
ordre: 8
publie: 2026-11-28T21:04:00
video:
  youtube: ""
piege: "**Un oxydant capte des électrons, un réducteur en cède.** Le mot trompe : c'est le réducteur qui est oxydé. Dans une pile, le réducteur cède ses électrons à la borne négative, ils traversent le circuit et rejoignent l'oxydant à la borne positive."
pdf:
  cours: /pdf/ressources-alimentation/terminale/piles-et-accumulateurs-cours.pdf
  fiche: /pdf/ressources-alimentation/terminale/piles-et-accumulateurs-fiche.pdf
  exercices: /pdf/ressources-alimentation/terminale/piles-et-accumulateurs-exercices.pdf
---

## Ce que tu vas comprendre

Robots de traite, clôtures électriques, petits tracteurs et utilitaires électriques : les batteries prennent une place croissante à la ferme. D'où vient l'énergie d'une pile, quelle différence avec une batterie rechargeable, et comment calculer l'autonomie d'un véhicule électrique ?

## L'idée : la course de relais des électrons

Une pile, c'est un relais : d'un côté, une espèce chimique (le **réducteur**) a des électrons à donner ; de l'autre, une espèce (l'**oxydant**) veut en recevoir. Si on les mettait en contact, l'échange se ferait sur place et ne servirait à rien. Dans une pile, on les **sépare** : les électrons sont obligés de passer par un fil, et en chemin, ils font tourner un moteur ou allument une lampe.

## Oxydants et réducteurs

<div class="encadre">

- Un **oxydant** est une espèce capable de **capter** un ou plusieurs électrons ; un **réducteur** est capable d'en **céder**.
- Un oxydant et un réducteur liés forment un **couple** Ox/Red, avec une **demi-équation** : $\text{Cu}^{2+} + 2\,e^- = \text{Cu}$ ; $\text{Zn}^{2+} + 2\,e^- = \text{Zn}$.
- Une **réaction d'oxydoréduction** est un transfert d'électrons du réducteur d'un couple vers l'oxydant d'un autre : $\text{Cu}^{2+} + \text{Zn} \rightarrow \text{Cu} + \text{Zn}^{2+}$.
- Le réducteur qui cède ses électrons est **oxydé** ; l'oxydant qui les capte est **réduit**.

</div>

**L'échelle des potentiels standards** classe les couples : plus le potentiel est élevé, plus l'oxydant est fort ; plus il est bas, plus le réducteur est fort. La réaction spontanée se fait entre l'**oxydant le plus fort** et le **réducteur le plus fort**. Avec $E°(\text{Cu}^{2+}/\text{Cu}) = 0{,}34$ V et $E°(\text{Zn}^{2+}/\text{Zn}) = -0{,}76$ V, ce sont les ions cuivre qui oxydent le zinc, pas l'inverse. On peut le vérifier en plongeant une lame de zinc dans une solution bleue de sulfate de cuivre : du cuivre se dépose et la solution se décolore.

## La pile

Dans une pile **zinc-cuivre**, les deux couples sont séparés et reliés par un fil et par un pont salin.

<div class="etape o">

- À la **borne négative** (zinc) : le zinc est oxydé, $\text{Zn} \rightarrow \text{Zn}^{2+} + 2\,e^-$. Il cède des électrons.
- Les électrons circulent dans le **circuit extérieur**, de la borne $-$ vers la borne $+$.
- À la **borne positive** (cuivre) : les ions cuivre sont réduits, $\text{Cu}^{2+} + 2\,e^- \rightarrow \text{Cu}$.

</div>

La pile convertit de l'**énergie chimique** en **énergie électrique** (et un peu en chaleur). Elle s'arrête quand un réactif est épuisé : elle est alors « usée ».

## Accumulateurs et piles à combustible

- Un **accumulateur** (batterie au plomb, lithium-ion) est une pile **rechargeable**. Pendant la **décharge**, il fonctionne comme une pile ; pendant la **charge**, un générateur force la réaction inverse et l'énergie électrique est stockée sous forme chimique.
- Une **pile à combustible** est alimentée en continu en réactifs : le **dihydrogène** et le **dioxygène** de l'air réagissent pour donner de l'eau, $2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$, en produisant de l'électricité. Elle ne rejette que de l'eau, mais il faut produire et stocker l'hydrogène.

## Capacité, énergie et autonomie

<div class="encadre">

- La **quantité d'électricité** débitée par un courant constant $I$ pendant $\Delta t$ est $Q = I \times \Delta t$, en coulombs (C) si $\Delta t$ est en secondes, ou en **ampères-heures** (Ah) si $\Delta t$ est en heures. $1$ Ah $= 3\,600$ C.
- La **capacité** d'une batterie est la quantité d'électricité qu'elle peut fournir.
- **Énergie stockée** : $E = U \times Q$, en wattheures (Wh) avec $U$ en V et $Q$ en Ah.
- Une mole d'électrons porte une charge égale à la **constante de Faraday**, $F = 96\,500$ C/mol ; un électron porte $e = 1{,}6 \times 10^{-19}$ C.

</div>

Pour bien utiliser une batterie, on respecte le **courant de charge** conseillé par le fabricant et le **courant de décharge maximal**, sous peine de l'abîmer ou de la faire chauffer dangereusement.

Le moteur électrique a un rendement d'environ 90 %, bien meilleur que le moteur thermique. Mais la fabrication des batteries demande des métaux (lithium, cobalt, nickel) dont l'extraction a des impacts, et l'électricité doit elle-même être produite : le bilan dépend de toute la chaîne.

## Exemple guidé

Un petit tracteur électrique a une batterie de 48 V et de 200 Ah. Son moteur consomme en moyenne 4 kW. Quelle énergie stocke la batterie, et quelle est l'autonomie ?

1. **Énergie stockée** : $E = U \times Q = 48 \times 200 = 9\,600$ Wh $= 9{,}6$ kWh.
2. **Autonomie** : $\Delta t = \dfrac{E}{P} = \dfrac{9{,}6}{4} = 2{,}4$ h.
3. **Courant moyen** : $I = \dfrac{P}{U} = \dfrac{4\,000}{48} \approx 83$ A.
4. **Conclusion** : <mark>la batterie stocke 9,6 kWh et permet environ 2 h 24 min de travail</mark> (un peu moins en pratique, car on évite de décharger complètement une batterie).

## Les pièges

- **Inverser oxydant et réducteur** : l'oxydant capte les électrons.
- **Croire que les électrons traversent la solution** : dans la solution, ce sont les ions qui se déplacent ; les électrons passent par les fils.
- **Confondre Ah (quantité d'électricité) et Wh (énergie)** : on passe de l'un à l'autre en multipliant par la tension.
- **Oublier de convertir les heures en secondes** pour obtenir des coulombs.
- **Croire qu'un véhicule électrique n'a aucun impact** : la batterie et l'électricité ont leur propre bilan.
