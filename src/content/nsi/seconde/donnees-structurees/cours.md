---
titre: "Les données structurées"
court: "Données structurées"
description: "Données et métadonnées, tables, descripteurs et collections, fichiers CSV, tri et filtre, croisement de données, cloud et centres de données, expliqués avec un fichier de bibliothèque à fiches cartonnées. Exercices corrigés. SNT de seconde."
ordre: 4
publie: 2026-11-28T14:48:00
video:
  youtube: ""
piege: "**Les métadonnées en disent souvent plus que les données.** Une photo contient la date, l'heure et parfois le lieu exact de la prise de vue, même si personne ne les voit à l'écran."
pdf:
  cours: /pdf/nsi/seconde/donnees-structurees-cours.pdf
  fiche: /pdf/nsi/seconde/donnees-structurees-fiche.pdf
  exercices: /pdf/nsi/seconde/donnees-structurees-exercices.pdf
suivant: localisation-et-cartographie
---

## Le problème

Ton lycée enregistre des milliers d'élèves, de notes, d'absences. Comment ranger toutes ces informations pour retrouver en une seconde la moyenne d'un élève ou la liste des absents du lundi ?

## L'idée : le fichier à fiches cartonnées

Avant les ordinateurs, les bibliothèques rangeaient leurs livres sur des fiches cartonnées. Chaque fiche avait les mêmes cases : titre, auteur, année, genre. Toutes les fiches ensemble formaient le fichier. On pouvait les trier par auteur ou sortir toutes celles d'une année. Une table de données, c'est ce fichier.

## Données, descripteurs, collection

<div class="encadre">

Une **collection** est un ensemble d'objets de même nature (les livres, les élèves). Chaque objet est décrit par des **descripteurs** (titre, auteur, année), qui prennent des **valeurs**. On range tout dans une **table** : une ligne par objet, une colonne par descripteur.

</div>

| titre | auteur | année |
|---|---|---|
| Les Misérables | Hugo | 1862 |
| L'Étranger | Camus | 1942 |

## Le format CSV

Un fichier **CSV** est un simple fichier texte où chaque ligne est un objet, et les valeurs sont séparées par une virgule ou un point-virgule. La première ligne donne souvent le nom des descripteurs.

```
titre;auteur;annee
Les Misérables;Hugo;1862
L'Étranger;Camus;1942
```

Ce format a un grand avantage : n'importe quel programme sait le lire, du tableur au langage Python, et il passera encore dans vingt ans. Mais il ne contient que du texte. C'est au programme de comprendre que `1862` est un nombre et non un mot, et un petit défaut suffit à fausser les calculs : une date écrite `12/03/2024` sur une ligne et `2024-03-12` sur une autre, une virgule utilisée à la fois comme séparateur et dans un nombre décimal. Avant d'exploiter une table, on vérifie donc qu'elle est **homogène** : même format pour toutes les valeurs d'une colonne, pas de doublons, pas de cases vides oubliées.

## Trier, filtrer, croiser

Trois opérations suffisent pour répondre à la plupart des questions que l'on pose à une table.

- **Trier**, c'est ranger les lignes selon un descripteur : par année croissante, par nom dans l'ordre alphabétique. Le tri ne supprime rien, il change seulement l'ordre, ce qui permet de trouver vite le plus ancien ou le plus grand.
- **Filtrer**, c'est ne garder que les lignes qui vérifient une condition : les livres parus avant 1900, les élèves absents le lundi. On peut combiner plusieurs conditions (avant 1900 **et** écrits par Hugo).
- **Croiser**, c'est rapprocher deux tables qui partagent un descripteur. Avec une table des élèves (nom, classe) et une table des notes (nom, matière, note), le descripteur commun `nom` permet de connaître les notes de toute une classe.

<mark>Croiser des données apparemment anodines peut permettre d'identifier une personne.</mark> Une chercheuse américaine, Latanya Sweeney, a montré vers l'an 2000 que la date de naissance, le sexe et le code postal suffisent à identifier une grande majorité des habitants des États-Unis. Un fichier médical « anonyme », dont on a seulement retiré les noms, peut ainsi être recoupé avec une liste électorale qui contient les mêmes trois informations. C'est pourquoi la loi encadre strictement le croisement de fichiers contenant des données personnelles.

## Les métadonnées

<div class="encadre">

Les **métadonnées** sont des données qui décrivent d'autres données : la date et le lieu d'une photo, l'auteur d'un document, la taille d'un fichier.

</div>

Elles sont très utiles pour ranger et retrouver : c'est grâce à elles que ton téléphone classe les photos par date et par lieu. Mais elles voyagent avec le fichier, souvent sans qu'on le sache. Une photo prise avec un téléphone peut contenir les **coordonnées GPS** de l'endroit exact où elle a été prise. Publiée telle quelle, une photo prise dans ta chambre peut révéler ton adresse. La plupart des réseaux sociaux effacent ces informations à la publication, mais pas toutes les applications : un fichier envoyé par message ou par mail les garde en général.

## Où sont stockées les données ?

Dans le **cloud**, les données sont stockées dans des **centres de données** : des bâtiments remplis de serveurs, qui consomment beaucoup d'électricité, surtout pour les refroidir. Stocker n'est donc pas sans impact sur l'environnement.

## Exemple guidé

Voici le début du fichier `absences.csv` du lycée.

```
nom,classe,jour,heures
Sami,2nde3,lundi,2
Léa,2nde1,mardi,1
Inès,2nde3,lundi,4
Tom,2nde2,jeudi,2
```

1. **Les descripteurs** sont sur la première ligne : `nom`, `classe`, `jour`, `heures`. Chaque ligne suivante est une donnée, avec une valeur par descripteur.
2. **Filtrer** : on garde les lignes où `jour` vaut `lundi`. On obtient Sami et Inès.
3. **Trier** : par `heures` décroissantes, Inès (4) passe avant Sami (2).
4. **Croiser** : avec un second fichier des notes qui a aussi un descripteur `nom`, on rapproche absences et résultats d'un même élève.

Dans un tableur, le filtre se fait en deux clics sur la colonne `jour`.

## Retour au problème

<mark>Ranger chaque information sous un descripteur précis rend la recherche immédiate</mark>, que le fichier ait quatre lignes ou des milliers.

## Les pièges

- Une ligne = un objet, une colonne = un descripteur, pas l'inverse.
- Les métadonnées peuvent révéler des informations personnelles.
- Le cloud n'est pas immatériel : ce sont des machines bien réelles.
