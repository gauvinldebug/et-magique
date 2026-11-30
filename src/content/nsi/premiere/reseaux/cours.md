---
titre: "Les réseaux et leurs protocoles"
court: "Réseaux"
description: "Transmission de données en paquets, adresses IP et masques, modèle en couches (TCP/IP), protocoles IP et TCP, accusés de réception, protocole du bit alterné, rôle des routeurs et des commutateurs, DNS, expliqués avec un colis découpé en cartons numérotés. Exercices corrigés. Spécialité NSI de première."
ordre: 10
publie: 2026-11-28T14:10:00
video:
  youtube: ""
piege: "**IP n'assure pas que les paquets arrivent, ni dans l'ordre.** C'est TCP, au-dessus, qui numérote les paquets, demande des accusés de réception et renvoie ceux qui sont perdus."
pdf:
  cours: /pdf/nsi/premiere/reseaux-cours.pdf
  fiche: /pdf/nsi/premiere/reseaux-fiche.pdf
  exercices: /pdf/nsi/premiere/reseaux-exercices.pdf
suivant: bases-de-la-programmation
---

## Le problème

Une vidéo de 500 Mo traverse la France en passant par des dizaines de machines, sur des câbles et des ondes qui perdent parfois des données. Pourtant elle arrive complète et dans le bon ordre. Comment ?

## L'idée : le colis en cartons numérotés

Pour déménager un piano en pièces détachées, on le met dans des cartons numérotés, chacun avec l'adresse du destinataire. Les cartons peuvent prendre des camions différents et arriver dans le désordre. À l'arrivée, on les remet dans l'ordre et on réclame ceux qui manquent.

## Les paquets

<div class="encadre">

Les données sont découpées en **paquets**. Chaque paquet porte l'**adresse IP** de l'expéditeur et du destinataire, et voyage indépendamment des autres.

</div>

Une adresse IPv4 comme `192.168.1.17/24` s'écrit sur 32 bits. Le `/24` est le **masque** : les 24 premiers bits identifient le **réseau** (`192.168.1`), les autres la **machine** (`17`). Deux machines du même réseau communiquent directement ; sinon, elles passent par un **routeur**.

## Le modèle en couches

Chaque couche a un rôle et s'appuie sur celle du dessous :

| Couche | Protocole | Rôle |
|---|---|---|
| application | HTTP, DNS | ce que veut l'utilisateur |
| transport | TCP | fiabilité, ordre des paquets |
| internet | IP | adressage, acheminement |
| accès réseau | Ethernet, Wi-Fi | transmission physique locale |

## IP et TCP

- **IP** achemine chaque paquet vers son adresse, sans garantie : un paquet peut se perdre.
- **TCP** numérote les paquets ; le destinataire renvoie un **accusé de réception** (ACK) ; <mark>un paquet sans accusé est renvoyé</mark>, et les paquets sont remis dans l'ordre.

## Le protocole du bit alterné

C'est la version la plus simple d'un protocole fiable. Chaque message porte un bit (0 ou 1) qui alterne. L'expéditeur envoie le message 0 et attend l'accusé 0. S'il ne reçoit rien au bout d'un certain temps, il renvoie. Quand il reçoit l'accusé 0, il passe au message suivant, marqué 1. Le bit permet au destinataire de repérer un doublon.

## Le DNS

On retient `exemple.fr`, pas `93.184.216.34`. Le **DNS** est l'annuaire qui traduit un nom de domaine en adresse IP.



## Les adresses IP et le masque

Une adresse **IPv4** compte 32 bits, écrits en 4 nombres de 0 à 255 : `192.168.1.25`. Une partie désigne le **réseau**, le reste la **machine** dans ce réseau. Le **masque** dit où passe la frontière :

- avec `192.168.1.25/24`, les 24 premiers bits (`192.168.1`) désignent le réseau ;
- les 8 bits restants laissent $2^8 = 256$ adresses, dont 254 utilisables pour des machines (la première désigne le réseau, la dernière sert à la diffusion).

Deux machines dont la partie réseau est identique communiquent directement. Sinon, les paquets passent par un **routeur**.

## Commutateur et routeur

- Le **commutateur** (switch) relie les machines d'un même réseau local. Il transmet chaque trame au bon port grâce aux **adresses MAC**.
- Le **routeur** relie des réseaux différents. Il lit l'adresse IP de destination et choisit vers quel réseau voisin envoyer le paquet.

## Ce qui se passe quand une trame se perd

Les réseaux ne sont pas fiables : un paquet peut être perdu ou abîmé. **TCP** numérote les paquets, et le destinataire envoie un **accusé de réception**. Si l'émetteur ne reçoit pas d'accusé au bout d'un certain délai, il **renvoie** le paquet. Le **protocole du bit alterné** en est la version la plus simple : un bit, 0 puis 1 puis 0, distingue chaque message du précédent, pour que le destinataire repère un doublon.

## Exemple guidé

Trois machines ont pour adresses `192.168.1.17/24`, `192.168.1.200/24` et `192.168.2.5/24`. Lesquelles peuvent communiquer directement, sans routeur ?

1. **Partie réseau** : avec `/24`, ce sont les trois premiers nombres. On obtient `192.168.1`, `192.168.1` et `192.168.2`.
2. **Comparaison** : les deux premières machines ont la même partie réseau.
3. **Conclusion** : <mark>`.1.17` et `.1.200` sont sur le même réseau ; `192.168.2.5` est sur un autre réseau, il faut passer par un routeur</mark>.

**Combien de machines dans un réseau `/26` ?** Il reste $32 - 26 = 6$ bits pour la machine, soit $2^6 = 64$ adresses. On retire l'adresse du réseau (tous les bits à 0) et celle de diffusion (tous à 1) : 62 machines.

## Les pièges

- IP seul ne garantit ni l'arrivée ni l'ordre.
- Le masque `/24` ne veut pas dire 24 machines : il reste 8 bits, soit 254 adresses de machines utilisables.
- Un commutateur relie les machines d'un même réseau ; un routeur relie des réseaux différents.
