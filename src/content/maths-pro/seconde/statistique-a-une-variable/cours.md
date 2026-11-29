---
titre: "Statistique à une variable : résumer et comparer des séries"
court: "Statistique à une variable"
description: "Mathématiques seconde bac pro, statistique et probabilités : recueillir et organiser des données, regroupement en classes, diagrammes en secteurs, en bâtons, en colonnes, à lignes brisées, indicateurs de position (mode, classe modale, moyenne, médiane, quartiles), indicateurs de dispersion (étendue, écart type, écart interquartile), diagramme en boîte à moustaches, comparaison de séries. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**La moyenne et la médiane ne disent pas la même chose.** Une seule valeur extrême tire la moyenne vers elle, alors que la médiane ne bouge presque pas. Pour comparer deux séries, il faut un indicateur de **position** et un indicateur de **dispersion** : deux ateliers peuvent avoir le même temps moyen, l'un très régulier, l'autre pas du tout."
pdf:
  cours: /pdf/maths-pro/seconde/statistique-a-une-variable-cours.pdf
  fiche: /pdf/maths-pro/seconde/statistique-a-une-variable-fiche.pdf
  exercices: /pdf/maths-pro/seconde/statistique-a-une-variable-exercices.pdf
suivant: probabilites-et-fluctuation
---

## Ce que tu vas comprendre

Temps de montage, nombre de pannes, mesures de pièces, salaires : en atelier comme dans la vie, on manipule des séries de nombres. Ce chapitre t'apprend à **organiser** ces données, à les **représenter** avec le bon graphique, à les **résumer** par quelques indicateurs et à **comparer** deux séries, notamment avec le **diagramme en boîte**.

## L'idée : résumer une foule en deux chiffres

Décrire une classe de 30 élèves un par un prend du temps. On peut dire à la place : « ils mesurent en moyenne 1,72 m, et la plupart sont entre 1,65 m et 1,80 m ». Le premier chiffre dit **où se trouve le centre** de la série, le second **à quel point elle est étalée**. C'est tout le principe de la statistique.

## Les mots du sujet

<div class="encadre">

- **Population** : ensemble étudié (les pièces fabriquées dans la journée) ; chaque élément est un **individu**.
- **Caractère** : ce que l'on observe sur chaque individu (la masse d'une pièce). Il est **quantitatif** s'il se mesure par un nombre, **qualitatif** sinon (la couleur).
- **Effectif** : nombre d'individus qui ont une valeur donnée ; l'**effectif total** se note $N$.
- **Fréquence** : effectif d'une valeur divisé par l'effectif total ; elle est comprise entre 0 et 1 et peut s'écrire en pourcentage.
- **Indicateur de position** : nombre qui indique où se situe la série (moyenne, médiane, mode, quartiles).
- **Indicateur de dispersion** : nombre qui mesure l'étalement de la série (étendue, écart interquartile, écart type).

</div>

## 1. Organiser et représenter les données

