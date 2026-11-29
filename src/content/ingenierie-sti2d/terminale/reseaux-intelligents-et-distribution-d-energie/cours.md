---
titre: "Comment les réseaux d'énergie deviennent-ils intelligents ?"
court: "Réseaux intelligents et énergie"
description: "Ingénierie, innovation et développement durable, terminale STI2D : structure des réseaux (routiers, informatiques, énergétiques), réseaux maillés et en étoile, nœuds, branches, flux, supervision et pilotage, réseaux secs et humides, transport et distribution de l'électricité en alternatif (haute tension, transformateurs, pertes en ligne), réseaux continus, réseaux de chaleur, adaptation de la production à la consommation, mix énergétique, production décentralisée, autoconsommation, cogénération, stockage, micro-énergies pour objets autonomes, smart grid. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**L'électricité du réseau ne se stocke presque pas : il faut produire à chaque instant exactement ce qui est consommé.** Si la consommation dépasse la production, la fréquence du réseau baisse et des coupures peuvent survenir. C'est pour cela que le pilotage en temps réel et le stockage sont au cœur des réseaux intelligents."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/reseaux-intelligents-et-distribution-d-energie-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/reseaux-intelligents-et-distribution-d-energie-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/reseaux-intelligents-et-distribution-d-energie-exercices.pdf
suivant: conception-bioclimatique-et-efficacite-energetique
---

## Ce que tu vas comprendre

Routes, réseau électrique, internet, eau potable, réseaux de chaleur : tous transportent un **flux** entre des points, par des **branches** reliées à des **nœuds**. Ils partagent les mêmes problèmes (embouteillages, pannes, pertes) et des solutions proches. Ce chapitre décrit la structure de ces réseaux, le fonctionnement du **réseau électrique** et ce qui le rend « **intelligent** » : mesurer, communiquer et piloter.

## L'idée : le trafic routier

Une autoroute relie les grandes villes, des routes départementales desservent les villages, des rues mènent aux maisons. Si un axe est bloqué, un réseau **maillé** permet de faire un détour. Un GPS connecté répartit les voitures pour éviter les bouchons. Le réseau électrique fonctionne pareil : lignes à haute tension, réseau de distribution, branchement de la maison, et un pilotage qui équilibre les flux.

## Les mots du sujet

<div class="encadre">

- **Nœud** : point de connexion (carrefour, poste électrique, routeur). **Branche** : liaison entre deux nœuds (route, ligne, câble, canalisation).
- **Réseau en étoile** : toutes les branches partent d'un nœud central. **Réseau maillé** : plusieurs chemins possibles entre deux nœuds.
- **Réseau sec** (électricité, télécommunications, fibre) et **réseau humide** (eau potable, assainissement, chauffage urbain).
- **Smart grid** : réseau électrique équipé de capteurs, de compteurs communicants et de moyens de pilotage.
- **Cogénération** : production simultanée d'électricité et de chaleur à partir d'un même combustible.

</div>

## 1. Étoile ou maillé

| Structure | Avantages | Inconvénients |
|---|---|---|
| **Étoile** (ou arborescente) | simple, peu coûteuse | une panne coupe toute une branche |
| **Maillée** | **redondance** : continuité du service si une branche tombe | plus chère, plus complexe à piloter |

En France, le réseau de **transport** électrique (haute et très haute tension) est **maillé** ; le réseau de **distribution** vers les quartiers est surtout arborescent, avec des possibilités de bouclage.

## 2. Transporter l'électricité

L'électricité produite par les centrales est élevée à très haute tension (225 000 ou 400 000 V) par des **transformateurs**, transportée sur de longues distances, puis abaissée par étapes jusqu'à 230 V. Pourquoi monter la tension ? Pour une même puissance $P = U I$, augmenter $U$ diminue $I$, et les pertes par effet Joule dans les lignes valent :

$$
P_{\text{pertes}} = R\,I^2
$$

Diviser le courant par 10 divise les pertes par 100. Le **courant alternatif** domine car les transformateurs ne fonctionnent qu'en alternatif. Le **courant continu** se développe pour des usages précis : liaisons sous-marines à très haute tension, tramways et métros, recharge de véhicules, réseaux de bord, bâtiments équipés de panneaux solaires et de batteries.

## 3. Équilibrer production et consommation

La consommation varie selon l'heure, la saison, la météo. La production doit suivre à chaque instant. On combine :

- des moyens **de base**, stables (nucléaire, hydraulique au fil de l'eau) ;
- des moyens **pilotables** et rapides (barrages, centrales à gaz) ;
- des **énergies renouvelables variables** (éolien, solaire) ;
- du **stockage** (barrages de pompage-turbinage, batteries) ;
- le **pilotage de la demande** : décaler la recharge des véhicules ou le chauffe-eau aux heures creuses.

Cet ensemble forme le **mix énergétique**.

## 4. Les réseaux intelligents

Un réseau intelligent ajoute au réseau physique une couche d'**information** :

- **compteurs communicants** qui mesurent la consommation en temps réel ;
- **capteurs** sur les lignes et les postes ;
- **supervision** centralisée et **automatismes** qui reconfigurent le réseau après une panne ;
- **production décentralisée** : panneaux solaires sur les toits, petites éoliennes, méthaniseurs, qui injectent ou **autoconsomment** ;
- **stockage** local et véhicules électriques qui peuvent rendre de l'énergie au réseau.

Les mêmes idées s'appliquent à l'échelle d'un **véhicule hybride** (gestion entre moteur thermique, moteur électrique et batterie), d'un bâtiment, d'un **écoquartier** ou d'une ville.

## 5. Cogénération, réseaux de chaleur et micro-énergies

Une centrale classique perd plus de la moitié de l'énergie du combustible en chaleur rejetée. La **cogénération** récupère cette chaleur pour chauffer des bâtiments : le rendement global peut dépasser 80 %. Un **réseau de chaleur** distribue de l'eau chaude dans un quartier à partir d'une chaufferie (bois, géothermie, récupération de chaleur industrielle).

À très petite échelle, les **micro-énergies** alimentent des capteurs autonomes : petite cellule solaire, récupération des vibrations, de la chaleur ou de l'énergie d'un appui sur un bouton (interrupteurs sans pile).

## Exemple guidé

Une ligne de résistance 5 Ω transporte 1 MW. Comparer les pertes sous 20 kV et sous 400 V (cas fictif, pour comprendre).

1. **Sous 20 kV** : $I = \dfrac{10^6}{20\,000} = 50$ A ; pertes $= 5 \times 50^2 = 12\,500$ W, soit 1,25 %.
2. **Sous 400 V** : $I = \dfrac{10^6}{400} = 2\,500$ A ; pertes $= 5 \times 2\,500^2 \approx 31$ MW, plus que la puissance transportée : impossible.
3. **Conclusion** : sans haute tension, le transport à distance de fortes puissances n'est pas réalisable.

## Les pièges

- Croire que l'électricité du réseau se stocke facilement.
- Penser que monter la tension diminue la puissance : c'est le courant qui baisse.
- Confondre réseau maillé (plusieurs chemins) et réseau en étoile.
- Oublier que l'énergie solaire n'est pas pilotable : elle ne produit pas la nuit.
