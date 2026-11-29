---
titre: "Comment mène-t-on un projet industriel du besoin au produit ?"
court: "Démarche de projet et ingénierie système"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : acteurs d'un projet (maître d'ouvrage, maître d'œuvre, entreprises), phases d'un projet, planification et diagramme de Gantt, chemin critique, système et frontière, système d'intérêt, ingénierie système, cycle en V, analyse du besoin, cahier des charges, exigences, diagrammes SysML (cas d'utilisation, exigences, blocs), intégration, vérification, validation, qualification. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Le besoin n'est pas la solution.** « Il faut un vérin électrique » est une solution ; « il faut ouvrir le portail en moins de 15 secondes sans effort de l'usager » est un besoin. On décrit d'abord ce que le produit doit faire et dans quelles conditions, sans choisir trop tôt comment il le fera."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/demarche-de-projet-et-ingenierie-systeme-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/demarche-de-projet-et-ingenierie-systeme-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/demarche-de-projet-et-ingenierie-systeme-exercices.pdf
suivant: competitivite-innovation-et-propriete-industrielle
---

## Ce que tu vas comprendre

Un pont, une trottinette électrique, une application de domotique : aucun de ces produits n'est conçu au hasard. Ils naissent d'un **projet**, mené par une équipe qui suit une méthode. Ce chapitre présente les **acteurs** et les **phases** d'un projet, les outils de **planification**, et la démarche d'**ingénierie système** qui passe du **besoin** au produit validé, avec le **cycle en V** et le langage **SysML**.

## L'idée : construire une maison

Pour construire une maison, le client (maître d'ouvrage) exprime ce qu'il veut, l'architecte (maître d'œuvre) conçoit, des entreprises réalisent, un contrôleur vérifie. On ne coule pas les fondations avant d'avoir le plan, et on vérifie à la fin que la maison correspond à ce qui était demandé. Tout projet industriel suit cette logique.

## Les mots du sujet

<div class="encadre">

- **Maître d'ouvrage** : celui qui commande et finance le projet, et exprime le besoin.
- **Maître d'œuvre** : celui qui conçoit et pilote la réalisation.
- **Système** : ensemble d'éléments en interaction, organisé pour remplir une mission. Sa **frontière** le sépare de son environnement.
- **Cahier des charges** : document qui décrit le besoin et les exigences à respecter.
- **Exigence** : propriété que le produit doit avoir, si possible mesurable (« ouvrir en moins de 15 s »).
- **SysML** : langage graphique normalisé pour décrire un système.

</div>

## 1. Les acteurs et les phases

Un projet réunit le maître d'ouvrage, le maître d'œuvre, les entreprises de réalisation, des coordonnateurs (sécurité, planning) et des contrôleurs (organismes qui vérifient le respect des normes).

Phases d'un projet industriel : **marketing** (étude du marché et du besoin), **pré-conception** (solutions possibles), **conception détaillée**, **industrialisation** (préparer la fabrication en série), **production**, puis **maintenance** et **fin de vie**. En construction, on parle d'avant-projet sommaire (**APS**), d'avant-projet détaillé (**APD**), de consultation des entreprises, puis d'exécution. Un projet s'inscrit dans un **contexte réglementaire** (normes, permis de construire, sécurité, accessibilité).

## 2. Planifier

On découpe le projet en **tâches**, on estime leur durée et leurs dépendances (une tâche ne peut commencer qu'après une autre).

- Le **diagramme de Gantt** place chaque tâche sur une ligne du temps.
- Le **chemin critique** est la suite de tâches dépendantes la plus longue : tout retard sur l'une d'elles retarde la fin du projet. Les autres tâches ont une **marge**.

On suit ensuite le **coût**, le **budget** et les délais, et on fait un **bilan d'expérience** à la fin.

## 3. L'approche système

Pour étudier un produit, on définit le **système d'intérêt** et sa **frontière**, puis son **environnement** : utilisateurs, milieu physique, autres systèmes. On distingue le **système à faire** (le produit) et les **systèmes pour faire** (les machines qui le fabriquent). Un système se décompose en **sous-systèmes**.

## 4. Le cycle en V

L'ingénierie système organise la conception en V :

- **branche descendante** : analyse du **besoin** → **spécifications** techniques (exigences chiffrées) → **conception** de l'architecture → conception détaillée des constituants ;
- **pointe** : réalisation ;
- **branche montante** : **intégration** (assembler), **vérification** (le produit respecte-t-il les spécifications ?), **validation** (répond-il au besoin ?), **qualification** (mesure des performances réelles).

Chaque étape de la montée est mise en face d'une étape de la descente. En pratique, on fait des allers-retours : la démarche n'est pas strictement séquentielle.

## 5. Décrire avec SysML

- **Diagramme de cas d'utilisation** : qui utilise le système et pour quoi faire.
- **Diagramme des exigences** : liste structurée des exigences, avec leurs valeurs.
- **Diagramme de définition de blocs** (BDD) : composition du système.
- **Diagramme de blocs internes** (IBD) : flux entre les blocs.
- **Diagrammes d'états et de séquences** : comportement dans le temps.

## Exemple guidé

Un portail motorisé doit s'ouvrir en moins de 15 s, sur commande d'une télécommande, avec une consommation en veille inférieure à 2 W.

1. **Besoin** : permettre à un usager d'entrer en voiture sans descendre.
2. **Exigences** : durée d'ouverture < 15 s ; commande à distance jusqu'à 30 m ; veille < 2 W ; arrêt si obstacle.
3. **Vérification** : on chronomètre l'ouverture et on mesure la consommation en veille sur le prototype ; la **validation** consiste à faire tester le portail par de vrais usagers.

## Les pièges

- Écrire une solution à la place d'un besoin.
- Formuler des exigences non mesurables (« rapide », « économe »).
- Confondre vérification (conforme aux spécifications) et validation (répond au besoin).
