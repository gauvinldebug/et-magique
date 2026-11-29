---
titre: "En quoi un projet de système d'information répond-il au besoin d'évolution ?"
court: "Projet de SI"
description: "Systèmes d'information de gestion terminale STMG, thème 2.2 : projet de système d'information, acteurs (maîtrise d'ouvrage, maîtrise d'œuvre), structuration, contraintes (coût, délai, qualité), phases et jalons, planification (diagramme de Gantt), tâches critiques, pilotage et contrôle des écarts, communication, méthodes agiles, synchronisation, coopération, recette. Exercices corrigés. Systèmes d'information de gestion terminale STMG."
ordre: 4
publie: 2026-11-28T14:04:00
video:
  youtube: ""
piege: "**Une tâche critique n'est pas forcément la plus longue ni la plus difficile.** C'est une tâche **sans marge** : si elle prend du retard, tout le projet est retardé. Une tâche courte peut être critique, et une tâche longue ne pas l'être si d'autres tâches menées en parallèle lui laissent du temps."
pdf:
  cours: /pdf/systemes-information-gestion/terminale/projet-de-systeme-d-information-cours.pdf
  fiche: /pdf/systemes-information-gestion/terminale/projet-de-systeme-d-information-fiche.pdf
  exercices: /pdf/systemes-information-gestion/terminale/projet-de-systeme-d-information-exercices.pdf
suivant: bases-de-donnees-et-sql
---

## Ce que tu vas comprendre

Changer de logiciel, ouvrir un site marchand, déployer des tablettes dans les magasins : faire évoluer un SI passe par un **projet**. Un projet consomme du temps, de l'argent et des compétences, et il échoue souvent par manque d'organisation. Ce chapitre présente les **acteurs** d'un projet, ses **contraintes**, ses **phases** et ses **jalons**, la **planification** avec un diagramme de Gantt, le repérage des **tâches critiques**, le **pilotage** des écarts, les **méthodes agiles** et la **recette**.

## L'idée : organiser un voyage scolaire

Un voyage scolaire a un objectif (visiter Berlin), un budget, une date de départ et des contraintes. Il faut réserver le car avant de prévenir les parents, obtenir les autorisations avant d'acheter les billets. Si la réservation du car prend du retard, tout est décalé. Un projet de SI fonctionne pareil, avec des tâches qui dépendent les unes des autres.

## Les mots du sujet

<div class="encadre">

- **Projet** : ensemble d'actions coordonnées pour atteindre un objectif précis, dans un délai et un budget donnés.
- **Maîtrise d'ouvrage** (MOA) : le commanditaire, qui exprime le besoin et valide le résultat (souvent un service métier).
- **Maîtrise d'œuvre** (MOE) : celui qui réalise (service informatique ou prestataire).
- **Jalon** : point de contrôle à une date clé, qui marque la fin d'une phase.
- **Recette** : vérification que la solution livrée répond au cahier des charges, avant sa mise en service.

</div>

## 1. Les acteurs

<div class="etape o">

- **Le commanditaire** (MOA) : exprime le besoin dans un **cahier des charges**, fixe le budget, valide.
- **Le chef de projet** : planifie, coordonne, suit l'avancement, communique.
- **L'équipe de réalisation** (MOE) : développeurs, techniciens, prestataires.
- **Les utilisateurs** : ils participent à l'expression du besoin et aux tests.
- **Le comité de pilotage** : il réunit les décideurs aux jalons pour valider ou réorienter.

</div>

## 2. Les contraintes : le triangle coût, délai, qualité

Tout projet doit respecter trois contraintes liées : le **coût** (budget), le **délai** (date de livraison) et la **qualité** (fonctionnalités attendues). Réduire le délai coûte souvent plus cher ou dégrade la qualité ; ajouter des fonctionnalités allonge le délai. Le chef de projet arbitre en permanence.

## 3. Les phases et les jalons

<div class="etape o">

- **Étude préalable** : analyse du besoin, faisabilité, cahier des charges. Jalon : décision de lancer.
- **Conception** : solution détaillée, choix techniques.
- **Réalisation** : développement ou paramétrage.
- **Tests et recette** : vérifications techniques, puis validation par les utilisateurs.
- **Déploiement** : installation, formation, mise en service.
- **Bilan** : comparaison du résultat aux objectifs.

</div>

## 4. Planifier : le diagramme de Gantt

On liste les **tâches**, leur **durée** et leurs **antériorités** (une tâche ne peut commencer que lorsque certaines autres sont finies). Le **diagramme de Gantt** les représente sous forme de barres sur un calendrier.

| Tâche | Durée (jours) | Antériorité |
|---|---|---|
| A. Analyse du besoin | 5 | aucune |
| B. Choix du logiciel | 3 | A |
| C. Achat des tablettes | 4 | A |
| D. Paramétrage | 6 | B |
| E. Formation | 2 | C, D |

**Chemin critique** : A (5) + B (3) + D (6) + E (2) = **16 jours**. La tâche C (4 jours), réalisée en parallèle de B et D (9 jours), dispose de **5 jours de marge**. Les tâches A, B, D et E sont **critiques** : un retard sur l'une retarde tout le projet.

## 5. Piloter et contrôler

Le chef de projet compare régulièrement le **prévu** et le **réalisé** : temps passé, budget consommé, tâches terminées. Il mesure les **écarts quantitatifs** (3 jours de retard, 2 000 € de dépassement) et **qualitatifs** (une fonctionnalité manquante, des utilisateurs insatisfaits). En cas d'écart, il réagit : ajouter une personne, réduire le périmètre, renégocier le délai.

La **communication** est essentielle : réunions de suivi, comptes rendus, information des utilisateurs pour qu'ils adhèrent au changement.

## 6. Les nouveaux styles de conduite de projet

Les **méthodes agiles** découpent le projet en courtes itérations (deux à quatre semaines). À la fin de chacune, une version utilisable est livrée et testée par les utilisateurs, qui ajustent leurs demandes. Avantages : adaptation au changement, implication des utilisateurs, résultats rapides. Limites : difficile à budgéter à l'avance, exige une grande disponibilité du commanditaire.

Les **outils collaboratifs** (gestion de tâches partagée, messagerie, documents en ligne) facilitent la **coopération** et la **synchronisation** d'équipes parfois dispersées.

## Exemple guidé

Une mairie veut permettre aux habitants de réserver les salles municipales en ligne. Budget : 15 000 € ; délai : 4 mois.

1. **Acteurs** : le service des salles (MOA), un prestataire web (MOE), un chef de projet de la mairie, des habitants testeurs.
2. **Cahier des charges** : calendrier des disponibilités, paiement en ligne, confirmation par e-mail.
3. **Planification** : Gantt avec analyse, développement, connexion au paiement, tests, recette, formation des agents.
4. **Pilotage** : au 2e mois, le paiement en ligne a 3 semaines de retard (tâche critique) ; le chef de projet obtient une ressource de plus du prestataire.
5. **Recette** : les agents testent 30 réservations fictives avant l'ouverture au public.

## Les pièges

- Confondre maîtrise d'ouvrage (le demandeur) et maîtrise d'œuvre (le réalisateur).
- Croire que la tâche la plus longue est forcément critique.
- Négliger la recette et la formation des utilisateurs.
