---
titre: "Les probabilités : mesurer le hasard"
court: "Probabilités"
description: "Introduction aux probabilités en 6e : évènement impossible, certain, échelle de 0 à 1, probabilité en situation d'équiprobabilité sous forme de fraction, de décimal ou de pourcentage, comparaison avec la fréquence observée quand on répète une expérience, avec des dés, des pièces et des urnes. Exercices corrigés. 6e maths."
ordre: 14
publie: 2026-11-28T19:04:00
video:
  youtube: ""
piege: "**« Une chance sur deux » ne veut pas dire « ça arrivera une fois sur deux, à coup sûr ».** Si tu lances une pièce 10 fois, tu peux très bien obtenir 7 fois pile. La probabilité $\\frac{1}{2}$ décrit ce qui se passe **en moyenne** sur un très grand nombre de lancers, pas sur quelques-uns."
pdf:
  cours: /pdf/maths/6e/probabilites-cours.pdf
  fiche: /pdf/maths/6e/probabilites-fiche.pdf
  exercices: /pdf/maths/6e/probabilites-exercices.pdf
suivant: pensee-informatique
---

## Le problème

Dans un sac, il y a 3 boules noires et 7 boules blanches. Tu en tires une au hasard, sans regarder. As-tu plus de chances de tirer une boule noire ou une boule blanche ? Et peut-on donner un **nombre** qui mesure cette chance ?

Les probabilités servent à mesurer le hasard : la météo, les jeux, la médecine ou les assurances les utilisent tous les jours.

## L'idée : le thermomètre du hasard

Imagine un thermomètre gradué de 0 à 1. Tout en bas, à 0, ce qui ne peut **jamais** arriver. Tout en haut, à 1, ce qui arrive **à coup sûr**. Au milieu, à $\frac{1}{2}$, ce qui a autant de chances d'arriver que de ne pas arriver. Chaque évènement a sa place sur ce thermomètre : c'est sa **probabilité**.

## Le vocabulaire

<div class="encadre">

- Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat à l'avance : lancer un dé, tirer une carte, lancer une pièce.
- Les **issues** sont les résultats possibles. Pour un dé à six faces : 1, 2, 3, 4, 5, 6.
- Un **évènement** est une phrase qui est vraie pour certaines issues : « obtenir un nombre pair » est réalisé par 2, 4 et 6.
- Un évènement **impossible** a une probabilité de **0** : obtenir 7 avec un dé à six faces.
- Un évènement **certain** a une probabilité de **1** : obtenir un nombre entre 1 et 6.
- Toute probabilité est un nombre **compris entre 0 et 1**.

</div>

## Placer des évènements sur l'échelle

| Évènement | Probabilité |
|---|---|
| obtenir 7 avec un dé | 0 (impossible) |
| gagner au loto | presque 0 |
| obtenir pile avec une pièce | $\frac{1}{2}$ |
| ne pas gagner au loto | presque 1 |
| obtenir un nombre de 1 à 6 avec un dé | 1 (certain) |

## Calculer une probabilité

Quand toutes les issues ont **la même chance** de se produire (dé équilibré, pièce bien faite, boules identiques), on dit qu'il y a **équiprobabilité**.

<div class="encadre">

En situation d'équiprobabilité :
$$\text{probabilité d'un évènement} = \frac{\cbleu{\text{nombre d'issues favorables}}}{\corange{\text{nombre total d'issues}}}$$

</div>

Exemple : avec un dé équilibré, l'évènement « obtenir un nombre pair » a 3 issues favorables (2, 4, 6) sur 6 issues. Sa probabilité est $\frac{3}{6} = \frac{1}{2}$.

Une probabilité peut s'écrire de trois façons : en **fraction**, en **décimal** ou en **pourcentage**. $\frac{1}{4} = 0{,}25 = 25\ \%$. L'expression « une chance sur quatre » veut dire la même chose.

## Fréquence et probabilité

Si on lance une pièce 20 fois et qu'on obtient 12 fois pile, la **fréquence** de pile est $\frac{12}{20} = 0{,}6$. Elle n'est pas égale à la probabilité $\frac{1}{2}$, et c'est normal : sur peu de lancers, le hasard fait des écarts.

<div class="encadre">

Quand on **répète** une expérience un très grand nombre de fois, la fréquence observée se **rapproche** de la probabilité.

</div>

C'est pour cela qu'on met en commun les résultats de toute la classe : avec 600 lancers au lieu de 20, la fréquence de pile sera beaucoup plus proche de 0,5.

## Exemple guidé

On veut colorier des billes dans un sac de 12 billes, en rouge ou en bleu, pour que la probabilité de tirer une bille bleue soit de 25 %.

1. **Traduire** : $25\ \% = \frac{25}{100} = \frac{1}{4}$.
2. **Appliquer** : il faut que $\frac{1}{4}$ des billes soient bleues, soit $12 \div 4 = 3$ billes.
3. **Conclusion** : <mark>3 billes bleues et 9 billes rouges</mark>. Vérification : $\frac{3}{12} = \frac{1}{4}$.

## Retour au problème

Il y a 10 boules en tout, toutes identiques au toucher : c'est une situation d'équiprobabilité.

- Probabilité de tirer une boule noire : $\frac{3}{10} = 0{,}3 = 30\ \%$.
- Probabilité de tirer une boule blanche : $\frac{7}{10} = 0{,}7 = 70\ \%$.

<mark>Tu as plus de chances de tirer une boule blanche</mark>. Remarque que $\frac{3}{10} + \frac{7}{10} = 1$ : on est sûr de tirer une boule, noire ou blanche.

## Les pièges

- **Donner une probabilité supérieure à 1** ou négative : c'est toujours une erreur de calcul.
- **Oublier de compter toutes les issues** : le dénominateur est le nombre **total** d'issues.
- **Utiliser la formule sans équiprobabilité** : avec un dé truqué, les issues n'ont pas toutes la même chance.
- **Confondre fréquence et probabilité** : la fréquence se mesure après l'expérience, la probabilité se calcule avant.

En 5e, tu approfondiras les [probabilités](/maths/5e/probabilites/cours/) avec des expériences plus variées.
