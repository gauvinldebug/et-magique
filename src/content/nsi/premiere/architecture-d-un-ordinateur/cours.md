---
titre: "L'architecture d'un ordinateur"
court: "Architecture"
description: "Modèle de von Neumann (processeur avec unité de commande et unité arithmétique et logique, mémoire, entrées-sorties, bus), cycle chargement-décodage-exécution, registres, langage machine et assembleur, portes logiques ET, OU, NON et circuits combinatoires, expliqués avec un cuisinier qui suit une recette. Exercices corrigés. Spécialité NSI de première."
ordre: 8
publie: 2026-11-28T14:08:00
video:
  youtube: ""
piege: "**Dans le modèle de von Neumann, programme et données sont dans la même mémoire.** Le processeur ne distingue une instruction d'une donnée que par l'endroit où il va la chercher."
pdf:
  cours: /pdf/nsi/premiere/architecture-d-un-ordinateur-cours.pdf
  fiche: /pdf/nsi/premiere/architecture-d-un-ordinateur-fiche.pdf
  exercices: /pdf/nsi/premiere/architecture-d-un-ordinateur-exercices.pdf
suivant: systeme-d-exploitation
---

## Le problème

Un ordinateur exécute des milliards d'instructions par seconde, alors que ses composants ne savent faire que des choses très simples : laisser passer du courant ou non. Comment s'organise une machine capable de tout calculer ?

## L'idée : le cuisinier et sa recette

Un cuisinier lit la recette ligne par ligne : il lit l'instruction, comprend ce qu'elle demande, l'exécute, puis passe à la suivante. La recette et les ingrédients sont rangés dans le même placard. Le processeur, c'est le cuisinier ; la mémoire, c'est le placard.

## Le modèle de von Neumann

<div class="encadre">

Depuis 1945, presque tous les ordinateurs suivent l'**architecture de von Neumann** :

- le **processeur** (CPU), formé de l'**unité de commande** (qui lit et décode les instructions) et de l'**unité arithmétique et logique** (UAL, qui calcule) ;
- la **mémoire**, qui contient à la fois **le programme et les données** ;
- les **entrées-sorties** (clavier, écran, disque, réseau) ;
- des **bus**, qui transportent les informations entre eux.

</div>

## Le cycle d'exécution

Le processeur répète sans fin :

1. **charger** l'instruction dont l'adresse est dans le compteur de programme ;
2. la **décoder** ;
3. l'**exécuter**, puis passer à l'instruction suivante.

Il garde quelques valeurs dans des **registres**, de toutes petites mémoires internes très rapides. Un processeur à 3 GHz fait 3 milliards de cycles d'horloge par seconde.

## Le langage machine

Les instructions sont des nombres binaires. L'**assembleur** les écrit avec des mots courts :

```
LOAD R1, 10     ; R1 reçoit le contenu de l'adresse 10
ADD R1, R1, 5   ; R1 = R1 + 5
STORE R1, 11    ; on range R1 à l'adresse 11
```

Un programme Python est traduit, au bout du compte, en instructions de ce genre.

## Les portes logiques

Tout calcul est construit avec des **portes logiques**, réalisées par des transistors :

| a | b | ET | OU | NON a |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

<mark>En combinant des portes, on fabrique un additionneur, puis toute l'UAL.</mark> Un demi-additionneur de deux bits donne la somme `a XOR b` et la retenue `a ET b`.

## Exemple guidé

La mémoire contient la valeur 7 à l'adresse 10. Que contient l'adresse 11 après ce programme ?

```
LOAD R1, 10
ADD R1, R1, 5
LOAD R2, 10
ADD R1, R1, R2
STORE R1, 11
```

On suit l'exécution instruction par instruction, en notant les registres :

| Instruction | R1 | R2 | Adresse 11 |
|---|---|---|---|
| `LOAD R1, 10` | 7 | | |
| `ADD R1, R1, 5` | 12 | | |
| `LOAD R2, 10` | 12 | 7 | |
| `ADD R1, R1, R2` | 19 | 7 | |
| `STORE R1, 11` | 19 | 7 | 19 |

<mark>L'adresse 11 contient 19</mark>, c'est-à-dire $7 + 5 + 7$. Le processeur n'a fait que des opérations minuscules, mais dans l'ordre, une par cycle.

## Deuxième exemple guidé, commenté : additionner avec des portes

Comment un processeur fait-il une addition, alors qu'il ne connaît que des portes logiques ? On commence par additionner deux bits $A$ et $B$ : c'est le **demi-additionneur**.

| $A$ | $B$ | Somme $S$ | Retenue $R$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

1. **La dernière ligne** : en binaire, $1 + 1 = 10$. On écrit 0 et on retient 1.
   *Commentaire : c'est exactement comme $5 + 5 = 10$ en décimal, où l'on pose 0 et retient 1.*
2. **La colonne $S$** vaut 1 quand un seul des deux bits vaut 1 : c'est la table du **OU exclusif**, $S = A \oplus B$ (`XOR`).
3. **La colonne $R$** vaut 1 seulement quand les deux bits valent 1 : c'est la table du **ET**, $R = A \cdot B$ (`AND`).
4. **Le circuit** : une porte XOR et une porte ET, branchées sur les mêmes entrées, suffisent à additionner deux bits.
   *Commentaire : pour additionner des octets, on enchaîne huit additionneurs, chacun recevant la retenue du précédent. Toute l'unité de calcul du processeur est construite ainsi, à partir de portes très simples répétées des millions de fois.*

## Document : l'ENIAC, un ordinateur sans programme enregistré

<figure class="document">
<a href="/documents/nsi/premiere/architecture-d-un-ordinateur-1.webp"><img src="/documents/nsi/premiere/architecture-d-un-ordinateur-1.webp" width="960" height="734" alt="Photographie en noir et blanc d&#x27;une grande salle bordée d&#x27;armoires couvertes de câbles et de boutons ; un homme et une femme règlent la machine." loading="lazy" decoding="async"></a>
<figcaption><strong>Glen Beck et Betty Snyder programment l'ENIAC, Ballistic Research Laboratory (États-Unis), vers 1947.</strong> <span class="credit">Armée des États-Unis. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Glen_Beck_and_Betty_Snyder_program_the_ENIAC_in_building_328_at_the_Ballistic_Research_Laboratory.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

L'ENIAC, mis en service en 1945-1946 aux États-Unis, est l'un des premiers ordinateurs électroniques. Il occupe une salle entière, pèse une trentaine de tonnes et contient environ 18 000 tubes électroniques.

**Ce que montre ce document** : pour changer de calcul, il faut **rebrancher des câbles** et régler des interrupteurs, ce qui prend des jours. Le programme n'est pas dans la mémoire, il est dans le câblage. C'est justement ce que l'architecture de von Neumann change : le programme devient une **donnée** rangée en mémoire, qu'on remplace aussi facilement qu'un fichier. Betty Snyder fait partie des six femmes qui ont programmé l'ENIAC.

## Les pièges

- Mémoire vive (RAM, effacée à l'extinction) et stockage (disque, permanent) ne sont pas la même chose.
- Les registres sont dans le processeur, pas dans la RAM.
- Une fréquence plus élevée ne suffit pas à dire qu'un processeur est plus rapide (nombre de cœurs, mémoire cache…).
