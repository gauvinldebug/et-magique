---
titre: "Mesurer l'activité d'une enzyme"
court: "Activité enzymatique"
description: "Biochimie-biologie-biotechnologies, terminale STL : cinétique enzymatique en fonction du temps, période initiale, vitesse initiale, molécules en excès, substrat saturant, influence de la concentration en enzyme, de la température et du pH, thermostatisation, tampon, méthode cinétique en continu, méthode deux points, temps de réaction, activité catalytique z, unités U et katal, concentration d'activité catalytique b, enzymes sériques, phosphatase alcaline du lait, valeurs de référence. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 33
publie: 2026-11-28T21:33:00
video:
  youtube: ""
piege: "**On dose une enzyme en mesurant ce qu'elle fait, pas sa masse.** Une concentration d'activité b s'exprime en U·L⁻¹ ou en kat·L⁻¹, jamais en g·L⁻¹. Pour que la vitesse mesurée ne dépende que de la quantité d'enzyme, le substrat doit être saturant, la température et le pH fixés, et la mesure faite pendant la période initiale. Sinon, deux laboratoires trouvent des résultats différents pour le même sérum."
pdf:
  cours: /pdf/biotechnologies/terminale/mesurer-une-activite-enzymatique-z-et-b-cours.pdf
  fiche: /pdf/biotechnologies/terminale/mesurer-une-activite-enzymatique-z-et-b-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/mesurer-une-activite-enzymatique-z-et-b-exercices.pdf
suivant: dosage-immunologique-diffusion-zone-d-equivalence-et-elisa
---

## Ce que tu vas comprendre

Dans le chapitre précédent, l'enzyme était un outil pour doser un substrat. Ici, c'est l'**enzyme elle-même** qu'on dose. Une enzyme du foie qui passe dans le sang, une phosphatase qui survit dans un lait mal pasteurisé : on mesure leur **activité**, c'est-à-dire la vitesse à laquelle elles transforment leur substrat. Ce chapitre explique comment, et comment calculer z et b.

## L'idée : compter les ouvriers par le travail fourni

Tu ne peux pas voir combien d'ouvriers travaillent dans une usine fermée, mais tu peux compter combien de pièces sortent par minute. Si les machines tournent à plein régime (matière première en abondance), le nombre de pièces par minute est proportionnel au nombre d'ouvriers. Pour une enzyme, on compte les molécules de produit formées par minute, avec du substrat en abondance.

## Les mots du sujet

<div class="encadre">

- **Période initiale** : début de la réaction où la quantité de produit augmente de façon linéaire avec le temps.
- **Activité catalytique** $z$ : quantité de substrat transformé par unité de temps, dans des conditions définies.
- **Unité internationale** (U) : quantité d'enzyme qui transforme 1 µmol de substrat par minute. **Katal** (kat) : 1 mol par seconde. 1 U = 16,67 nkat.
- **Concentration d'activité catalytique** $b$ : activité par unité de volume de l'échantillon, en U·L⁻¹ ou kat·L⁻¹.
- **Méthode cinétique en continu** : mesure de l'absorbance à intervalles réguliers pendant la réaction.
- **Méthode deux points** : mesure à deux instants seulement, situés dans la période initiale.

</div>

## 1. Les conditions d'une mesure d'activité

Pour que la vitesse ne dépende que de la quantité d'enzyme active :

- le **substrat** et les cosubstrats sont en **excès** (concentration saturante) : l'enzyme travaille à sa vitesse maximale ;
- la **température** est fixée (souvent 37 °C) par **thermostatisation** de la cuve ;
- le **pH** est fixé par un **tampon**, au pH optimal de l'enzyme ;
- la mesure se fait pendant la **période initiale**, avant que le substrat ne s'épuise.

Dans ces conditions, la vitesse initiale est **proportionnelle** à la concentration en enzyme : si l'on double la quantité d'enzyme, la vitesse double. On le vérifie expérimentalement en faisant varier le volume d'échantillon.

Les conditions sont toujours précisées avec le résultat : une activité mesurée à 30 °C n'est pas comparable à une activité mesurée à 37 °C.

## 2. La méthode cinétique en continu

