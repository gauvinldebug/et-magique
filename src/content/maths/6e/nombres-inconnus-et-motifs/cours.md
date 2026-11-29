---
titre: "Problèmes avec des nombres inconnus et motifs qui grandissent"
court: "Nombres inconnus et motifs"
description: "Premiers pas vers l'algèbre en 6e : résoudre des problèmes avec des nombres inconnus grâce aux schémas en barres, repérer la régularité d'un motif qui grandit et prévoir une étape lointaine, expliqués avec des allumettes et des primes de course. Exercices corrigés. 6e maths."
ordre: 6
publie: 2026-11-28T19:02:00
video:
  youtube: ""
piege: "**Dans un schéma en barres, chaque barre représente une quantité, pas un nombre au hasard.** Si la prime d'or vaut 70 € de **plus** que la prime d'argent, sa barre est celle de l'argent **plus** un morceau de 70 €. Dessiner trois barres égales oublie l'information la plus importante de l'énoncé."
pdf:
  cours: /pdf/maths/6e/nombres-inconnus-et-motifs-cours.pdf
  fiche: /pdf/maths/6e/nombres-inconnus-et-motifs-fiche.pdf
  exercices: /pdf/maths/6e/nombres-inconnus-et-motifs-exercices.pdf
suivant: durees-et-horaires
---

## Le problème

Pour la fête d'un village, une prime totale de 320 € est partagée entre les trois premiers d'une course cycliste. La prime d'or vaut 70 € de plus que la prime d'argent, et la prime de bronze vaut 80 € de moins que la prime d'argent. Combien touche chaque coureur ?

On ne connaît aucune des trois primes. Pourtant, on peut les trouver. Ce chapitre t'apprend deux outils pour raisonner sur des nombres **inconnus** : le **schéma en barres** et l'étude des **motifs qui grandissent**.

## L'idée : dessiner avant de calculer

Quand un énoncé contient beaucoup d'informations, la tête s'embrouille. Le schéma en barres sert à **voir** l'énoncé : chaque quantité est une barre, et une barre plus longue représente une quantité plus grande. Une fois le dessin fait, le calcul devient évident.

## Le schéma en barres

<div class="encadre">

Pour résoudre un problème avec des nombres inconnus :

1. On choisit la quantité qui sert de **référence** (souvent celle à laquelle on compare les autres).
2. On dessine une **barre** pour chaque quantité, en respectant les comparaisons : « de plus » allonge la barre, « de moins » la raccourcit, « le double » donne deux barres de référence.
3. On écrit le **total** connu sous l'ensemble des barres.
4. On enlève ou on ajoute les morceaux connus pour ne garder que des barres **identiques**, puis on divise.

</div>

Exemple simple : Léa et Sam ont 50 billes à eux deux. Sam en a 12 de plus que Léa. On dessine une barre pour Léa, et pour Sam la même barre plus un morceau de 12. Si on retire les 12 billes, il reste $50 - 12 = 38$ billes pour **deux barres égales**. Une barre vaut $38 \div 2 = 19$. <mark>Léa a 19 billes et Sam en a 31</mark>. On vérifie : $19 + 31 = 50$.

## Les problèmes « de prix »

Deux pastèques et un ananas coûtent 8 €. Une pastèque et un ananas coûtent 5,50 €. Quel est le prix d'une pastèque ?

On compare les deux achats : le premier contient **une pastèque de plus** que le second, et coûte $8 - 5{,}50 = 2{,}50$ € de plus. <mark>Une pastèque coûte 2,50 €</mark>, et donc un ananas coûte $5{,}50 - 2{,}50 = 3$ €.

L'idée est la même : on compare deux situations qui ne diffèrent que d'une chose.

## Les motifs qui grandissent

On construit des maisons alignées avec des allumettes. Une maison demande 6 allumettes (4 pour le carré, 2 pour le toit). Pour en accoler une deuxième, le mur du milieu est **partagé** : il ne faut que 5 allumettes de plus.

<div class="encadre">

Pour étudier un motif qui grandit :

1. On compte les premières étapes et on les range dans un **tableau**.
2. On cherche ce qui se **répète** d'une étape à la suivante (ici : on ajoute 5).
3. On écrit le calcul de manière à voir la **structure** : départ + nombre d'ajouts × ce qu'on ajoute.
4. On l'applique à une étape lointaine, sans tout dessiner.

</div>

| Nombre de maisons | Nombre d'allumettes |
|---|---|
| 1 | 6 |
| 2 | $11 = 6 + 1 \times 5$ |
| 3 | $16 = 6 + 2 \times 5$ |
| 4 | $21 = 6 + 3 \times 5$ |
| 25 | $6 + 24 \times 5 = 126$ |

Pour 25 maisons, on ajoute 5 allumettes **24 fois** (une fois par maison après la première). Dessiner 25 maisons serait long ; repérer la règle permet de répondre en une ligne.

## Exemple guidé

Un fleuriste prépare un bouquet de 36 fleurs avec des roses, des tulipes et des lys. Il y a deux fois plus de tulipes que de roses, et 4 lys de plus que de roses.

1. **Référence** : les roses, une barre.
2. **Tulipes** : deux barres de roses. **Lys** : une barre de roses plus 4.
3. **Total** : quatre barres et le morceau de 4 font 36.
4. On retire le morceau : $36 - 4 = 32$ pour quatre barres égales, donc une barre vaut $32 \div 4 = 8$.
5. **Réponse** : <mark>8 roses, 16 tulipes et 12 lys</mark>. Vérification : $8 + 16 + 12 = 36$.

## Retour au problème

On prend la prime d'argent comme référence : une barre. La prime d'or est cette barre plus 70 €. La prime de bronze est cette barre moins 80 €.

Ensemble, les trois primes font **trois barres**, plus 70, moins 80, soit trois barres moins 10. Donc trois barres valent $320 + 10 = 330$ €, et une barre vaut $330 \div 3 = 110$ €.

<mark>Argent : 110 € ; or : 180 € ; bronze : 30 €</mark>. Vérification : $110 + 180 + 30 = 320$.

## Les pièges

- **Dessiner des barres égales** alors que l'énoncé dit « de plus », « de moins » ou « le double ».
- **Diviser le total directement** par le nombre de personnes : on enlève d'abord les morceaux connus.
- **Compter une fois de trop** l'ajout dans un motif : pour 25 maisons, on ajoute 5 allumettes 24 fois, pas 25.
- **Oublier de vérifier** : on recalcule toujours le total avec ses réponses.

En 5e, ces raisonnements deviendront des [expressions littérales](/maths/5e/expressions-litterales/cours/), où une lettre remplace le nombre inconnu.
