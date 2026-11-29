---
titre: "Comment les objets communiquent-ils entre eux ?"
court: "Réseaux et transmission de l'information"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : typologie des transmissions (filaire, sans fil, série, parallèle, simplex, duplex), débit, architecture d'un réseau informatique (topologies, commutateur, routeur, point d'accès), adresse IP, masque, adresse MAC, modèle en couches, protocoles TCP/IP, architecture client-serveur, objets connectés et Internet des objets. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**Une adresse IP identifie un appareil dans un réseau, mais elle peut changer ; l'adresse MAC est gravée dans la carte réseau.** Le routeur se sert de l'adresse IP pour acheminer les paquets d'un réseau à l'autre ; à l'intérieur d'un réseau local, le commutateur se sert de l'adresse MAC."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/reseaux-et-transmission-de-l-information-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/reseaux-et-transmission-de-l-information-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/reseaux-et-transmission-de-l-information-exercices.pdf
suivant: modelisation-et-simulation
---

## Ce que tu vas comprendre

Une maison connectée réunit thermostat, ampoules, caméra, enceinte, téléphones : ils échangent des données entre eux et avec Internet. Ce chapitre décrit les **types de transmission**, l'**architecture** d'un réseau (appareils, topologies), l'**adressage** (IP, MAC), le principe des **protocoles** en couches et l'architecture **client-serveur**.

## L'idée : la poste

Pour envoyer une lettre, tu écris l'adresse du destinataire et la tienne, tu la déposes à la poste, qui la fait passer par plusieurs centres de tri jusqu'au bon facteur. Un réseau fait pareil : les données sont découpées en **paquets** portant une adresse, et des **routeurs** les orientent de proche en proche.

## Les mots du sujet

<div class="encadre">

- **Débit** : quantité de données transmises par seconde (bit/s).
- **Liaison série** : les bits passent l'un après l'autre sur un fil ; **parallèle** : plusieurs bits en même temps sur plusieurs fils.
- **Simplex** (un seul sens), **half-duplex** (deux sens, chacun son tour), **full-duplex** (deux sens en même temps).
- **Adresse IP** : identifiant logique d'un appareil dans un réseau (IPv4 : quatre nombres de 0 à 255, comme 192.168.1.20).
- **Adresse MAC** : identifiant physique unique de la carte réseau.
- **Protocole** : ensemble de règles d'échange.

</div>

## 1. Types de transmission

- **Filaire** : câble Ethernet (jusqu'à 1 à 10 Gbit/s), fibre optique, courant porteur. Fiable, rapide, mais il faut tirer des câbles.
- **Sans fil** : Wi-Fi (quelques dizaines de mètres, centaines de Mbit/s), Bluetooth (quelques mètres, faible consommation), réseaux bas débit longue portée pour objets connectés (plusieurs kilomètres, quelques kbit/s), téléphonie mobile.

On choisit selon le débit, la portée, la consommation et le coût.

## 2. L'architecture d'un réseau

- **Commutateur** (switch) : relie les appareils d'un même réseau local et envoie chaque trame au bon destinataire, grâce à l'adresse MAC.
- **Routeur** : relie des réseaux différents (le réseau de la maison et Internet) et choisit le chemin des paquets grâce à l'adresse IP. La « box » est un routeur.
- **Point d'accès Wi-Fi** : relie les appareils sans fil au réseau.

**Topologies** : en étoile (tous reliés à un commutateur, la plus courante), en bus, en anneau, maillée (plusieurs chemins possibles, robuste).

## 3. L'adressage IP

Une adresse IPv4 comme 192.168.1.20 avec un **masque** 255.255.255.0 se lit en deux parties : **192.168.1** identifie le **réseau**, **20** identifie l'**appareil** dans ce réseau. Deux appareils ne peuvent communiquer directement que s'ils sont dans le même réseau ; sinon, ils passent par un routeur (la **passerelle**).

L'adresse peut être **statique** (fixée à la main, utile pour une imprimante ou une caméra) ou **dynamique** (attribuée automatiquement par la box via le protocole DHCP). IPv6 utilise des adresses beaucoup plus longues, car les adresses IPv4 sont épuisées.

## 4. Les protocoles en couches

L'échange est organisé en **couches**, chacune avec son rôle :

1. **Physique et liaison** : transmettre les bits sur le câble ou les ondes (Ethernet, Wi-Fi).
2. **Réseau** : acheminer les paquets d'un réseau à l'autre (**IP**).
3. **Transport** : **TCP** garantit que tout arrive, dans l'ordre (pages web, fichiers) ; **UDP** est plus rapide mais sans garantie (vidéo en direct, jeux).
4. **Application** : **HTTP** (web), **FTP** (fichiers), protocoles des objets connectés.

## 5. Client et serveur

Un **client** envoie une **requête** (ton navigateur demande une page) ; un **serveur** attend les requêtes et répond (le serveur web envoie la page). Un même appareil peut être client et serveur. Un objet connecté envoie souvent ses mesures à un serveur, et l'application du téléphone (client) les consulte.

## Exemple guidé

Un thermostat a l'adresse 192.168.1.35, masque 255.255.255.0 ; le téléphone 192.168.1.12 ; la box 192.168.1.1.

1. **Même réseau ?** Les trois commencent par 192.168.1 : oui, ils communiquent directement.
2. **Accès à distance** : depuis le travail, le téléphone est dans un autre réseau ; la requête passe par Internet et la box (routeur).
3. **Protocole** : l'application envoie une requête HTTP sur TCP au thermostat (ou au serveur du fabricant), qui répond avec la température.

## Les pièges

- Confondre commutateur (même réseau) et routeur (entre réseaux).
- Croire que TCP et UDP sont des adresses : ce sont des protocoles de transport.
- Oublier que deux appareils doivent avoir la même partie réseau pour se parler directement.
