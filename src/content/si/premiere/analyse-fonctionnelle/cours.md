---
titre: "La démarche de l'ingénieur et l'analyse d'un système"
court: "Analyser un système"
description: "Analyser un système en sciences de l'ingénieur première : besoin, cahier des charges, exigences, diagrammes SysML (cas d'utilisation, exigences, blocs), écarts entre performances attendues, mesurées et simulées, avec l'image de l'enquête. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 1
publie: 2026-11-28T05:01:00
video:
  youtube: ""
piege: "**Un cahier des charges décrit ce que le produit doit faire, pas comment il est fabriqué.** « Monter une charge de 50 kg en moins de 10 s » est une exigence ; « utiliser un moteur de 300 W » est déjà une solution."
pdf:
  cours: /pdf/si/premiere/analyse-fonctionnelle-cours.pdf
  fiche: /pdf/si/premiere/analyse-fonctionnelle-fiche.pdf
  exercices: /pdf/si/premiere/analyse-fonctionnelle-exercices.pdf
suivant: chaines-puissance-information
---

## Le problème

Un vélo électrique, une porte de garage automatique, un drone. Avant de les concevoir ou de les améliorer, l'ingénieur doit comprendre à quoi ils servent, ce qu'on attend d'eux et comment vérifier qu'ils y répondent. Par où commencer ?

## L'idée : l'enquête

Analyser un système, c'est mener une **enquête** en trois questions : à quoi sert-il (le besoin) ? que doit-il garantir (les exigences) ? comment est-il organisé (l'architecture) ? Les diagrammes sont les fiches de l'enquêteur.

## Les mots du sujet

<div class="encadre">

- **Système** : ensemble d'éléments organisés pour remplir une fonction.
- **Besoin** : ce que l'utilisateur attend.
- **Exigence** : performance mesurable que le système doit atteindre, avec un critère et un niveau.
- **SysML** : langage graphique de description des systèmes.

</div>

## 1. Du besoin aux exigences

Le **cahier des charges** traduit le besoin en exigences vérifiables. Une exigence bien écrite a un **critère** et un **niveau** : « vitesse maximale : 25 km/h », « autonomie : au moins 60 km ». Une exigence floue (« le vélo doit être rapide ») ne peut pas être vérifiée.

## 2. Les diagrammes SysML

<div class="etape o">

- **Diagramme des cas d'utilisation** : qui utilise le système et pour quoi faire.
- **Diagramme des exigences** : la liste hiérarchisée des exigences, avec leurs valeurs.
- **Diagramme de définition de blocs** : les éléments qui composent le système.
- **Diagramme de blocs internes** : les échanges d'énergie, d'information et de matière entre ces éléments.

</div>

## 3. Les trois performances

L'ingénieur compare trois valeurs d'une même grandeur :

| Performance | Origine |
|---|---|
| attendue | cahier des charges |
| mesurée | essais sur le système réel |
| simulée | modèle numérique |

L'**écart** entre attendu et mesuré dit si le système respecte le cahier des charges. L'écart entre mesuré et simulé dit si le **modèle** est fidèle. On l'exprime souvent en pourcentage : écart = (mesuré − simulé) / mesuré.

## Exemple guidé

Une porte de garage doit s'ouvrir en moins de 15 s. On mesure 17 s, la simulation donne 16 s.

1. **Attendu / mesuré** : 17 s > 15 s, l'exigence n'est pas respectée.
2. **Mesuré / simulé** : (17 − 16) / 17 ≈ 6 %. Le modèle est assez fidèle.
3. **Conclusion** : on peut utiliser le modèle pour tester une solution (moteur plus puissant, autre réduction) avant de modifier la porte réelle.

## Les pièges

- Écrire une exigence sans valeur mesurable.
- Confondre exigence et solution technique.
- Comparer seulement attendu et simulé, en oubliant le réel.
- Oublier de dire quel écart est jugé acceptable.
