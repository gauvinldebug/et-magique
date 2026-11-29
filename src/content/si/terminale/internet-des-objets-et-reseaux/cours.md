---
titre: "L'internet des objets : réseaux, client-serveur et modulation"
court: "Internet des objets"
description: "Les objets connectés en SI terminale : architecture client-serveur et cloud, architecture des réseaux (réseau local, passerelle, Internet), adresses IP et MAC, paramètres de configuration, protocoles des objets connectés (LoRa, Wi-Fi, Bluetooth), débit et vitesse de transmission, modulation et démodulation numériques en amplitude et en fréquence. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 5
publie: 2026-11-28T23:01:00
video:
  youtube: ""
piege: "**Le débit et la portée ne vont pas ensemble.** Un réseau à très faible débit comme LoRa porte à plusieurs kilomètres en consommant peu ; le Wi-Fi offre un gros débit mais sur quelques dizaines de mètres. On choisit selon le besoin réel de l'objet, pas selon le chiffre le plus impressionnant."
pdf:
  cours: /pdf/si/terminale/internet-des-objets-et-reseaux-cours.pdf
  fiche: /pdf/si/terminale/internet-des-objets-et-reseaux-fiche.pdf
  exercices: /pdf/si/terminale/internet-des-objets-et-reseaux-exercices.pdf
suivant: structures-charges-et-frottement
---

## Ce que tu vas comprendre

Une serre connectée mesure l'humidité du sol, envoie les valeurs sur Internet, et l'agriculteur déclenche l'arrosage depuis son téléphone. Entre le capteur et l'écran, l'information traverse plusieurs réseaux, est stockée sur un serveur distant et transformée en ondes radio. Comment s'organise ce trajet, et comment choisir le bon réseau pour un objet ?

## L'idée : le restaurant

Dans un restaurant, le **client** passe commande, le **serveur** la transmet à la cuisine et rapporte le plat. Le client ne sait pas comment la cuisine fonctionne : il formule une **requête** et reçoit une **réponse**. Sur un réseau, c'est exactement le modèle **client-serveur**.

## L'architecture client-serveur et le cloud

- Le **client** (application du téléphone, navigateur, objet connecté) envoie une **requête**.
- Le **serveur** (un ordinateur toujours allumé) traite la requête et renvoie une **réponse** : des données, une page, une confirmation.
- Le **cloud** désigne des serveurs distants, loués à des hébergeurs, qui stockent les données et exécutent des traitements. L'objet n'a plus besoin d'une grande mémoire ni d'une grande puissance de calcul : il envoie ses mesures, le cloud fait le reste.

Un objet connecté peut être **client** (il envoie ses mesures) ou **serveur** (il répond aux demandes du téléphone sur le réseau local).

## L'architecture des réseaux

<div class="encadre">

| Élément | Rôle |
|---|---|
| **réseau local** (LAN) | relie les appareils d'une maison, d'une serre, d'une usine |
| **commutateur** (switch) | relie les appareils d'un même réseau local |
| **routeur / box** | relie le réseau local à Internet et choisit le chemin des paquets |
| **passerelle** (gateway) | traduit d'un réseau à un autre, par exemple de LoRa vers Internet |
| **Internet** | réseau de réseaux, à l'échelle mondiale |

</div>

Chaque appareil a deux identifiants :

- une **adresse MAC**, gravée dans sa carte réseau, unique au monde ;
- une **adresse IP**, attribuée par le réseau, par exemple 192.168.1.25 sur un réseau local. Elle permet d'acheminer les paquets jusqu'à lui.

Pour qu'un objet communique, on règle ses **paramètres de configuration** : nom et mot de passe du réseau Wi-Fi, adresse IP (fixe ou attribuée automatiquement), adresse du serveur, port, fréquence d'envoi.

## Les réseaux des objets connectés

<div class="encadre">

| Réseau | Portée | Débit | Consommation |
|---|---|---|---|
| **Bluetooth** | ~10 m | moyen | faible |
| **Wi-Fi** | ~50 m | élevé | élevée |
| **LoRa** | plusieurs km | très faible | très faible |
| **4G / 5G** | réseau d'opérateur | élevé | élevée |

</div>

**LoRa** (Long Range) est typique de l'internet des objets : un capteur sur pile envoie quelques octets par heure vers une passerelle située à plusieurs kilomètres, et peut tenir des années.

## Débit et vitesse de transmission

La **quantité de données** se compte en bits ou en octets ; le **débit** en bits par seconde. La durée d'envoi vaut :

$$t = \dfrac{\text{quantité de données (bits)}}{\text{débit (bit/s)}}$$

On vérifie ainsi qu'un réseau suffit : une caméra qui produit 2 Mbit/s ne passera jamais sur LoRa, alors qu'un capteur de température qui envoie 16 bits toutes les 10 minutes n'a pas besoin du Wi-Fi.

## Moduler et démoduler

Les bits ne voyagent pas tels quels dans l'air : on les inscrit sur une **onde porteuse**, une sinusoïde de haute fréquence (868 MHz pour LoRa en Europe, 2,4 GHz pour le Wi-Fi). C'est la **modulation** ; le récepteur fait l'opération inverse, la **démodulation**.

- **Modulation d'amplitude** (ASK) : l'amplitude de la porteuse change selon le bit. Grande amplitude pour un 1, petite (ou nulle) pour un 0. Simple, mais sensible aux parasites.
- **Modulation de fréquence** (FSK) : la fréquence de la porteuse change selon le bit. Une fréquence pour le 0, une autre pour le 1. Plus robuste au bruit.

On observe ces signaux en simulation : en entrée la suite de bits, en sortie l'onde modulée.

## Exemple guidé

Une station météo envoie toutes les 10 minutes une trame de 24 octets (température, humidité, pression, vent) vers une passerelle située à 2 km. Elle fonctionne sur batterie. Choisis le réseau et calcule la durée d'émission par trame à 5 kbit/s.

1. **Quantité** : $24 \times 8 = 192$ bits.
2. **Durée** : $t = \dfrac{192}{5\,000} \approx 0{,}04$ s, soit 40 ms toutes les 10 minutes.
3. **Portée** : 2 km exclut le Wi-Fi et le Bluetooth.
4. **Énergie** : l'émission ne dure que 40 ms, la station dort le reste du temps.
5. **Conclusion** : <mark>LoRa convient : portée de plusieurs kilomètres, débit suffisant, consommation minimale ; une passerelle relaie les données vers un serveur dans le cloud</mark>.

## Les pièges

- **Confondre adresse IP et adresse MAC** : la MAC est fixe et liée au matériel, l'IP dépend du réseau.
- **Choisir le réseau le plus rapide par réflexe** : il faut regarder portée et consommation.
- **Oublier la passerelle** : un capteur LoRa ne parle pas directement à Internet.
- **Confondre modulation d'amplitude et de fréquence** : en ASK c'est la hauteur de l'onde qui change, en FSK son rythme.
- **Croire que le cloud est « dans l'air »** : ce sont des serveurs bien réels, dans des centres de données qui consomment de l'énergie.
