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

Une bibliothèque note dans un seul grand tableau chaque emprunt avec le titre, l'auteur et l'adresse de l'emprunteur. Quand un lecteur déménage, il faut corriger son adresse sur des dizaines de lignes, et on finit par en oublier. Comment organiser les données pour éviter ces doublons ?

## L'idée : les fichiers de la bibliothèque

Une vraie bibliothèque a plusieurs fichiers : un pour les livres, un pour les lecteurs, un pour les emprunts. Une fiche d'emprunt ne recopie pas l'adresse du lecteur : elle donne seulement son numéro de carte. Pour retrouver l'adresse, on va voir dans le fichier des lecteurs.

## Le vocabulaire

<div class="encadre">

- Une **relation** (ou **table**) regroupe des données de même nature : Livre, Lecteur, Emprunt.
- Un **attribut** est une colonne, avec un **domaine** (le type de ses valeurs : entier, texte, date).
- Un **n-uplet** (ou **enregistrement**) est une ligne.
- Le **schéma** d'une relation donne son nom et ses attributs : `Lecteur(id_lecteur, nom, adresse)`.

</div>

## Les clés

<mark>Une **clé primaire** identifie chaque ligne de façon unique.</mark> On la souligne dans le schéma. Une **clé étrangère** est un attribut qui fait référence à la clé primaire d'une autre table.

- `Livre(`<u>`id_livre`</u>`, titre, auteur, annee)`
- `Lecteur(`<u>`id_lecteur`</u>`, nom, adresse)`
- `Emprunt(`<u>`id_emprunt`</u>`, #id_livre, #id_lecteur, date)`

Le `#` signale les clés étrangères : un emprunt pointe vers un livre et vers un lecteur. L'adresse n'est écrite qu'une fois, dans `Lecteur`.

## Les contraintes d'intégrité

Le système vérifie trois règles :

| Contrainte | Exemple refusé |
|---|---|
| de domaine | une année égale à « bleu » |
| de relation (clé primaire unique et non vide) | deux lecteurs avec le même `id_lecteur` |
| de référence (clé étrangère existante) | un emprunt pour un lecteur qui n'existe pas |

## Le SGBD

Un **système de gestion de bases de données** (SQLite, PostgreSQL, MySQL) stocke les tables, fait respecter les contraintes, gère les accès simultanés de nombreux utilisateurs et répond aux requêtes, écrites en SQL.



## Le schéma relationnel

On décrit une base par son **schéma** : le nom de chaque relation (table), ses attributs avec leur domaine, la **clé primaire** soulignée et les **clés étrangères** précédées d'un dièse. Exemple pour une bibliothèque :

- Livre (<u>isbn</u> : texte, titre : texte, annee : entier, #id_auteur : entier)
- Auteur (<u>id</u> : entier, nom : texte, prenom : texte)
- Emprunt (<u>id_emprunt</u> : entier, #isbn : texte, #id_adherent : entier, date : date)

## Pourquoi plusieurs tables

On pourrait tout mettre dans une seule grande table, en répétant le nom de l'auteur sur chaque livre. Mais :

- la **redondance** gaspille de la place ;
- une **correction** doit être faite à plusieurs endroits, avec le risque d'en oublier ;
- une **incohérence** apparaît si on écrit « Hugo » ici et « Victor Hugo » là.

Séparer les informations en tables reliées par des clés évite ces problèmes : chaque information n'est écrite **qu'une fois**.

## Les trois contraintes à vérifier

<div class="encadre">

- **Contrainte de domaine** : chaque valeur respecte le type de son attribut (une année est un entier).
- **Contrainte de relation** : la clé primaire est unique et jamais vide.
- **Contrainte de référence** : une clé étrangère désigne une ligne qui existe vraiment dans l'autre table.

</div>

Le SGBD vérifie ces contraintes à chaque modification et refuse celles qui les violent. Il gère aussi les **accès simultanés** : deux bibliothécaires qui enregistrent un emprunt au même moment ne doivent pas prêter le même exemplaire deux fois.

## Exemple guidé

La table `Lecteur` contient les lecteurs 1, 2 et 3. La table `Livre` contient les livres 5 et 8. On essaie d'ajouter ces emprunts. Lesquels le SGBD accepte-t-il ?

| id_emprunt | id_livre | id_lecteur | date |
|---|---|---|---|
| 17 | 5 | 2 | 2026-11-29 |
| 17 | 8 | 1 | 2026-11-29 |
| 18 | 5 | 99 | 2026-11-30 |
| 19 | 8 | 3 | trente |

1. **Ligne 1** : clé primaire 17 nouvelle, livre 5 et lecteur 2 existent, date valide : **acceptée**.
2. **Ligne 2** : la clé primaire 17 est déjà prise : refusée (**contrainte de relation**).
3. **Ligne 3** : le lecteur 99 n'existe pas : refusée (**contrainte de référence**).
4. **Ligne 4** : « trente » n'est pas une date : refusée (**contrainte de domaine**).
5. **Conclusion** : <mark>seule la première ligne entre dans la base</mark>. C'est exactement le rôle du SGBD : la base reste cohérente, même si on tente d'y mettre n'importe quoi.

## Les pièges

- Choisir comme clé primaire un attribut qui peut se répéter (nom, date).
- Recopier une information dans plusieurs tables : elle finira par être incohérente.
- Supprimer une ligne référencée par une clé étrangère : le SGBD le refuse.
