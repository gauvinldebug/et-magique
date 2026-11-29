---
titre: "Mesurer et contrôler la vitesse d'une enzyme"
court: "Cinétique et régulation"
description: "Biochimie-biologie-biotechnologies, terminale STL : vitesse de réaction, cinétique, vitesse initiale, molécule en excès, effet de la concentration en substrat, complexe enzyme-substrat, saturation de l'enzyme, vitesse initiale maximale, effet de la température et du pH, inactivation et dénaturation, activateurs et inhibiteurs, analogue structural, effecteurs d'une enzyme clé, rétro-inhibition, boucle de régulation d'une voie métabolique. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 8
publie: 2026-11-28T21:08:00
video:
  youtube: ""
piege: "**La vitesse initiale se lit sur la tangente à l'origine, pas sur la droite qui relie le premier et le dernier point.** Au cours du temps, le substrat s'épuise et la vitesse diminue : la courbe s'infléchit. Une moyenne sur toute la durée sous-estime donc la vitesse. Seule la pente au tout début, quand le substrat est encore en excès, mesure l'activité réelle de l'enzyme."
pdf:
  cours: /pdf/biotechnologies/terminale/cinetique-enzymatique-vitesse-initiale-et-regulation-cours.pdf
  fiche: /pdf/biotechnologies/terminale/cinetique-enzymatique-vitesse-initiale-et-regulation-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/cinetique-enzymatique-vitesse-initiale-et-regulation-exercices.pdf
suivant: soi-non-soi-barrieres-et-immunite-innee
---

## Ce que tu vas comprendre

Une enzyme ne travaille pas toujours à la même vitesse : cela dépend de la quantité de substrat, de la température, du pH et de molécules qui l'activent ou la freinent. Ce chapitre t'apprend à **mesurer une vitesse initiale**, à interpréter son évolution, et à comprendre comment la cellule **régule** une voie métabolique en jouant sur l'activité d'une enzyme clé.

## L'idée : le guichet

Une enzyme, c'est un guichetier. S'il y a peu de clients, il attend et sert vite chaque nouveau venu : plus il y a de clients, plus il en sert par minute. Mais quand la file est interminable, il travaille à plein régime et ne peut pas aller plus vite : il est **saturé**. On peut aussi le ralentir (un client qui bloque le guichet) ou l'encourager.

## Les mots du sujet

<div class="encadre">

- **Vitesse de réaction** $v$ : quantité de produit formé (ou de substrat consommé) par unité de temps et de volume, en mol·L⁻¹·min⁻¹.
- **Cinétique** : suivi de l'évolution d'une réaction au cours du temps.
- **Vitesse initiale** $v_i$ : vitesse au tout début de la réaction, quand le substrat est en **excès**.
- **Saturation** : état où tous les sites actifs sont occupés par le substrat.
- **Vitesse initiale maximale** $v_{i\,max}$ : vitesse initiale atteinte à saturation.
- **Effecteur** : molécule qui modifie l'activité d'une enzyme ; **activateur** s'il l'augmente, **inhibiteur** s'il la diminue.
- **Analogue structural** : molécule de forme proche du substrat.

</div>

## 1. Mesurer une vitesse initiale

On mélange enzyme et substrat et on mesure la concentration de produit $[P]$ à intervalles réguliers (par spectrophotométrie, souvent). On trace $[P] = f(t)$.

- Au début, la courbe est une **droite** : le substrat est en large excès, la vitesse est constante.
- Ensuite, la courbe s'infléchit puis atteint un plateau : le substrat s'épuise, ou le produit s'accumule.

La vitesse initiale est la **pente de la tangente à l'origine** :

$$
v_i = \frac{\Delta [P]}{\Delta t} \quad \text{sur la partie linéaire du début}
$$

Pour que la mesure ne dépende que de l'enzyme, toutes les autres molécules nécessaires (substrat, coenzyme) doivent être **en excès**. Alors $v_i$ est proportionnelle à la quantité d'enzyme active.

## 2. L'effet de la concentration en substrat

On mesure $v_i$ pour plusieurs concentrations initiales en substrat $[S]$, à quantité d'enzyme constante. On obtient une courbe en forme d'**hyperbole** :