On range les données dans un **tableau** des effectifs. Quand les valeurs sont très nombreuses ou très différentes, on les **regroupe en classes**, par exemple $[10 ; 15[$, $[15 ; 20[$… Le crochet tourné vers l'intérieur signifie que la borne est **incluse**, tourné vers l'extérieur qu'elle est **exclue** : 15 appartient à $[15 ; 20[$ mais pas à $[10 ; 15[$.

Le graphique dépend du type de données :

| Graphique | Quand l'utiliser | Exemple |
|---|---|---|
| **Diagramme en secteurs** | montrer la répartition d'un tout | part de chaque type de panne |
| **Diagramme en bâtons** | caractère quantitatif à valeurs isolées | nombre d'enfants par foyer |
| **Diagramme en colonnes** (histogramme) | données regroupées en classes | temps de montage par tranches de 5 minutes |
| **Courbe à lignes brisées** | évolution dans le temps | production mensuelle sur un an |

Pour un diagramme en secteurs, l'angle de chaque secteur est proportionnel à la fréquence : angle $= \text{fréquence} \times 360°$.

## 2. Les indicateurs de position

**Le mode** est la valeur qui a le plus grand effectif ; pour des classes, on parle de **classe modale**.

**La moyenne** :

$$\bar{x} = \frac{\text{somme de toutes les valeurs}}{N} = \frac{n_1x_1 + n_2x_2 + \dots + n_px_p}{N}$$

où $n_1$ est l'effectif de la valeur $x_1$, et ainsi de suite. Pour des classes, on prend le **centre** de chaque classe comme valeur.

**La médiane** $Me$ partage la série **rangée par ordre croissant** en deux groupes de même effectif : au moins la moitié des valeurs sont inférieures ou égales à $Me$, au moins la moitié sont supérieures ou égales.

- si $N$ est **impair**, c'est la valeur du milieu, de rang $\dfrac{N+1}{2}$ ;
- si $N$ est **pair**, c'est la moyenne des deux valeurs du milieu, de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2}+1$.

**Les quartiles** :

- le **premier quartile** $Q_1$ est la plus petite valeur telle qu'au moins 25 % des valeurs lui sont inférieures ou égales : on calcule $\dfrac{N}{4}$ et on prend la valeur au rang entier immédiatement supérieur ou égal ;
- le **troisième quartile** $Q_3$ est la plus petite valeur telle qu'au moins 75 % des valeurs lui sont inférieures ou égales : on calcule $\dfrac{3N}{4}$ et on arrondit de même au rang supérieur.

## 3. Les indicateurs de dispersion

- **Étendue** $=$ plus grande valeur $-$ plus petite valeur : simple, mais sensible aux valeurs extrêmes.
- **Écart interquartile** $= Q_3 - Q_1$ : il mesure l'étalement de la moitié centrale des valeurs.
- **Écart type** $\sigma$ : il mesure l'écart moyen des valeurs à la moyenne. Plus il est grand, plus les valeurs sont dispersées. On le calcule avec la **calculatrice** (mode statistique) ou le **tableur** (fonction `ECARTYPE.PEARSON`).

On associe en général la **moyenne** avec l'**écart type**, et la **médiane** avec l'**écart interquartile**.

## 4. Le diagramme en boîte

Le **diagramme en boîte à moustaches** résume une série en cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum.

1. on trace un axe gradué ;
2. on dessine une **boîte** de $Q_1$ à $Q_3$, coupée par un trait à la **médiane** ;
3. on trace deux **moustaches** : de la boîte jusqu'au minimum, et de la boîte jusqu'au maximum.

La boîte contient environ la **moitié centrale** des valeurs. Deux boîtes tracées sur le même axe permettent de **comparer** deux séries d'un coup d'œil : où est la médiane ? quelle boîte est la plus large ?

## Exemple guidé

On a chronométré 11 montages d'un même meuble (en minutes), rangés dans l'ordre : 12, 14, 15, 15, 16, 17, 18, 18, 18, 20, 25.

1. **Mode** : 18 (trois fois).
2. **Moyenne** : $\bar{x} = \dfrac{188}{11} \approx 17{,}1$ min.
3. **Médiane** : $N = 11$ est impair, rang $\dfrac{11+1}{2} = 6$ : $Me = 17$ min.
4. **Quartiles** : $\dfrac{11}{4} = 2{,}75$, donc rang 3 : $Q_1 = 15$ ; $\dfrac{3 \times 11}{4} = 8{,}25$, donc rang 9 : $Q_3 = 18$.
5. **Dispersion** : étendue $25 - 12 = 13$ min ; écart interquartile $18 - 15 = 3$ min ; écart type (calculatrice) $\sigma \approx 3{,}3$ min.
6. **Boîte** : minimum 12, $Q_1 = 15$, $Me = 17$, $Q_3 = 18$, maximum 25. La moustache droite est longue à cause d'un seul montage de 25 minutes.
7. **Interprétation** : la moitié des montages durent entre 15 et 18 minutes ; la moyenne est un peu supérieure à la médiane parce que la valeur 25 la tire vers le haut.

## Les pièges

- Calculer la médiane sans avoir **rangé** les valeurs.
- Oublier les **effectifs** dans le calcul de la moyenne d'un tableau.
- Confondre **effectif** (un nombre d'individus) et **fréquence** (une proportion).
- Comparer deux séries avec un seul indicateur de position, sans regarder la **dispersion**.
- Penser que la boîte contient exactement la moitié des valeurs : c'est **environ** la moitié.
