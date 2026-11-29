---
titre: "Comment choisir le bon matériau et le bon composant ?"
court: "Choix des matériaux et constituants"
description: "Ingénierie, innovation et développement durable, terminale STI2D : familles de matériaux naturels et artificiels, propriétés mécaniques, thermiques, électriques et environnementales, couple matériau-procédé, méthode d'Ashby et cartes de propriétés, indice de performance, compromis multicritère, matrice de comparaison pondérée (coût, fiabilité, environnement, ergonomie, design), choix d'une unité de traitement (microcontrôleur, objet connecté, nano-ordinateur) et des interfaces. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**Le meilleur matériau dans l'absolu n'existe pas.** La fibre de carbone est légère et rigide, mais chère, énergivore à produire et difficile à recycler. Un choix est toujours un compromis entre critères opposés, qu'on rend explicite avec une pondération."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/choix-des-materiaux-et-des-constituants-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/choix-des-materiaux-et-des-constituants-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/choix-des-materiaux-et-des-constituants-exercices.pdf
suivant: reseaux-intelligents-et-distribution-d-energie
---

## Ce que tu vas comprendre

Pour un cadre de vélo, une façade, un boîtier électronique, on hésite entre des dizaines de matériaux et de composants. Ce chapitre présente une **démarche structurée** de choix : définir les critères, comparer les candidats avec les **cartes d'Ashby** et une **matrice multicritère**, puis justifier le choix. On l'applique aussi au choix d'une **unité de traitement** pour la chaîne d'information.

## L'idée : choisir un téléphone

Personne ne choisit un téléphone sur un seul critère. On veut un bon appareil photo, une batterie qui tient, un prix raisonnable, une taille qui tient dans la poche. Certains critères comptent plus que d'autres, et on fait des compromis. L'ingénieur fait la même chose, mais par écrit, avec des notes et des coefficients.

## Les mots du sujet

<div class="encadre">

- **Familles de matériaux** : métaux, polymères (plastiques, élastomères), céramiques et verres, composites, matériaux naturels (bois, pierre, fibres végétales, terre crue).
- **Masse volumique** $\rho$ (kg/m³), **module d'Young** $E$, **limite élastique** $R_e$, **conductivité thermique** $\lambda$ (W/(m·K)), **résistivité électrique**.
- **Énergie grise** et **empreinte carbone** : énergie et CO₂ nécessaires pour produire le matériau.
- **Couple matériau-procédé** : un matériau impose ses procédés (on moule un plastique, on soude un acier).
- **Matrice de comparaison** : tableau qui note chaque solution selon des critères pondérés.

</div>

## 1. Partir du besoin

On traduit le cahier des charges en **critères** : la pièce doit-elle être légère ? rigide ? isolante ? résister à l'extérieur ? être recyclable ? coûter moins de 5 € ? Certaines exigences sont **éliminatoires** (tenir 80 °C, être alimentaire), d'autres se comparent.

## 2. Les cartes d'Ashby

Une **carte d'Ashby** place les familles de matériaux sur un graphique à deux propriétés, par exemple module d'Young en fonction de la masse volumique, avec des échelles logarithmiques. Chaque famille forme une « bulle ». La carte montre d'un coup d'œil quels matériaux sont **légers et rigides** (en haut à gauche : composites, bois) et lesquels sont **lourds et souples**.

On combine souvent les propriétés en un **indice de performance**. Pour une barre en traction de rigidité donnée et la plus légère possible, on cherche le plus grand rapport $\dfrac{E}{\rho}$ :

| Matériau | $E$ (GPa) | $\rho$ (kg/m³) | $E/\rho$ (MN·m/kg) |
|---|---|---|---|
| Acier | 210 | 7 800 | 27 |
| Aluminium | 70 | 2 700 | 26 |
| Bois (dans le sens des fibres) | 12 | 500 | 24 |
| Composite carbone | 150 | 1 600 | 94 |

L'acier et l'aluminium sont presque à égalité sur ce critère ; ce sont le prix, la corrosion, l'assemblage et l'environnement qui départagent.

## 3. Les critères environnementaux

Le choix intègre le **cycle de vie** : énergie grise, ressource renouvelable ou non, possibilité de recyclage, durée de vie, toxicité. Un bois local certifié a une faible énergie grise et stocke du carbone ; un aluminium recyclé demande environ 95 % d'énergie de moins qu'un aluminium neuf.

## 4. La matrice multicritère

1. Lister les **critères** et leur donner un **poids** selon leur importance (total 100 % ou coefficients).
2. Noter chaque solution pour chaque critère (de 1 à 5 par exemple).
3. Calculer la **note pondérée** : somme des notes multipliées par les poids.
4. Choisir la meilleure, puis **vérifier** qu'elle respecte les critères éliminatoires et que le choix reste le même si on modifie un peu les poids.

Critères usuels pour un constituant : **coût**, **fiabilité**, **impact environnemental**, **ergonomie**, **design**, disponibilité, maintenance.

## 5. Choisir une unité de traitement

| Unité | Points forts | Usage typique |
|---|---|---|
| **Microcontrôleur** (carte de type Arduino) | faible consommation, temps réel, nombreuses entrées-sorties, bon marché | pilotage d'un actionneur, lecture de capteurs |
| **Module connecté** (de type ESP32) | Wi-Fi ou Bluetooth intégré, faible coût | objet connecté (IoT), envoi de mesures vers un serveur |
| **Nano-ordinateur** (de type Raspberry Pi) | système d'exploitation, grande puissance de calcul, caméra, écran, stockage | traitement d'images, serveur web local |

On choisit selon le **volume de données**, la **puissance de calcul**, la **consommation**, le **stockage**, le nombre et le type d'**entrées-sorties**, et les **protocoles** de communication nécessaires. On choisit aussi l'environnement de développement (IDE) et les bibliothèques disponibles.

## Exemple guidé

On compare trois matériaux pour le bardage d'une maison : bois local (A), PVC (B), composite bois-polymère (C). Critères : coût 30 %, durabilité 30 %, environnement 25 %, aspect 15 %. Notes sur 5 :

| | Coût | Durabilité | Environnement | Aspect |
|---|---|---|---|---|
| A | 4 | 3 | 5 | 5 |
| B | 5 | 4 | 2 | 2 |
| C | 3 | 5 | 3 | 4 |

1. **A** : $0{,}3 \times 4 + 0{,}3 \times 3 + 0{,}25 \times 5 + 0{,}15 \times 5 = 4{,}1$.
2. **B** : $1{,}5 + 1{,}2 + 0{,}5 + 0{,}3 = 3{,}5$.
3. **C** : $0{,}9 + 1{,}5 + 0{,}75 + 0{,}6 = 3{,}75$.
4. **Choix** : le bois local (4,1). Il faudra prévoir un entretien pour compenser sa durabilité moyenne.

## Les pièges

- Choisir sur un seul critère.
- Oublier un critère éliminatoire caché dans le cahier des charges.
- Comparer des propriétés sans regarder les unités (GPa et MPa).
- Prendre un nano-ordinateur pour un simple clignotant : surdimensionné, gourmand et plus lent à démarrer.
