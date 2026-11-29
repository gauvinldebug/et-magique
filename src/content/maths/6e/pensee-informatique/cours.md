---
titre: "Initiation à la pensée informatique"
court: "Pensée informatique"
description: "Initiation à la pensée informatique en 6e : instruction, séquence d'instructions, programme de calcul, répétition d'une séquence, construction d'un carré et d'un chemin, premiers blocs Scratch, expliqués avec un robot qui obéit à la lettre. Exercices corrigés. 6e maths."
ordre: 15
publie: 2026-11-28T19:05:00
video:
  youtube: ""
piege: "**Un programme fait exactement ce qu'on lui dit, pas ce qu'on voulait dire.** Si tu écris « avancer de 50, tourner à gauche » trois fois, le robot dessine trois côtés, pas un carré. L'ordinateur ne devine jamais : il faut **compter** les répétitions et vérifier chaque instruction."
pdf:
  cours: /pdf/maths/6e/pensee-informatique-cours.pdf
  fiche: /pdf/maths/6e/pensee-informatique-fiche.pdf
  exercices: /pdf/maths/6e/pensee-informatique-exercices.pdf
---

## Le problème

Un petit robot sait seulement « avancer de 1 case » et « tourner d'un quart de tour vers la gauche ». Comment lui faire dessiner un carré de 3 cases de côté ? Et comment écrire le programme le plus court possible ?

Pour répondre, il faut apprendre à donner des **instructions** précises, dans le bon **ordre**, et à **répéter** ce qui se répète. C'est le cœur de la programmation.

## L'idée : le robot qui obéit à la lettre

Un ordinateur, c'est un employé très rapide mais sans imagination. Si tu lui dis « va chercher du pain », il ne sait pas quoi faire. Il faut lui dire : sortir, tourner à droite, marcher 100 pas, entrer dans la boulangerie… La **pensée informatique**, c'est l'art de découper une tâche en petites étapes que n'importe quelle machine peut exécuter.

## Instruction et séquence

<div class="encadre">

- Une **instruction** est un ordre élémentaire : « avancer de 50 », « ajouter 1 », « tourner de 90° ».
- Une **séquence d'instructions** est une suite d'instructions exécutées **dans l'ordre**, de la première à la dernière.
- Un **programme** est une séquence d'instructions qui accomplit une tâche.

</div>

**L'ordre compte.** « Mettre ses chaussettes, puis ses chaussures » ne donne pas le même résultat que « mettre ses chaussures, puis ses chaussettes ».

## Le programme de calcul

Un programme de calcul est une séquence d'opérations appliquée à un nombre de départ (l'**entrée**) pour obtenir un résultat (la **sortie**).

Programme A :

1. Choisir un nombre.
2. Le multiplier par 2.
3. Ajouter 1 au résultat.
4. Multiplier le nouveau résultat par 3.

Avec 4 en entrée : $4 \times 2 = 8$, puis $8 + 1 = 9$, puis $9 \times 3 = 27$. La sortie est **27**.

Si on échange les étapes 2 et 3 (ajouter 1, puis multiplier par 2), on obtient avec 4 : $4 + 1 = 5$, $5 \times 2 = 10$, $10 \times 3 = 30$. Le résultat change : l'ordre des instructions compte.

## Répéter une séquence

Pour dessiner un carré, on fait quatre fois la même chose : avancer, puis tourner d'un quart de tour. Plutôt que d'écrire huit instructions, on écrit :

<div class="encadre">

**répéter 4 fois** : avancer de 3 cases, tourner d'un quart de tour à gauche

</div>

La **boucle** « répéter » évite d'écrire la même chose plusieurs fois et limite les erreurs. On l'utilise aussi en calcul : pour passer de 1 à 1 024 dans la suite 1 ; 2 ; 4 ; 8 ; 16…, on répète 10 fois l'instruction « multiplier par 2 ». Le **onzième** terme demande donc **dix** répétitions, car le premier terme est déjà donné.

## Dans Scratch

Scratch est un logiciel gratuit où l'on programme en emboîtant des blocs. Le programme du carré s'écrit :

```
quand le drapeau vert est cliqué
stylo en position d'écriture
répéter 4 fois
    avancer de 100 pas
    tourner de 90 degrés
```

Les blocs placés **à l'intérieur** de « répéter » sont exécutés à chaque tour. Le bloc « avancer de 100 pas » trace un côté ; « tourner de 90 degrés » prépare le côté suivant.

## Exemple guidé

Un bus part de la mairie. Il va vers l'est jusqu'à la bibliothèque, tourne vers le nord, va jusqu'au stade, puis tourne vers l'ouest et va jusqu'à la piscine. Écris la séquence d'instructions avec les cartes « Aller à… » et « Tourner vers… ».

1. Tourner vers l'est.
2. Aller à la bibliothèque.
3. Tourner vers le nord.
4. Aller au stade.
5. Tourner vers l'ouest.
6. Aller à la piscine.

On vérifie en **exécutant à la main** chaque ligne sur le plan : si une seule instruction manque ou est inversée, le bus se perd.

## Retour au problème

Le carré a 4 côtés de 3 cases. Pour un côté, le robot avance 3 fois d'une case, puis tourne. Le programme le plus court s'écrit avec deux boucles l'une dans l'autre :

<div class="encadre">

**répéter 4 fois** : (**répéter 3 fois** : avancer de 1 case), puis tourner d'un quart de tour à gauche

</div>

<mark>Le robot exécute 12 « avancer » et 4 « tourner »</mark>, soit 16 instructions, mais le programme n'en contient que 2 écrites dans 2 boucles.

## Les pièges

- **Oublier une répétition** : trois tours de boucle dessinent trois côtés, pas un carré.
- **Inverser deux instructions** : en calcul comme en déplacement, l'ordre change le résultat.
- **Mettre un bloc hors de la boucle** dans Scratch : il ne sera exécuté qu'une fois.
- **Compter les termes au lieu des passages** : pour le 11e terme, on répète 10 fois.

En 5e et en 4e, tu programmeras dans [Scratch](/maths/3e/algorithmique-et-programmation/cours/) avec des variables et des conditions.
