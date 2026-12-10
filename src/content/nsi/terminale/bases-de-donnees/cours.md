---
titre: "Les bases de données relationnelles"
court: "Bases de données"
description: "Modèle relationnel, relation, attribut, domaine, n-uplet, schéma relationnel, clé primaire et clé étrangère, contraintes d'intégrité, système de gestion de bases de données (SGBD), expliqués avec les fiches d'une bibliothèque. Exercices corrigés. Spécialité NSI de terminale."
ordre: 8
publie: 2026-11-28T13:08:00
video:
  youtube: ""
piege: "**Une clé primaire ne peut pas se répéter.** Le nom d'un élève n'est pas une bonne clé : deux élèves peuvent s'appeler pareil. On utilise un identifiant unique."
pdf:
  cours: /pdf/nsi/terminale/bases-de-donnees-cours.pdf
  fiche: /pdf/nsi/terminale/bases-de-donnees-fiche.pdf
  exercices: /pdf/nsi/terminale/bases-de-donnees-exercices.pdf
suivant: langage-sql
---

## Le problème

Une bibliothèque note dans un seul grand tableau chaque emprunt avec le titre du livre, son auteur, le nom et l'adresse de l'emprunteur. Quand un lecteur déménage, il faut corriger son adresse sur des dizaines de lignes, et on finit par en oublier une. Un jour, le même auteur est écrit « Hugo » sur une ligne et « Victor Hugo » sur une autre, et une recherche par auteur rate la moitié des livres. Comment organiser les données pour que chaque information ne soit écrite qu'une seule fois, et que la base reste cohérente ?

## L'idée : les fichiers de la bibliothèque

Une bibliothèque bien tenue a plusieurs fichiers : un pour les livres, un pour les lecteurs, un pour les emprunts. Une fiche d'emprunt ne recopie pas l'adresse du lecteur : elle donne seulement son numéro de carte. Pour retrouver l'adresse, on va voir dans le fichier des lecteurs. Si le lecteur déménage, on corrige une seule fiche, et tous ses emprunts suivent. C'est exactement le principe du **modèle relationnel**.

## Le vocabulaire

<div class="encadre">

- Une **relation** (ou **table**) regroupe des données de même nature : Livre, Lecteur, Emprunt.
- Un **attribut** est une colonne, avec un **domaine** (le type de ses valeurs : entier, texte, date).
- Un **n-uplet** (ou **enregistrement**) est une ligne.
- Le **schéma** d'une relation donne son nom et ses attributs : `Lecteur(id_lecteur, nom, adresse)`.

</div>

Dans la table `Lecteur`, la ligne `(2, "Martin", "4 rue des Lilas")` est un n-uplet. L'attribut `nom` a pour domaine le texte, l'attribut `id_lecteur` les entiers.

## Les clés

<mark>Une **clé primaire** identifie chaque ligne de façon unique.</mark> On la souligne dans le schéma. Deux lecteurs peuvent s'appeler Martin ou habiter à la même adresse, mais ils n'auront jamais le même numéro : le nom ne peut donc pas servir de clé primaire, un numéro attribué par la bibliothèque le peut.

Une **clé étrangère** est un attribut qui fait référence à la clé primaire d'une autre table. On la note avec un dièse `#`. Voici le **schéma relationnel** de la bibliothèque :

- Livre (<u>id_livre</u> : entier, titre : texte, annee : entier, #id_auteur : entier)
- Auteur (<u>id_auteur</u> : entier, nom : texte, prenom : texte)
- Lecteur (<u>id_lecteur</u> : entier, nom : texte, adresse : texte)
- Emprunt (<u>id_emprunt</u> : entier, #id_livre : entier, #id_lecteur : entier, date : date)

Un emprunt pointe vers un livre et vers un lecteur ; un livre pointe vers son auteur. L'adresse n'est écrite qu'une fois, dans `Lecteur`, et le nom de l'auteur qu'une fois, dans `Auteur`.

## Pourquoi plusieurs tables

On pourrait tout mettre dans une seule grande table. Mais :

- la **redondance** gaspille de la place : le nom de l'auteur est répété sur chacun de ses livres ;
- une **correction** doit être faite à plusieurs endroits, avec le risque d'en oublier ;
- une **incohérence** apparaît dès qu'une même information est écrite de deux façons.

Séparer les informations en tables reliées par des clés évite ces trois problèmes. Le prix à payer : pour afficher un emprunt avec le nom du lecteur, il faut aller chercher dans deux tables. C'est ce que font les **jointures** du langage SQL, vues dans le chapitre suivant.

## Les contraintes d'intégrité

<div class="encadre">

- **Contrainte de domaine** : chaque valeur respecte le type de son attribut (une année est un entier).
- **Contrainte de relation** : la clé primaire est unique et jamais vide.
- **Contrainte de référence** : une clé étrangère désigne une ligne qui existe vraiment dans l'autre table.

</div>

Ces règles empêchent la base de contenir des absurdités : une année égale à « bleu », deux lecteurs avec le même numéro, un emprunt fait par un lecteur qui n'existe pas. La contrainte de référence agit aussi dans l'autre sens : on ne peut pas supprimer un lecteur tant qu'un emprunt fait référence à lui, sinon cet emprunt pointerait dans le vide.

## Le SGBD

Un **système de gestion de bases de données** (SQLite, PostgreSQL, MySQL) est le logiciel qui stocke les tables. Il vérifie les contraintes d'intégrité à chaque modification et refuse celles qui les violent. Il répond aux requêtes écrites en SQL. Il gère les **accès simultanés** : deux bibliothécaires qui enregistrent un emprunt au même instant ne doivent pas prêter le même exemplaire deux fois. Il gère aussi les **droits** (qui peut lire, qui peut modifier) et la **sauvegarde** des données en cas de panne.

## Exemple guidé

La table `Lecteur` contient les lecteurs 1, 2 et 3. La table `Livre` contient les livres 5 et 8. On essaie d'ajouter ces emprunts. Lesquels le SGBD accepte-t-il ?

| id | livre | lecteur | date |
|---|---|---|---|
| 17 | 5 | 2 | 2026-11-29 |
| 17 | 8 | 1 | 2026-11-29 |
| 18 | 5 | 99 | 2026-11-30 |
| 19 | 8 | 3 | trente |

1. **Ligne 1** : clé primaire 17 nouvelle, livre 5 et lecteur 2 existent, date valide : **acceptée**.
2. **Ligne 2** : la clé primaire 17 est déjà prise : refusée (**contrainte de relation**).
3. **Ligne 3** : le lecteur 99 n'existe pas : refusée (**contrainte de référence**).
4. **Ligne 4** : « trente » n'est pas une date : refusée (**contrainte de domaine**).
5. **Conclusion** : <mark>seule la première ligne entre dans la base</mark>. La base reste cohérente, même si on tente d'y mettre n'importe quoi.

## Retour au problème

Avec une table `Lecteur` à part, l'adresse d'un lecteur n'est écrite qu'une fois : un déménagement se corrige sur une seule ligne. Avec une table `Auteur`, « Hugo » et « Victor Hugo » ne peuvent plus coexister. <mark>Les clés relient les tables, et le SGBD veille à ce que ces liens restent valides.</mark>

## Les pièges

- Choisir comme clé primaire un attribut qui peut se répéter (nom, date).
- Recopier une information dans plusieurs tables : elle finira par être incohérente.
- Supprimer une ligne référencée par une clé étrangère : le SGBD le refuse.
- Confondre la clé étrangère (qui pointe ailleurs) et la clé primaire (qui identifie la ligne).
