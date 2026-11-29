---
titre: "Comment les technologies réseaux répondent-elles aux besoins de collaboration ?"
court: "Réseaux et cloud"
description: "Systèmes d'information de gestion terminale STMG, thème 4.2 : normalisation des échanges (protocoles TCP/IP, HTTP, HTTPS, DNS, DHCP), services, supports de transmission, adressage (adresse IP, masque, passerelle, adresse MAC), architecture et topologie de réseau, interconnexion, sécurisation (pare-feu, VPN, DMZ), centralisation et décentralisation, chaîne de blocs, informatique en nuage (IaaS, PaaS, SaaS). Exercices corrigés. Systèmes d'information de gestion terminale STMG."
ordre: 8
publie: 2026-11-28T14:08:00
video:
  youtube: ""
piege: "**Le nuage n'est pas dans le ciel.** Une donnée « dans le cloud » est stockée sur des serveurs bien réels, dans un centre de données situé dans un pays précis, soumis à ses lois. C'est pourquoi le **lieu de stockage** et le droit applicable font partie des critères de choix d'un fournisseur."
pdf:
  cours: /pdf/systemes-information-gestion/terminale/reseaux-et-collaboration-cours.pdf
  fiche: /pdf/systemes-information-gestion/terminale/reseaux-et-collaboration-fiche.pdf
  exercices: /pdf/systemes-information-gestion/terminale/reseaux-et-collaboration-exercices.pdf
---

## Ce que tu vas comprendre

Les réseaux sont l'infrastructure du système d'information : sans eux, pas de messagerie, pas de PGI partagé, pas de site web. Ils doivent être performants, fiables et sûrs. Ce chapitre présente les **protocoles** qui normalisent les échanges, l'**adressage** des machines, l'**architecture** d'un réseau et sa **sécurisation**, le choix entre **centralisation** et **décentralisation**, la **chaîne de blocs** et l'**informatique en nuage**.

## L'idée : la poste

Pour qu'une lettre arrive, il faut une adresse dans un format commun (numéro, rue, code postal, ville), des règles d'acheminement que tous les postiers respectent, des centres de tri et des moyens de transport. Un réseau informatique fonctionne de la même façon : des **adresses**, des **règles communes** (protocoles), des **équipements** qui trient et des **supports** qui transportent.

## Les mots du sujet

<div class="encadre">