- pour les faibles $[S]$, $v_i$ augmente presque proportionnellement à $[S]$ : plus il y a de substrat, plus il se forme de complexes ES ;
- pour les fortes $[S]$, $v_i$ tend vers un plateau, $v_{i\,max}$ : tous les sites actifs sont occupés, l'enzyme est **saturée**.

C'est la preuve que l'enzyme doit former un **complexe enzyme-substrat** pour catalyser : si la réaction ne passait pas par une fixation sur un nombre limité de sites, il n'y aurait pas de saturation.

## 3. L'effet de la température et du pH

### La température

Quand la température augmente, $v_i$ augmente d'abord (l'agitation des molécules multiplie les rencontres enzyme-substrat). Au-delà d'une **température optimale** (souvent 37 à 40 °C chez les mammifères), $v_i$ chute brutalement : la chaleur casse les liaisons faibles qui maintiennent la structure tridimensionnelle, l'enzyme est **dénaturée**. Cette dénaturation est généralement **irréversible**.

À basse température, l'enzyme est simplement **ralentie** : c'est une **inactivation réversible**. On conserve les enzymes au froid.

### Le pH

Chaque enzyme a un **pH optimal** : 2 pour la pepsine de l'estomac, 7 à 8 pour la plupart des enzymes cellulaires, 8 pour la trypsine. Le pH modifie l'**ionisation** des acides aminés du site actif et du substrat ; loin de l'optimum, les charges ne permettent plus la fixation ou la catalyse, et la structure peut se dénaturer.

## 4. Activateurs et inhibiteurs

- Un **activateur** augmente l'activité. Par exemple, certains ions métalliques indispensables (Mg²⁺ pour les kinases).
- Un **inhibiteur** diminue l'activité.

Un **inhibiteur analogue structural** du substrat entre dans le site actif sans être transformé : il occupe la place du substrat. Exemple : le **malonate**, de forme proche du succinate, bloque la succinate déshydrogénase du cycle de Krebs. On peut lever cette inhibition en ajoutant beaucoup de substrat, qui « gagne » la compétition pour le site actif.

D'autres inhibiteurs se fixent ailleurs que sur le site actif et déforment l'enzyme. Certains se lient de façon **irréversible** : de nombreux médicaments et toxiques agissent ainsi (l'aspirine inactive définitivement une enzyme de l'inflammation).

## 5. La régulation d'une voie métabolique

Une voie métabolique n'est pas régulée à chaque étape. Elle possède une ou quelques **enzymes clés**, souvent au début de la voie et catalysant une réaction irréversible, dont l'activité est modulée par des **effecteurs**.

L'exemple classique est la **phosphofructokinase** (PFK) de la glycolyse :

- elle est **inhibée** par l'ATP et le citrate, qui signalent que la cellule a assez d'énergie ;
- elle est **activée** par l'AMP et l'ADP, qui signalent un manque d'énergie.

C'est une **boucle de régulation** : un produit de la voie (l'ATP, produit final du catabolisme du glucose) freine sa propre production. On parle de **rétro-inhibition**, ou rétrocontrôle négatif. Elle évite le gaspillage : la cellule ne dégrade du glucose que si elle a besoin d'ATP.

Schéma général : A → B → C → D, où D inhibe l'enzyme qui catalyse A → B. Si D s'accumule, la voie ralentit ; si D est consommé, l'inhibition est levée et la voie repart.

## Exemple guidé

On mesure le produit formé : 0 min : 0 ; 1 min : 0,12 ; 2 min : 0,24 ; 3 min : 0,35 ; 5 min : 0,50 ; 10 min : 0,62 mmol·L⁻¹.

1. **Partie linéaire** : de 0 à 2 min, l'augmentation est régulière (0,12 par minute).
2. **Vitesse initiale** : $v_i = 0{,}24 / 2 = 0{,}12$ mmol·L⁻¹·min⁻¹.
3. **Erreur à éviter** : la pente entre 0 et 10 min donnerait 0,062 mmol·L⁻¹·min⁻¹, deux fois trop peu, car la réaction ralentit.

## Les pièges

- Mesurer la vitesse sur toute la durée au lieu du début.
- Croire que $v_i$ augmente indéfiniment avec $[S]$.
- Dire qu'une enzyme au réfrigérateur est dénaturée : elle est seulement ralentie.
- Oublier que la régulation porte sur une enzyme clé, pas sur toutes.
