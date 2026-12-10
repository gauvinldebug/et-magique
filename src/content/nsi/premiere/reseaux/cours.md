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

Une vidéo de 500 Mo traverse la France en passant par des dizaines de machines, sur des câbles et des ondes qui perdent parfois des données. Pourtant elle arrive complète et dans le bon ordre. Comment les machines savent-elles où envoyer les données, et comment rattrapent-elles ce qui se perd en route ?

## L'idée : le colis en cartons numérotés

Pour déménager un piano en pièces détachées, on le met dans des cartons numérotés, chacun avec l'adresse du destinataire. Les cartons peuvent prendre des camions différents et arriver dans le désordre. À l'arrivée, on les remet dans l'ordre grâce aux numéros, on signale ceux qui sont bien arrivés, et l'expéditeur renvoie ceux qui manquent. Internet fonctionne exactement ainsi.

## Les paquets

<div class="encadre">

Les données sont découpées en **paquets**. Chaque paquet porte l'**adresse IP** de l'expéditeur et du destinataire, et voyage indépendamment des autres.

</div>

Découper en paquets a deux avantages. Si un paquet se perd, on ne renvoie que lui, pas toute la vidéo. Et plusieurs échanges peuvent se partager les mêmes câbles en même temps, leurs paquets s'intercalant les uns entre les autres.

## Les adresses IP et le masque

Une adresse **IPv4** compte 32 bits, écrits en 4 nombres de 0 à 255 séparés par des points : `192.168.1.25`. Une partie désigne le **réseau**, le reste la **machine** dans ce réseau, comme une adresse postale donne la rue puis le numéro. Le **masque**, noté après une barre oblique, dit où passe la frontière :

- avec `192.168.1.25/24`, les 24 premiers bits, donc les trois premiers nombres `192.168.1`, désignent le réseau ;
- les 8 bits restants laissent $2^8 = 256$ adresses, dont 254 utilisables pour des machines : la première (`.0`) désigne le réseau lui-même, la dernière (`.255`) sert à envoyer à tout le monde, c'est la **diffusion**.

Deux machines dont la partie réseau est identique communiquent directement. Sinon, les paquets passent par un **routeur**.

## Commutateur et routeur

- Le **commutateur** (switch) relie les machines d'un même réseau local, par exemple les ordinateurs d'une salle. Il transmet chaque trame au bon port grâce aux **adresses MAC**, l'identifiant de chaque carte réseau.
- Le **routeur** relie des réseaux différents. Il lit l'adresse IP de destination et choisit vers quel réseau voisin envoyer le paquet. Ta box internet est un routeur : elle relie ton réseau domestique à celui de ton fournisseur d'accès.

Un paquet qui traverse la France passe ainsi de routeur en routeur, chacun le rapprochant de sa destination, sans qu'aucun connaisse le chemin complet.

## Le modèle en couches

Pour ne pas tout gérer d'un coup, les tâches sont réparties en **couches**. Chaque couche a un rôle et s'appuie sur celle du dessous, sans se soucier de son fonctionnement :

| Couche | Protocole | Rôle |
|---|---|---|
| application | HTTP, DNS | ce que veut l'utilisateur |
| transport | TCP | fiabilité, ordre |
| internet | IP | adressage, acheminement |
| accès réseau | Ethernet, Wi-Fi | transmission locale |

Quand tu envoies un message, chaque couche ajoute ses informations, comme on glisse une lettre dans une enveloppe, puis dans un colis. À l'arrivée, chaque couche retire les siennes.

## IP et TCP

- **IP** achemine chaque paquet vers son adresse, mais sans garantie : un paquet peut se perdre, être abîmé ou doubler un autre.
- **TCP** rend l'échange fiable. Il numérote les paquets, et le destinataire renvoie un **accusé de réception** (ACK) pour chacun. <mark>Un paquet sans accusé au bout d'un certain délai est renvoyé</mark>, et les paquets sont remis dans l'ordre grâce à leur numéro.

## Le protocole du bit alterné

C'est la version la plus simple d'un protocole fiable. Chaque message porte un bit, 0 ou 1, qui alterne d'un message au suivant. L'expéditeur envoie le message marqué 0 et attend l'accusé 0. S'il ne reçoit rien au bout d'un certain temps, il renvoie le même message. Quand il reçoit l'accusé 0, il passe au message suivant, marqué 1.

Le bit sert au destinataire. Imagine que l'accusé 0 se perde : l'expéditeur renvoie le message 0. Le destinataire le reçoit une deuxième fois, voit qu'il porte encore le bit 0 alors qu'il attendait 1, et comprend que c'est un doublon : il le jette, mais renvoie l'accusé.

## Le DNS

On retient `exemple.fr`, pas `93.184.216.34`. Le **DNS** (système de noms de domaine) est l'annuaire qui traduit un nom de domaine en adresse IP. Avant toute connexion à un site, ton ordinateur interroge un serveur DNS, puis contacte l'adresse obtenue.

## Exemple guidé

Trois machines ont pour adresses `192.168.1.17/24`, `192.168.1.200/24` et `192.168.2.5/24`. Lesquelles peuvent communiquer directement, sans routeur ? Combien de machines au plus contient un réseau `/26` ?

1. **Partie réseau** : avec `/24`, ce sont les trois premiers nombres. On obtient `192.168.1`, `192.168.1` et `192.168.2`.
2. **Comparaison** : les deux premières machines ont la même partie réseau, la troisième non.
3. **Conclusion** : <mark>`.1.17` et `.1.200` sont sur le même réseau ; `192.168.2.5` est sur un autre réseau, il faut passer par un routeur</mark>.
4. **Réseau `/26`** : il reste $32 - 26 = 6$ bits pour la machine, soit $2^6 = 64$ adresses.
5. On retire l'adresse du réseau (bits de machine tous à 0) et celle de diffusion (tous à 1) : **62 machines**.

## Retour au problème

La vidéo est découpée en paquets, chacun avec l'adresse IP du destinataire. Les routeurs les font avancer de réseau en réseau. <mark>TCP numérote les paquets, réclame ceux qui manquent et les remet dans l'ordre</mark> : la vidéo arrive complète, même si le réseau en a perdu en route.

## Les pièges

- IP seul ne garantit ni l'arrivée ni l'ordre : c'est le rôle de TCP.
- Le masque `/24` ne veut pas dire 24 machines : il reste 8 bits, soit 254 adresses de machines utilisables.
- Un commutateur relie les machines d'un même réseau ; un routeur relie des réseaux différents.
- L'adresse MAC identifie une carte réseau, l'adresse IP une place dans un réseau.
