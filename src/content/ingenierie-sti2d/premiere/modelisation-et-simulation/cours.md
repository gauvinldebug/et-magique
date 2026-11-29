---
titre: "À quoi sert la simulation d'un produit avant de le fabriquer ?"
court: "Modélisation et simulation"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : rôle de la simulation, typologie des progiciels (modèle volumique, multiphysique, schéma-bloc, diagramme d'états, régression sur tableur), paramétrage d'un modèle, variables internes et externes, grandeurs flux et grandeurs effort, sources et rendus, solveurs à pas fixe et à pas variable, compromis précision et temps de calcul, post-traitement et interprétation des résultats. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Une simulation ne prouve rien toute seule.** Elle donne la réponse du modèle, pas celle du produit réel. Si un paramètre est faux (masse, frottement, rendement), le résultat est faux avec une belle courbe. On compare toujours la simulation à une mesure ou à un ordre de grandeur avant de conclure."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/modelisation-et-simulation-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/modelisation-et-simulation-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/modelisation-et-simulation-exercices.pdf
suivant: mouvement-des-mecanismes
---

## Ce que tu vas comprendre

Avant de fabriquer un vélo électrique, un pont ou un portail motorisé, l'ingénieur le teste... sur ordinateur. La **simulation** permet de prévoir le comportement d'un produit, de comparer des solutions et de corriger les défauts sans gaspiller de matière. Ce chapitre présente les grands **types de modèles**, la façon de les **paramétrer**, le rôle du **solveur** et la manière de **lire les résultats** avec un œil critique.

## L'idée : le simulateur de vol

Un pilote s'entraîne sur simulateur : l'avion n'existe que dans l'ordinateur, mais il réagit comme un vrai si les équations et les données sont justes. On peut y tester une panne sans danger. La simulation d'un produit, c'est la même chose : un **modèle** fidèle sur les points qui comptent, qu'on peut malmener à volonté.

## Les mots du sujet

<div class="encadre">

- **Modèle** : représentation simplifiée d'un produit, qui garde seulement ce qui influence le comportement étudié.
- **Simulation** : calcul, par un logiciel, du comportement du modèle dans une situation donnée.
- **Paramètre** (ou variable interne) : caractéristique d'un constituant (masse, résistance, rendement).
- **Variable externe** : signal qui vient de l'extérieur du modèle (consigne, profil de vitesse, ensoleillement).
- **Solveur** : partie du logiciel qui résout les équations pas à pas dans le temps.

</div>

## 1. Pourquoi simuler

- **Prévoir** : la batterie tiendra-t-elle 40 km ? la poutre fléchira-t-elle de plus de 2 cm ?
- **Comparer** plusieurs solutions sans les fabriquer toutes.
- **Optimiser** : chercher la valeur d'un paramètre qui donne la meilleure performance.
- **Réduire** les coûts, les délais et l'impact environnemental des prototypes.

La simulation ne remplace pas l'essai : elle le prépare et le complète.

## 2. Les types de modèles

| Modèle | Ce qu'il représente | Exemple |
|---|---|---|
| **Volumique** (CAO 3D) | formes, masses, assemblages ; calcul de contraintes par éléments finis | déformation d'un support |
| **Multiphysique** | échanges d'énergie entre constituants électriques, mécaniques, thermiques | moteur qui entraîne une charge |
| **Fonctionnel** (schéma-bloc) | relations entrée-sortie entre blocs | régulation de température |
| **Comportemental** (diagramme d'états) | enchaînement des modes de fonctionnement | ouvert, fermé, en mouvement, alarme |
| **Régression** (tableur) | loi approchée à partir de mesures | consommation selon la vitesse |

Le choix du logiciel dépend de la question posée : on ne simule pas l'autonomie d'une batterie avec un modèle volumique.

## 3. Paramétrer un modèle

**Grandeurs flux et grandeurs effort.** Dans un modèle multiphysique, l'énergie circule entre blocs. À chaque liaison, on associe un couple de grandeurs dont le **produit est une puissance** :

| Domaine | Grandeur effort | Grandeur flux | Puissance |
|---|---|---|---|
| Électrique | tension $U$ (V) | courant $I$ (A) | $P = U I$ |
| Mécanique en translation | force $F$ (N) | vitesse $v$ (m/s) | $P = F v$ |
| Mécanique en rotation | couple $C$ (N·m) | vitesse angulaire $\omega$ (rad/s) | $P = C \omega$ |
| Hydraulique | pression $p$ (Pa) | débit volumique $q_v$ (m³/s) | $P = p\, q_v$ |

Attention : la « grandeur flux » d'un modèle n'est pas la même chose qu'un flux de matière, d'énergie ou d'information (MEI) vu dans l'analyse fonctionnelle.

**Sources et rendus.** On place des **sources** (tension constante, échelon, rampe, sinusoïde, profil mesuré) et des **blocs de rendu** (courbe, afficheur) qu'on règle : échelle, durée, grandeurs tracées.

## 4. Le solveur et le pas de calcul

L'ordinateur ne calcule pas en continu : il calcule l'état du système à des **instants séparés** par un **pas d'intégration** $\Delta t$, puis relie les points par des segments (interpolation linéaire).

- **Pas fixe** : $\Delta t$ constant. Simple et prévisible, mais un pas trop grand rate les variations rapides ; un pas trop petit allonge le calcul.
- **Pas variable** : le solveur raccourcit le pas quand le signal varie vite et l'allonge quand il est calme. C'est en général plus efficace.
- Des solveurs dits **« stiff »** gèrent les systèmes qui mélangent phénomènes très rapides et très lents, ou des non-linéarités.

On cherche toujours un **compromis précision / temps de calcul**.

## 5. Exploiter les résultats

1. Lire les **unités** et les échelles des courbes.
2. Repérer le **régime transitoire** (démarrage) et le **régime établi** (stabilisé).
3. Relever les valeurs utiles : maximum, valeur finale, temps de réponse.
4. **Post-traiter** si besoin : moyenne, énergie (aire sous la courbe de puissance), comparaison au cahier des charges.
5. **Valider** le modèle en confrontant à une mesure réelle : l'écart doit rester acceptable.

## Exemple guidé

On simule un moteur qui monte une charge. La courbe de vitesse atteint 150 rad/s en 0,4 s puis reste stable ; le couple moteur en régime établi vaut 0,8 N·m. Le cahier des charges demande 100 W de puissance mécanique utile au moins.

1. **Régimes** : transitoire de 0 à 0,4 s, puis régime établi.
2. **Puissance** en régime établi : $P = C \omega = 0{,}8 \times 150 = 120$ W.
3. **Conclusion** : 120 W ≥ 100 W, la solution convient dans le modèle. Il reste à vérifier par un essai que le couple réel est bien celui simulé.

## Les pièges

- Croire la courbe sans vérifier les paramètres.
- Choisir un pas trop grand et manquer un pic.
- Confondre grandeur flux d'un modèle et flux MEI.
- Conclure sur le régime transitoire alors que le cahier des charges porte sur le régime établi.
