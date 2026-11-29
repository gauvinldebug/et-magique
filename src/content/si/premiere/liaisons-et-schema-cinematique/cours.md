---
titre: "Modéliser un mécanisme : liaisons et schéma cinématique"
court: "Liaisons et schéma"
description: "Modéliser un mécanisme en SI première : hypothèses simplificatrices et modélisation plane, classes d'équivalence, degrés de liberté, liaisons normalisées (encastrement, pivot, glissière, pivot glissant, rotule, appui plan, ponctuelle), graphe des liaisons, schéma cinématique, actions mécaniques transmissibles et réciprocité mouvements autorisés / actions transmises. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 6
publie: 2026-11-28T22:02:00
video:
  youtube: ""
piege: "**Ce que la liaison autorise comme mouvement, elle ne peut pas le transmettre comme effort.** Une pivot laisse tourner autour de son axe : elle ne transmet donc aucun couple autour de cet axe. Les deux tableaux sont complémentaires."
pdf:
  cours: /pdf/si/premiere/liaisons-et-schema-cinematique-cours.pdf
  fiche: /pdf/si/premiere/liaisons-et-schema-cinematique-fiche.pdf
  exercices: /pdf/si/premiere/liaisons-et-schema-cinematique-exercices.pdf
suivant: algorithmes-et-etats-transitions
---

## Ce que tu vas comprendre

Un bras de robot, un essuie-glace, une pince de préhension contiennent des dizaines de pièces. Pour comprendre leur mouvement ou calculer les efforts, on ne dessine pas chaque vis : on **modélise**. On regroupe les pièces qui bougent ensemble, on décrit comment elles sont reliées par des **liaisons**, et on obtient un **schéma cinématique**, le plan simplifié du mécanisme.

## L'idée : le squelette

Une radiographie ne montre pas la peau ni les muscles, seulement les os et les articulations. Le schéma cinématique, c'est la **radio du mécanisme** : chaque groupe de pièces solidaires devient un trait, chaque articulation un symbole normalisé. On perd l'aspect, on garde ce qui compte pour le mouvement.

## Étape 1 : les hypothèses simplificatrices

Modéliser, c'est choisir ce qu'on néglige :

- les pièces sont des **solides indéformables** ;
- les liaisons sont **parfaites** : sans jeu et sans frottement ;
- si tous les mouvements ont lieu dans un même plan et que le mécanisme a un plan de symétrie, on fait une **modélisation plane**, beaucoup plus simple.

Ces hypothèses doivent être **justifiées** : négliger le frottement d'un roulement à billes est raisonnable, celui d'un frein ne l'est pas.

## Étape 2 : les classes d'équivalence

Une **classe d'équivalence** regroupe toutes les pièces **sans mouvement relatif** entre elles : le corps d'un vérin, ses vis et ses joints forment une seule classe. On les nomme souvent par une lettre ou un numéro (bâti 0, bras 1, pince 2…). Le **bâti** est la classe fixe, qui sert de référence.

## Étape 3 : les degrés de liberté

Un solide libre dans l'espace peut bouger de **6 façons indépendantes** : 3 **translations** (selon $x$, $y$, $z$) et 3 **rotations** (autour de $x$, $y$, $z$). Ce sont ses **degrés de liberté**. Une liaison supprime certains de ces mouvements. Pour l'identifier, on se demande : quels mouvements relatifs restent possibles entre les deux pièces ?

## Les liaisons usuelles

<div class="encadre">

| Liaison | Mouvements autorisés | Exemple |
|---|---|---|
| **encastrement** | aucun | roue soudée sur son axe |
| **pivot** d'axe $x$ | 1 rotation $R_x$ | charnière de porte |
| **glissière** d'axe $x$ | 1 translation $T_x$ | tiroir |
| **pivot glissant** | $T_x$ et $R_x$ | tige de vérin dans son corps |
| **hélicoïdale** | $T_x$ et $R_x$ liées par le pas | vis et écrou |
| **rotule** | 3 rotations | joystick, attelage |
| **appui plan** | 2 translations, 1 rotation | objet posé sur une table |
| **ponctuelle** | 5 mouvements | bille sur un plan |

</div>

Chaque liaison a un **symbole normalisé** (un cercle pour la pivot, un rectangle pour la glissière, etc.), fourni dans les documents ressources.

## Étape 4 : le graphe des liaisons

On place une bulle par classe d'équivalence et on les relie par des traits portant le **nom de la liaison** et sa **caractéristique géométrique** (axe, centre, normale). Exemple pour un essuie-glace : bâti 0, bras 1, balai 2, avec une pivot 0-1 d'axe $z$ et une pivot 1-2 d'axe $z$.

- Si le graphe forme une **chaîne ouverte** (pas de boucle), comme un bras de robot, chaque articulation se pilote indépendamment.
- S'il forme une **chaîne fermée** (une boucle), comme un système bielle-manivelle, les mouvements sont liés : on écrit une **fermeture géométrique** qui donne la loi entrée-sortie.

## Étape 5 : le schéma cinématique

On dessine les symboles des liaisons à leur place réelle, puis on les relie par des traits de la couleur de chaque classe. Le schéma doit permettre de **voir le mouvement** : en le regardant, on doit comprendre ce qui tourne, ce qui glisse, ce qui reste fixe.

## Les actions mécaniques transmissibles

Une liaison transmet des efforts dans toutes les directions où elle **bloque** le mouvement :

- une **glissière** d'axe $x$ bloque les translations selon $y$ et $z$ : elle transmet des forces selon $y$ et $z$, mais **aucune force selon $x$** ;
- une **pivot** d'axe $x$ bloque toutes les translations : elle transmet des forces dans les trois directions, et des moments autour de $y$ et $z$, mais **aucun moment autour de $x$**.

C'est la **réciprocité** mouvement relatif / action mécanique. En terminale, on rassemble ces informations dans des **torseurs** : un torseur cinématique (vitesses permises) et un torseur d'action mécanique (efforts transmis), qui ont des zéros aux places complémentaires.

## Exemple guidé

Un vérin électrique pousse la porte d'un portail. Le corps du vérin est lié au poteau, la tige sort du corps, le bout de la tige est attaché à la porte. Identifie les liaisons.

1. **Classes** : poteau et vantail du portail sont des classes différentes ; le corps du vérin (1) et la tige (2) aussi. Poteau = bâti 0, porte = 3.
2. **Porte / poteau** : la porte tourne autour de ses gonds : **pivot** d'axe vertical.
3. **Corps / poteau** : le corps doit pouvoir pivoter pour suivre la porte : **pivot** d'axe vertical.
4. **Tige / corps** : la tige sort et peut tourner sur elle-même : **pivot glissant** d'axe celui du vérin.
5. **Tige / porte** : **pivot** d'axe vertical.
6. **Graphe** : 0-3, 0-1, 1-2, 2-3 forment une **boucle**, donc une chaîne fermée.
7. **Conclusion** : <mark>trois pivots d'axe vertical et une pivot glissant, en chaîne fermée : la sortie de la tige impose l'angle d'ouverture</mark>.

## Les pièges

- **Mettre deux pièces solidaires dans deux classes différentes** : une vis de fixation ne crée pas de liaison mobile.
- **Confondre pivot et pivot glissant** : vérifie si une translation le long de l'axe est possible.
- **Oublier la caractéristique géométrique** : « pivot » seule ne suffit pas, il faut l'axe.
- **Croire qu'une liaison transmet un effort dans la direction où elle laisse bouger** : c'est exactement l'inverse.
- **Dessiner le mécanisme au lieu de le schématiser** : le schéma ne montre que les liaisons et les classes.