- **Réseau** : ensemble d'équipements reliés qui échangent des informations. Réseau **local** (LAN) dans un bâtiment, réseau **étendu** (WAN) entre sites, **Internet** à l'échelle mondiale.
- **Protocole** : ensemble de règles normalisées qui organisent un échange.
- **Adresse IP** : identifiant d'une machine sur un réseau (par exemple 192.168.1.25).
- **Topologie** : organisation physique des liaisons (le plus souvent en **étoile** autour d'un commutateur).
- **Informatique en nuage** (*cloud computing*) : utilisation, via Internet, de ressources informatiques (stockage, logiciels, puissance de calcul) fournies par un prestataire.

</div>

## 1. Les protocoles et les services

<div class="etape o">

- **TCP/IP** : la famille de protocoles d'Internet. IP achemine les paquets d'une adresse à une autre ; TCP vérifie qu'ils arrivent tous et dans l'ordre.
- **HTTP / HTTPS** : consultation de pages web ; HTTPS **chiffre** les échanges (cadenas dans le navigateur).
- **DNS** : traduit un nom de domaine (www.exemple.fr) en adresse IP, comme un annuaire.
- **DHCP** : attribue automatiquement une configuration réseau aux machines qui se connectent.
- **Messagerie** : SMTP pour envoyer, IMAP pour consulter.

</div>

Les données sont **codées** en binaire et circulent sur des **supports de transmission** : câble cuivre (Ethernet), fibre optique (très haut débit, longues distances), ondes radio (wifi, 4G, 5G).

## 2. L'adressage et la configuration d'un hôte

Chaque machine (hôte) du réseau a une configuration :

- une **adresse IP** (unique sur le réseau) ;
- un **masque de sous-réseau** (255.255.255.0), qui indique quelle partie de l'adresse désigne le réseau ;
- une **passerelle** par défaut : l'adresse du routeur qui permet de sortir du réseau local ;
- un ou plusieurs **serveurs DNS** ;
- une **adresse MAC**, identifiant physique gravé dans la carte réseau.

Deux machines d'adresses 192.168.1.25 et 192.168.1.40 avec le masque 255.255.255.0 sont sur le **même réseau** (192.168.1). Une machine en 192.168.2.10 est sur un autre réseau : il faut passer par un routeur.

## 3. L'architecture d'un réseau d'organisation

<div class="etape o">

- **Postes clients** et **serveurs** (fichiers, applications, messagerie), selon le modèle **client-serveur**.
- **Commutateur** (switch) : relie les machines du réseau local.
- **Routeur** : relie des réseaux différents, notamment le réseau local à Internet.
- **Pare-feu** : filtre les échanges selon des règles de sécurité.
- **Point d'accès wifi.**
- **Zone démilitarisée** (DMZ) : sous-réseau isolé où l'on place les serveurs accessibles depuis Internet (site web), pour protéger le réseau interne.
- **VPN** (réseau privé virtuel) : tunnel chiffré qui permet à un salarié en déplacement d'accéder au réseau de l'entreprise en sécurité.

</div>

## 4. Centraliser ou décentraliser ?

**La centralisation** (serveurs et données en un seul lieu) apporte des **économies d'échelle**, la **mutualisation** des ressources, l'**unicité** de l'information et l'**intégrité** des données. Mais une panne du site central bloque tout le monde : la **disponibilité** peut se dégrader.

**La décentralisation** (ressources réparties sur plusieurs sites) rapproche l'information des utilisateurs, mais exige des mécanismes de **synchronisation** pour éviter que deux versions différentes d'une même donnée coexistent.

## 5. La chaîne de blocs

Une **chaîne de blocs** (*blockchain*) est un registre **distribué** : chaque participant détient une copie, les transactions sont regroupées en blocs liés entre eux et protégés par la cryptographie, si bien qu'on ne peut pas modifier le passé sans que tout le monde le voie. Elle sert aux cryptomonnaies, à la traçabilité des produits (origine d'un aliment), à la certification de diplômes. Elle pose des questions : qui contrôle ? quelle valeur juridique ? quelle consommation d'énergie ? Elle peut faire disparaître certains intermédiaires de confiance (notaires, banques) pour certaines opérations.

## 6. L'informatique en nuage

<div class="etape o">

- **IaaS** (infrastructure) : on loue des serveurs et du stockage.
- **PaaS** (plateforme) : on loue un environnement pour développer et héberger ses applications.
- **SaaS** (logiciel) : on utilise un logiciel en ligne par abonnement (messagerie, PGI, CRM, suite bureautique).

</div>

Le nuage répond aux besoins de **mobilité**, de **coopération** et de **collaboration** (travail à distance, documents partagés). Son choix doit être réfléchi au regard des **services** proposés, de la **législation** applicable, du **lieu de stockage** des données, de leur **portabilité** (pouvoir les récupérer pour changer de fournisseur) et de la **pérennité** du fournisseur.

## Exemple guidé

Une agence immobilière de trois agences veut que tous ses négociateurs accèdent aux mêmes annonces, y compris en visite.

1. **Besoin** : données uniques et à jour, accès mobile sécurisé.
2. **Solution centralisée en nuage** : logiciel de gestion immobilière en **SaaS**, données hébergées dans un centre de données en France.
3. **Accès** : HTTPS depuis les tablettes ; double authentification.
4. **Réseau des agences** : un routeur avec pare-feu par agence, wifi séparé pour les clients.
5. **Points de vigilance** : contrat prévoyant la récupération des données (portabilité), dépendance à la connexion Internet.

## Les pièges

- Croire que le cloud dispense de se soucier de la sécurité et du droit.
- Confondre commutateur (réseau local) et routeur (entre réseaux).
- Confondre adresse IP (logique, attribuée) et adresse MAC (physique).
