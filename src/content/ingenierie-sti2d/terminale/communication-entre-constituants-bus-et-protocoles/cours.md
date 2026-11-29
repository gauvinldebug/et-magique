---
titre: "Comment les constituants d'un produit dialoguent-ils entre eux ?"
court: "Liaisons série, bus et protocoles"
description: "Ingénierie, innovation et développement durable, terminale STI2D : typologie des communications (synchrone et asynchrone, simplex, half duplex, full duplex, maître-esclave, client-serveur), liaison série asynchrone, trame avec bits de start, de données, de parité et de stop, débit en bauds et en bit/s, durée d'une trame, bus de terrain et de périphériques (I2C, SPI, CAN, KNX, EnOcean), commutateur et routeur, adressage statique et dynamique (DHCP), protocoles TCP et UDP, sockets, HTTP et FTP, modules sans fil (Wi-Fi, Bluetooth, radio), système temps réel, temps de cycle et interruptions. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Le débit utile est toujours inférieur au débit brut.** Dans une trame série 8N1, chaque octet de données voyage avec un bit de start et un bit de stop : 10 bits pour 8 bits utiles. À 9 600 bit/s, on transmet au mieux 960 octets par seconde, pas 1 200."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/communication-entre-constituants-bus-et-protocoles-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/communication-entre-constituants-bus-et-protocoles-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/communication-entre-constituants-bus-et-protocoles-exercices.pdf
suivant: programmation-d-une-application
---

## Ce que tu vas comprendre

Dans une voiture, des dizaines de calculateurs échangent en permanence ; dans une maison connectée, interrupteurs, volets et thermostat se parlent ; sur une carte électronique, le microcontrôleur interroge ses capteurs. Ce chapitre décrit les **types de communication**, la **trame série**, les principaux **bus**, les protocoles **TCP** et **UDP** et la notion de **temps réel**.

## L'idée : le talkie-walkie et le téléphone

Avec un talkie-walkie, on parle chacun son tour en appuyant sur un bouton : c'est le **half duplex**. Au téléphone, on peut parler en même temps : **full duplex**. Une radio FM ne fait qu'émettre : **simplex**. Dans une classe, le professeur interroge et l'élève répond : **maître-esclave**. Au restaurant, le client commande et le serveur apporte : **client-serveur**.

## Les mots du sujet

<div class="encadre">

- **Synchrone** : une horloge commune cadence les bits (ou un flux continu, comme le streaming). **Asynchrone** : pas d'horloge partagée, les deux côtés se mettent d'accord sur la vitesse (ou un échange à la demande).
- **Trame** : paquet de bits structuré (en-tête, données, contrôle).
- **Débit** : nombre de bits transmis par seconde (bit/s). En liaison série simple, il est égal à la vitesse en **bauds**.
- **Bus** : support partagé par plusieurs constituants, avec des règles d'accès.
- **Protocole** : ensemble de règles qui permettent à deux constituants de se comprendre.

</div>

## 1. La liaison série asynchrone

Les bits partent les uns après les autres sur un seul fil. Une trame typique **8N1** comporte :

1. un **bit de start** (0) qui annonce le début ;
2. **8 bits de données**, le bit de poids faible en premier ;
3. éventuellement un **bit de parité** qui rend le nombre total de 1 pair (ou impair) : il permet de **détecter** une erreur simple, c'est l'idée de base des codes correcteurs ;
4. un **bit de stop** (1).

La durée d'un bit vaut $\dfrac{1}{\text{débit}}$. À 9 600 bit/s, un bit dure environ 104 µs.

## 2. Les bus

| Bus | Usage | Caractéristiques |
|---|---|---|
| **I2C** | capteurs sur une carte | 2 fils (données, horloge), synchrone, maître-esclave, chaque esclave a une adresse |
| **SPI** | écrans, mémoires | 4 fils, synchrone, full duplex, très rapide, courtes distances |
| **CAN** | automobile, machines | 2 fils torsadés, robuste aux parasites, priorités entre messages |
| **KNX** | bâtiment | bus filaire domotique, longues distances, normalisé |
| **EnOcean** | bâtiment | radio sans pile : énergie récupérée (appui sur l'interrupteur) |

On choisit un bus selon la **distance**, le **débit**, la **fiabilité**, le nombre d'abonnés et la consommation.

## 3. Le réseau informatique

- Un **commutateur** (switch) relie les machines d'un même réseau local et oriente les trames grâce aux adresses **MAC**.
- Un **routeur** relie des réseaux différents et choisit le chemin des paquets grâce aux adresses **IP**.
- L'adresse IP peut être **statique** (fixée à la main, utile pour un serveur ou une imprimante) ou **dynamique** : un serveur **DHCP** l'attribue automatiquement à chaque connexion.

## 4. TCP, UDP et sockets

| Protocole | Fonctionnement | Usage |
|---|---|---|
| **TCP** | connexion établie, accusés de réception, renvoi des paquets perdus, ordre garanti | pages web (HTTP), transfert de fichiers (FTP), courriel |
| **UDP** | envoi sans connexion ni accusé, plus rapide, pertes possibles | vidéo en direct, jeux en ligne, mesures envoyées en continu |

Un **socket** est le point d'accès qu'un programme ouvre pour communiquer : il associe une **adresse IP** et un **port** (80 pour HTTP, 21 pour FTP, 443 pour HTTPS). Un objet connecté peut ouvrir un socket vers un serveur et lui envoyer ses mesures.

## 5. Le sans-fil

| Technologie | Portée | Débit | Consommation |
|---|---|---|---|
| **Wi-Fi** | dizaines de m | élevé | élevée |
| **Bluetooth (BLE)** | une dizaine de m | moyen | faible |
| **Radio basse consommation** (LoRa, Sigfox, 868 MHz) | plusieurs km | très faible | très faible |

On utilise des **modules intégrés** qui gèrent la radio et le protocole ; le microcontrôleur leur envoie les données par une liaison série.

## 6. Le temps réel

Un système est **temps réel** quand il doit répondre **dans un délai garanti**, pas seulement vite. Un airbag doit se déclencher en quelques millisecondes, à chaque fois. Le programme tourne en boucle avec un **temps de cycle** ; pour réagir immédiatement à un événement, on utilise des **interruptions** : sur une entrée (un capteur change d'état) ou **cycliques** (un timer déclenche une mesure toutes les 10 ms).

## Exemple guidé

Un capteur envoie 20 octets par mesure en liaison série 8N1 à 19 200 bit/s. Combien de mesures par seconde au maximum ?

1. **Bits par octet** : 1 start + 8 données + 1 stop = 10 bits.
2. **Bits par mesure** : $20 \times 10 = 200$ bits.
3. **Durée d'une mesure** : $\dfrac{200}{19\,200} \approx 10{,}4$ ms.
4. **Cadence** : $\dfrac{19\,200}{200} = 96$ mesures par seconde au plus.

## Les pièges

- Oublier les bits de start et de stop dans le calcul du débit utile.
- Croire que la parité corrige l'erreur : elle la détecte seulement, et pas si deux bits sont faux.
- Confondre commutateur (même réseau) et routeur (entre réseaux).
- Choisir UDP pour un fichier qui doit arriver intact.
