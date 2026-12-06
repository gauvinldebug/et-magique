---
titre: "Les processus et l'ordonnancement"
court: "Processus"
description: "Programme et processus, états d'un processus (élu, prêt, bloqué), ordonnancement par le système d'exploitation, algorithmes du premier arrivé, du plus court d'abord et du tourniquet, commandes ps et kill, interblocage, expliqués avec un cuisinier qui jongle entre plusieurs plats. Exercices corrigés. Spécialité NSI de terminale."
ordre: 10
publie: 2026-11-28T13:10:00
video:
  youtube: ""
piege: "**Un processeur à un seul cœur n'exécute qu'un processus à la fois.** L'impression de simultanéité vient de l'ordonnanceur, qui alterne très vite entre eux."
pdf:
  cours: /pdf/nsi/terminale/processus-cours.pdf
  fiche: /pdf/nsi/terminale/processus-fiche.pdf
  exercices: /pdf/nsi/terminale/processus-exercices.pdf
suivant: routage
---

## Le problème

Sur un ordinateur, la musique joue, le navigateur charge une page, un antivirus tourne en fond. Pourtant, un cœur de processeur ne fait qu'une chose à la fois. Comment tout avance en même temps ?

## L'idée : le cuisinier qui jongle

Un cuisinier seul prépare cinq plats. Il met l'eau à chauffer, et pendant qu'elle chauffe, il coupe les légumes. Il passe d'un plat à l'autre quand l'un doit attendre. Chaque plat avance, et vu de la salle, tout semble se faire en même temps. Le cuisinier, c'est le processeur ; celui qui décide de l'ordre, c'est l'**ordonnanceur**.

## Programme et processus

<div class="encadre">

Un **programme** est un fichier d'instructions. Un **processus** est un programme **en cours d'exécution**, avec sa mémoire, ses fichiers ouverts et son état. Lancer deux fois le même programme crée deux processus.

</div>

Chaque processus a un numéro, le **PID**. Sous Linux, `ps` les liste et `kill 4127` arrête le processus 4127.

### D'où viennent les processus

Au démarrage, le système lance un premier processus, qui en crée d'autres, qui en créent d'autres : les processus forment un **arbre**. Chaque processus a un **parent**, dont le numéro est le PPID. Quand tu ouvres un terminal et que tu tapes `python3 jeu.py`, le terminal (le parent) crée un nouveau processus (le fils) qui exécute le programme.

Quelques commandes Linux pour observer tout cela :

- `ps -ef` : la liste des processus, avec leur PID et leur PPID ;
- `pstree` : l'arbre des processus ;
- `top` : les processus en direct, avec la part du processeur et de la mémoire que chacun utilise.

## Les états d'un processus

| État | Signification |
|---|---|
| élu | il s'exécute sur le processeur |
| prêt | il attend son tour |
| bloqué | il attend une ressource (lecture disque, clavier, réseau) |

Un processus bloqué redevient prêt quand la ressource arrive ; il ne repasse pas directement à l'état élu.

Les transitions possibles se résument ainsi :

- **prêt → élu** : l'ordonnanceur lui donne le processeur ;
- **élu → prêt** : son temps est écoulé, il retourne dans la file ;
- **élu → bloqué** : il demande une ressource qui n'est pas disponible ;
- **bloqué → prêt** : la ressource est arrivée.

Un processus bloqué ne consomme pas de temps de processeur. C'est ce qui permet à la machine d'avancer sur un autre calcul pendant qu'un programme attend le disque ou le réseau, des milliers de fois plus lents que le processeur.

## L'ordonnancement

Le système d'exploitation choisit quel processus prêt devient élu.

- **Premier arrivé, premier servi** : simple, mais un long processus fait attendre tous les autres.
- **Plus court d'abord** : réduit l'attente moyenne, mais il faut connaître les durées.
- **Tourniquet** (*round robin*) : chacun s'exécute un court **quantum** de temps, puis repasse en fin de file. <mark>C'est la base des systèmes actuels : personne n'attend trop longtemps.</mark>

## L'interblocage

Le processus P1 détient l'imprimante et attend le scanner ; P2 détient le scanner et attend l'imprimante. Aucun ne lâche ce qu'il a : ils attendent pour toujours. C'est un **interblocage** (*deadlock*).

<div class="encadre">

Un interblocage n'arrive que si **quatre conditions** sont réunies en même temps :

1. **Exclusion mutuelle** : une ressource ne sert qu'à un processus à la fois.
2. **Détention et attente** : un processus garde ce qu'il a pendant qu'il attend autre chose.
3. **Pas de réquisition** : on ne peut pas lui retirer de force une ressource.
4. **Attente circulaire** : P1 attend P2, qui attend P1 (ou une boucle plus longue).

</div>

Il suffit de casser une seule de ces conditions pour l'éviter. La méthode la plus simple casse l'attente circulaire : <mark>tous les processus demandent les ressources dans le même ordre</mark>. Si chacun doit prendre l'imprimante avant le scanner, P2 ne peut plus détenir le scanner en attendant l'imprimante, et la boucle ne peut pas se former.

On peut représenter la situation par un graphe : une flèche de P1 vers une ressource qu'il attend, une flèche d'une ressource vers le processus qui la détient. <mark>Un interblocage, c'est un cycle dans ce graphe.</mark>

## Exemple guidé

Trois processus arrivent en même temps, dans l'ordre P1, P2, P3. Ils ont besoin de 3, 5 et 2 unités de temps. Compare les dates de fin selon l'algorithme d'ordonnancement.

| Algorithme | Ordre d'exécution | Fins (P1, P2, P3) |
|---|---|---|
| Premier arrivé | P1, P2, P3 | 3, 8, 10 |
| Plus court d'abord | P3, P1, P2 | 5, 10, 2 |
| Tourniquet (quantum 2) | P1, P2, P3, P1, P2 | 7, 10, 6 |

1. **Premier arrivé** : chacun passe à son tour, jusqu'au bout. Moyenne des fins : $(3 + 8 + 10) / 3 \approx 6{,}3$.
2. **Plus court d'abord** : P3 passe en premier. Moyenne : $(5 + 10 + 2) / 3 \approx 5{,}7$, la meilleure ici.
3. **Tourniquet** : chacun reçoit 2 unités puis retourne en fin de file. P1 fait 0 à 2, P2 de 2 à 4, P3 de 4 à 6 (terminé), P1 de 6 à 7 (terminé), P2 de 7 à 10. Moyenne $\approx 7{,}7$, mais aucun processus n'attend longtemps avant de démarrer.

## Retour au problème

<mark>L'ordonnanceur découpe le temps en tranches très courtes</mark> et passe d'un processus à l'autre des centaines de fois par seconde. La musique, le navigateur et l'antivirus avancent chacun un peu, à tour de rôle, assez vite pour qu'on croie à la simultanéité.

## Les pièges

- Confondre programme (le fichier) et processus (l'exécution).
- Un processus bloqué passe par l'état prêt avant d'être élu.
- Plusieurs processus « en même temps » sur un cœur : ils alternent, ils ne sont pas simultanés.
