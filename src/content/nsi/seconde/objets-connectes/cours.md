---
titre: "Informatique embarquée et objets connectés"
court: "Objets connectés"
description: "Systèmes embarqués, capteurs, actionneurs et microcontrôleur, programme qui tourne en boucle, interface homme-machine, objets connectés et sécurité, expliqués avec le corps humain qui sent, réfléchit et bouge. Exercices corrigés. SNT de seconde."
ordre: 6
publie: 2026-11-28T14:50:00
video:
  youtube: ""
piege: "**Un capteur mesure, un actionneur agit.** Le thermomètre d'un chauffage est un capteur ; la résistance qui chauffe est un actionneur. Entre les deux, c'est le programme qui décide."
pdf:
  cours: /pdf/nsi/seconde/objets-connectes-cours.pdf
  fiche: /pdf/nsi/seconde/objets-connectes-fiche.pdf
  exercices: /pdf/nsi/seconde/objets-connectes-exercices.pdf
suivant: photographie-numerique
---

## Le problème

Une voiture récente contient plus de 50 petits ordinateurs. Ta montre compte tes pas, l'éclairage s'allume quand tu passes. Ces objets n'ont ni clavier ni écran d'ordinateur. Comment fonctionnent-ils ?

## L'idée : le corps humain

Quand tu touches une plaque chaude, ta peau **sent** la chaleur, ton cerveau **décide** et ta main **bouge**. Un système embarqué fait la même chose : des capteurs sentent, un microcontrôleur décide, des actionneurs agissent.

## Un système embarqué

<div class="encadre">

Un **système informatique embarqué** est un ordinateur intégré dans un objet pour une tâche précise. Il comprend :

- des **capteurs** qui mesurent une grandeur (température, lumière, mouvement) ;
- un **microcontrôleur** qui exécute un programme ;
- des **actionneurs** qui agissent (moteur, lampe, haut-parleur).

</div>

**Les capteurs** transforment une grandeur physique en un nombre que le programme peut lire. Une sonde de température donne des degrés, un accéléromètre mesure les mouvements (c'est lui qui compte tes pas dans une montre), un détecteur de présence repère la chaleur d'un corps. Certains capteurs donnent seulement 0 ou 1 (un bouton appuyé ou non), d'autres une valeur sur une échelle (la lumière de 0 à 255).

**Le microcontrôleur** est un ordinateur complet tenu sur une seule puce : processeur, mémoire et entrées-sorties. Il est beaucoup moins puissant qu'un ordinateur de bureau, mais il consomme très peu et coûte quelques euros, ce qui permet d'en mettre partout.

**Les actionneurs** transforment un ordre du programme en action physique : un moteur fait tourner l'essuie-glace, une électrovanne ouvre l'arrivée d'eau d'un arrosage automatique, un vibreur fait trembler la montre.

## Le programme tourne en boucle

Le programme d'un objet embarqué ne s'arrête jamais. Il répète sans cesse : lire les capteurs, décider, commander les actionneurs.

```python
while True:
    lumiere = capteur_lumiere()
    if lumiere < 30:
        allumer_lampe()
    else:
        eteindre_lampe()
```

## L'interface homme-machine

L'**IHM** est ce qui permet à une personne de communiquer avec l'objet : boutons, écran tactile, voyants, commande vocale, et dans l'autre sens, sons, vibrations, affichages. Elle doit être simple et sans ambiguïté. Dans une voiture, le conducteur doit pouvoir régler le chauffage sans quitter la route des yeux : c'est pourquoi beaucoup de constructeurs gardent de vrais boutons pour les commandes essentielles, que l'on trouve au toucher, plutôt que tout regrouper dans un écran. Dans un avion, une alarme doit être comprise en une seconde, même dans le stress.

Une bonne IHM répond à trois questions : l'utilisateur sait-il ce qu'il peut faire ? Voit-il que son action a été prise en compte ? Peut-il corriger une erreur ?

## Les objets connectés

<div class="encadre">

Un **objet connecté** est un système embarqué qui échange des données par un réseau (Wi-Fi, Bluetooth, réseau mobile). On peut le commander à distance et il envoie ses mesures.

</div>

Exemples : enceinte connectée, thermostat, montre, compteur électrique.

## Les risques

Un objet connecté est un ordinateur relié à Internet, avec les mêmes dangers, mais souvent moins protégé : il a peu de mémoire pour des logiciels de sécurité, on le met rarement à jour, et beaucoup sont vendus avec un mot de passe d'origine identique pour tous les appareils.

- **Le piratage.** Une caméra mal protégée peut être observée à distance. En 2016, un logiciel malveillant appelé Mirai a pris le contrôle de centaines de milliers de caméras et de box mal sécurisées, en essayant simplement les mots de passe d'usine. Ces objets ont ensuite été utilisés ensemble pour bombarder de requêtes des services Internet, et de grands sites sont devenus inaccessibles pendant plusieurs heures.
- **Les données personnelles.** Une montre connaît ton rythme cardiaque et tes trajets, une enceinte entend ce qui se dit dans la pièce, un compteur électrique révèle à quelle heure tu es chez toi. Ces données intéressent les entreprises, et leur fuite peut être grave.

Les bons réflexes sont simples : **changer le mot de passe d'origine**, faire les **mises à jour**, désactiver les fonctions inutiles, et se demander avant l'achat si l'objet a vraiment besoin d'être connecté.

## Exemple guidé

Avec une carte micro:bit, allume une lampe reliée à la broche 0 quand il fait sombre.

```python
from microbit import *

while True:
    lumiere = display.read_light_level()   # de 0 à 255
    if lumiere < 50:
        pin0.write_digital(1)   # allumer
    else:
        pin0.write_digital(0)   # éteindre
    sleep(100)
```

1. **Le capteur** mesure la lumière et donne un nombre entre 0 et 255.
2. **Le programme** compare cette mesure à un seuil (50) et prend une décision.
3. **L'actionneur**, la lampe, reçoit l'ordre par la broche 0.
4. **La boucle infinie** recommence toutes les 100 millisecondes : le système réagit en permanence.

## Retour au problème

<mark>Un objet embarqué, c'est un capteur, un programme qui tourne en boucle et un actionneur.</mark> L'éclairage du couloir, la montre qui compte les pas et les calculateurs de la voiture suivent tous ce schéma.

## Les pièges

- Capteur = mesurer, actionneur = agir.
- Un objet embarqué n'est pas forcément connecté.
- Le programme d'un objet embarqué tourne en boucle sans fin.
