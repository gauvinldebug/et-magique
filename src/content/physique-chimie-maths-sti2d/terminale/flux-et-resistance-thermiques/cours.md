---
titre: "Comment isoler un bâtiment pour perdre moins de chaleur ?"
court: "Flux et résistance thermiques"
description: "Physique-chimie et mathématiques terminale STI2D, énergie interne : flux thermique comme débit d'énergie, régime permanent, conduction, conductivité thermique λ, résistance thermique R = e/(λS), relation Φ = Δθ/R, parois composées de plusieurs couches en série, double et triple vitrage, thermographie infrarouge, bâtiment à énergie positive. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Les résistances thermiques de couches successives s'additionnent.** Un mur de béton recouvert d'isolant oppose sa propre résistance plus celle de l'isolant : on ajoute les R, comme pour des résistances électriques en série. Ajouter une couche ne peut donc jamais augmenter les pertes."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/flux-et-resistance-thermiques-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/flux-et-resistance-thermiques-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/flux-et-resistance-thermiques-exercices.pdf
suivant: principe-fondamental-de-la-dynamique-et-frottements
---

## Ce que tu vas comprendre

Le chauffage représente la plus grande part de la consommation d'énergie d'un logement. Réduire les pertes à travers les murs, le toit et les fenêtres est un enjeu technique et écologique majeur. Ce chapitre définit le **flux thermique**, la **conductivité** et la **résistance thermique**, et montre comment calculer les pertes d'une paroi, même composée de **plusieurs couches**.

## L'idée : la circulation sur une route

La chaleur qui traverse un mur, c'est comme des voitures qui passent d'une ville chaude à une ville froide. L'écart de température est l'envie de passer ; la résistance thermique est un péage, ou un bouchon. Plus le péage est cher, moins il passe de voitures par heure. Mettre deux péages à la suite, c'est additionner leurs prix.

## Les mots du sujet

<div class="encadre">

- **Flux thermique** $\Phi$ en watts : énergie thermique qui traverse une paroi **par seconde**, c'est une puissance.
- **Régime permanent** : les températures ne varient plus dans le temps.
- **Conductivité thermique** $\lambda$ en W·m⁻¹·K⁻¹ : aptitude d'un matériau à conduire la chaleur.
- **Résistance thermique** $R_{th}$ en K/W : opposition d'une paroi au passage de la chaleur.

</div>

## 1. Flux thermique

Une énergie $Q$ qui traverse une paroi pendant $\Delta t$ correspond à un flux :

$$
\Phi = \frac{Q}{\Delta t}
$$

En régime permanent, le flux est constant. Il va du côté chaud vers le côté froid.

## 2. Résistance thermique

Pour une paroi soumise à un écart de température $\Delta\theta = \theta_{\text{int}} - \theta_{\text{ext}}$ :

$$
\Phi = \frac{\Delta\theta}{R_{th}}
$$

C'est l'analogue de la loi d'Ohm $I = \dfrac{U}{R}$ : le flux joue le rôle de l'intensité, l'écart de température celui de la tension. **Plus la résistance est grande, plus le flux est faible** pour un même écart.

Pour une paroi plane d'épaisseur $e$ et de surface $S$, faite d'un matériau de conductivité $\lambda$ :

$$
R_{th} = \frac{e}{\lambda \times S}
$$

Ordres de grandeur de $\lambda$ : cuivre 390 ; acier 50 ; béton 1,5 ; verre 1,0 ; brique 0,8 ; bois 0,15 ; laine de verre 0,04 ; polystyrène 0,035 ; air immobile 0,025 W·m⁻¹·K⁻¹. Les bons isolants emprisonnent de l'air immobile.

## 3. Parois composées

Pour des couches **successives** traversées par le même flux :

$$
R_{\text{totale}} = R_1 + R_2 + R_3 + \dots
$$

**Double vitrage** : deux vitres séparées par une lame d'air ou de gaz. La lame d'air, très peu conductrice, apporte l'essentiel de la résistance. Un triple vitrage ajoute une couche de plus. Les fenêtres restent souvent le point faible d'un mur.

## 4. Contrôler l'isolation

La **thermographie infrarouge** photographie le rayonnement infrarouge émis par les surfaces : de l'extérieur, les zones mal isolées apparaissent plus chaudes (fuites de chaleur, ponts thermiques autour des fenêtres, jonctions mur-plancher). Expérimentalement, on détermine $R_{th}$ en mesurant le flux (par la puissance de chauffage en régime permanent) et l'écart de température.

## Exemple guidé

Un mur de 10 m² est fait de 20 cm de béton ($\lambda = 1{,}5$) recouvert de 10 cm de laine de verre ($\lambda = 0{,}04$). Il fait 20 °C dedans et 0 °C dehors.

1. **Béton** : $R_1 = \dfrac{0{,}20}{1{,}5 \times 10} \approx 0{,}0133$ K/W.
2. **Laine** : $R_2 = \dfrac{0{,}10}{0{,}04 \times 10} = 0{,}25$ K/W.
3. **Flux** : $\Phi = \dfrac{20}{0{,}0133 + 0{,}25} \approx 76$ W. Sans isolant, $\dfrac{20}{0{,}0133} \approx 1\,500$ W : vingt fois plus.

## Deuxième exemple guidé, commenté

Une fenêtre de 2 m² a un double vitrage : deux vitres de 4 mm ($\lambda = 1{,}0$) séparées par 16 mm d'air immobile ($\lambda = 0{,}025$). Il fait 20 °C dedans et 0 °C dehors.

1. **Chaque vitre** : $R_v = \dfrac{0{,}004}{1{,}0 \times 2} = 0{,}002$ K/W.
2. **Lame d'air** : $R_a = \dfrac{0{,}016}{0{,}025 \times 2} = 0{,}32$ K/W.
3. **Total** (couches successives) : $R = 0{,}002 + 0{,}32 + 0{,}002 = 0{,}324$ K/W.
4. **Flux** : $\Phi = \dfrac{20}{0{,}324} \approx 62$ W, soit environ 1,5 kWh perdus par jour à travers cette fenêtre.

*Commentaire* : les deux vitres ne pèsent presque rien dans le total, c'est la **lame d'air** qui apporte 99 % de la résistance. Le verre sert surtout à emprisonner l'air et à l'empêcher de circuler. C'est aussi pourquoi on remplace parfois l'air par de l'argon, encore moins conducteur.

*Limite du modèle* : ce calcul ne tient pas compte des échanges à la surface des vitres (convection et rayonnement), qui ajoutent une résistance supplémentaire. Le flux réel est donc un peu plus faible, mais la conclusion sur le rôle de la lame d'air reste vraie.

## Les pièges

- Oublier de convertir l'épaisseur en mètres.
- Inverser la relation : $\Phi = \Delta\theta / R$, pas $\Delta\theta \times R$.
- Croire qu'un matériau dense isole bien : c'est l'air immobile qui isole.
