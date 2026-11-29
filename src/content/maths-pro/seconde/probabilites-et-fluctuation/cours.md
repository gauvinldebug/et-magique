---
titre: "Probabilités et fluctuation des fréquences"
court: "Probabilités"
description: "Mathématiques seconde bac pro, statistique et probabilités : vocabulaire (expérience aléatoire, issues, univers, événement, probabilité), expérience à deux issues, échantillon de taille n avec remise, fluctuation d'une fréquence, étendue des fréquences, stabilisation des fréquences et loi des grands nombres, estimation d'une probabilité, dénombrement par tableau à double entrée ou arbre, simulation. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**Le hasard n'a pas de mémoire.** Après cinq « pile » de suite, la probabilité d'obtenir « face » au lancer suivant est toujours $\\dfrac{1}{2}$. La loi des grands nombres ne dit pas que le hasard « rattrape » ses écarts : elle dit que, sur un **très grand** nombre de lancers, la fréquence se rapproche de la probabilité."
pdf:
  cours: /pdf/maths-pro/seconde/probabilites-et-fluctuation-cours.pdf
  fiche: /pdf/maths-pro/seconde/probabilites-et-fluctuation-fiche.pdf
  exercices: /pdf/maths-pro/seconde/probabilites-et-fluctuation-exercices.pdf
suivant: premier-degre
---

## Ce que tu vas comprendre

Une machine produit 2 % de pièces défectueuses : combien en trouvera-t-on dans un lot de 50 ? Jamais exactement 1, parfois 0, parfois 3. Ce chapitre présente le **vocabulaire** des probabilités, la façon de **calculer** une probabilité dans des cas simples, et le phénomène de **fluctuation** : les fréquences observées varient d'un échantillon à l'autre mais se **stabilisent** quand l'échantillon grandit.

## L'idée : imprévisible une fois, prévisible mille fois

Personne ne peut prédire le résultat d'un lancer de dé. Mais lance-le 6 000 fois et tu obtiendras le 6 environ 1 000 fois. Le hasard est imprévisible **au coup par coup**, mais très régulier **en grand nombre**. C'est ce qui permet aux assureurs, aux services qualité et aux médecins de prendre des décisions.

## Les mots du sujet

<div class="encadre">

- **Expérience aléatoire** : expérience dont on connaît les résultats possibles, sans pouvoir prévoir lequel se produira.
- **Issue** : résultat possible. L'**univers** est l'ensemble de toutes les issues.
- **Événement** : ensemble d'issues (par exemple « obtenir un nombre pair »).
- **Probabilité** d'un événement : nombre entre 0 et 1 qui mesure ses chances de se réaliser ; 0 pour un événement impossible, 1 pour un événement certain.
- **Échantillon de taille** $n$ : résultats de $n$ répétitions identiques et indépendantes d'une expérience.
- **Fréquence observée** : nombre de fois où l'événement se produit, divisé par $n$.
- **Fluctuation** : variation de la fréquence observée d'un échantillon à l'autre.

</div>

## 1. Calculer une probabilité simple

