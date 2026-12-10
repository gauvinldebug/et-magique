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

Un message envoyé de Lille à Marseille traverse des dizaines de routeurs. Aucun ne connaît le trajet complet, et pourtant le paquet arrive, en général par le chemin le plus rapide. Et si un câble est coupé en route, il arrive quand même. Comment chaque routeur sait-il où l'envoyer ?

## L'idée : les panneaux indicateurs

Sur la route, aucun panneau ne te donne l'itinéraire entier. À chaque carrefour, un panneau indique seulement la direction à prendre pour Marseille. En suivant les panneaux de carrefour en carrefour, tu arrives. Un routeur est un carrefour, sa **table de routage** est son panneau. Reste à savoir qui écrit les panneaux, et comment on les change quand une route est fermée.

## La table de routage

<div class="encadre">

Pour chaque réseau destination, la table indique la **passerelle** (le prochain routeur), l'**interface** de sortie et une **métrique** (le coût de la route).

</div>

| Destination | Passerelle | Métrique |
|---|---|---|
| 192.168.1.0/24 | directe | 0 |
| 10.0.5.0/24 | 172.16.0.2 | 2 |

Le routeur lit l'adresse IP de destination du paquet, cherche la ligne du réseau correspondant et transmet le paquet à la passerelle indiquée, par l'interface indiquée (par exemple `eth1`). La première ligne concerne un réseau branché directement sur le routeur ; la seconde, un réseau lointain, joignable via le routeur 172.16.0.2. Remplir ces tables à la main serait impossible sur Internet : ce sont des **protocoles de routage** qui les construisent et les mettent à jour automatiquement.

## RIP : le moins de sauts

Avec **RIP**, la métrique est le **nombre de sauts**, c'est-à-dire de routeurs à traverser. Chaque routeur ne connaît que ses voisins directs, et leur envoie régulièrement sa table. Un routeur qui reçoit une route ajoute 1 à la distance annoncée et la garde si elle est meilleure que ce qu'il connaissait.

Exemple : A est relié à B, B est relié à C, et C est relié au réseau R.

1. C annonce : « R est à distance 1 de moi ».
2. B reçoit et note : « R, via C, distance 2 ».
3. A reçoit la table de B et note : « R, via B, distance 3 ».

De proche en proche, chaque routeur apprend comment joindre tous les réseaux. RIP limite la distance à **15 sauts** ; 16 signifie « injoignable », ce qui le réserve aux petits réseaux. Il est simple, mais lent à réagir à une panne, et il ne tient pas compte du débit : une liaison lente compte autant qu'une liaison rapide.

## OSPF : le moins coûteux

Avec **OSPF**, chaque routeur connaît la **carte complète** du réseau : tous les routeurs, toutes les liaisons, et le **coût** de chaque liaison, calculé d'après son débit :

$$
\text{coût} = \frac{10^8}{\text{débit en bit/s}}
$$

Une liaison à 100 Mbit/s ($10^8$ bit/s) coûte 1, une liaison à 10 Mbit/s coûte 10. Plus la liaison est rapide, plus son coût est faible. <mark>On additionne les coûts des liaisons et on prend la route de coût total minimal</mark>, calculée par chaque routeur avec l'**algorithme de Dijkstra**. Un chemin qui traverse plus de routeurs peut donc être préféré, s'il emprunte des liaisons rapides.

## Quand une liaison tombe

Les protocoles de routage sont **dynamiques** : si une liaison tombe, les routeurs voisins le détectent, l'information se propage, et chacun met à jour sa table pour trouver un autre chemin. C'est ce qui rend Internet robuste : il n'existe pas un chemin unique entre deux machines, mais un maillage où les routes se réorganisent seules.

## Exemple guidé

Réseau : A relié à B (coût 1), B à D (coût 10), A à C (coût 1), C à D (coût 1), et A relié directement à D (coût 20). Quel chemin de A vers D avec RIP, puis avec OSPF ? Et si la liaison C-D tombe ?

1. **RIP** compte les sauts. A → D direct : 1 saut, contre 2 par B ou par C. RIP choisit le lien direct.
2. **OSPF** additionne les coûts. A → D : 20. A → B → D : $1 + 10 = 11$. A → C → D : $1 + 1 = 2$.
3. OSPF choisit **A → C → D**, avec plus de sauts mais des liaisons bien plus rapides.
4. **Panne de C-D** : les routeurs s'échangent l'information et recalculent. Il reste A → D (20) et A → B → D (11) : OSPF passe par B. RIP, lui, garde le lien direct.
5. **Conclusion** : <mark>RIP et OSPF peuvent choisir des chemins différents</mark>, parce qu'ils ne mesurent pas la même chose.

## Retour au problème

<mark>Chaque routeur ne connaît que le prochain saut</mark>, grâce à sa table de routage. Les protocoles comme RIP et OSPF remplissent et mettent à jour ces tables automatiquement, et trouvent un nouveau chemin quand une liaison tombe : le message de Lille arrive à Marseille même si un câble est coupé.

## Les pièges

- RIP compte des routeurs, OSPF additionne des coûts : les deux choix peuvent différer.
- Le coût OSPF diminue quand le débit augmente.
- Attention aux unités : 100 Mbit/s font $10^8$ bit/s, pas $10^2$.
- Un routeur RIP ne connaît que ses voisins ; un routeur OSPF connaît toute la carte, mais transmet lui aussi seulement au prochain saut.
