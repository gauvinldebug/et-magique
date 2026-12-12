---
titre: "Où va l'énergie quand on la convertit ?"
court: "Chaînes énergétiques et rendement"
description: "Physique-chimie et mathématiques, terminale STL : formes d'énergie (cinétique, potentielle, chimique, électrique, thermique, rayonnante, nucléaire), réservoirs et convertisseurs, schéma d'une chaîne énergétique, stockage et conversion, principe de conservation de l'énergie, bilan énergétique, énergie dissipée, transfert thermique, rendement d'un convertisseur et d'une chaîne, exemples (barrage, éolienne, centrale thermique, cellule photovoltaïque, accumulateur, moteur). Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**L'énergie « perdue » n'a pas disparu.** Elle a été dissipée, le plus souvent sous forme de transfert thermique vers l'environnement, et n'est plus utilisable pour l'usage voulu. Le principe de conservation reste vrai : énergie reçue = énergie utile + énergie dissipée."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/chaines-energetiques-conservation-et-rendement-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/chaines-energetiques-conservation-et-rendement-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/chaines-energetiques-conservation-et-rendement-exercices.pdf
suivant: energie-potentielle-et-energie-mecanique
---

## Ce que tu vas comprendre

Un barrage, une éolienne, une centrale thermique, une batterie de téléphone : tous transforment de l'énergie d'une forme en une autre. Ce chapitre apprend à **schématiser** une chaîne énergétique, à appliquer la **conservation de l'énergie** pour faire un **bilan**, à identifier l'énergie **dissipée** et à calculer un **rendement**.

## L'idée : le budget du mois

Un salaire arrive sur ton compte. Une partie paie le loyer et les courses (l'usage voulu), une autre part en frais bancaires et en petites dépenses imprévues. À la fin, la somme de toutes les dépenses est égale à ce qui est entré : rien ne disparaît. Un convertisseur d'énergie a le même budget : ce qui entre ressort, en partie utile, en partie dissipé.

## Les mots du sujet

<div class="encadre">

- **Formes d'énergie** : cinétique, potentielle de pesanteur, chimique, électrique, thermique (interne), rayonnante, nucléaire.
- **Réservoir** : système qui stocke de l'énergie (lac de barrage, batterie, carburant, uranium).
- **Convertisseur** : système qui transforme une forme d'énergie en une autre (turbine, alternateur, moteur, cellule photovoltaïque).
- **Transfert** : passage d'énergie d'un système à un autre, par **travail** (mécanique ou électrique), par **transfert thermique** ou par **rayonnement**.
- **Rendement** $\eta = \dfrac{E_{\text{utile}}}{E_{\text{reçue}}}$, sans unité, entre 0 et 1.

</div>

## 1. Schématiser une chaîne

On dessine les **réservoirs** dans des cercles, les **convertisseurs** dans des rectangles, et les **transferts** par des flèches légendées. Exemple pour une centrale hydroélectrique :

réservoir (eau du lac, énergie potentielle) → conduite forcée (énergie cinétique de l'eau) → **turbine** (travail mécanique) → **alternateur** (travail électrique) → réseau ; à chaque convertisseur, une flèche « transfert thermique » vers l'environnement.

## 2. Conservation et bilan

Pour un convertisseur, sur une durée donnée :

$$
E_{\text{reçue}} = E_{\text{utile}} + E_{\text{dissipée}}
$$

L'énergie dissipée correspond presque toujours à un **transfert thermique** vers l'extérieur : frottements, effet Joule, gaz d'échappement chauds. Ce transfert se fait toujours spontanément du corps **chaud** vers le corps **froid**.

En puissance : $P_{\text{reçue}} = P_{\text{utile}} + P_{\text{dissipée}}$, avec $E = P \times \Delta t$.

## 3. Le rendement

$$
\eta = \frac{E_{\text{utile}}}{E_{\text{reçue}}} = \frac{P_{\text{utile}}}{P_{\text{reçue}}}
$$

Pour une chaîne de convertisseurs en série, le rendement global est le **produit** des rendements : $\eta = \eta_1 \times \eta_2 \times \dots$

| Convertisseur | Rendement typique |
|---|---|
| Alternateur, transformateur | 95 à 99 % |
| Moteur électrique | 80 à 95 % |
| Turbine hydraulique | 85 à 95 % |
| Moteur thermique de voiture | 25 à 40 % |
| Centrale thermique | 33 à 60 % |
| Cellule photovoltaïque | 15 à 22 % |

## 4. Évaluer une énergie

On utilise les relations vues ou à voir dans les autres chapitres :

- énergie potentielle de l'eau d'un barrage : $E = m\,g\,h$ ;
- énergie électrique : $E = P \times \Delta t = U\,I\,\Delta t$ ;
- énergie chimique d'un combustible : $E = m \times \text{PC}$ (pouvoir calorifique) ;
- énergie rayonnante reçue : $E = \Phi \times \Delta t$.

Unités : le joule (J), et le **kilowattheure** pour l'électricité : 1 kWh = $3{,}6 \times 10^6$ J.

## Exemple guidé

Une petite centrale hydroélectrique reçoit chaque seconde 2,0 m³ d'eau (2 000 kg) tombant de 50 m. La turbine a un rendement de 90 %, l'alternateur de 96 %.

1. **Puissance reçue** : $P = \dfrac{m\,g\,h}{\Delta t} = 2\,000 \times 9{,}8 \times 50 = 9{,}8 \times 10^5$ W, soit 980 kW.
2. **Rendement global** : $0{,}90 \times 0{,}96 \approx 0{,}86$.
3. **Puissance électrique** : $0{,}86 \times 980 \approx 847$ kW.
4. **Puissance dissipée** : $980 - 847 = 133$ kW, sous forme de transferts thermiques (frottements, effet Joule).

## Deuxième exemple guidé, commenté

Une bouilloire de 2 000 W chauffe 1,0 L d'eau de 20 °C à 100 °C en 3 minutes. Quel est son rendement ? (Capacité thermique massique de l'eau : $c = 4\,180$ J·kg⁻¹·K⁻¹.)

1. **Chaîne** : énergie électrique → résistance → énergie thermique reçue par l'eau, avec des pertes vers l'air et la paroi.
2. **Énergie utile** : $Q = m\,c\,\Delta\theta = 1{,}0 \times 4\,180 \times 80 = 334\,400$ J.
3. **Énergie reçue** : $E = P \times \Delta t = 2\,000 \times 180 = 360\,000$ J.
4. **Rendement** : $\eta = \dfrac{334\,400}{360\,000} \approx 0{,}93$, soit 93 %.
5. **Pertes** : $360\,000 - 334\,400 = 25\,600$ J, partis chauffer la bouilloire elle-même et l'air de la cuisine.

*Commentaire* : la conservation de l'énergie garantit que rien ne disparaît. Le rendement ne dit pas que l'énergie est « détruite », il dit quelle part arrive là où on la veut. Ici, le rendement est élevé parce que la résistance est plongée dans l'eau ; une casserole sur une plaque électrique ferait nettement moins bien.

## Les pièges

- Dire que l'énergie a été « détruite ».
- Additionner les rendements au lieu de les multiplier.
- Confondre énergie (J, kWh) et puissance (W).
- Oublier les transferts thermiques sur le schéma de la chaîne.
