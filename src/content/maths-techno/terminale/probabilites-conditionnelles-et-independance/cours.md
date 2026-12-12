---
titre: "Comment calculer une probabilité quand une information change la donne ?"
court: "Probabilités conditionnelles et indépendance"
description: "Mathématiques terminale voie technologique, probabilités : probabilité conditionnelle P_A(B), arbre pondéré, règles de calcul sur les branches, probabilité d'une intersection P(A∩B) = P(A) × P_A(B), formule des probabilités totales, événements indépendants, inversion du conditionnement, tableaux croisés. Exercices corrigés. Mathématiques terminale technologique."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**P_A(B) et P_B(A) ne sont pas la même chose.** La probabilité d'être positif au test sachant qu'on est malade n'est pas la probabilité d'être malade sachant qu'on est positif. Avant tout calcul, on écrit en mots ce qui est « sachant » : c'est la condition, le groupe dans lequel on se place."
pdf:
  cours: /pdf/maths-techno/terminale/probabilites-conditionnelles-et-independance-cours.pdf
  fiche: /pdf/maths-techno/terminale/probabilites-conditionnelles-et-independance-fiche.pdf
  exercices: /pdf/maths-techno/terminale/probabilites-conditionnelles-et-independance-exercices.pdf
suivant: loi-binomiale
---

## Ce que tu vas comprendre

Une probabilité dépend de ce que l'on sait. La chance qu'il pleuve n'est pas la même si l'on sait que le ciel est couvert. Ce chapitre reprend les **probabilités conditionnelles** vues en première, les organise avec des **arbres pondérés**, et ajoute deux outils : la **formule des probabilités totales** et la notion d'**événements indépendants**.

## L'idée : changer de salle

Une probabilité conditionnelle, c'est comme quitter la grande salle où se trouve toute la population pour entrer dans une petite salle où ne se trouvent que les personnes qui vérifient la condition. On compte ensuite **dans cette petite salle**.

## Les mots du sujet

<div class="encadre">

- **Probabilité de $B$ sachant $A$**, notée $P_A(B)$ : probabilité que $B$ se réalise quand on sait que $A$ est réalisé ($P(A) \neq 0$).
- **Intersection** $A \cap B$ : « $A$ et $B$ ».
- **Événement contraire** $\bar{A}$ : « non $A$ », avec $P(\bar{A}) = 1 - P(A)$.
- **Partition** : $A$ et $\bar{A}$ découpent l'univers en deux parties sans recouvrement.
- **Événements indépendants** : savoir que l'un est réalisé ne change pas la probabilité de l'autre.

</div>

## 1. Probabilité conditionnelle

$$
P_A(B) = \frac{P(A \cap B)}{P(A)}
$$

Dans un **tableau croisé d'effectifs**, $P_A(B)$ se lit en divisant l'effectif de la case « $A$ et $B$ » par le **total de la ligne (ou colonne) $A$**, et non par l'effectif total.

On en déduit la formule la plus utile :

$$
P(A \cap B) = P(A) \times P_A(B)
$$

## 2. L'arbre pondéré

Un arbre pondéré organise une expérience en deux étapes.

- Au premier niveau : $A$ et $\bar{A}$, avec $P(A)$ et $P(\bar{A})$.
- Au second niveau : $B$ et $\bar{B}$, avec des probabilités **conditionnelles** comme $P_A(B)$.

Trois règles :

1. La somme des probabilités des branches issues d'un même nœud vaut **1**.
2. La probabilité d'un **chemin** est le **produit** des probabilités de ses branches : c'est $P(A \cap B) = P(A) \times P_A(B)$.
3. La probabilité d'un événement est la **somme** des probabilités des chemins qui y mènent.

## 3. La formule des probabilités totales

L'événement $B$ peut se produire en passant par $A$ ou par $\bar{A}$. Comme $A$ et $\bar{A}$ forment une partition :

$$
P(B) = P(A \cap B) + P(\bar{A} \cap B) = P(A) \times P_A(B) + P(\bar{A}) \times P_{\bar{A}}(B)
$$

