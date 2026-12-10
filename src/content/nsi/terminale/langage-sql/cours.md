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

La base de données d'une bibliothèque contient des milliers de livres, de lecteurs et d'emprunts, répartis dans plusieurs tables. On veut la liste des romans parus après 2000, le nombre d'emprunts de chaque lecteur, ou le nom de ceux qui ont emprunté un livre précis. Parcourir les tables à la main est impossible : il faut un langage pour poser ces questions à la machine.

## L'idée : la commande au restaurant

SQL, c'est passer commande à un serveur très précis. Tu dis **quoi** tu veux (les colonnes), **où** le chercher (la table) et **à quelles conditions** (les filtres). Tu ne dis jamais comment aller en cuisine : c'est le **SGBD** (système de gestion de bases de données) qui choisit la meilleure façon de trouver les données. On dit que SQL est un langage **déclaratif** : on décrit le résultat voulu, pas les étapes pour l'obtenir.

## Les tables de l'exemple

Tout le chapitre utilise trois tables :

- `Livre(id, titre, auteur, annee)` ;
- `Lecteur(id, nom, ville)` ;
- `Emprunt(id_livre, id_lecteur, date)`.

Dans `Emprunt`, `id_livre` et `id_lecteur` sont des **clés étrangères** : elles renvoient à la clé primaire `id` des tables `Livre` et `Lecteur`. Une ligne d'`Emprunt` dit simplement « tel lecteur a emprunté tel livre à telle date ».

## Consulter : SELECT

<div class="encadre">

```sql
SELECT titre, annee
FROM Livre
WHERE auteur = 'Hugo' AND annee > 1850
ORDER BY annee DESC;
```

- `SELECT` : les colonnes voulues (`*` pour toutes) ;
- `FROM` : la table où chercher ;
- `WHERE` : la condition que doivent remplir les lignes gardées ;
- `ORDER BY` : le tri, `ASC` croissant (par défaut) ou `DESC` décroissant.

</div>

Le SGBD lit chaque ligne de `Livre`, garde celles qui vérifient la condition, n'affiche que les deux colonnes demandées, puis trie. Le résultat est lui-même un tableau.

Quelques outils pour écrire les conditions :

- les comparaisons `=`, `<>` (différent), `<`, `>`, `<=`, `>=` ;
- les opérateurs logiques `AND`, `OR`, `NOT` ;
- `LIKE` pour les motifs : `titre LIKE 'Le%'` trouve les titres qui commencent par « Le », le `%` remplaçant n'importe quelle suite de caractères ;
- `DISTINCT` pour supprimer les doublons : `SELECT DISTINCT auteur FROM Livre` donne chaque auteur une seule fois.

Les textes s'écrivent entre apostrophes (`'Hugo'`), les nombres sans.

## Compter et calculer : les fonctions d'agrégation

Les fonctions d'**agrégation** résument une colonne en une seule valeur : `COUNT(*)` compte les lignes, `SUM` additionne, `AVG` fait la moyenne, `MIN` et `MAX` donnent les extrêmes.

```sql
SELECT COUNT(*) FROM Emprunt WHERE id_lecteur = 12;
SELECT MIN(annee), MAX(annee) FROM Livre;
```

La première requête compte les emprunts du lecteur 12 ; la seconde donne l'année du plus ancien et du plus récent livre. On peut renommer une colonne du résultat avec `AS` : `SELECT COUNT(*) AS nb FROM Livre`.

## Croiser deux tables : la jointure

La table `Emprunt` ne contient que des numéros. Pour obtenir des **noms** et des **titres**, il faut la relier aux autres tables : c'est la **jointure**.

```sql
SELECT Lecteur.nom, Emprunt.date
FROM Emprunt
JOIN Lecteur ON Emprunt.id_lecteur = Lecteur.id;
```

Le SGBD associe chaque ligne d'`Emprunt` à la ligne de `Lecteur` dont l'`id` est égal à `id_lecteur`. <mark>La condition `ON` relie la clé étrangère à la clé primaire correspondante.</mark> Sans elle, on obtiendrait toutes les combinaisons possibles d'un emprunt et d'un lecteur, qui n'ont aucun sens.

Quand deux tables ont une colonne du même nom (ici `id`), on précise la table devant : `Lecteur.id`, `Livre.id`. On peut enchaîner plusieurs `JOIN` dans une même requête.

## Modifier les données

```sql
INSERT INTO Lecteur VALUES (57, 'Sami', 'Brest');
UPDATE Lecteur SET ville = 'Quimper' WHERE id = 57;
DELETE FROM Emprunt WHERE date < '2020-01-01';
```

- `INSERT INTO` ajoute une ligne, avec une valeur pour chaque colonne, dans l'ordre.
- `UPDATE … SET … WHERE` modifie les lignes qui vérifient la condition.
- `DELETE FROM … WHERE` supprime les lignes qui vérifient la condition.

<mark>Un `UPDATE` ou un `DELETE` sans `WHERE` s'applique à toutes les lignes de la table.</mark> Le SGBD protège quand même la cohérence de la base : il refuse une modification qui violerait une **contrainte d'intégrité**, comme ajouter un lecteur avec un `id` déjà pris, ou supprimer un livre encore référencé dans `Emprunt`.

## L'ordre des clauses

Une requête de consultation suit toujours le même ordre, qu'il faut respecter :

```sql
SELECT colonnes
FROM table
JOIN autre_table ON condition
WHERE condition_sur_les_lignes
ORDER BY colonne;
```

Pour l'écrire, on procède dans un autre ordre, plus naturel : d'abord **où** sont les données (`FROM`, `JOIN`), puis **quelles lignes** garder (`WHERE`), et enfin **quelles colonnes** afficher (`SELECT`) et dans quel ordre (`ORDER BY`).

## Exemple guidé

Quels lecteurs ont emprunté « Germinal », du plus récent emprunt au plus ancien ?

```sql
SELECT Lecteur.nom, Emprunt.date
FROM Emprunt
JOIN Livre ON Emprunt.id_livre = Livre.id
JOIN Lecteur ON Emprunt.id_lecteur = Lecteur.id
WHERE Livre.titre = 'Germinal'
ORDER BY Emprunt.date DESC;
```

1. **Où sont les données ?** Le titre est dans `Livre`, le nom dans `Lecteur`, et le lien entre les deux dans `Emprunt`. On part donc d'`Emprunt`.
2. **Les jointures** : la première retrouve le livre de chaque emprunt grâce à `id_livre`, la seconde retrouve le lecteur grâce à `id_lecteur`.
3. **Le filtre** : `WHERE` ne garde que les lignes où le titre est « Germinal ».
4. **L'affichage** : le nom et la date, triés par date décroissante.

Variante : pour seulement **compter** les emprunts de « Germinal », on remplace la première ligne par `SELECT COUNT(*)` et on retire la jointure avec `Lecteur`, devenue inutile.

## Retour au problème

<mark>SQL permet de poser chaque question en une seule requête</mark> : `SELECT titre FROM Livre WHERE annee > 2000` pour les livres récents, `COUNT` pour compter les emprunts d'un lecteur, `JOIN` pour croiser les tables et retrouver qui a emprunté quel livre. Le SGBD se charge de trouver les données, même parmi des millions de lignes.

## Les pièges

- `UPDATE` ou `DELETE` sans `WHERE` : toute la table est touchée.
- Oublier la condition `ON` dans une jointure.
- Écrire les textes sans apostrophes : `WHERE auteur = Hugo` provoque une erreur.
- Ne pas préciser la table quand deux colonnes ont le même nom : `Livre.id`, pas seulement `id`.
