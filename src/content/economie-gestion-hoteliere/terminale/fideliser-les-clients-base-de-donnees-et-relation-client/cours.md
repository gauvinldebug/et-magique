---
titre: "Connaître ses clients pour les faire revenir"
court: "Fidélisation"
description: "Économie et gestion hôtelière, terminale STHR : connaissance du client, base de données clients, profil de client, gestion de la relation client, requêtes simples, sélection, projection, jointure, langage SQL, zone de chalandise, satisfaction, caractère relatif de la satisfaction, contingence, fidélité, fidélisation, indicateurs de satisfaction et programmes de fidélité. Exercices corrigés. Économie et gestion hôtelière, terminale STHR."
ordre: 13
publie: 2026-11-28T23:13:00
video:
  youtube: ""
piege: "**Un client satisfait n'est pas forcément fidèle.** Il peut avoir passé un excellent séjour et choisir un autre hôtel la prochaine fois, par curiosité ou pour le prix. La fidélisation est une démarche active de l'entreprise pour transformer la satisfaction en retour."
pdf:
  cours: /pdf/economie-gestion-hoteliere/terminale/fideliser-les-clients-base-de-donnees-et-relation-client-cours.pdf
  fiche: /pdf/economie-gestion-hoteliere/terminale/fideliser-les-clients-base-de-donnees-et-relation-client-fiche.pdf
  exercices: /pdf/economie-gestion-hoteliere/terminale/fideliser-les-clients-base-de-donnees-et-relation-client-exercices.pdf
suivant: mobiliser-les-ressources-humaines-et-dialogue-social
---

## Ce que tu vas comprendre

Attirer un nouveau client coûte beaucoup plus cher que faire revenir un ancien. La performance de l'entreprise hôtelière repose donc en partie sur la **fidélisation**. Ce chapitre montre comment une base de données permet de connaître les clients, comment en extraire l'information utile par des **requêtes**, et ce qui distingue satisfaction, fidélité et fidélisation.

## L'idée : le carnet du bon commerçant

Le boulanger de quartier connaît ses habitués : il sait que l'un prend sa baguette pas trop cuite, que l'autre vient le dimanche avec ses enfants. Une base de données clients, c'est ce carnet, à l'échelle de milliers de clients.

## Les mots du sujet

<div class="encadre">

- **Base de données** : ensemble organisé de données, réparties en tables reliées entre elles.
- **Profil de client** : portrait d'un client ou d'un groupe de clients (origine, motif de séjour, fréquence, dépenses, préférences).
- **Gestion de la relation client** (GRC) : ensemble des outils et des pratiques qui permettent de connaître chaque client et d'adapter la relation avec lui.
- **Satisfaction** : jugement du client après la consommation, qui compare ce qu'il a perçu à ce qu'il attendait.
- **Fidélité** : comportement d'un client qui revient régulièrement et recommande l'entreprise.
- **Fidélisation** : démarche active de l'entreprise pour rendre ses clients fidèles.

</div>

## 1. La base de données clients

Une base de données relationnelle est organisée en **tables**. Chaque ligne est un enregistrement, chaque colonne un attribut. Une **clé primaire** identifie chaque ligne de façon unique ; une **clé étrangère** relie une table à une autre.

Exemple :

- CLIENT (**num_client**, nom, ville, pays, motif, nb_sejours)
- SEJOUR (**num_sejour**, date_arrivee, nb_nuits, montant, #num_client)

Le numéro du client, présent dans SEJOUR, permet de relier chaque séjour à son client.

## 2. Interroger la base : les requêtes

Trois opérations de base :

- **la projection** : choisir les **colonnes** à afficher ;
- **la sélection** : choisir les **lignes** qui remplissent une condition ;
- **la jointure** : relier deux tables par leur clé commune.

En langage SQL :

```sql
-- Projection et sélection : nom et ville des clients venus au moins 3 fois
SELECT nom, ville
FROM CLIENT
WHERE nb_sejours >= 3;
```

```sql
-- Jointure : nom des clients et montant des séjours de plus de 500 €
SELECT CLIENT.nom, SEJOUR.montant
FROM CLIENT, SEJOUR
WHERE CLIENT.num_client = SEJOUR.num_client
  AND SEJOUR.montant > 500;
```

Ces requêtes servent à préparer une action commerciale : inviter les clients fidèles, cibler les clients d'affaires d'une ville, relancer ceux qui ne sont pas revenus depuis un an. La **zone de chalandise** (zone d'où viennent les clients), autrefois géographique, est aujourd'hui largement **numérique** : les données de réservation et de géolocalisation en révèlent l'étendue.

## 3. Une satisfaction relative

La satisfaction n'est pas absolue : elle dépend du **motif** et du **contexte** de consommation (on parle de **contingence**). Le même hôtel peut ravir un voyageur d'affaires (wifi rapide, petit-déjeuner tôt, proximité de la gare) et décevoir une famille en vacances (pas de piscine, chambres petites). Un même client jugera différemment un dîner d'affaires et un repas d'anniversaire.

**Indicateurs de satisfaction** : note moyenne des avis, résultats des questionnaires de fin de séjour, taux de réclamation, taux de recommandation, part des clients qui reviennent.

## 4. De la satisfaction à la fidélisation

La satisfaction est nécessaire mais pas suffisante. L'entreprise mène une démarche de **fidélisation** :

- **personnaliser** l'accueil grâce à la base de données (préférences de chambre, allergies, prénom des enfants) ;
- proposer un **programme de fidélité** (points, avantages, nuit offerte, surclassement) ;
- **garder le contact** après le séjour (lettre d'information, offre d'anniversaire), dans le respect du consentement ;
- **traiter les réclamations** avec soin : un client dont le problème a été bien résolu devient souvent plus fidèle qu'avant.

## Exemple guidé

Un hôtel veut inviter ses meilleurs clients d'affaires à une soirée.

1. **Données nécessaires** : nom, adresse électronique, motif de séjour, nombre de séjours, montant dépensé.
2. **Requête** : sélection des clients dont le motif est « affaires » et le nombre de séjours supérieur ou égal à 5 ; projection sur le nom et l'adresse électronique.
3. **Action** : invitation personnalisée envoyée aux clients qui ont accepté de recevoir des messages.
4. **Mesure** : taux de réponse, puis évolution du nombre de séjours des invités dans l'année.

## Les pièges

- Confondre satisfaction, fidélité et fidélisation.
- Confondre sélection (des lignes) et projection (des colonnes).
- Oublier la condition de jointure : on obtient alors toutes les combinaisons possibles des deux tables.
- Utiliser les données des clients sans respecter leur consentement.
