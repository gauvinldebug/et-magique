---
titre: Les équations du premier degré
court: Équations
description: Résoudre une équation du premier degré, tester une solution, mettre un problème en équation, expliqués avec une balance à plateaux, avec des exercices corrigés pas à pas. 4e maths.
ordre: 5
suivant: proportionnalite-et-vitesses
publie: 2026-11-23T01:12:00
video:
  youtube: ""
piege: >-
  **Ce qu'on fait d'un côté, on le fait de l'autre, à tout le côté.** Pour diviser $3x + 6 = 12$ par 3, on divise **chaque terme** : $x + 2 = 4$. Le plus simple reste d'enlever d'abord le 6.
pdf:
  cours: /pdf/maths/4e/equations-cours.pdf
  fiche: /pdf/maths/4e/equations-fiche.pdf
  exercices: /pdf/maths/4e/equations-exercices.pdf
---

## Le problème

Je pense à un nombre. Je le multiplie par 3 et j'ajoute 5. Je trouve la même chose que si j'avais ajouté 17 au nombre de départ. Quel est ce nombre ?

## L'idée : la balance à plateaux

Une équation, c'est une **balance en équilibre**. Sur le plateau de gauche, $3\corange{x} + 5$ ; sur celui de droite, $\corange{x} + 17$. Les deux pèsent pareil.

Pour trouver $\corange{x}$, on enlève ou on ajoute des poids, mais **toujours la même chose des deux côtés**, pour que la balance reste en équilibre. À la fin, il ne reste que $\corange{x}$ d'un côté : on lit sa valeur de l'autre.

## Vocabulaire

<div class="encadre">

- Une **équation** est une égalité qui contient une inconnue, souvent notée $\corange{x}$.
- Une **solution** est une valeur de $\corange{x}$ qui rend l'égalité vraie.
- **Résoudre** l'équation, c'est trouver toutes ses solutions.

</div>

**Tester une valeur** : on remplace $\corange{x}$ dans chaque membre et on compare. Pour $3\corange{x} + 5 = \corange{x} + 17$ et $\corange{x} = 2$ : à gauche 11, à droite 19. Ce n'est pas une solution.

## Les règles de la balance

<div class="encadre">

On obtient une équation qui a les **mêmes solutions** quand :

- on **ajoute** ou on **soustrait** le même nombre aux deux membres ;
- on **multiplie** ou on **divise** les deux membres par le même nombre **non nul**.

</div>

## La méthode

1. On regroupe les $\corange{x}$ d'un côté (en soustrayant ou en ajoutant des $\corange{x}$).
2. On regroupe les nombres de l'autre côté.
3. On divise par le nombre devant $\corange{x}$.
4. On vérifie en remplaçant.

$$
\begin{aligned}
5\corange{x} - 4 &= 2\corange{x} + 11 \\
3\corange{x} - 4 &= 11 && \text{on enlève } 2\corange{x} \text{ des deux côtés} \\
3\corange{x} &= 15 && \text{on ajoute 4} \\
\corange{x} &= 5 && \text{on divise par 3}
\end{aligned}
$$

## Mettre un problème en équation

1. **Choisir l'inconnue** : écrire clairement ce que représente $\corange{x}$.
2. **Traduire** l'énoncé en une égalité.
3. **Résoudre**.
4. **Répondre** à la question par une phrase, avec l'unité, et vérifier que la réponse a du sens.


## Quand le $x$ est dans une parenthèse ou un quotient

On commence par **développer** et **réduire** chaque membre, puis on applique la méthode.

$$
\begin{aligned}
4(x - 3) &= 2x + 6 \\
4x - 12 &= 2x + 6 && \text{on développe} \\
2x - 12 &= 6 && \text{on enlève } 2x \\
2x &= 18 && \text{on ajoute 12} \\
x &= 9 && \text{on divise par 2}
\end{aligned}
$$

Si l'équation contient une fraction, comme $\frac{x}{5} = 3$, on **multiplie** les deux membres par 5 : $x = 15$.

Une solution n'est pas toujours entière. $3x = 7$ donne $x = \frac{7}{3}$ : on garde la **fraction**, qui est la valeur exacte, plutôt que $2{,}33$, qui n'est qu'une valeur approchée.

## Exemple guidé

Un forfait de cinéma coûte 30 € d'abonnement puis 4 € la séance. Sans abonnement, la séance coûte 7 €. À partir de combien de séances l'abonnement devient-il intéressant ?

1. **Inconnue** : $x$ est le nombre de séances.
2. **Traduire** : les deux formules coûtent autant quand $30 + 4x = 7x$.
3. **Résoudre** : $30 = 3x$, donc $x = 10$.
4. **Vérifier** : $30 + 40 = 70$ et $7 \times 10 = 70$.
5. **Répondre** : à 10 séances les deux formules sont égales ; <mark>l'abonnement devient intéressant à partir de 11 séances</mark> (pour 11 : 74 € contre 77 €).

## Retour au problème

On note $\corange{x}$ le nombre choisi. L'énoncé se traduit par $3\corange{x} + 5 = \corange{x} + 17$.

$$
3\corange{x} + 5 = \corange{x} + 17 \iff 2\corange{x} + 5 = 17 \iff 2\corange{x} = 12 \iff \corange{x} = 6
$$

Vérification : $3 \times 6 + 5 = 23$ et $6 + 17 = 23$. <mark>Le nombre choisi est 6</mark>.

Pour savoir écrire et transformer les expressions, revois le [calcul littéral](/maths/4e/calcul-litteral/cours/). En 3e, les [équations produit nul](/maths/3e/developper-et-factoriser/cours/) permettent de résoudre des équations avec des $\corange{x}^2$.

## Les pièges

- **Ne faire l'opération que d'un côté** : la balance n'est plus en équilibre.
- **Changer de signe en divisant** : $-2x = 8$ donne $x = -4$, pas $x = 4$ ni $x = -\frac{1}{4}$.
- **Soustraire au lieu de diviser** : de $3x = 15$, on ne passe pas à $x = 12$.
- **Oublier de vérifier** : remplacer la solution dans l'équation de départ attrape la plupart des erreurs.
- **Répondre $x = 6$** sans phrase : la question porte sur un nombre, un prix, une durée.
