---
titre: "Expressions littérales"
court: "Expressions littérales"
description: "Utiliser une lettre pour un nombre, conventions d'écriture, substituer une valeur, tester une égalité, réduire une expression simple, distributivité simple, expliqués avec une boîte mystère dont on ne connaît pas le contenu. Exercices corrigés. 5e maths."
ordre: 9
suivant: angles-et-parallelisme
publie: 2026-11-28T15:26:00
video:
  youtube: ""
piege: "**$3x$ veut dire $3 \\times x$, pas « trente et quelque ».** Si $x = 4$, alors $3x = 12$, et pas 34. Et $x^2 = x \\times x$, pas $2x$."
pdf:
  cours: /pdf/maths/5e/expressions-litterales-cours.pdf
  fiche: /pdf/maths/5e/expressions-litterales-fiche.pdf
  exercices: /pdf/maths/5e/expressions-litterales-exercices.pdf
---

## Le problème

Le prix d'une sortie au cinéma est de 8 € par élève, plus 20 € de transport pour le groupe. Comment écrire le prix pour n'importe quel nombre d'élèves, sans refaire le calcul à chaque fois ? Et combien d'élèves peuvent partir avec 220 € ?

## L'idée : la boîte mystère

Imagine une boîte fermée qui contient un nombre que tu ne connais pas encore. Tu peux quand même écrire ce que tu vas en faire : « je le multiplie par 8 et j'ajoute 20 ». La boîte s'appelle $x$ (ou $n$, ou $a$). Le jour où on ouvre la boîte, on remplace la lettre par le nombre.

<div class="encadre">

Une **expression littérale** est une expression dans laquelle un ou plusieurs nombres sont désignés par des **lettres**. Elle permet d'écrire un calcul valable pour toutes les valeurs.

</div>

## Les conventions d'écriture

On peut supprimer le signe $\times$ :

- entre un nombre et une lettre : $8 \times n = 8n$ (le nombre s'écrit devant) ;
- entre deux lettres : $a \times b = ab$ ;
- devant une parenthèse : $3 \times (x + 2) = 3(x + 2)$.

Et on écrit $x \times x = x^2$ (« $x$ au carré »), $x \times x \times x = x^3$. Attention : $1 \times x = x$, et $0 \times x = 0$.

## Substituer

**Substituer**, c'est remplacer la lettre par un nombre. Pour $n = 25$ : $8n + 20 = 8 \times 25 + 20 = 200 + 20 = 220$. On remet le signe $\times$ dès qu'on remplace, et on respecte les priorités.

## Tester une égalité

Une égalité avec des lettres peut être **vraie pour certaines valeurs** et fausse pour d'autres. L'égalité $3x + 1 = 13$ est-elle vraie pour $x = 4$ ? $3 \times 4 + 1 = 13$ : oui. Pour $x = 5$ : $3 \times 5 + 1 = 16$, donc non.

## Réduire et distribuer

<div class="etape o">

- **Réduire**, c'est regrouper les termes de même nature : $5x + 3x = 8x$ ; $4a + 2 + a = 5a + 2$. On ne peut pas additionner $x$ et $x^2$, ni $x$ et un nombre seul.
- **Distribuer** : $k(a + b) = ka + kb$. Exemple : $3(x + 2) = 3x + 6$.
- **Factoriser**, c'est le chemin inverse : $5x + 5y = 5(x + y)$.

</div>

Pourquoi la distributivité marche-t-elle ? 3 sacs contenant chacun $x$ billes rouges et 2 billes bleues, c'est $3x$ billes rouges et 6 bleues.


## D'un programme de calcul à une expression

Un programme de calcul est une suite d'instructions. On peut le traduire par une expression littérale en appelant $x$ le nombre de départ.

<div class="etape o">

1. Choisir un nombre : $x$.
2. Lui ajouter 3 : $x + 3$.
3. Multiplier le résultat par 2 : $2(x + 3)$.
4. Soustraire 6 : $2(x + 3) - 6$.

</div>

En réduisant : $2x + 6 - 6 = 2x$. Le programme revient simplement à **doubler** le nombre de départ. L'expression littérale permet de **prouver** ce que l'on constate sur quelques essais : quel que soit le nombre choisi, le résultat est son double.

## Exemple guidé

Le périmètre d'un rectangle de longueur $L$ et de largeur $\ell$ est $2(L + \ell)$.

1. Développe : $2L + 2\ell$.
2. Substitue $L = 7$ et $\ell = 4$ : $2 \times 7 + 2 \times 4 = 14 + 8 = 22$.
3. Vérifie avec l'autre forme : $2 \times (7 + 4) = 2 \times 11 = 22$. Les deux donnent bien le même résultat.

## Retour au problème

Pour $n$ élèves, le prix est <mark>$P = 8n + 20$</mark>. Avec 220 € : on a vu que pour $n = 25$, $8n + 20 = 220$. Donc 25 élèves peuvent partir. En 4e, tu apprendras à trouver ce nombre directement en résolvant l'équation $8n + 20 = 220$.

## Les pièges

- $3x$ signifie $3 \times x$, pas « trente et quelque chose ».
- $x^2 \ne 2x$ : pour $x = 5$, $x^2 = 25$ mais $2x = 10$.
- En substituant, n'oublie pas de remettre le signe $\times$ : $8n$ pour $n = 3$ donne $8 \times 3$, pas 83.
