---
titre: "Comment la lumière échange-t-elle de l'énergie avec la matière ?"
court: "Photon et conversions de l'énergie lumineuse"
description: "Physique-chimie et mathématiques terminale STI2D, énergie : modèle corpusculaire de la lumière, photon, énergie d'un photon E = h f, électronvolt, échanges d'énergie entre matière et lumière, émission et absorption, conversion photovoltaïque, caractéristique courant-tension d'un panneau, point de fonctionnement et puissance maximale, conversion photothermique, capteur solaire thermique, bilan de puissance et rendement. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**L'énergie d'un photon dépend de sa fréquence, pas de l'intensité de la lumière.** Une lumière rouge très intense envoie beaucoup de photons, mais chacun reste peu énergétique. Un seul photon UV porte plus d'énergie qu'un photon rouge : c'est lui qui abîme la peau."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/photon-et-conversions-photovoltaique-et-photothermique-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/photon-et-conversions-photovoltaique-et-photothermique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/photon-et-conversions-photovoltaique-et-photothermique-exercices.pdf
suivant: changements-d-etat-et-diagramme-pression-temperature
---

## Ce que tu vas comprendre

En première, la lumière était une onde qui transporte une puissance par mètre carré. En terminale, on ajoute un second modèle : la lumière est aussi un flux de **grains d'énergie**, les **photons**. Ce modèle explique comment la lumière échange de l'énergie avec la matière. On étudie ensuite deux façons de récupérer l'énergie solaire : la conversion **photovoltaïque** (en électricité) et **photothermique** (en chaleur).

## L'idée : la pluie de billes

Imagine que la lumière soit une pluie de billes. Chaque bille (photon) apporte une petite quantité d'énergie fixe, qui dépend de sa couleur : les billes bleues sont plus lourdes que les rouges. Une lumière plus intense, c'est plus de billes, pas des billes plus lourdes.

## Les mots du sujet

<div class="encadre">

- **Photon** : particule de lumière, sans masse, transportant une énergie $E = h \times f$.
- **Constante de Planck** : $h = 6{,}63 \times 10^{-34}$ J·s.
- **Électronvolt** : $1 \text{ eV} = 1{,}60 \times 10^{-19}$ J, unité adaptée aux énergies des photons.
- **Conversion photovoltaïque** : rayonnement → électricité (cellule, panneau).
- **Conversion photothermique** : rayonnement → énergie thermique (capteur solaire, chauffe-eau, four solaire).

</div>

## 1. L'énergie d'un photon

$$
E = h \times f = \frac{h \times c}{\lambda}
$$

Plus la fréquence est grande (longueur d'onde courte), plus le photon est énergétique. Un photon visible porte environ 2 à 3 eV ; un photon UV plus de 3 eV ; un photon X des milliers d'eV.

## 2. Échanges d'énergie avec la matière

Les atomes et molécules ne peuvent avoir que certaines **énergies** bien précises (niveaux d'énergie). Quand un atome passe d'un niveau à un autre, l'écart d'énergie $\Delta E$ est échangé avec **un photon** :

$$
\Delta E = h \times f
$$

- **absorption** : l'atome reçoit un photon et monte d'un niveau ;
- **émission** : l'atome redescend et émet un photon.

C'est pourquoi une lampe à vapeur de sodium émet une couleur bien précise (raies), et pourquoi une DEL émet une couleur fixée par son matériau.

## 3. Conversion photovoltaïque

Dans une cellule photovoltaïque, les photons assez énergétiques libèrent des charges électriques : la cellule devient un **générateur**. Formes d'énergie : rayonnement reçu → énergie électrique utile + énergie thermique perdue (et lumière réfléchie).

La **caractéristique** $I(U)$ d'un panneau montre un courant presque constant aux faibles tensions, qui chute brutalement près de la tension à vide. La puissance $P = U \times I$ passe par un **maximum** : le **point de puissance maximale**. Le point de fonctionnement réel est l'intersection de la caractéristique du panneau et de celle de la charge ; un régulateur électronique cherche à rester au maximum.

$$
\eta = \frac{P_{\text{électrique}}}{E_{\text{irradiance}} \times S}
$$

Rendements : silicium monocristallin 20 à 22 %, polycristallin 15 à 18 %, amorphe 7 à 10 %.

## 4. Conversion photothermique

Un capteur solaire thermique absorbe le rayonnement sur une surface sombre et chauffe un fluide (eau, glycol) qui circule vers un ballon de stockage. Son rendement est souvent plus élevé que celui d'un panneau photovoltaïque (40 à 70 %), mais l'énergie produite est de la chaleur, moins facile à transporter. Bilan : $\eta = \dfrac{P_{\text{reçue par le fluide}}}{E \times S}$, la puissance reçue par le fluide se calculant avec son débit et son échauffement.

## Exemple guidé

Un photon a une longueur d'onde de 500 nm. Un panneau de 1,6 m² reçoit 1 000 W/m² et fonctionne à son maximum à 32 V et 9,0 A.

1. **Énergie du photon** : $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{500 \times 10^{-9}} \approx 3{,}98 \times 10^{-19}$ J, soit environ 2,5 eV.
2. **Puissance électrique** : $32 \times 9{,}0 = 288$ W.
3. **Rendement** : $\dfrac{288}{1\,000 \times 1{,}6} = 0{,}18$, soit 18 %.

## Deuxième exemple guidé, commenté

Le silicium d'une cellule photovoltaïque a besoin d'au moins 1,1 eV par photon pour libérer un électron utile ($1 \text{ eV} = 1{,}6 \times 10^{-19}$ J).

1. **Longueur d'onde maximale** : $\lambda_{max} = \dfrac{hc}{E} = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{1{,}1 \times 1{,}6 \times 10^{-19}} \approx 1{,}13 \times 10^{-6}$ m, soit 1 130 nm. Les photons infrarouges de plus grande longueur d'onde ne servent à rien.
2. **Un photon ultraviolet** de 300 nm transporte $\dfrac{hc}{\lambda} \approx 4{,}1$ eV. Il libère un électron, mais l'excédent, environ 3 eV, part en chaleur.

*Commentaire* : ces deux pertes expliquent pourquoi le rendement d'un panneau ne dépasse pas 20 à 25 %. Les photons trop « faibles » ne sont pas convertis du tout, et les photons trop « forts » ne sont convertis qu'en partie. C'est la **quantification** de l'énergie lumineuse qui impose cette limite, pas un défaut de fabrication.

*Lien avec le photothermique* : un capteur solaire thermique, lui, absorbe tous les photons et les convertit en chaleur. Son rendement peut dépasser 60 %, mais il produit de l'eau chaude, pas de l'électricité.

## Les pièges

- Croire qu'une lumière plus intense a des photons plus énergétiques.
- Oublier de convertir les nanomètres en mètres.
- Prendre la tension à vide et le courant de court-circuit ensemble pour calculer la puissance : ce point n'existe pas.
