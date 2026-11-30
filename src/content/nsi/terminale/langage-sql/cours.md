---
titre: "Le langage SQL"
court: "SQL"
description: "Requêtes SQL de consultation avec SELECT, FROM, WHERE, ORDER BY, DISTINCT, fonctions d'agrégation COUNT, SUM, AVG, MIN, MAX, jointures avec JOIN ON, et requêtes de mise à jour INSERT, UPDATE, DELETE, expliquées avec un serveur de restaurant qui prend une commande précise. Exercices corrigés. Spécialité NSI de terminale."
ordre: 9
publie: 2026-11-28T13:09:00
video:
  youtube: ""
piege: "**Un UPDATE ou un DELETE sans WHERE modifie toute la table.** `DELETE FROM Lecteur` efface tous les lecteurs, pas un seul."
pdf:
  cours: /pdf/nsi/terminale/langage-sql-cours.pdf
  fiche: /pdf/nsi/terminale/langage-sql-fiche.pdf
  exercices: /pdf/nsi/terminale/langage-sql-exercices.pdf
suivant: processus
---

## Le problème

La base de la bibliothèque contient des milliers de livres. On veut la liste des romans parus après 2000, le nombre d'emprunts par lecteur, ou le nom de ceux qui ont emprunté un livre précis. Il faut un langage pour poser ces questions.

## L'idée : la commande au restaurant

SQL, c'est passer commande à un serveur très précis : tu dis **quoi** tu veux (les colonnes), **où** le chercher (la table) et **à quelles conditions** (les filtres). Tu ne dis pas comment aller en cuisine : le SGBD s'en charge.

## Consulter : SELECT

<div class="encadre">

```sql
SELECT titre, annee
FROM Livre
WHERE auteur = 'Hugo' AND annee > 1850
ORDER BY annee DESC;
```

- `SELECT` : les colonnes voulues (`*` pour toutes) ;
- `FROM` : la table ;
- `WHERE` : la condition sur les lignes ;
- `ORDER BY` : le tri (`ASC` croissant, `DESC` décroissant).

</div>

`SELECT DISTINCT auteur FROM Livre` donne chaque auteur une seule fois.

## Compter et calculer

```sql
SELECT COUNT(*) FROM Emprunt WHERE id_lecteur = 12;
SELECT AVG(annee), MIN(annee), MAX(annee) FROM Livre;
```

`COUNT`, `SUM`, `AVG`, `MIN` et `MAX` résument une colonne en une seule valeur.

## Croiser deux tables : la jointure

Pour avoir le **titre** des livres empruntés par Léa, il faut relier `Emprunt` à `Livre` et à `Lecteur` :

```sql
SELECT Livre.titre
FROM Emprunt
JOIN Livre ON Emprunt.id_livre = Livre.id_livre
JOIN Lecteur ON Emprunt.id_lecteur = Lecteur.id_lecteur
WHERE Lecteur.nom = 'Léa';
```

<mark>La condition `ON` relie la clé étrangère à la clé primaire correspondante.</mark>

## Modifier les données

```sql
INSERT INTO Lecteur VALUES (57, 'Sami', '3 rue Haute');
UPDATE Lecteur SET adresse = '8 rue Basse' WHERE id_lecteur = 57;
DELETE FROM Emprunt WHERE date < '2020-01-01';
```


## Les clauses dans l'ordre

Une requête de consultation suit toujours le même ordre :

```sql
SELECT colonnes
FROM table
JOIN autre_table ON condition
WHERE condition_sur_les_lignes
ORDER BY colonne DESC;
```

- `SELECT DISTINCT ville FROM Eleve;` supprime les doublons dans le résultat.
- `WHERE` accepte `AND`, `OR`, `NOT`, les comparaisons et `LIKE` pour les motifs : `nom LIKE 'Ma%'` trouve les noms qui commencent par « Ma ».
- `ORDER BY note DESC` trie par note décroissante.

## Les fonctions d'agrégation

Elles résument une colonne en une seule valeur : `COUNT(*)`, `SUM`, `AVG`, `MIN`, `MAX`.

```sql
SELECT AVG(note) FROM Resultat WHERE matiere = 'NSI';
```

Cette requête renvoie la moyenne de NSI de tous les élèves.

## Une jointure pas à pas

Avec deux tables `Eleve(id, nom)` et `Resultat(id_eleve, matiere, note)` :

```sql
SELECT Eleve.nom, Resultat.note
FROM Eleve
JOIN Resultat ON Eleve.id = Resultat.id_eleve
WHERE Resultat.matiere = 'NSI';
```

La jointure associe chaque résultat à l'élève dont l'`id` correspond à `id_eleve`, la **clé étrangère**. Sans la condition `ON`, on obtiendrait toutes les combinaisons possibles, qui n'ont aucun sens.

## Modifier : toujours avec WHERE

```sql
UPDATE Eleve SET ville = 'Brest' WHERE id = 12;
DELETE FROM Resultat WHERE note IS NULL;
```

Un `UPDATE` ou un `DELETE` sans `WHERE` s'applique à **toutes les lignes** de la table. Le SGBD refuse en revanche une modification qui violerait une contrainte d'intégrité, comme supprimer un élève encore référencé par des résultats.

## Exemple guidé

Tables : `Livre(id, titre, annee)`, `Lecteur(id, nom)`, `Emprunt(id_livre, id_lecteur, date)`. Qui a emprunté « Germinal » ?

```sql
SELECT Lecteur.nom
FROM Emprunt
JOIN Livre
  ON Emprunt.id_livre = Livre.id
JOIN Lecteur
  ON Emprunt.id_lecteur = Lecteur.id
WHERE Livre.titre = 'Germinal';
```

1. On part de la table `Emprunt`, qui relie livres et lecteurs.
2. Deux **jointures** retrouvent le titre et le nom grâce aux clés étrangères.
3. `WHERE` filtre sur le titre.

Nombre d'emprunts par lecteur : `SELECT id_lecteur, COUNT(*) FROM Emprunt GROUP BY id_lecteur;`

## Retour au problème

<mark>SQL permet de poser ces questions en une requête</mark> : `SELECT titre FROM Livre WHERE annee > 2000;` pour les livres récents, `COUNT` pour compter, `JOIN` pour croiser les tables.

## Les pièges

- `UPDATE` ou `DELETE` sans `WHERE` : toute la table est touchée.
- Les textes s'écrivent entre apostrophes : `'Hugo'`.
- Dans une jointure, préciser la table quand deux colonnes ont le même nom : `Livre.id_livre`.
