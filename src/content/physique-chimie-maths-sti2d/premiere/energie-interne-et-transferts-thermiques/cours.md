---
titre: "Que se passe-t-il quand on chauffe ou refroidit un objet ?"
court: "Énergie interne et transferts thermiques"
description: "Physique-chimie et mathématiques première STI2D, énergie interne : température et agitation microscopique, degré Celsius et kelvin, thermomètres, énergie interne, capacité thermique massique, variation d'énergie interne, énergie massique de changement d'état, sens des transferts thermiques, conduction, convection, rayonnement, bilan thermique. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Chaleur et température ne sont pas la même chose.** La température mesure l'agitation des particules ; la chaleur (transfert thermique) est de l'énergie qui passe d'un corps à un autre. Pendant que la glace fond à 0 °C, elle reçoit de la chaleur sans que sa température change."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/energie-interne-et-transferts-thermiques-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/energie-interne-et-transferts-thermiques-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/energie-interne-et-transferts-thermiques-exercices.pdf
suivant: mouvement-vitesse-acceleration-et-forces
---

## Ce que tu vas comprendre

Un ballon d'eau chaude, un radiateur, l'isolation d'une maison, le refroidissement d'un moteur : tout cela repose sur les **transferts thermiques**. Ce chapitre relie la **température** au mouvement des particules, définit l'**énergie interne**, calcule l'énergie nécessaire pour **chauffer** ou **faire changer d'état** un corps, et décrit les trois façons dont la chaleur circule.

## L'idée : une foule qui s'agite

Imagine la matière comme une foule de minuscules danseurs. Plus ils s'agitent, plus la température est élevée. Mettre en contact une foule très agitée et une foule calme, c'est comme les faire se bousculer : les plus agités transmettent leur mouvement aux plus calmes, jusqu'à ce que tout le monde danse au même rythme.

## Les mots du sujet

<div class="encadre">

- **Température** : mesure de l'agitation des particules. En **degrés Celsius** (°C) ou en **kelvins** (K) : $T(\text{K}) = \theta(°\text{C}) + 273{,}15$.
- **Énergie interne** $U$ : énergie microscopique d'un système, somme des énergies cinétiques d'agitation et des énergies potentielles d'interaction de ses particules.
- **Transfert thermique** $Q$ (ou chaleur) : énergie échangée à cause d'une différence de température.
- **Capacité thermique massique** $c$ en J·kg⁻¹·K⁻¹ : énergie pour élever de 1 K la température de 1 kg de matière.
- **Énergie massique de changement d'état** $L$ en J·kg⁻¹ : énergie pour faire changer d'état 1 kg de matière à température constante.

</div>

## 1. Température et thermomètres

Au zéro absolu, 0 K soit −273,15 °C, l'agitation est minimale : aucune température ne peut être plus basse. Un **écart** de 1 °C est égal à un écart de 1 K.

Thermomètres : à liquide (dilatation), à thermocouple ou à sonde résistive (grandeur électrique qui varie avec la température), à infrarouge (rayonnement émis par le corps, sans contact).

## 2. Chauffer sans changer d'état

Quand un solide ou un liquide de masse $m$ passe de $\theta_i$ à $\theta_f$ :

$$
\Delta U = Q = m \times c \times (\theta_f - \theta_i)
$$

Si $\theta_f > \theta_i$, $Q > 0$ : le corps reçoit de l'énergie. Valeurs de $c$ : eau 4 180 ; aluminium 900 ; acier 450 ; cuivre 385 J·kg⁻¹·K⁻¹. L'eau a une capacité très élevée : elle stocke beaucoup d'énergie, d'où son usage dans les circuits de chauffage et de refroidissement.

## 3. Changer d'état

Pendant un changement d'état d'un corps pur, la température **reste constante** :

$$
Q = m \times L
$$

Pour l'eau : fusion $L_f \approx 334$ kJ/kg ; vaporisation $L_v \approx 2\,260$ kJ/kg. Fondre, vaporiser, sublimer **absorbe** de l'énergie ; solidifier, liquéfier, condenser en **libère** autant.

## 4. Sens et modes des transferts thermiques

Un transfert thermique spontané va **toujours du corps chaud vers le corps froid**, jusqu'à l'**équilibre thermique** (même température).

- **Conduction** : de proche en proche dans la matière, sans déplacement de matière (casserole, mur). Les métaux conduisent bien ; l'air immobile, la laine de verre, le polystyrène conduisent mal : ce sont des **isolants**.
- **Convection** : déplacement d'un fluide qui emporte l'énergie (air chaud qui monte, circulation d'eau dans un radiateur).
- **Rayonnement** : ondes électromagnétiques, sans support matériel (Soleil, braises, four solaire d'Odeillo).

En **régime stationnaire**, les températures ne varient plus : la puissance thermique qui entre dans une enceinte est égale à celle qui en sort. C'est la base du **bilan thermique** d'un logement.

## Exemple guidé

Un ballon d'eau chaude de 200 L chauffe l'eau de 15 °C à 60 °C. Sa résistance a une puissance de 3 kW. Combien de temps dure la chauffe, sans pertes ?

1. **Masse** : 200 L d'eau, soit $m = 200$ kg.
2. **Énergie** : $Q = 200 \times 4\,180 \times 45 = 3{,}76 \times 10^7$ J.
3. **Durée** : $\Delta t = \dfrac{Q}{P} = \dfrac{3{,}76 \times 10^7}{3\,000} \approx 12\,540$ s, soit environ **3 h 30**.

## Deuxième exemple guidé, commenté

On veut un bain de 100 L à 40 °C en mélangeant de l'eau chaude à 60 °C et de l'eau froide à 15 °C. Quels volumes faut-il ? (On néglige les pertes.)

1. **Principe** : l'énergie cédée par l'eau chaude est reçue par l'eau froide. Avec $Q = mc\Delta\theta$ et la même valeur de $c$ des deux côtés : $m_{ch} \times (60 - 40) = m_{fr} \times (40 - 15)$, soit $20\,m_{ch} = 25\,m_{fr}$.
2. **Total** : $m_{ch} + m_{fr} = 100$ kg.
3. **Résolution** : $m_{fr} = 0{,}8\,m_{ch}$, donc $1{,}8\,m_{ch} = 100$ et $m_{ch} \approx 55{,}6$ kg. Il faut environ 56 L d'eau chaude et 44 L d'eau froide.

*Commentaire* : l'énergie passe **spontanément** du corps chaud vers le corps froid, jamais l'inverse, et le mélange s'arrête à une température intermédiaire. La capacité thermique $c$ se simplifie parce que c'est la même eau des deux côtés. Avec deux matériaux différents (un bloc de métal plongé dans l'eau), il faudrait garder les deux valeurs de $c$.

*En réalité*, la baignoire et l'air absorbent un peu d'énergie : il faut un peu plus d'eau chaude que prévu, ce que chacun a déjà constaté.

## Les pièges

- Utiliser $mc\Delta\theta$ pendant un changement d'état : la température ne varie pas, on utilise $mL$.
- Oublier de convertir les grammes en kilogrammes.
- Confondre chaleur et température.
