---
titre: "Le routage"
court: "Routage"
description: "Routeurs et tables de routage, adresses IP et réseaux, protocole RIP fondé sur le nombre de sauts, protocole OSPF fondé sur le coût lié au débit, calcul du coût d'une liaison, expliqués avec un réseau de panneaux indicateurs sur les routes. Exercices corrigés. Spécialité NSI de terminale."
ordre: 11
publie: 2026-11-28T13:11:00
video:
  youtube: ""
piege: "**RIP et OSPF ne choisissent pas forcément la même route.** RIP minimise le nombre de routeurs traversés, OSPF le coût total, lié au débit des liaisons."
pdf:
  cours: /pdf/nsi/terminale/routage-cours.pdf
  fiche: /pdf/nsi/terminale/routage-fiche.pdf
  exercices: /pdf/nsi/terminale/routage-exercices.pdf
suivant: securiser-les-communications
---

## Le problème

Un message envoyé de Lille à Marseille traverse des dizaines de routeurs. Aucun ne connaît le trajet complet, et pourtant le paquet arrive. Comment chaque routeur sait-il où l'envoyer ?

## L'idée : les panneaux indicateurs

Sur la route, aucun panneau ne te donne l'itinéraire entier. À chaque carrefour, un panneau indique seulement la direction à prendre pour Marseille. En suivant les panneaux de carrefour en carrefour, tu arrives. Un routeur est un carrefour, sa **table de routage** est son panneau.

## La table de routage

<div class="encadre">

Pour chaque réseau destination, la table indique la **passerelle** (le prochain routeur), l'**interface** de sortie et une **métrique** (le coût de la route).

</div>

| Destination | Passerelle | Interface | Métrique |
|---|---|---|---|
| 192.168.1.0/24 | directe | eth0 | 0 |
| 10.0.5.0/24 | 172.16.0.2 | eth1 | 2 |

Le routeur lit l'adresse IP de destination du paquet, cherche la ligne correspondante et transmet au routeur suivant.

## RIP : le moins de sauts

Avec **RIP**, la métrique est le **nombre de sauts** (routeurs traversés). Chaque routeur envoie régulièrement sa table à ses voisins ; chacun met à jour la sienne en gardant la route la plus courte. Une distance de 16 signifie « injoignable », ce qui limite RIP aux petits réseaux.

## OSPF : le moins coûteux

Avec **OSPF**, chaque routeur connaît la carte complète du réseau et calcule les meilleures routes (algorithme de Dijkstra). La métrique est un **coût** qui dépend du débit :

$$
\text{coût} = \frac{10^8}{\text{débit en bit/s}}
$$

Une liaison à 100 Mbit/s coûte 1, une liaison à 10 Mbit/s coûte 10. <mark>On additionne les coûts des liaisons et on prend la route de coût total minimal.</mark>


## RIP en pratique : les tables se propagent

Avec **RIP**, chaque routeur envoie régulièrement sa table à ses **voisins directs**. Un routeur qui reçoit une route ajoute 1 à la distance annoncée et la garde si elle est meilleure que ce qu'il connaissait.

Exemple : A est relié à B, B est relié à C, et C est relié au réseau R.

1. C annonce : « R est à distance 1 de moi ».
2. B reçoit et note : « R, via C, distance 2 ».
3. A reçoit la table de B et note : « R, via B, distance 3 ».

RIP limite la distance à **15 sauts** ; 16 signifie « injoignable ». Il est simple, mais lent à réagir à une panne et il ne tient pas compte du débit des liaisons.

## OSPF : calculer le coût

Avec **OSPF**, chaque routeur connaît la **carte complète** du réseau et le **coût** de chaque liaison, calculé d'après le débit :

$$\text{coût} = \dfrac{10^8}{\text{débit en bit/s}}$$

Une liaison à 100 Mbit/s coûte 1, une liaison à 10 Mbit/s coûte 10. Chaque routeur calcule le chemin de **coût total minimal** (avec l'algorithme de Dijkstra). Un chemin qui traverse plus de routeurs peut donc être préféré, s'il emprunte des liaisons rapides.

## Quand une liaison tombe

Les protocoles de routage sont **dynamiques** : si une liaison tombe, les routeurs le détectent, mettent à jour leurs tables et trouvent un autre chemin. C'est ce qui rend Internet robuste : il n'existe pas un chemin unique entre deux machines.

## Exemple guidé

Réseau : A relié à B (coût 1), B à D (coût 10), A à C (coût 1), C à D (coût 1), et A relié directement à D (coût 20). Quel chemin de A vers D avec RIP, puis avec OSPF ?

1. **RIP** compte les **sauts** (routeurs traversés). A → D direct : 1 saut. RIP choisit le lien direct.
2. **OSPF** additionne les **coûts** (liés au débit des liaisons). A → D : 20. A → B → D : 11. A → C → D : 2. OSPF choisit **A → C → D**.
3. Si la liaison C-D tombe en panne, les routeurs s'échangent l'information et recalculent : OSPF passe par A → B → D.

Le coût OSPF est souvent $\dfrac{10^8}{\text{débit en bit/s}}$ : une liaison à 100 Mbit/s coûte 1, une à 10 Mbit/s coûte 10.

## Retour au problème

<mark>Chaque routeur ne connaît que le prochain saut</mark>, grâce à sa table de routage. Les protocoles comme RIP et OSPF remplissent et mettent à jour ces tables automatiquement.

## Les pièges

- RIP compte des routeurs, OSPF additionne des coûts : les deux choix peuvent différer.
- Le coût OSPF diminue quand le débit augmente.
- Un routeur ne connaît que le prochain saut, pas tout le trajet (sauf OSPF, qui calcule à partir de la carte).
