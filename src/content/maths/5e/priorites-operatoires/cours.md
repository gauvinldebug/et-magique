---
titre: Les priorités opératoires
court: Priorités opératoires
description: L'ordre des opérations dans un calcul, les parenthèses, la multiplication et la division avant l'addition et la soustraction, le trait de fraction, et la distributivité simple, expliqués avec la file d'attente d'un parc d'attractions, avec des exercices corrigés pas à pas. 5e maths.
ordre: 3
suivant: multiples-diviseurs-et-nombres-premiers
publie: 2026-11-23T01:22:00
video:
  youtube: ""
piege: >-
  **$2 + 3 \times 4$ fait 14, pas 20.** La multiplication passe **avant** l'addition, même si elle est écrite après. Pour faire l'addition d'abord, il faut des parenthèses : $(2 + 3) \times 4 = 20$.
pdf:
  cours: /pdf/maths/5e/priorites-operatoires-cours.pdf
  fiche: /pdf/maths/5e/priorites-operatoires-fiche.pdf
  exercices: /pdf/maths/5e/priorites-operatoires-exercices.pdf
---

## Le problème

Au cinéma, une place coûte 9 € et un paquet de pop-corn 4 €. Sami écrit, pour calculer ce que paient 3 amis qui prennent chacun une place et un pop-corn : $3 \times 9 + 4$. Il trouve 31 €. Sa soeur écrit $3 \times (9 + 4)$ et trouve 39 €. Qui a raison ?

## L'idée : la file du parc d'attractions

Dans un parc d'attractions, tout le monde ne passe pas dans l'ordre d'arrivée :

1. les visiteurs avec un **passe coupe-file** (les **parenthèses**) passent en premier ;
2. puis les **familles** (les **multiplications et divisions**) ;
3. enfin la **file normale** (les **additions et soustractions**).

Dans chaque groupe, on passe **dans l'ordre d'arrivée**, de gauche à droite.

## Les règles de priorité

<div class="encadre">

Dans un calcul, on effectue dans cet ordre :

1. les calculs entre **parenthèses** (les plus intérieures d'abord) ;
2. les **multiplications** et **divisions**, de gauche à droite ;
3. les **additions** et **soustractions**, de gauche à droite.

</div>

$$
\begin{aligned}
A &= 20 - \cbleu{(3 + 5)} \times 2 \\
&= 20 - \corange{8 \times 2} && \text{parenthèses d'abord} \\
&= 20 - 16 && \text{puis la multiplication} \\
&= 4
\end{aligned}
$$

## Le trait de fraction

<div class="encadre">

Un trait de fraction se comporte comme des **parenthèses invisibles** autour du numérateur et du dénominateur :
$$\frac{12 + 8}{6 - 1} = (12 + 8) \div (6 - 1) = 20 \div 5 = 4.$$

</div>

## Calculs avec des lettres

On peut supprimer le signe $\times$ devant une lettre ou une parenthèse : $3 \times x = 3x$ et $5 \times (x + 2) = 5(x + 2)$.

**Tester une égalité** : on remplace la lettre par un nombre dans chaque membre, en respectant les priorités.

<div class="encadre">

**Distributivité simple** : $\cbleu{k} \times (a + b) = \cbleu{k} \times a + \cbleu{k} \times b$.

</div>

Exemple de calcul mental : $7 \times 102 = 7 \times 100 + 7 \times 2 = 714$.


## Calculer pas à pas avec plusieurs niveaux de parenthèses

Quand il y a des parenthèses dans des parenthèses, on commence par les plus **intérieures**. On écrit une ligne par étape, sans en sauter.

$$
\begin{aligned}
B &= 5 \times [12 - (3 + 1) \times 2] - 7 \\
&= 5 \times [12 - 4 \times 2] - 7 \\
&= 5 \times [12 - 8] - 7 \\
&= 5 \times 4 - 7 \\
&= 20 - 7 = 13
\end{aligned}
$$

## Traduire une phrase en calcul

Les priorités servent aussi à **écrire** un calcul à partir d'une phrase. « Le double de la somme de 7 et 5 » s'écrit $2 \times (7 + 5) = 24$, alors que « la somme du double de 7 et de 5 » s'écrit $2 \times 7 + 5 = 19$. Le **dernier mot** important (somme, produit, différence) indique l'opération qu'on fait en dernier.

## Exemple guidé

Calcule $C = 18 - 12 \div 4 + 2 \times 3$.

1. **Pas de parenthèses** : on passe aux multiplications et divisions.
2. $12 \div 4 = 3$ et $2 \times 3 = 6$ : $C = 18 - 3 + 6$.
3. **Additions et soustractions de gauche à droite** : $18 - 3 = 15$, puis $15 + 6 = 21$.
4. **Résultat** : <mark>$C = 21$</mark>. Attention : faire $3 + 6$ d'abord donnerait $18 - 9 = 9$, ce qui est faux.

## Retour au problème

Chacun des 3 amis paie $9 + 4 = 13$ € : il faut faire l'addition **avant** la multiplication, donc des parenthèses.

$$
3 \times (9 + 4) = 3 \times 13 = 39
$$

<mark>La soeur de Sami a raison : 39 €</mark>. Le calcul de Sami fait payer trois places, mais un seul pop-corn.

Les priorités s'appliquent aussi avec les [nombres relatifs](/maths/5e/nombres-relatifs/cours/) et les [fractions](/maths/5e/calculs-avec-les-fractions/cours/).

## Les pièges

- **Calculer de gauche à droite sans regarder les priorités** : $2 + 3 \times 4 = 14$, pas 20.
- **Faire les additions avant les soustractions** : dans $10 - 3 + 2$, on fait $10 - 3$ d'abord, ce qui donne 9.
- **Oublier les parenthèses invisibles** du trait de fraction.
- **Supprimer le signe $\times$ entre deux nombres** : $3 \times 4$ ne s'écrit pas $34$.
