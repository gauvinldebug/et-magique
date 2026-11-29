---
titre: "Résoudre un problème du premier degré"
court: "Problèmes du 1er degré"
description: "Mathématiques seconde bac pro, algèbre : traduire un problème par une équation ou une inéquation du premier degré à une inconnue, résolution algébrique, graphique ou avec un outil numérique (solveur, tableur, grapheur), intervalles de R, choix d'une méthode adaptée, inéquations du type ax < b. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Quand on multiplie ou divise une inéquation par un nombre négatif, on change le sens de l'inégalité.** De $-2x < 6$, on tire $x > -3$, et non $x < -3$. Vérifie avec une valeur : $x = 0$ donne $0 < 6$, vrai, et 0 est bien supérieur à $-3$."
pdf:
  cours: /pdf/maths-pro/seconde/premier-degre-cours.pdf
  fiche: /pdf/maths-pro/seconde/premier-degre-fiche.pdf
  exercices: /pdf/maths-pro/seconde/premier-degre-exercices.pdf
suivant: notion-de-fonction
---

## Ce que tu vas comprendre

« Combien de pièces faut-il vendre pour que l'activité soit rentable ? », « jusqu'à quelle distance le forfait A est-il moins cher que le forfait B ? » : beaucoup de problèmes concrets se ramènent à une **équation** ou une **inéquation du premier degré**. Ce chapitre t'apprend à **traduire** un problème, à le **résoudre** par le calcul ou par un graphique, et à écrire les solutions d'une inéquation sous forme d'**intervalle**.

## L'idée : une balance à équilibrer

Une équation, c'est une balance en équilibre. Tant que tu fais **la même chose des deux côtés** (ajouter, retirer, multiplier, diviser par le même nombre non nul), elle reste en équilibre. Ton but est d'isoler $x$ seul sur un plateau.

## Les mots du sujet

<div class="encadre">

- **Inconnue** : nombre que l'on cherche, souvent noté $x$.
- **Équation du premier degré** : égalité qui peut s'écrire $ax + b = c$, avec $a \neq 0$.
- **Inéquation du premier degré** : inégalité qui peut s'écrire $ax + b < c$ (ou avec $\leq$, $>$, $\geq$).
- **Solution** : valeur de $x$ qui rend l'égalité (ou l'inégalité) vraie.
- **Intervalle** : ensemble des nombres compris entre deux bornes, par exemple $[2 ; 5]$.
- $\mathbb{R}$ : ensemble de tous les nombres réels.

</div>

## 1. Traduire un problème

Méthode en quatre étapes :

1. **choisir l'inconnue** et dire ce qu'elle représente (« $x$ est le nombre de kilomètres ») ;
2. **traduire** l'énoncé en équation ou en inéquation ;
3. **résoudre** ;
4. **vérifier** et **répondre** par une phrase, avec l'unité.

Mots-clés : « égal à », « coûte autant que » donnent une **équation** ; « au moins », « au plus », « moins cher que », « dépasse » donnent une **inéquation**.

## 2. Résoudre une équation

On isole $x$ en faisant la même opération des deux côtés :

$$3x + 7 = 25$$
$$3x = 25 - 7 = 18$$
$$x = \frac{18}{3} = 6$$

Vérification : $3 \times 6 + 7 = 25$.

Une équation du premier degré $ax = b$ avec $a \neq 0$ a **une seule solution** : $x = \dfrac{b}{a}$. C'est aussi le cas des situations de **proportionnalité** : si 4 m de câble coûtent 10 €, le prix de $x$ mètres vérifie $10 = 4k$, d'où un coefficient $k = 2{,}5$ € par mètre.

## 3. Résoudre une inéquation

Les règles sont les mêmes, avec **une exception** :

- ajouter ou soustraire un même nombre : le sens **ne change pas** ;
- multiplier ou diviser par un nombre **positif** : le sens **ne change pas** ;
- multiplier ou diviser par un nombre **négatif** : le sens **s'inverse**.

$$5 - 2x \geq 11$$
$$-2x \geq 6$$
$$x \leq -3 \quad \text{(division par } -2 \text{, le sens s'inverse)}$$

Une inéquation a en général **une infinité** de solutions, que l'on écrit avec un **intervalle**.

## 4. Les intervalles

| Inégalité | Intervalle | Lecture |
|---|---|---|
| $2 \leq x \leq 5$ | $[2 ; 5]$ | entre 2 et 5, bornes comprises |
| $2 < x < 5$ | $]2 ; 5[$ | entre 2 et 5, bornes exclues |
| $2 \leq x < 5$ | $[2 ; 5[$ | 2 compris, 5 exclu |
| $x \geq 3$ | $[3 ; +\infty[$ | 3 et tous les nombres plus grands |
| $x < 3$ | $]-\infty ; 3[$ | tous les nombres strictement inférieurs à 3 |

Du côté de l'infini, le crochet est **toujours ouvert**. La solution de l'exemple précédent s'écrit $]-\infty ; -3]$.

Dans un problème concret, il faut souvent **restreindre** la solution : un nombre de pièces est un entier positif, une durée est positive.

## 5. Résoudre graphiquement ou avec un outil

Pour résoudre $ax + b = c$ graphiquement, on trace la droite d'équation $y = ax + b$ et la droite horizontale $y = c$ ; l'**abscisse** du point d'intersection est la solution. Pour $ax + b < c$, on lit les abscisses des points de la droite situés **sous** la droite $y = c$.

Avec un outil numérique : un **solveur** de calculatrice donne la solution d'une équation ; un **tableur** permet de tester des valeurs de $x$ en colonne ; un **grapheur** trace les droites. On choisit la méthode la plus adaptée : le calcul est exact, le graphique est visuel, l'outil numérique est rapide quand les nombres sont compliqués.

## Exemple guidé

Une entreprise de location de nacelles propose deux tarifs : **A** : 80 € par jour ; **B** : 150 € de frais fixes puis 50 € par jour. À partir de combien de jours le tarif B est-il moins cher ?

1. **Inconnue** : $x$ = nombre de jours de location ($x$ entier positif).
2. **Coûts** : A coûte $80x$ ; B coûte $150 + 50x$.
3. **Inéquation** : B moins cher que A s'écrit $150 + 50x < 80x$.
4. **Résolution** : $150 < 80x - 50x$, soit $150 < 30x$, donc $x > 5$.
5. **Intervalle** : $]5 ; +\infty[$, et comme $x$ est un nombre entier de jours, $x \geq 6$.
6. **Vérification** : pour 5 jours, A = 400 € et B = 400 € (égalité) ; pour 6 jours, A = 480 € et B = 450 €.
7. **Réponse** : le tarif B est moins cher **à partir de 6 jours** de location.

## Les pièges

- Oublier d'**inverser** le sens quand on divise par un nombre négatif.
- Écrire un crochet **fermé** du côté de l'infini.
- Ne pas dire ce que représente $x$.
- Donner une solution qui n'a pas de sens (nombre de pièces négatif ou décimal).
- Oublier de **vérifier** en remplaçant $x$ par la valeur trouvée.
