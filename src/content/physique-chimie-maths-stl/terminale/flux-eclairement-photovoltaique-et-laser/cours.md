---
titre: "Combien d'énergie la lumière apporte-t-elle à une surface ?"
court: "Flux, éclairement, photovoltaïque et laser"
description: "Physique-chimie et mathématiques, terminale STL : puissance rayonnante, flux énergétique Φ (W), éclairement énergétique E = Φ/S (W/m²), éclairement solaire, bilan énergétique et rendement d'un panneau photovoltaïque, facteurs limitants (orientation, température, ombre, spectre), énergie reçue W = Φ·Δt, propriétés du laser (directivité, monochromaticité, concentration d'énergie), applications (découpe, chirurgie, lecture optique), classes de lasers, consignes de sécurité et durée maximale d'exposition. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 13
publie: 2026-11-28T18:13:00
video:
  youtube: ""
piege: "**Le flux (en W) et l'éclairement (en W/m²) ne mesurent pas la même chose.** Un laser de 5 mW est un flux faible, mais concentré sur 1 mm², il donne un éclairement de 5 000 W/m², cinq fois celui du Soleil à midi. C'est l'éclairement qui fait le danger pour l'œil."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/flux-eclairement-photovoltaique-et-laser-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/flux-eclairement-photovoltaique-et-laser-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/flux-eclairement-photovoltaique-et-laser-exercices.pdf
suivant: integrales-et-aires
---

## Ce que tu vas comprendre

Un panneau solaire sur un toit, un laser qui découpe une tôle ou soigne une rétine, une lampe UV qui stérilise une paillasse : tous reçoivent ou envoient de l'énergie lumineuse. Ce chapitre définit le **flux énergétique** et l'**éclairement**, effectue le **bilan énergétique** d'un panneau photovoltaïque, puis présente les propriétés du **laser** et les règles de **sécurité**.

## L'idée : l'arrosoir et la pomme de douche

Un même débit d'eau (le flux) peut sortir par un gros arrosoir qui mouille un grand jardin, ou par un jet fin qui creuse le sol. Ce qui compte pour l'effet produit, c'est la quantité d'eau **par mètre carré** (l'éclairement). Le Soleil est un arrosoir géant qui mouille toute la Terre ; le laser, un jet ultra-fin.

## Les mots du sujet

<div class="encadre">

- **Flux énergétique** $\Phi$ (W) : puissance transportée par un rayonnement à travers une surface.
- **Éclairement énergétique** $E$ (W/m²) : flux reçu par unité de surface, $E = \dfrac{\Phi}{S}$ (surface perpendiculaire au rayonnement).
- **Énergie reçue** pendant $\Delta t$ : $W = \Phi \times \Delta t$.
- **Rendement** d'un panneau : $\eta = \dfrac{P_{\text{élec}}}{\Phi_{\text{reçu}}}$.
- **Laser** : source de lumière très directive, quasi monochromatique et très concentrée.

</div>

## 1. Flux et éclairement

$$
\Phi = E \times S \qquad W = \Phi \times \Delta t = E \times S \times \Delta t
$$

L'éclairement solaire hors atmosphère vaut environ 1 360 W/m² ; au sol, par beau temps à midi, environ **1 000 W/m²** sur une surface perpendiculaire aux rayons. Il diminue si la surface est **inclinée** par rapport aux rayons, le matin et le soir, en hiver, et sous les nuages.

## 2. Le bilan d'un panneau photovoltaïque

Un panneau reçoit le flux $\Phi = E \times S$ et fournit une puissance électrique $P = U\,I$. Le reste est **réfléchi** ou **dissipé** en chaleur (le panneau chauffe).

$$
\eta = \frac{U\,I}{E\,S}
$$

Rendements usuels : 15 à 22 % pour le silicium. **Facteurs limitants** :

- une partie du spectre solaire (infrarouge lointain) n'a pas assez d'énergie par photon pour être convertie, et l'excès d'énergie des photons UV et bleus est perdu en chaleur ;
- la **température** : un panneau chaud produit moins ;
- l'**orientation** et l'**ombre** (une seule cellule à l'ombre peut faire chuter toute une rangée) ;
- la **poussière**, le vieillissement.

Expérimentalement, on mesure l'éclairement avec un solarimètre (ou un luxmètre étalonné), on trace la caractéristique $I(U)$ du panneau pour plusieurs résistances de charge, on repère la puissance maximale et on calcule le rendement.

## 3. Les propriétés du laser

- **Directivité** : le faisceau diverge très peu, il reste fin sur de grandes distances (télémétrie, pointage).
- **Monochromaticité** : une seule longueur d'onde (spectroscopie, lecture optique, photocoagulation ciblée).
- **Concentration d'énergie** : un flux modeste sur une surface minuscule donne un éclairement énorme (découpe, soudure, chirurgie, gravure).

## 4. Sécurité laser

Les lasers sont rangés en **classes** selon leur danger : de la classe 1 (sans danger dans les conditions normales) à la classe 4 (dangereux même par réflexion diffuse, risque d'incendie). Les pointeurs grand public doivent rester en classe 2 (moins de 1 mW) ; au-delà, l'œil est en danger.

Consignes : ne **jamais** regarder le faisceau ni le diriger vers quelqu'un, retirer bijoux et montres (réflexions), travailler faisceau à hauteur de table et non des yeux, porter des **lunettes adaptées** à la longueur d'onde, signaler la zone. Les normes fixent un **éclairement maximal admissible** et une **durée maximale d'exposition** : pour une durée donnée, l'énergie reçue par unité de surface $E \times \Delta t$ ne doit pas dépasser un seuil.

## Exemple guidé

Un panneau de 1,6 m² reçoit un éclairement de 900 W/m². Il débite 8,2 A sous 30 V.

1. **Flux reçu** : $\Phi = 900 \times 1{,}6 = 1\,440$ W.
2. **Puissance électrique** : $P = 30 \times 8{,}2 = 246$ W.
3. **Rendement** : $\eta = \dfrac{246}{1\,440} \approx 0{,}17$, soit 17 %.
4. **Énergie** sur 5 h d'ensoleillement équivalent : $246 \times 5 \approx 1{,}2$ kW·h par jour.

## Les pièges

- Confondre flux (W) et éclairement (W/m²).
- Oublier que la surface doit être perpendiculaire aux rayons.
- Croire qu'un laser de faible puissance est forcément inoffensif.
- Calculer le rendement avec l'éclairement au lieu du flux.
