---
titre: "La standardisation favorise-t-elle la circulation des informations ?"
court: "Documents et balisage"
description: "Systèmes d'information de gestion terminale STMG, thème 4.1 : numérisation, structuration et indexation des documents, langages de balisage (HTML, XML), séparation du contenu et de la présentation, hyperlien, métadonnées, syndication (flux RSS), référencement, gestion de contenu documentaire (GED), moteur de recherche. Exercices corrigés. Systèmes d'information de gestion terminale STMG."
ordre: 7
publie: 2026-11-28T14:07:00
video:
  youtube: ""
piege: "**HTML et XML ne servent pas à la même chose.** HTML décrit la **structure d'une page web** avec des balises prédéfinies (titre, paragraphe, lien). XML permet de **créer ses propres balises** pour structurer des données à échanger (une facture, un catalogue) ; il ne dit rien de leur affichage."
pdf:
  cours: /pdf/systemes-information-gestion/terminale/documents-et-balisage-cours.pdf
  fiche: /pdf/systemes-information-gestion/terminale/documents-et-balisage-fiche.pdf
  exercices: /pdf/systemes-information-gestion/terminale/documents-et-balisage-exercices.pdf
suivant: reseaux-et-collaboration
---

## Ce que tu vas comprendre

Une grande partie de la vie d'une organisation se traduit en documents : factures, contrats, courriels, pages web, fiches produits. Pour qu'ils circulent bien, entre personnes et entre logiciels, ils doivent être **numérisés**, **structurés** selon des règles communes et **indexés** pour être retrouvés. Ce chapitre présente la **gestion documentaire**, les **langages de balisage** (HTML, XML), les **métadonnées**, l'**hyperlien**, la **syndication** et le **référencement**.

## L'idée : le formulaire administratif

Un formulaire administratif a des cases précises : nom, prénom, date de naissance. Tout le monde le remplit de la même façon, donc l'agent le traite vite, et un logiciel peut même le lire automatiquement. Une lettre libre contenant les mêmes informations prendrait bien plus de temps à exploiter. La standardisation, c'est la mise en cases.

## Les mots du sujet

<div class="encadre">

- **Numérisation** : transformation d'un document papier en fichier numérique (scan, reconnaissance de caractères).
- **Structuration** : organisation du contenu en éléments identifiés (titre, auteur, date, montant).
- **Indexation** : association de mots-clés ou de métadonnées pour retrouver un document.
- **Langage de balisage** : langage qui encadre le contenu par des balises (`<titre>…</titre>`) pour en décrire la structure.
- **Métadonnées** : données qui décrivent un document (auteur, date de création, format, mots-clés).

</div>

## 1. Numériser, structurer, indexer

<div class="etape o">

- **Numériser** : scanner une facture, la transformer en texte exploitable par reconnaissance optique de caractères. Contraintes : qualité de l'image, valeur juridique (archivage à valeur probante), coût.
- **Structurer** : distinguer les éléments du document pour qu'un logiciel les reconnaisse.
- **Indexer** : ajouter des métadonnées et des mots-clés pour le classer et le retrouver.

</div>

La **gestion électronique des documents** (GED) assure ces fonctions : capture, classement, stockage, recherche, partage, gestion des versions et des droits d'accès, archivage. Un **moteur de recherche** interne retrouve un document en quelques secondes à partir de son contenu ou de ses métadonnées.

## 2. Séparer le contenu de la présentation

Un même contenu peut être affiché sur un écran d'ordinateur, un téléphone ou imprimé. On décrit donc la **structure** (ceci est un titre, ceci un prix) dans le document, et la **présentation** (police, couleur, taille) à part, dans une **feuille de style** (CSS pour le web). Changer l'apparence d'un site entier ne demande alors que de modifier la feuille de style.

## 3. HTML, le langage des pages web

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="description" content="Boulangerie artisanale à Nantes">
    <title>Boulangerie Martin</title>
  </head>
  <body>
    <h1>Nos pains</h1>
    <p>Pain au levain cuit au feu de bois.</p>
    <a href="horaires.html">Voir nos horaires</a>
  </body>
</html>
```

Les balises `<h1>` (titre), `<p>` (paragraphe) et `<a>` (**hyperlien**) structurent le contenu. Les balises `<meta>` contiennent des **métadonnées** utiles aux navigateurs et aux moteurs de recherche.

## 4. XML, le langage des échanges

XML permet de définir ses propres balises pour structurer des données échangées entre organisations ou logiciels :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<commande numero="C2025-118">
  <client>Café du Port</client>
  <ligne>
    <article>Café en grains 1 kg</article>
    <quantite>12</quantite>
    <prixUnitaire>14.50</prixUnitaire>
  </ligne>
</commande>
```

Un document XML est **bien formé** si chaque balise ouverte est fermée, dans le bon ordre, avec un seul élément racine. Une définition de structure (schéma) peut imposer les éléments attendus : le document est alors **valide** s'il la respecte. Les **factures électroniques** entre entreprises reposent sur ce type de format standard.

## 5. Hyperliens, syndication et référencement

- **L'hyperlien** relie des documents entre eux : il crée le web.
- **La syndication** diffuse automatiquement les nouveaux contenus d'un site à des abonnés ou à d'autres sites, par un **flux** (RSS) au format XML.
- **Le référencement** vise à bien apparaître dans les moteurs de recherche : titres et métadonnées pertinents, contenu de qualité, liens venant d'autres sites. Le **référencement naturel** (SEO) est gratuit ; le **référencement payant** (SEA) consiste à acheter des annonces.

## Exemple guidé

Un cabinet d'architectes perd du temps à chercher des plans et des contrats dans des dossiers partagés désordonnés.

1. **Numérisation** des anciens dossiers papier.
2. **Indexation** : chaque document reçoit des métadonnées (client, projet, type de document, date, version).
3. **GED** : moteur de recherche interne, droits d'accès (les contrats réservés aux associés), versions des plans.
4. **Échanges** : les devis sont envoyés aux clients au format standard, lisible par leurs logiciels.
5. **Site web** : chaque projet a une page structurée en HTML avec des métadonnées descriptives pour le référencement.

## Les pièges

- Confondre HTML (pages web, balises prédéfinies) et XML (données, balises libres).
- Mélanger le contenu et la présentation dans le même document.
- Oublier les métadonnées : un document non indexé est un document perdu.
