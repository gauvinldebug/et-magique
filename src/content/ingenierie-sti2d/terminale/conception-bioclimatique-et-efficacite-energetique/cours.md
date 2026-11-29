---
titre: "Comment concevoir un bâtiment qui consomme peu d'énergie ?"
court: "Bioclimatique et efficacité énergétique"
description: "Ingénierie, innovation et développement durable, terminale STI2D : principes de conception bioclimatique (orientation, compacité, apports solaires, inertie, protections solaires, ventilation naturelle), enveloppe et isolation, résistance thermique R = e/λ, coefficient de transmission U, déperditions par les parois Φ = U·S·ΔT, ponts thermiques, apports et dépenses énergétiques, bilan d'une construction, étiquette énergétique, rendement des équipements, domotique et immotique, récupération d'énergie et retour sur investissement. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**Plus la résistance thermique R est grande, mieux la paroi isole ; plus le coefficient U est grand, plus elle laisse fuir la chaleur.** Les deux sont inverses (U = 1/R pour une paroi simple). Une fenêtre à U = 1,1 W/(m²·K) isole mieux qu'une fenêtre à U = 2,8."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/conception-bioclimatique-et-efficacite-energetique-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/conception-bioclimatique-et-efficacite-energetique-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/conception-bioclimatique-et-efficacite-energetique-exercices.pdf
suivant: regulation-et-asservissement
---

## Ce que tu vas comprendre

Le bâtiment représente près de la moitié de l'énergie consommée en France. Un bâtiment bien conçu peut diviser ses besoins de chauffage par trois ou quatre, souvent sans technologie compliquée. Ce chapitre présente la **conception bioclimatique**, le calcul des **déperditions** à travers l'enveloppe, le **bilan énergétique** d'un bâtiment et les **équipements intelligents** qui optimisent la consommation.

## L'idée : la doudoune et le soleil

En hiver, tu mets une doudoune (isolation), tu fermes la fermeture éclair (étanchéité à l'air) et tu te places au soleil (apports gratuits). En été, tu cherches l'ombre et un courant d'air. Un bâtiment bioclimatique fait exactement ça, en choisissant sa forme, son orientation et ses matériaux.

## Les mots du sujet

<div class="encadre">

- **Bioclimatique** : conception qui tire parti du climat local (soleil, vent, végétation) pour réduire les besoins en énergie.
- **Conductivité thermique** $\lambda$ en W/(m·K) : aptitude d'un matériau à conduire la chaleur (laine de verre ≈ 0,035 ; béton ≈ 1,75).
- **Résistance thermique** $R$ en m²·K/W : capacité d'une couche à freiner la chaleur.
- **Coefficient de transmission** $U$ en W/(m²·K) : flux qui traverse 1 m² de paroi pour 1 °C d'écart.
- **Pont thermique** : zone où l'isolation est interrompue (jonction mur-plancher, encadrement de fenêtre).
- **Inertie thermique** : capacité d'un matériau lourd à stocker la chaleur et à la restituer lentement.

</div>

## 1. Les principes bioclimatiques

1. **Orientation** : grandes vitres au **sud** pour capter le soleil d'hiver, peu d'ouvertures au nord.
2. **Compacité** : une forme ramassée a moins de surface de parois, donc moins de pertes.
3. **Protections solaires** : casquettes, brise-soleil, volets, arbres à feuilles caduques ; le soleil d'été, haut dans le ciel, est arrêté, celui d'hiver, bas, entre.
4. **Inertie** : murs et dalles lourds à l'intérieur de l'isolant lissent les variations de température.
5. **Ventilation naturelle** : ouvrir la nuit en été pour évacuer la chaleur stockée.
6. **Zonage** : placer garage et cellier au nord comme espaces tampons.

## 2. L'isolation de l'enveloppe

Pour une couche d'épaisseur $e$ (en m) :

$$
R = \frac{e}{\lambda}
$$

Les résistances des couches successives s'**additionnent**. Pour une paroi :

$$
U = \frac{1}{R_{\text{total}}}
$$

Le **flux thermique** perdu à travers une paroi de surface $S$ quand l'écart de température est $\Delta T$ vaut :

$$
\Phi = U \times S \times \Delta T
$$

en watts. On additionne les parois (murs, toiture, sol, fenêtres) et on ajoute les ponts thermiques et le **renouvellement d'air** (ventilation, fuites). L'**étanchéité à l'air** compte autant que l'épaisseur d'isolant.

## 3. Le bilan énergétique

Besoins de chauffage ≈ **pertes** (parois, ponts thermiques, air) − **apports gratuits** (soleil, occupants, appareils). Les logiciels de simulation thermique calculent ce bilan heure par heure sur une année, avec la météo du lieu.

On en déduit la **consommation** en kWh/(m²·an) et la classe du **diagnostic de performance énergétique** (DPE), de A (très économe) à G. Les équipements comptent aussi : une pompe à chaleur restitue 3 à 4 kWh de chaleur pour 1 kWh d'électricité, une chaudière à condensation récupère la chaleur des fumées. L'**étiquette énergie** des appareils guide le choix du consommateur.

## 4. Domotique, immotique et récupération

- **Domotique** (logement) et **immotique** (grand bâtiment) : capteurs de présence, de température, de luminosité et automatismes qui pilotent chauffage, éclairage, volets selon l'usage.
- **Récupération** : ventilation double flux qui réchauffe l'air entrant avec l'air sortant, récupération de chaleur sur les eaux grises, ascenseur qui renvoie l'énergie au freinage.
- On juge une solution par son **temps de retour sur investissement** et par son bilan sur tout le **cycle de vie** : un équipement qui économise peu mais coûte beaucoup d'énergie à fabriquer n'est pas forcément intéressant.

Le comportement des usagers reste décisif : baisser la consigne de 1 °C réduit le chauffage d'environ 7 %.

## Exemple guidé

Un mur de 20 m² est fait de 20 cm de béton ($\lambda = 1{,}75$) et de 12 cm de laine de verre ($\lambda = 0{,}035$). Intérieur 19 °C, extérieur 0 °C. On néglige les résistances superficielles.

1. **Béton** : $R_1 = \dfrac{0{,}20}{1{,}75} \approx 0{,}11$ m²·K/W.
2. **Isolant** : $R_2 = \dfrac{0{,}12}{0{,}035} \approx 3{,}43$ m²·K/W.
3. **Paroi** : $R = 3{,}54$, donc $U \approx 0{,}28$ W/(m²·K).
4. **Flux** : $\Phi = 0{,}28 \times 20 \times 19 \approx 107$ W. Sans isolant, $U \approx 9$ et le flux atteindrait environ 3 300 W : l'isolant fait presque tout le travail.

## Les pièges

- Confondre $R$ (on veut grand) et $U$ (on veut petit).
- Oublier de convertir l'épaisseur en mètres.
- Additionner les $U$ au lieu des $R$ pour des couches successives.
- Oublier les fuites d'air et les ponts thermiques.