On suit l'absorbance du produit (ou d'un coenzyme) à intervalles réguliers, toutes les 30 s ou 1 min.

1. Tracer $A = f(t)$.
2. Repérer la **période initiale** : la partie linéaire.
3. Calculer la pente $\Delta A / \Delta t$ sur cette partie, en min⁻¹.

On peut aussi calculer les différences d'absorbance entre deux lectures successives : elles sont constantes pendant la période initiale, puis diminuent.

## 3. La méthode deux points

Une fois la durée de la période initiale connue, on peut simplifier : on mesure l'absorbance à deux instants $t_1$ et $t_2$ **dans** cette période, ou on arrête la réaction au bout d'un temps fixé (en ajoutant un réactif qui dénature l'enzyme) et on mesure le produit formé. C'est plus rapide, mais il faut être sûr que la réaction est restée linéaire pendant tout ce temps.

Exemple : la **phosphatase alcaline** du lait (PAL). Le lait cru en contient ; une bonne pasteurisation la détruit. On l'incube avec du paranitrophénylphosphate (incolore) à pH 10 ; la PAL libère du **paranitrophénol**, jaune, mesuré à 405 nm après arrêt de la réaction. Un lait pasteurisé ne doit présenter qu'une activité très faible : c'est un **contrôle de l'efficacité de la pasteurisation**.

## 4. Calculer z et b

On relie la variation d'absorbance à la quantité de produit formé grâce à la loi de Beer-Lambert $A = \varepsilon \times \ell \times C$, et à la **stœchiométrie** entre le produit mesuré et le substrat transformé (souvent 1 pour 1).

Vitesse dans la cuve, en mol·L⁻¹·min⁻¹ :

$$
v = \frac{\Delta A / \Delta t}{\varepsilon \times \ell}
$$

Activité catalytique dans la cuve, en mol·min⁻¹ : $z = v \times V_{\text{total}}$.

Concentration d'activité dans l'échantillon :

$$
b = \frac{z}{V_{\text{échantillon}}} = \frac{\Delta A}{\Delta t} \times \frac{V_{\text{total}}}{\varepsilon \times \ell \times V_{\text{échantillon}}}
$$

Avec $\varepsilon$ en L·mol⁻¹·cm⁻¹ et $\ell$ en cm, on obtient $b$ en mol·min⁻¹·L⁻¹ ; on multiplie par $10^6$ pour avoir des µmol·min⁻¹·L⁻¹, c'est-à-dire des **U·L⁻¹**. La fiche technique fournit souvent la formule toute prête.

## 5. Interpréter avec des valeurs de référence

On compare le résultat aux **valeurs de référence** du laboratoire, établies dans les mêmes conditions. Par exemple, l'**alanine aminotransférase** (ALAT), enzyme du foie, est normalement inférieure à environ 40 U·L⁻¹ dans le sérum à 37 °C ; une valeur de plusieurs centaines signe une destruction de cellules du foie (hépatite).

## Exemple guidé

Dosage de l'ALAT d'un sérum par méthode en continu à 340 nm (disparition du NADH, 1 NADH par molécule de substrat). 100 µL de sérum, volume total 1,1 mL, cuve de 1 cm, ε(NADH) = 6 300 L·mol⁻¹·cm⁻¹. Pendant la période initiale, $A$ diminue de 0,040 par minute.

1. **Vitesse dans la cuve** : $0{,}040 / 6\,300 = 6{,}35 \times 10^{-6}$ mol·L⁻¹·min⁻¹.
2. **Facteur de volume** : $1{,}1 / 0{,}1 = 11$.
3. **b** : $6{,}35 \times 10^{-6} \times 11 = 6{,}98 \times 10^{-5}$ mol·min⁻¹·L⁻¹, soit **70 U·L⁻¹**.
4. **Interprétation** : supérieur à la valeur de référence (environ 40 U·L⁻¹) : augmentation modérée, à contrôler.

## Les pièges

- Calculer la pente en dehors de la période initiale.
- Exprimer une concentration d'enzyme en g·L⁻¹.
- Oublier de préciser la température de mesure.
- Oublier le rapport des volumes entre la cuve et l'échantillon.
