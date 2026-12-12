---
titre: "Combien de temps un système autonome peut-il fonctionner ?"
court: "Puissance, énergie et batteries"
description: "Physique-chimie et mathématiques terminale STI2D, énergie : puissance instantanée comme dérivée de l'énergie, énergie comme aire sous la courbe de la puissance, calcul numérique au tableur ou en Python, durée de fonctionnement d'un système autonome, rendement, réversibilité d'un convertisseur, piles et accumulateurs, capacité en ampères-heures, énergie stockée, énergies massique et volumique, nombre de cycles. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**La capacité d'une batterie n'est pas une énergie.** Une batterie de 50 Ah stocke une quantité d'électricité ; pour avoir l'énergie, on multiplie par sa tension : 50 Ah × 12 V = 600 Wh. Deux batteries de même capacité mais de tensions différentes ne stockent pas la même énergie."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/puissance-energie-et-autonomie-des-batteries-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/puissance-energie-et-autonomie-des-batteries-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/puissance-energie-et-autonomie-des-batteries-exercices.pdf
suivant: regime-sinusoidal-puissances-et-reseau-electrique
---

## Ce que tu vas comprendre

Un drone, un vélo électrique, une trottinette, une voiture électrique : leur **autonomie** dépend de l'énergie stockée et de la puissance consommée. Ce chapitre relie précisément **puissance** et **énergie** grâce à la dérivée et à l'intégrale, présente les **piles** et **accumulateurs** et leurs caractéristiques, et apprend à estimer la **durée de fonctionnement** d'un système autonome.

## L'idée : le réservoir et le robinet

Une batterie est un réservoir d'énergie, la puissance consommée est le débit du robinet. Si le débit est constant, la durée est simplement le volume divisé par le débit. Si le débit change tout le temps, on additionne ce qui coule pendant chaque petit instant : c'est l'aire sous la courbe du débit.

## Les mots du sujet

<div class="encadre">

- **Puissance instantanée** $p(t)$ : limite de la puissance moyenne sur un intervalle infiniment petit, soit $p(t) = \dfrac{dE}{dt}$.
- **Pile** : générateur électrochimique **non rechargeable**. **Accumulateur** : générateur **rechargeable** ; une **batterie** est un assemblage d'accumulateurs.
- **Capacité** $Q$ en ampères-heures (Ah) : quantité d'électricité que la batterie peut débiter.
- **Énergie massique** (Wh/kg) et **volumique** (Wh/L) : énergie stockée par kilogramme ou par litre.
- **Convertisseur réversible** : qui peut fonctionner dans les deux sens (moteur et génératrice, batterie en charge et en décharge).

</div>

## 1. De la puissance à l'énergie, et retour

- Connaissant $E(t)$, on obtient la puissance en **dérivant** : $p(t) = E'(t)$.
- Connaissant $p(t)$, on obtient l'énergie échangée entre $t_1$ et $t_2$ comme l'**aire sous la courbe** de $p$ :

$$
E = \int_{t_1}^{t_2} p(t)\,dt
$$

Si la puissance est constante, l'aire est un rectangle : $E = P \times \Delta t$. Si la courbe est faite de segments, on additionne des rectangles et des trapèzes.

**Avec un tableur ou Python**, à partir d'un tableau de mesures $(t_i ; p_i)$ espacées de $\Delta t$, on approche l'énergie par la **méthode des rectangles** : $E \approx \sum p_i \times \Delta t$. Inversement, à partir de valeurs $E_i$, on approche la puissance par $p_i \approx \dfrac{E_{i+1} - E_i}{\Delta t}$.

```python
def energie(P, dt):
    E = 0
    for p in P:
        E = E + p * dt
    return E
```

## 2. Rendement et réversibilité

$$
\eta = \frac{P_{\text{utile}}}{P_{\text{absorbée}}}
$$

Ordres de grandeur : moteur électrique 85 à 95 % ; moteur thermique de voiture 30 à 40 % ; transformateur plus de 95 %. Un fonctionnement est **réversible** quand le convertisseur peut inverser le sens de conversion : le moteur d'un véhicule électrique devient génératrice au freinage et recharge la batterie (freinage récupératif). Un radiateur, lui, n'est pas réversible.

## 3. Piles et accumulateurs

L'énergie stockée dans une batterie de tension $U$ et de capacité $Q$ :

$$
E = U \times Q
$$

avec $U$ en volts et $Q$ en Ah, $E$ est en **wattheures** (Wh) ; en coulombs ($1 \text{ Ah} = 3\,600$ C), $E$ est en joules.

Caractéristiques à comparer pour un cahier des charges : tension à vide, capacité, **énergie massique** (plomb environ 35 Wh/kg, nickel-métal hydrure 80 Wh/kg, lithium-ion 150 à 250 Wh/kg), énergie volumique, **nombre de cycles** de charge et décharge (de quelques centaines à plusieurs milliers), coût, sécurité. Le lithium-ion domine les véhicules et les téléphones grâce à son énergie massique élevée.

## 4. Durée de fonctionnement

$$
\Delta t = \frac{E_{\text{disponible}}}{P_{\text{consommée}}}
$$

En pratique, on ne décharge pas complètement une batterie (pour la préserver) et on tient compte du rendement des convertisseurs entre la batterie et l'utilisation.

## Exemple guidé

Un vélo électrique a une batterie de 36 V et 14 Ah. Le moteur consomme en moyenne 250 W. Le rendement du variateur est de 90 %. On n'utilise que 80 % de la charge.

1. **Énergie stockée** : $36 \times 14 = 504$ Wh.
2. **Énergie utilisable** : $0{,}80 \times 504 \approx 403$ Wh, dont $0{,}90 \times 403 \approx 363$ Wh arrivent au moteur.
3. **Durée** : $\dfrac{363}{250} \approx 1{,}45$ h, soit environ **1 h 27** ; à 20 km/h, environ 29 km d'autonomie.

## Deuxième exemple guidé, commenté

Une voiture électrique a une batterie de 60 kWh et consomme 15 kWh aux 100 km.

1. **Autonomie** : $\dfrac{60}{15} \times 100 = 400$ km, en conditions moyennes.
2. **Recharge sur une borne de 7 kW** avec un rendement de charge de 90 % : la batterie reçoit $0{,}90 \times 7 = 6{,}3$ kW, donc il faut $\dfrac{60}{6{,}3} \approx 9{,}5$ h pour une charge complète.
3. **Sur une borne rapide de 50 kW** (même rendement) : $\dfrac{60}{45} \approx 1{,}3$ h.

*Commentaire* : la durée de recharge dépend de la **puissance** de la borne, l'autonomie dépend de l'**énergie** stockée. Confondre kW et kWh mène à des calculs absurdes : on dit « une borne de 7 kW » (un débit) et « une batterie de 60 kWh » (une réserve), comme un robinet et un réservoir.

*En réalité*, la consommation dépend fortement de la vitesse et de la température : sur autoroute en hiver, elle peut dépasser 20 kWh aux 100 km, et l'autonomie tombe sous 300 km. Les recharges rapides ralentissent aussi au-delà de 80 % pour protéger la batterie.

## Les pièges

- Confondre capacité (Ah) et énergie (Wh).
- Oublier le rendement et la profondeur de décharge.
- Calculer une énergie avec une puissance variable comme si elle était constante.