Sur l'arbre, c'est simplement la somme des deux chemins qui finissent par $B$.

## 4. Inverser le conditionnement

L'arbre donne $P_A(B)$, mais on demande souvent $P_B(A)$. On revient à la définition :

$$
P_B(A) = \frac{P(A \cap B)}{P(B)}
$$

avec $P(A \cap B)$ lu sur un chemin et $P(B)$ obtenu par les probabilités totales.

## 5. Événements indépendants

$A$ et $B$ (avec $P(A) \neq 0$) sont **indépendants** lorsque :

$$
P_A(B) = P(B), \quad \text{ce qui équivaut à} \quad P(A \cap B) = P(A) \times P(B)
$$

Savoir que $A$ est réalisé ne donne alors aucune information sur $B$. Deux lancers successifs d'un dé sont indépendants ; « être fumeur » et « avoir une maladie pulmonaire » ne le sont pas.

**Attention** : indépendants ne veut pas dire incompatibles. Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants, car savoir que l'un arrive dit que l'autre n'arrive pas.

## Exemple guidé

Dans une usine, 60 % des pièces viennent de la machine $A$ et 40 % de la machine $\bar{A}$. La machine $A$ produit 3 % de pièces défectueuses ($D$), l'autre 5 %. On choisit une pièce au hasard.

1. **Arbre** : $P(A) = 0{,}6$, $P_A(D) = 0{,}03$ ; $P(\bar{A}) = 0{,}4$, $P_{\bar{A}}(D) = 0{,}05$.
2. **Chemin** : $P(A \cap D) = 0{,}6 \times 0{,}03 = 0{,}018$.
3. **Probabilités totales** : $P(D) = 0{,}018 + 0{,}4 \times 0{,}05 = 0{,}018 + 0{,}02 = 0{,}038$.
4. **Inversion** : la pièce est défectueuse ; probabilité qu'elle vienne de $A$ : $P_D(A) = \dfrac{0{,}018}{0{,}038} \approx 0{,}47$.
5. **Indépendance** : $P_A(D) = 0{,}03 \neq P(D) = 0{,}038$ : $A$ et $D$ ne sont pas indépendants.

## Deuxième exemple guidé, commenté

**a) Un arbre et son inversion.** Dans un magasin, 70 % des clients paient par carte ($C$). Parmi eux, 20 % dépensent plus de 50 € ($G$) ; parmi les autres, 10 %.

1. **Probabilités totales** : $P(G) = 0{,}7 \times 0{,}2 + 0{,}3 \times 0{,}1 = 0{,}14 + 0{,}03 = 0{,}17$.
2. **Inversion** : un client a dépensé plus de 50 € ; probabilité qu'il ait payé par carte : $P_G(C) = \dfrac{0{,}14}{0{,}17} \approx 0{,}82$.

*Commentaire* : l'arbre donne directement $P_C(G)$, mais la question demande $P_G(C)$. On passe de l'une à l'autre en divisant la probabilité du chemin $C \cap G$ par $P(G)$. Écrire la question en toutes lettres (« sachant qu'il a dépensé plus de 50 € ») évite de confondre les deux.

**b) Tester l'indépendance.** Dans un lycée, 30 % des élèves font partie d'un club sportif ($S$), 40 % sont en STMG ($M$), et 12 % sont à la fois en STMG et au club. On compare $P(S \cap M) = 0{,}12$ et $P(S) \times P(M) = 0{,}3 \times 0{,}4 = 0{,}12$ : ils sont égaux, les événements sont **indépendants**.

*Commentaire* : concrètement, la proportion de sportifs est la même chez les STMG ($\dfrac{0{,}12}{0{,}4} = 30\,\%$) que dans tout le lycée. Savoir qu'un élève est en STMG ne change rien à la probabilité qu'il soit au club.

## Les pièges

- Confondre $P_A(B)$, $P_B(A)$ et $P(A \cap B)$.
- Additionner les branches d'un chemin au lieu de les multiplier.
- Oublier un chemin dans la formule des probabilités totales.
- Confondre indépendants et incompatibles.
