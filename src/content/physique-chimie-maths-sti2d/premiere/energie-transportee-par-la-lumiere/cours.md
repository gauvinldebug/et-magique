---
titre: "Quelle énergie la lumière transporte-t-elle et comment la récupérer ?"
court: "Énergie transportée par la lumière"
description: "Physique-chimie et mathématiques première STI2D, énergie : puissance transportée par la lumière, irradiance ou éclairement énergétique en W/m², pyranomètre, puissance reçue par une surface, laser et ses caractéristiques, risques et protection, conversion photovoltaïque, bilan énergétique et rendement d'un panneau. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Un laser de faible puissance peut être très dangereux.** Ce qui compte pour l'œil n'est pas la puissance seule mais l'irradiance, c'est-à-dire la puissance par unité de surface. Un pointeur de 5 mW concentré sur un point minuscule dépasse largement l'irradiance du Soleil."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/energie-transportee-par-la-lumiere-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/energie-transportee-par-la-lumiere-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/energie-transportee-par-la-lumiere-exercices.pdf
suivant: materiaux-proprietes-et-organisation-de-la-matiere
---

## Ce que tu vas comprendre

La lumière du Soleil chauffe, fait pousser les plantes et alimente les panneaux solaires ; un laser découpe des tôles ou opère un œil. Ce chapitre mesure l'énergie que transporte la lumière avec l'**irradiance**, présente le **laser** et ses dangers, et étudie le **rendement** d'un panneau photovoltaïque.

## L'idée : la pluie de lumière

Imagine la lumière comme une pluie d'énergie. L'irradiance, c'est la quantité de pluie qui tombe sur chaque mètre carré par seconde. Plus le seau est large, plus il récolte. Un laser, c'est la même pluie concentrée en un jet très fin : le débit total peut être modeste, mais au point d'impact il est énorme.

## Les mots du sujet

<div class="encadre">

- **Irradiance** (ou éclairement énergétique) $E$ en W/m² : puissance lumineuse reçue par unité de surface.
- **Pyranomètre, solarimètre** : appareils qui mesurent l'irradiance.
- **Laser** : source de lumière **monochromatique** (une seule longueur d'onde), **directive** (faisceau très peu divergent) et **concentrée**.
- **Cellule photovoltaïque** : convertisseur qui transforme l'énergie lumineuse en énergie électrique.

</div>

## 1. Irradiance et puissance reçue

Une surface $S$ éclairée perpendiculairement par un rayonnement d'irradiance $E$ reçoit la puissance :

$$
P = E \times S
$$

Au sol, par beau temps, le Soleil fournit au maximum environ **1 000 W/m²**. Si la surface est inclinée par rapport aux rayons, elle intercepte moins de lumière : la puissance reçue est multipliée par $\cos\alpha$, où $\alpha$ est l'angle entre les rayons et la perpendiculaire à la surface. D'où l'orientation des panneaux vers le sud et leur inclinaison.

## 2. Le laser

Caractéristiques à relever dans une notice : **longueur d'onde** (couleur), **puissance** (de quelques mW pour un pointeur à plusieurs kW en découpe industrielle), **diamètre du faisceau** et **divergence**.

L'irradiance d'un laser de puissance $P$ sur une tache de rayon $r$ :

$$
E = \frac{P}{\pi r^2}
$$

Un pointeur de 1 mW sur une tache de 1 mm de rayon donne environ 320 W/m² ; focalisé par l'œil sur la rétine (tache de quelques micromètres), l'irradiance devient gigantesque. **Protection** : classes de laser (1 à 4), ne jamais regarder le faisceau ni ses réflexions, lunettes adaptées à la longueur d'onde, signalisation des zones.

Usages : découpe et soudure en métallerie, chirurgie (ophtalmologie, dermatologie), télémétrie, lecture optique, fibre optique.

## 3. Conversion photovoltaïque

Un panneau reçoit une puissance lumineuse $P_{lum} = E \times S$ et fournit une puissance électrique $P_{élec} = U \times I$. Son rendement :

$$
\eta = \frac{P_{élec}}{P_{lum}}
$$

Les panneaux courants ont un rendement de 15 à 22 %. Le reste est réfléchi ou converti en chaleur, ce qui échauffe le panneau et réduit encore son rendement. **Mesure** : on mesure l'irradiance au pyranomètre, la surface, puis $U$ et $I$ avec un voltmètre et un ampèremètre en faisant varier la charge pour trouver le point de puissance maximale.

## Exemple guidé

Une mini-centrale compte 12 panneaux de 1,7 m² de rendement 20 %. L'irradiance moyenne est de 800 W/m² pendant 5 heures.

1. **Puissance lumineuse** : $800 \times 12 \times 1{,}7 = 16\,320$ W.
2. **Puissance électrique** : $0{,}20 \times 16\,320 \approx 3\,260$ W.
3. **Énergie produite** : $3{,}26 \text{ kW} \times 5 \text{ h} \approx 16{,}3$ kWh.

## Deuxième exemple guidé, commenté

**a) Un pointeur laser plus « fort » que le Soleil.** Un pointeur de 5 mW éclaire une tache de 1 mm de rayon. Son irradiance vaut :

$$
E = \frac{P}{\pi r^2} = \frac{5 \times 10^{-3}}{\pi \times (10^{-3})^2} \approx 1\,600 \text{ W/m}^2
$$

*Commentaire* : c'est plus que le Soleil en plein été (environ 1 000 W/m²), avec une puissance totale minuscule. Le danger ne vient pas de la puissance mais de la **concentration** : toute l'énergie arrive sur une surface très petite. Et l'œil, qui focalise encore le faisceau sur la rétine, multiplie cette irradiance.

**b) L'effet de l'inclinaison.** Un panneau de 1,7 m² et de rendement 20 % reçoit un rayonnement de 1 000 W/m², mais les rayons font un angle de 40° avec la perpendiculaire au panneau.

1. **Puissance lumineuse captée** : $P_{lum} = 1\,000 \times 1{,}7 \times \cos 40° \approx 1\,300$ W.
2. **Puissance électrique** : $0{,}20 \times 1\,300 = 260$ W.
3. **Comparaison** : face au Soleil, il fournirait $0{,}20 \times 1\,700 = 340$ W, soit environ 30 % de plus.

*Commentaire* : la surface « vue » par les rayons rétrécit quand le panneau s'incline, comme une feuille qu'on tourne devant une lampe. C'est pour cela que certaines centrales utilisent des **suiveurs solaires** qui orientent les panneaux au fil de la journée.

## Les pièges

- Confondre puissance (W) et irradiance (W/m²).
- Oublier de convertir le rayon du faisceau en mètres.
- Croire qu'un laser de faible puissance est sans danger pour l'œil.
