---
titre: "Comment produire de l'information à partir de données ?"
court: "Bases de données et SQL"
description: "Systèmes d'information de gestion terminale STMG, thème 3.1 : sources de données, données ouvertes, objets connectés, traces numériques, bases de données, modèle relationnel (attribut, domaine, relation, clé primaire, clé étrangère, schéma relationnel, dépendance fonctionnelle, contraintes d'intégrité), langage SQL (SELECT, WHERE, jointure, ORDER BY, GROUP BY, fonctions COUNT, SUM, AVG), données massives, lacs de données, forage de données. Exercices corrigés. Systèmes d'information de gestion terminale STMG."
ordre: 5
publie: 2026-11-28T14:05:00
video:
  youtube: ""
piege: "**Une clé étrangère n'est pas une clé « d'une autre base ».** C'est un attribut d'une table qui fait **référence à la clé primaire d'une autre table** de la même base. Dans la table COMMANDE, le numéro du client est une clé étrangère qui pointe vers la table CLIENT. La contrainte d'intégrité référentielle interdit alors de saisir une commande pour un client qui n'existe pas."
pdf:
  cours: /pdf/systemes-information-gestion/terminale/bases-de-donnees-et-sql-cours.pdf
  fiche: /pdf/systemes-information-gestion/terminale/bases-de-donnees-et-sql-fiche.pdf
  exercices: /pdf/systemes-information-gestion/terminale/bases-de-donnees-et-sql-exercices.pdf
suivant: programmer-des-regles-de-gestion
---

## Ce que tu vas comprendre

Les organisations accumulent des données venues de partout : leurs logiciels, leurs sites, leurs capteurs, des sources publiques. Pour en tirer de l'information, il faut les **organiser** dans des bases de données et savoir les **interroger**. Ce chapitre présente les **sources** de données, le **modèle relationnel** (tables, clés, contraintes), le langage **SQL** et les nouvelles formes de stockage : **données massives** et **lacs de données**.

## L'idée : la bibliothèque

Une bibliothèque range ses livres selon des règles (cote, auteur, thème) et tient un fichier des emprunteurs. Grâce à ce rangement, on répond vite à des questions : quels livres a emprunté Léo ? Combien de romans policiers sont sortis ce mois-ci ? Une base de données fait la même chose, à très grande vitesse, sur des millions de lignes.

## Les mots du sujet

<div class="encadre">

