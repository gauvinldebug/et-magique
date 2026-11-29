---
titre: "Comment savoir si une structure tient en équilibre ?"
court: "Statique et équilibre"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : actions mécaniques (forces à distance et de contact), modélisation par une force (point d'application, direction, sens, intensité), moment d'une force par rapport à un point, principe fondamental de la statique (somme des forces et des moments nulle), actions transmises par les liaisons (pivot, glissière, rotule, appui plan, ponctuelle, encastrement), résolution graphique et par progiciel, équilibre stable et instable, flambement, contreventement, transmission des efforts dans une ossature. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**L'équilibre ne demande pas seulement que les forces s'annulent.** Deux forces opposées mais décalées font tourner l'objet : il faut aussi que la somme des moments soit nulle. Un solide soumis à deux forces seulement n'est en équilibre que si elles sont opposées et sur la même droite."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/statique-et-equilibre-des-solides-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/statique-et-equilibre-des-solides-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/statique-et-equilibre-des-solides-exercices.pdf
suivant: resistance-des-materiaux
---

## Ce que tu vas comprendre

Une étagère supporte des livres, une grue soulève une charge sans basculer, un pont porte des camions. Pour garantir qu'une structure **reste immobile**, l'ingénieur recense les **actions mécaniques** qu'elle subit et vérifie qu'elles se compensent : c'est la **statique**. Ce chapitre explique comment modéliser une action, ce qu'est un **moment**, ce que dit le **principe fondamental de la statique** et pourquoi une pièce peut céder par **instabilité**.

## L'idée : la balançoire à bascule

Un adulte et un enfant sur une bascule. Si l'adulte s'assoit aussi loin que l'enfant, la bascule penche de son côté. S'il se rapproche de l'axe, l'équilibre revient. Ce n'est pas seulement le poids qui compte, c'est **le poids multiplié par la distance à l'axe** : le moment.

## Les mots du sujet

<div class="encadre">

- **Action mécanique** : toute cause capable de déformer un solide ou de modifier son mouvement. À distance (poids, aimant) ou de contact (appui, frottement, pression).
- **Force** : modèle d'une action, définie par un point d'application, une direction, un sens et une intensité en newtons (N).
- **Moment** d'une force par rapport à un point : son effet de rotation, en N·m.
- **Isoler un solide** : le considérer seul et faire la liste de toutes les actions extérieures qu'il reçoit.
- **Structure isostatique** : structure dont on peut calculer toutes les actions avec les seules équations de la statique.

</div>

## 1. Modéliser les actions

Le poids d'un objet de masse $m$ vaut $P = m\,g$ avec $g \approx 9{,}81$ N/kg ; il s'applique au **centre de gravité**, vertical, vers le bas. Les actions de contact se placent là où les pièces se touchent. On représente chaque force par une flèche dont la longueur est proportionnelle à l'intensité.

## 2. Le moment d'une force

Le moment de $\vec F$ par rapport au point $A$ vaut :

$$
M_A = F \times d
$$

où $d$ est le **bras de levier**, la distance entre $A$ et la droite d'action de la force (mesurée perpendiculairement). On lui donne un signe selon le sens de rotation qu'elle provoque. Une force dont la droite d'action passe par $A$ a un moment nul en $A$.

## 3. Le principe fondamental de la statique

Un solide isolé est en équilibre si :

1. la **somme vectorielle des forces** extérieures est nulle : $\sum \vec F = \vec 0$ ;
2. la **somme des moments** de ces forces par rapport à **n'importe quel point** est nulle : $\sum M_A = 0$.

Dans le plan, cela donne trois équations : somme des forces horizontales nulle, somme des forces verticales nulle, somme des moments nulle. On choisit souvent le point où passent les forces inconnues, pour les éliminer de l'équation des moments.

## 4. Ce que transmettent les liaisons

Une liaison empêche certains mouvements ; en échange, elle peut **transmettre des efforts** dans les directions bloquées.

| Liaison | Ce qu'elle transmet (dans le plan) |
|---|---|
| Ponctuelle (appui simple) | une force perpendiculaire au contact |
| Pivot (articulation) | une force de direction quelconque passant par l'axe, pas de moment autour de l'axe |
| Glissière | une force perpendiculaire à la direction de glissement et un moment |
| Encastrement (complète) | toute force et tout moment |

Les progiciels de CAO calculent ces actions à partir des liaisons et des charges qu'on y renseigne ; il faut savoir ce qu'on leur demande pour interpréter les résultats.

## 5. Stabilité et instabilité

- **Équilibre stable** : écarté légèrement, le solide revient (une bille au fond d'un bol). **Instable** : il s'éloigne (une bille sur un ballon).
- **Flambement** : une pièce longue et fine **comprimée** (poteau, tige de vérin) peut se courber brusquement bien avant que le matériau ne casse. On l'évite en raccourcissant la pièce, en augmentant sa section ou en la maintenant latéralement.
- **Contreventement** : une ossature doit être stabilisée dans les **trois directions** de l'espace (croix de Saint-André, murs de refend, panneaux rigides), sinon le vent la déforme comme un parallélogramme.
- Une structure peut aussi **vibrer** : si une sollicitation répétée tombe sur sa fréquence propre, les oscillations s'amplifient.

La **descente de charges** décrit le chemin des efforts dans une ossature : du plancher vers les poutres, des poutres vers les poteaux, puis vers les fondations et le sol.

## Exemple guidé

Une poutre horizontale de 4 m repose sur deux appuis A (à gauche) et B (à droite). Une charge de 1 200 N est posée à 1 m de A. On néglige le poids de la poutre. Quelles sont les réactions des appuis ?

1. **Isoler** la poutre : forces $R_A$ et $R_B$ verticales vers le haut, charge 1 200 N vers le bas.
2. **Moments en A** (on élimine $R_A$) : $R_B \times 4 - 1\,200 \times 1 = 0$, donc $R_B = 300$ N.
3. **Forces verticales** : $R_A + R_B = 1\,200$, donc $R_A = 900$ N.
4. **Contrôle** : la charge est plus près de A, c'est bien A qui porte le plus.

## Les pièges

- Oublier une action (souvent le poids ou une réaction d'appui).
- Prendre la distance jusqu'au point d'application au lieu de la distance à la droite d'action.
- Mélanger les signes des moments.
- Croire qu'une pièce comprimée ne peut casser que par écrasement : le flambement arrive avant.
