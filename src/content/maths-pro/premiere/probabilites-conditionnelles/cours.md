---
titre: "Probabilités : réunion, intersection et probabilité conditionnelle"
court: "Probabilités (1re)"
description: "Mathématiques première bac pro, groupements A, B et C : probabilité dans un univers fini, événements élémentaires équiprobables ou non, événements incompatibles et contraires, réunion et intersection, formule P(A ∪ B) = P(A) + P(B) − P(A ∩ B), tableaux croisés d'effectifs, diagrammes, fréquence conditionnelle, probabilité conditionnelle P_A(B). Exercices corrigés. Mathématiques, première bac pro."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**$P_A(B)$ et $P_B(A)$ ne sont pas égales.** La probabilité qu'une pièce soit défectueuse **sachant** qu'elle vient de la machine 2 n'est pas la probabilité qu'elle vienne de la machine 2 **sachant** qu'elle est défectueuse. On divise par la probabilité de l'événement qui est **déjà connu** (celui qui suit « sachant »)."
pdf:
  cours: /pdf/maths-pro/premiere/probabilites-conditionnelles-cours.pdf
  fiche: /pdf/maths-pro/premiere/probabilites-conditionnelles-fiche.pdf
  exercices: /pdf/maths-pro/premiere/probabilites-conditionnelles-exercices.pdf
suivant: suites-arithmetiques
---

## Ce que tu vas comprendre

Dans un atelier, deux machines produisent des pièces, et certaines sont défectueuses. Quelle est la probabilité qu'une pièce soit défectueuse ? qu'elle vienne de la machine 1 **ou** soit défectueuse ? qu'elle soit défectueuse **sachant** qu'elle vient de la machine 2 ? Ce chapitre t'apprend à **organiser** les données dans un **tableau croisé**, à calculer la probabilité d'une **réunion**, d'une **intersection**, et une **probabilité conditionnelle**.

## L'idée : zoomer sur une partie du tableau

Une probabilité ordinaire regarde **toute** la population. Une probabilité conditionnelle **zoome** sur un groupe : « parmi les pièces de la machine 2, quelle proportion est défectueuse ? ». On change simplement le **total** par lequel on divise.

## Les mots du sujet

<div class="encadre">

- **Univers** $\Omega$ : ensemble de toutes les issues, ici fini.
- **Intersection** $A \cap B$ (« $A$ et $B$ ») : les deux événements se réalisent en même temps.
- **Réunion** $A \cup B$ (« $A$ ou $B$ ») : au moins un des deux se réalise.
- **Événements incompatibles** : ils ne peuvent pas se réaliser en même temps : $A \cap B = \emptyset$.
- **Événement contraire** $\bar{A}$ : il se réalise quand $A$ ne se réalise pas.
- **Probabilité conditionnelle** de $B$ sachant $A$ : probabilité que $B$ se réalise quand on sait que $A$ est réalisé ; on la note $P_A(B)$.

</div>

## 1. Probabilité d'un événement

La probabilité d'un événement est la **somme** des probabilités des issues qui le composent.

- Si les issues sont **équiprobables** : $P(A) = \dfrac{\text{nombre d'issues de } A}{\text{nombre total d'issues}}$.
- Si elles ne le sont pas, on additionne leurs probabilités. Un dé truqué donne 6 avec probabilité 0,3 et chaque autre face avec 0,14 : $P(\text{pair}) = 0{,}14 + 0{,}14 + 0{,}3 = 0{,}58$.

Rappels : $0 \leq P(A) \leq 1$ ; la somme des probabilités de toutes les issues vaut 1 ; $P(\bar{A}) = 1 - P(A)$.

## 2. Réunion et intersection

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

On **retire** l'intersection parce qu'elle a été comptée deux fois.

Si $A$ et $B$ sont **incompatibles**, $P(A \cap B) = 0$, donc $P(A \cup B) = P(A) + P(B)$.

Attention au langage : dans la vie courante, « ou » est souvent exclusif (fromage ou dessert). En probabilités, « $A$ ou $B$ » inclut le cas où **les deux** se réalisent.

## 3. Le tableau croisé d'effectifs

Une usine contrôle 200 pièces :

| | Défectueuse $D$ | Non défectueuse $\bar{D}$ | Total |
|---|---|---|---|
| Machine 1 ($M_1$) | 6 | 114 | 120 |
| Machine 2 ($M_2$) | 8 | 72 | 80 |
| Total | 14 | 186 | 200 |

On tire une pièce au hasard (équiprobabilité) :

- $P(D) = \dfrac{14}{200} = 0{,}07$ ;
- $P(M_1 \cap D) = \dfrac{6}{200} = 0{,}03$ (case au croisement) ;
- $P(M_1 \cup D) = \dfrac{120}{200} + \dfrac{14}{200} - \dfrac{6}{200} = \dfrac{128}{200} = 0{,}64$.

On peut aussi représenter la situation par un **diagramme** (deux ensembles qui se chevauchent) : la zone commune est l'intersection.

## 4. Fréquences et probabilités conditionnelles

La **fréquence conditionnelle** se lit dans une **ligne** ou une **colonne** du tableau : parmi les 80 pièces de la machine 2, 8 sont défectueuses, soit $\dfrac{8}{80} = 0{,}1$.

En probabilités, on définit, pour $P(A) \neq 0$ :

$$P_A(B) = \frac{P(A \cap B)}{P(A)}$$

Avec le tableau :

- $P_{M_2}(D) = \dfrac{P(M_2 \cap D)}{P(M_2)} = \dfrac{8/200}{80/200} = \dfrac{8}{80} = 0{,}1$ : 10 % des pièces de la machine 2 sont défectueuses ;
- $P_D(M_2) = \dfrac{8}{14} \approx 0{,}571$ : parmi les pièces défectueuses, environ 57 % viennent de la machine 2.

Méthode rapide avec un tableau d'effectifs : $P_A(B) = \dfrac{\text{effectif de } A \cap B}{\text{effectif de } A}$.

## Exemple guidé

Un garage a réalisé 400 interventions : 250 entretiens et 150 réparations. 60 clients ont laissé un avis négatif, dont 45 pour des réparations.

1. **Tableau** : entretiens négatifs $60 - 45 = 15$ ; entretiens positifs $250 - 15 = 235$ ; réparations positives $150 - 45 = 105$.
2. **Probabilité d'un avis négatif** : $\dfrac{60}{400} = 0{,}15$.
3. **Réparation et avis négatif** : $\dfrac{45}{400} = 0{,}1125$.
4. **Réparation ou avis négatif** : $\dfrac{150 + 60 - 45}{400} = \dfrac{165}{400} = 0{,}4125$.
5. **Avis négatif sachant réparation** : $\dfrac{45}{150} = 0{,}3$ ; **sachant entretien** : $\dfrac{15}{250} = 0{,}06$.
6. **Conclusion** : les clients sont cinq fois plus souvent mécontents après une réparation qu'après un entretien : c'est là qu'il faut améliorer le service.

## Les pièges

- Oublier de **retirer** l'intersection dans la formule de la réunion.
- Confondre $P_A(B)$ et $P_B(A)$.
- Confondre $P(A \cap B)$ (sur le total) et $P_A(B)$ (sur le groupe $A$).
- Dire que deux événements sont incompatibles alors qu'ils ont des issues communes.
- Interpréter « ou » comme exclusif.
