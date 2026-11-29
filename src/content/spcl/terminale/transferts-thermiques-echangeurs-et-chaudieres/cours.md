---
titre: "Comment chauffer un bâtiment sans gaspiller d'énergie ?"
court: "Transferts thermiques et échangeurs"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : conduction, convection et rayonnement, conductivité thermique des matériaux et classement des isolants, flux thermique, résistance thermique d'une paroi plane R = e/(λS), résistances en série, puissance échangée Φ = ΔT/R, échangeur thermique, co-courant et contre-courant, profils de température, puissance échangée entre deux fluides avec ou sans changement d'état, coefficient global d'échange et écart de température moyen, chaudière, pouvoir calorifique, débit de combustible. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 24
publie: 2026-11-28T19:24:00
video:
  youtube: ""
piege: "**La chaleur va toujours du chaud vers le froid, mais le sens du flux ne dit rien de sa valeur.** Une paroi mince en béton et une paroi épaisse en laine de verre voient passer des flux très différents pour le même écart de température. C'est la résistance thermique qui fixe le flux."
pdf:
  cours: /pdf/spcl/terminale/transferts-thermiques-echangeurs-et-chaudieres-cours.pdf
  fiche: /pdf/spcl/terminale/transferts-thermiques-echangeurs-et-chaudieres-fiche.pdf
  exercices: /pdf/spcl/terminale/transferts-thermiques-echangeurs-et-chaudieres-exercices.pdf
suivant: pompes-a-chaleur-et-principes-de-la-thermodynamique
---

## Ce que tu vas comprendre

Le chauffage représente une grande part de l'énergie consommée dans un bâtiment ou une usine. Ce chapitre explique comment l'énergie thermique se transfère (**conduction**, **convection**, **rayonnement**), comment une paroi s'y oppose (**résistance thermique**), comment un **échangeur** transfère la chaleur d'un fluide à un autre, et comment dimensionner une **chaudière** à partir du **pouvoir calorifique** de son combustible.

## L'idée : la circulation sur une route

Le flux thermique est comme la circulation sur une route : il va du chaud vers le froid comme les voitures vont vers la sortie. Une paroi isolante est un péage : plus il est lent (résistance élevée), moins de voitures passent par heure pour un même embouteillage (écart de température).

## Les mots du sujet

<div class="encadre">

- **Flux thermique** $\Phi$ (W) : énergie thermique transférée par seconde.
- **Conductivité thermique** $\lambda$ (W·m⁻¹·K⁻¹) : aptitude d'un matériau à conduire la chaleur. Cuivre 390, acier 50, verre 1, béton 1,5, bois 0,15, laine de verre 0,04, air immobile 0,026.
- **Résistance thermique** $R_{th}$ (K/W) : opposition d'une paroi au flux, $\Phi = \dfrac{\Delta T}{R_{th}}$.
- **Échangeur** : appareil qui transfère de l'énergie thermique d'un fluide chaud à un fluide froid sans les mélanger.
- **Pouvoir calorifique** (J/kg ou J/m³) : énergie libérée par la combustion complète d'une unité de combustible.

</div>

## 1. Les trois modes de transfert

- **Conduction** : de proche en proche dans la matière, sans déplacement de matière (casserole qui chauffe jusqu'au manche).
- **Convection** : par déplacement d'un fluide chaud (air chaud qui monte au-dessus d'un radiateur, eau qui circule dans un chauffage central).
- **Rayonnement** : par ondes électromagnétiques infrarouges, même dans le vide (Soleil, braises, paroi chaude).

## 2. La résistance thermique d'une paroi

Pour une paroi plane d'épaisseur $e$, de surface $S$, en matériau de conductivité $\lambda$ :

$$
R_{th} = \frac{e}{\lambda\,S}
$$

Plus la paroi est **épaisse** et le matériau **isolant** (petit $\lambda$), plus $R_{th}$ est grande. Un bon isolant contient beaucoup d'air immobile (laine, polystyrène).

Pour une paroi faite de **plusieurs couches**, les résistances s'additionnent :

$$
R_{\text{totale}} = R_1 + R_2 + \dots
$$

On en déduit le flux traversant : $\Phi = \dfrac{T_{\text{int}} - T_{\text{ext}}}{R_{\text{totale}}}$.

## 3. Les échangeurs

Dans un échangeur tubulaire, un fluide chaud circule dans un tube, un fluide froid autour. Deux configurations :

- **co-courant** : les deux fluides circulent dans le même sens ; leurs températures se rapprochent et le fluide froid ne peut pas dépasser la température de sortie du chaud ;
- **contre-courant** : ils circulent en sens inverse ; l'écart de température reste plus régulier le long de l'échangeur, et le fluide froid peut sortir plus chaud que le fluide chaud en sortie. C'est la configuration **la plus efficace**.

On les reconnaît sur les **profils de température** le long de l'échangeur.

## 4. La puissance échangée

En régime stationnaire, la puissance cédée par le fluide chaud est reçue par le fluide froid (si les pertes sont négligeables). Pour un fluide de débit massique $q_m$ (kg/s), de capacité thermique massique $c$, dont la température varie de $\Delta T$ :

$$
\Phi = q_m \times c \times \Delta T
$$

Si le fluide **change d'état** (vapeur qui se condense, liquide qui se vaporise), à température constante :

$$
\Phi = q_m \times L
$$

avec $L$ l'énergie massique de changement d'état. La condensation de la vapeur d'eau libère environ 2 260 kJ/kg : c'est pourquoi la vapeur est un excellent fluide de chauffage.

## 5. Dimensionner un échangeur

La puissance échangée est aussi liée à la surface d'échange $S$, au **coefficient global d'échange** $K$ (W·m⁻²·K⁻¹) et à l'**écart de température moyen** $\Delta T_m$ entre les fluides (expression fournie) :

$$
\Phi = K \times S \times \Delta T_m
$$

Connaissant la puissance à échanger, on en déduit la surface nécessaire. À partir de mesures (débits et températures), on estime $K$.

## 6. La chaudière

Une chaudière brûle un combustible pour chauffer de l'eau (ou produire de la vapeur). La puissance thermique nécessaire se calcule comme pour un échangeur. Le **débit de combustible** s'en déduit avec le pouvoir calorifique $PC$ et le rendement $\eta$ de la chaudière :

$$
q_{\text{combustible}} = \frac{\Phi}{\eta \times PC}
$$

Pouvoirs calorifiques : gaz naturel environ 50 MJ/kg (ou 36 MJ/m³), fioul 42 MJ/kg, bois sec 18 MJ/kg.

## Exemple guidé

Un mur de 10 m² : 20 cm de béton ($\lambda = 1{,}5$) et 10 cm de laine de verre ($\lambda = 0{,}040$). Intérieur 20 °C, extérieur 0 °C.

1. **Béton** : $R_1 = 0{,}20/(1{,}5 \times 10) \approx 0{,}013$ K/W.
2. **Laine** : $R_2 = 0{,}10/(0{,}040 \times 10) = 0{,}25$ K/W.
3. **Total** : $R \approx 0{,}263$ K/W.
4. **Flux** : $\Phi = 20/0{,}263 \approx 76$ W. Sans isolant : $20/0{,}013 \approx 1\,500$ W.

## Les pièges

- Additionner des conductivités au lieu des résistances.
- Oublier la surface dans la résistance thermique.
- Croire qu'un échangeur à co-courant est plus efficace.
- Oublier le rendement de la chaudière dans le débit de combustible.