- **Base de données** : collection organisée de données, facile à consulter et à mettre à jour, gérée par un **système de gestion de base de données** (SGBD).
- **Relation** (ou table) : ensemble de lignes (n-uplets) décrites par les mêmes **attributs** (colonnes).
- **Domaine** : ensemble des valeurs possibles d'un attribut (entier positif, date, texte de 50 caractères).
- **Clé primaire** : attribut (ou groupe d'attributs) qui identifie chaque ligne de façon unique.
- **Clé étrangère** : attribut qui fait référence à la clé primaire d'une autre table.
- **Schéma relationnel** : description de toutes les tables, de leurs attributs et de leurs clés.

</div>

## 1. Les sources de données

<div class="etape o">

- **Internes** : PGI, CRM, logiciels métier, fichiers.
- **Externes** : fournisseurs, partenaires, études achetées.
- **Données ouvertes** (*open data*) : publiées librement par les administrations et certaines entreprises (horaires de transport, statistiques, qualité de l'air), réutilisables gratuitement.
- **Objets connectés** : capteurs, compteurs, montres, machines.
- **Traces numériques** : navigation sur un site, clics, géolocalisation, achats en ligne. Mises en relation, elles servent par exemple au ciblage publicitaire.

</div>

## 2. Le modèle relationnel

Exemple de schéma relationnel d'une boutique (clé primaire soulignée en pratique, ici en premier ; clé étrangère précédée de #) :

- CLIENT (**numClient**, nom, ville)
- COMMANDE (**numCommande**, dateCommande, montant, #numClient)

Une **dépendance fonctionnelle** existe quand la connaissance d'un attribut détermine un autre : connaissant numClient, on connaît le nom et la ville du client.

Trois **contraintes d'intégrité** garantissent la qualité des données :

<div class="etape o">

- **Contrainte de clé** : la clé primaire est unique et toujours renseignée.
- **Contrainte de domaine** : chaque valeur respecte le domaine de l'attribut (un montant ne peut pas être un texte).
- **Contrainte d'intégrité référentielle** : une clé étrangère doit correspondre à une clé primaire existante.

</div>

## 3. Interroger avec SQL

Le langage **SQL** (*structured query language*) est le langage standard d'accès aux bases relationnelles. Une requête de sélection a cette forme :

```sql
SELECT nom, ville
FROM CLIENT
WHERE ville = 'Lyon'
ORDER BY nom;
```

<div class="etape o">

- **SELECT** : les attributs à afficher (projection).
- **FROM** : la ou les tables utilisées.
- **WHERE** : les conditions (restriction), avec les opérateurs **=, <>, <, >, <=, >=**, **BETWEEN**, **LIKE** (motif : `'Ma%'`), et les opérateurs logiques **AND**, **OR**, **NOT**.
- **ORDER BY** : le tri (ASC croissant, DESC décroissant).

</div>

**La jointure** relie deux tables par leur clé commune :

```sql
SELECT CLIENT.nom, COMMANDE.montant
FROM CLIENT
JOIN COMMANDE ON CLIENT.numClient = COMMANDE.numClient
WHERE COMMANDE.montant > 100;
```

**Les regroupements et fonctions** calculent des résultats par groupe :

```sql
SELECT CLIENT.ville, COUNT(*) AS nbCommandes, SUM(COMMANDE.montant) AS total
FROM CLIENT
JOIN COMMANDE ON CLIENT.numClient = COMMANDE.numClient
GROUP BY CLIENT.ville;
```

Les fonctions usuelles : **COUNT** (nombre), **SUM** (somme), **AVG** (moyenne), **MIN**, **MAX**. On filtre les groupes avec **HAVING** (par exemple `HAVING SUM(COMMANDE.montant) > 1000`).

Il faut toujours **contrôler la vraisemblance** du résultat : un total de commandes supérieur au chiffre d'affaires annuel signale une erreur de jointure.

## 4. Les nouvelles bases de stockage

Les données arrivent aujourd'hui dans des formats très variés (textes, images, vidéos, données de capteurs) et en volumes énormes : ce sont les **données massives** (*big data*). Les **lacs de données** (*data lakes*) les stockent telles quelles, sans les structurer d'avance, pour les analyser ensuite.

On distingue quatre types d'analyses : **descriptive** (que s'est-il passé ?), **diagnostique** (pourquoi ?), **prédictive** (que va-t-il se passer ?) et **prescriptive** (que faut-il faire ?). Le **forage de données** (*data mining*) recherche automatiquement des liens cachés (les clients qui achètent A achètent souvent B).

## Exemple guidé

Une salle de sport veut savoir combien d'abonnés elle a par formule.

Tables : ABONNE (**numAbonne**, nom, #codeFormule) et FORMULE (**codeFormule**, libelle, prixMensuel).

1. **Besoin** : nombre d'abonnés par libellé de formule.
2. **Jointure** sur codeFormule, **regroupement** par libelle, fonction **COUNT**.
3. **Requête** :

```sql
SELECT FORMULE.libelle, COUNT(*) AS nbAbonnes
FROM ABONNE
JOIN FORMULE ON ABONNE.codeFormule = FORMULE.codeFormule
GROUP BY FORMULE.libelle;
```

4. **Contrôle** : la somme des nbAbonnes doit égaler le nombre total de lignes de ABONNE.

## Les pièges

- Oublier la condition de jointure : on obtient toutes les combinaisons de lignes.
- Confondre WHERE (filtre les lignes) et HAVING (filtre les groupes).
- Croire qu'une clé étrangère doit être unique : un même client peut avoir plusieurs commandes.
