---
titre: "Probabilités : arbres pondérés et indépendance"
court: "Arbres et indépendance"
description: "Mathématiques terminale bac pro, groupements A, B et C : arbre de probabilités pondéré (nœud, branche, chemin), probabilité conditionnelle lue sur une branche, règles de calcul (somme des branches issues d'un nœud, produit le long d'un chemin), formule des probabilités totales, expériences à plusieurs épreuves, indépendance de deux événements, P(A ∩ B) = P(A) × P(B). Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**Sur la deuxième branche d'un arbre, on lit une probabilité conditionnelle.** La branche qui va de $M_2$ à $D$ porte $P_{M_2}(D)$, pas $P(D)$. Pour obtenir la probabilité de l'événement $D$ tout entier, il faut **additionner** tous les chemins qui mènent à $D$ : c'est la formule des probabilités totales."
pdf:
  cours: /pdf/maths-pro/terminale/arbres-de-probabilites-cours.pdf
  fiche: /pdf/maths-pro/terminale/arbres-de-probabilites-fiche.pdf
  exercices: /pdf/maths-pro/terminale/arbres-de-probabilites-exercices.pdf
suivant: suites-geometriques
---

## Ce que tu vas comprendre

Une usine a deux machines, chacune avec son taux de défauts. Une entreprise de transport a des retards différents selon la météo. Un test médical se trompe parfois. Ces situations se déroulent **en deux étapes**, et l'**arbre de probabilités pondéré** est l'outil idéal pour les organiser. Ce chapitre t'apprend à **construire** un arbre, à **calculer** la probabilité d'un chemin, à utiliser la **formule des probabilités totales** et à reconnaître deux événements **indépendants**.

## L'idée : suivre tous les chemins d'une carte routière

Un arbre, c'est une carte des chemins possibles. À chaque carrefour, les panneaux indiquent la probabilité de prendre chaque route. Pour connaître la probabilité d'arriver par **un** chemin, on **multiplie** les probabilités le long de ce chemin. Pour arriver à une destination accessible par **plusieurs** chemins, on **additionne** ces chemins.

## Les mots du sujet

<div class="encadre">

- **Arbre pondéré** : schéma où chaque branche porte une probabilité.
- **Nœud** : point d'où partent des branches ; **chemin** : suite de branches de la racine à une extrémité.
- **Probabilité conditionnelle** $P_A(B)$ : probabilité de $B$ sachant $A$ réalisé ; elle vaut $\dfrac{P(A \cap B)}{P(A)}$.
- **Partition** : des événements $A$ et $\bar{A}$ (ou $A_1$, $A_2$, $A_3$…) incompatibles deux à deux, qui couvrent tout l'univers.
- **Événements indépendants** : la réalisation de l'un ne modifie pas la probabilité de l'autre.

</div>

## 1. Construire et lire un arbre

- au premier niveau, on place les événements de la première étape avec leurs probabilités ($P(A)$ et $P(\bar{A})$) ;
- au second niveau, depuis chaque nœud, on place les événements de la deuxième étape avec les probabilités **conditionnelles** ($P_A(B)$, $P_A(\bar{B})$…).

**Règles** :

1. la somme des probabilités des branches issues d'un **même nœud** vaut **1** ;
2. la probabilité d'un **chemin** est le **produit** des probabilités de ses branches : $P(A \cap B) = P(A) \times P_A(B)$.

## 2. La formule des probabilités totales

Si $A$ et $\bar{A}$ forment une partition :

$$P(B) = P(A \cap B) + P(\bar{A} \cap B) = P(A) \times P_A(B) + P(\bar{A}) \times P_{\bar{A}}(B)$$

Concrètement : on additionne les probabilités de **tous les chemins** qui aboutissent à $B$.

Exemple : une machine $M_1$ produit 60 % des pièces avec 3 % de défauts ; $M_2$ produit 40 % avec 5 % de défauts.

$$P(D) = 0{,}6 \times 0{,}03 + 0{,}4 \times 0{,}05 = 0{,}018 + 0{,}02 = 0{,}038$$

**Remonter l'arbre** : la probabilité qu'une pièce défectueuse vienne de $M_1$ est $P_D(M_1) = \dfrac{P(M_1 \cap D)}{P(D)} = \dfrac{0{,}018}{0{,}038} \approx 0{,}474$.

## 3. Plusieurs épreuves

L'arbre s'étend à trois étapes ou plus : on ajoute des niveaux. Si les épreuves sont **indépendantes** (par exemple tirages avec remise, contrôles successifs de pièces indépendantes), les probabilités sont les mêmes à chaque niveau.

Exemple : on contrôle 3 pièces au hasard, chacune défectueuse avec la probabilité 0,04, indépendamment. Probabilité qu'**aucune** ne soit défectueuse : $0{,}96^3 \approx 0{,}885$. Probabilité qu'**au moins une** le soit : $1 - 0{,}885 = 0{,}115$.

## 4. L'indépendance

Deux événements $A$ et $B$ de probabilités non nulles sont **indépendants** si et seulement si

$$P(A \cap B) = P(A) \times P(B)$$

ce qui revient à $P_A(B) = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$.

Pour le **montrer**, on calcule $P(A \cap B)$ et $P(A) \times P(B)$ et on compare.

Attention : **indépendants** ne veut pas dire **incompatibles**. Deux événements incompatibles (qui ne peuvent pas arriver ensemble) de probabilités non nulles ne sont jamais indépendants.

## Exemple guidé

Un transporteur constate : il pleut un jour sur quatre ; par temps de pluie, 20 % des livraisons sont en retard ; par temps sec, 8 %.

1. **Arbre** : premier niveau $P$ (pluie) 0,25 et $\bar{P}$ 0,75 ; second niveau $R$ (retard) : $P_P(R) = 0{,}2$, $P_P(\bar{R}) = 0{,}8$, $P_{\bar{P}}(R) = 0{,}08$, $P_{\bar{P}}(\bar{R}) = 0{,}92$.
2. **Chemin pluie et retard** : $0{,}25 \times 0{,}2 = 0{,}05$.
3. **Probabilités totales** : $P(R) = 0{,}05 + 0{,}75 \times 0{,}08 = 0{,}05 + 0{,}06 = 0{,}11$.
4. **Remonter** : sachant qu'une livraison est en retard, probabilité qu'il ait plu : $\dfrac{0{,}05}{0{,}11} \approx 0{,}45$.
5. **Indépendance** : $P(P) \times P(R) = 0{,}25 \times 0{,}11 = 0{,}0275 \neq 0{,}05$ : pluie et retard **ne sont pas** indépendants, ce qui est logique.

## Les pièges

- Écrire $P(B)$ sur une branche du second niveau au lieu de $P_A(B)$.
- Oublier un chemin dans la formule des probabilités totales.
- Additionner le long d'un chemin au lieu de **multiplier**.
- Confondre **indépendants** et **incompatibles**.
- Oublier de vérifier que les branches issues d'un nœud ont une somme égale à 1.