Quand toutes les issues ont la **même chance** de se produire (situation d'**équiprobabilité**) :

$$P(A) = \frac{\text{nombre d'issues favorables à } A}{\text{nombre total d'issues}}$$

Exemple : on tire au hasard une pièce dans un bac de 40 vis dont 6 sont défectueuses. $P(\text{défectueuse}) = \dfrac{6}{40} = 0{,}15$, soit 15 %.

Propriétés utiles :

- $0 \leq P(A) \leq 1$ ;
- la somme des probabilités de toutes les issues vaut 1 ;
- l'événement **contraire** $\bar{A}$ (« $A$ ne se réalise pas ») : $P(\bar{A}) = 1 - P(A)$. Ici, $P(\text{non défectueuse}) = 0{,}85$.

## 2. Dénombrer avec un tableau ou un arbre

Quand l'expérience se fait en **deux étapes**, on compte les issues avec un outil.

**Tableau à double entrée** : on lance deux dés et on additionne. Le tableau $6 \times 6$ compte **36 issues** équiprobables ; la somme 7 apparaît 6 fois, donc $P(\text{somme} = 7) = \dfrac{6}{36} = \dfrac{1}{6}$.

**Arbre** : on lance deux fois une pièce. Chaque lancer a deux branches (P ou F), donc l'arbre a $2 \times 2 = 4$ chemins : PP, PF, FP, FF. $P(\text{au moins un face}) = \dfrac{3}{4}$.

Avec un arbre, on n'oublie aucun cas, et on voit que PF et FP sont **deux issues différentes**.

## 3. La fluctuation d'échantillonnage

On considère une **expérience à deux issues** (succès ou échec), par exemple « la pièce est défectueuse ou non », avec une probabilité $p$ de succès connue. On prélève des **échantillons** de taille $n$, avec remise (ou dans une production assez grande pour que cela revienne au même).

- d'un échantillon à l'autre, la fréquence observée **varie** : c'est la **fluctuation** ;
- on mesure cette variation par l'**étendue des fréquences** : plus grande fréquence observée moins plus petite ;
- plus $n$ est **grand**, plus les fréquences sont **resserrées** autour de $p$.

Exemple : avec $p = 0{,}5$ (pile ou face), sur 20 échantillons de 10 lancers, on peut observer des fréquences de 0,2 à 0,8. Sur 20 échantillons de 1 000 lancers, elles restent en général entre 0,47 et 0,53.

## 4. La loi des grands nombres

**Lorsque $n$ est grand, sauf exception, la fréquence observée d'un événement est proche de sa probabilité.**

Cette loi a deux usages :

1. **estimer** une probabilité qu'on ne sait pas calculer : on répète l'expérience un grand nombre de fois (ou on la **simule** avec un tableur ou un programme) et on prend la fréquence obtenue. Exemple : sur 5 000 punaises lancées, 3 100 tombent pointe en l'air ; on estime $P \approx 0{,}62$ ;
2. **exercer son esprit critique** : sur un petit échantillon, une fréquence éloignée de $p$ n'a rien d'anormal ; sur un très grand échantillon, elle doit alerter.

## 5. Simuler avec un outil numérique

Avec un tableur, la formule `=ALEA.ENTRE.BORNES(1;6)` simule un lancer de dé. En Python :

```python
from random import randint
def frequence_six(n):
    compteur = 0
    for i in range(n):
        if randint(1, 6) == 6:
            compteur = compteur + 1
    return compteur / n
```

En augmentant `n` (100, puis 10 000), on voit la fréquence se rapprocher de $\frac{1}{6} \approx 0{,}167$.

## Exemple guidé

Un fournisseur garantit qu'au plus 5 % de ses joints sont défectueux. Le service qualité contrôle des échantillons de 100 joints.

1. **Expérience à deux issues** : un joint est défectueux (succès, $p = 0{,}05$) ou non.
2. **Fréquences attendues** : sur 100 joints, on attend environ $100 \times 0{,}05 = 5$ défectueux, mais cela **fluctue** : 3, 7, 4, 6… est normal.
3. **Observation** : sur 20 échantillons, les fréquences vont de 0,01 à 0,10 : étendue $0{,}10 - 0{,}01 = 0{,}09$.
4. **Décision** : un échantillon avec 7 défectueux n'est pas une preuve de fraude. En revanche, si sur 10 000 joints contrôlés, on en trouve 900 défectueux (fréquence 0,09), la loi des grands nombres permet de douter fortement de la garantie.

## Les pièges

- Croire que le hasard « compense » : chaque lancer est **indépendant**.
- Confondre **fréquence** (observée) et **probabilité** (théorique).
- Oublier une issue en dénombrant : utiliser un **arbre** ou un **tableau**.
- Conclure à partir d'un **petit** échantillon.
- Donner une probabilité supérieure à 1 ou négative.
