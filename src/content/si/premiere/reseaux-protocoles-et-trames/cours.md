---
titre: "Communiquer en réseau : protocoles, trames et débits"
court: "Protocoles et trames"
description: "Les échanges d'information en SI première : nature des signaux (analogique, numérique, logique), données binaires, supports filaires et sans fil, protocole de communication, trame et encapsulation, liaison série, débit maximal et débit utile, capteurs et chaîne d'information. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 8
publie: 2026-11-28T22:01:00
video:
  youtube: ""
piege: "**Le débit utile est toujours plus petit que le débit maximal.** Une trame transporte, en plus des données, des bits de début, d'adresse, de contrôle et de fin. Seule une partie de ce qui circule est l'information que tu voulais envoyer."
pdf:
  cours: /pdf/si/premiere/reseaux-protocoles-et-trames-cours.pdf
  fiche: /pdf/si/premiere/reseaux-protocoles-et-trames-fiche.pdf
  exercices: /pdf/si/premiere/reseaux-protocoles-et-trames-exercices.pdf
suivant: mesures-et-ecarts-de-performances
---

## Ce que tu vas comprendre

Une montre connectée envoie ton rythme cardiaque au téléphone, un capteur de température parle à une carte microcontrôleur, une station météo publie ses mesures sur Internet. Dans tous les cas, deux objets doivent **se mettre d'accord** sur la façon de s'échanger des bits. Comment est organisé ce dialogue, et combien d'information passe vraiment par seconde ?

## L'idée : la lettre et l'enveloppe

Quand tu envoies une lettre, tu ne poses pas la feuille dans la boîte : tu la mets dans une **enveloppe** avec l'adresse du destinataire, la tienne, un timbre. La Poste suit des **règles** communes (format, code postal). En réseau, c'est pareil : les données sont emballées dans une **trame** qui porte des adresses et des informations de contrôle, et tout le monde respecte un **protocole**.

## La nature des signaux

- Un signal **analogique** varie de façon continue : la tension d'un microphone, celle d'un capteur de température.
- Un signal **logique** ne prend que deux valeurs : 0 ou 1 (par exemple 0 V et 3,3 V).
- Un signal **numérique** est une suite de nombres codés en **binaire**. Un **bit** vaut 0 ou 1 ; un **octet** regroupe 8 bits et peut prendre $2^8 = 256$ valeurs.

Un **capteur** transforme une grandeur physique (température, distance, lumière) en signal électrique. S'il est analogique, un **convertisseur analogique-numérique** le transforme en nombre pour que la carte puisse le traiter.

## Les supports de transmission

<div class="encadre">

| Support | Exemples | Atouts et limites |
|---|---|---|
| **filaire cuivre** | câble Ethernet, USB, bus I2C | fiable, débit élevé, mais il faut tirer des câbles |
| **fibre optique** | réseaux d'opérateurs | très haut débit, longue distance, coût |
| **sans fil** | Wi-Fi, Bluetooth, LoRa, 4G | mobilité, mais portée limitée et sensibilité aux obstacles |

</div>

Le choix dépend de la distance, du débit voulu, de la consommation d'énergie et du coût. Un capteur sur batterie dans un champ privilégiera LoRa (faible débit, très faible consommation, plusieurs kilomètres) ; une caméra, le Wi-Fi.

## Le protocole

Un **protocole** est l'ensemble des **règles** qui permettent l'échange : vitesse de transmission, format des données, ordre de parole, façon de signaler une erreur. Sans protocole commun, deux objets reçoivent des bits mais ne savent pas les interpréter.

Exemple : la **liaison série** (UART) entre une carte et un module. Les deux côtés doivent être réglés à la même vitesse, par exemple 9 600 bits par seconde. Chaque octet est envoyé avec un **bit de start**, 8 bits de données, parfois un **bit de parité** pour détecter une erreur, et un **bit de stop**.

## La trame et l'encapsulation

Une **trame** est un paquet de bits organisé en champs :

- un **en-tête** : début de trame, adresse de l'émetteur et du destinataire, type de message ;
- les **données** utiles (la charge utile) ;
- un **champ de contrôle** qui permet au récepteur de vérifier qu'aucun bit n'a été altéré ;
- une **fin de trame**.

Dans un réseau comme Internet, les données passent par plusieurs couches. Chaque couche ajoute son propre en-tête autour de ce que lui donne la couche du dessus : c'est l'**encapsulation**, comme une lettre glissée dans une enveloppe, elle-même dans un colis. À l'arrivée, chaque couche retire son enveloppe.

## Débit maximal et débit utile

<div class="encadre">

- Le **débit** $D$ est le nombre de bits transmis par seconde, en bit/s.
- Le **débit maximal** (ou débit brut) est la vitesse de la liaison : tous les bits comptent.
- Le **débit utile** ne compte que les bits de données :

$$D_{\text{utile}} = D_{\max} \times \dfrac{\text{bits de données}}{\text{bits de la trame}}$$

</div>

La **durée de transmission** d'un message vaut $t = \dfrac{\text{nombre de bits}}{D}$. On l'utilise pour vérifier qu'un capteur peut envoyer ses mesures assez vite, ou qu'une vidéo passera sans saccade.

## Exemple guidé

Une liaison série à 9 600 bit/s envoie chaque octet avec 1 bit de start et 1 bit de stop. Calcule le débit utile, puis la durée pour envoyer 1 200 octets de mesures.

1. **Taille d'un envoi** : $1 + 8 + 1 = 10$ bits pour 8 bits de données.
2. **Débit utile** : $9\,600 \times \dfrac{8}{10} = 7\,680$ bit/s.
3. **Bits à transmettre** : $1\,200 \times 10 = 12\,000$ bits.
4. **Durée** : $t = \dfrac{12\,000}{9\,600} = 1{,}25$ s.
5. **Conclusion** : <mark>le débit utile vaut 7 680 bit/s, soit 80 % du débit maximal ; il faut 1,25 s pour envoyer les mesures</mark>.

## Les pièges

- **Confondre bit et octet** : 1 octet = 8 bits. Un débit en Mbit/s n'est pas en Mo/s.
- **Calculer la durée avec les seuls bits de données** : la ligne transporte aussi les bits de contrôle.
- **Croire que le sans-fil est toujours meilleur** : il consomme, il a une portée limitée et il peut être brouillé.
- **Oublier de régler la même vitesse** des deux côtés d'une liaison série : on ne reçoit que des caractères incohérents.
- **Confondre protocole et support** : le Wi-Fi est un ensemble de règles, l'air est le support.
