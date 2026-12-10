---
titre: "Les nombres à virgule en machine"
court: "Nombres flottants"
description: "Représentation approchée des réels en machine, écriture binaire d'un nombre à virgule, nombres flottants et norme IEEE 754 (signe, exposant, mantisse), erreurs d'arrondi comme 0,1 + 0,2, comparaison de flottants avec une tolérance, expliqués avec une règle graduée qui n'a pas toutes les graduations. Exercices corrigés. Spécialité NSI de première."
ordre: 2
publie: 2026-11-28T14:02:00
video:
  youtube: ""
piege: "**On ne compare jamais deux flottants avec ==.** En Python, `0.1 + 0.2 == 0.3` vaut False : on teste plutôt `abs(a - b) < 1e-9`."
pdf:
  cours: /pdf/nsi/premiere/nombres-flottants-cours.pdf
  fiche: /pdf/nsi/premiere/nombres-flottants-fiche.pdf
  exercices: /pdf/nsi/premiere/nombres-flottants-exercices.pdf
suivant: booleens-et-texte
---

## Le problème

Tape `0.1 + 0.2` dans Python : il répond `0.30000000000000004`. Ce n'est pas un bug de Python : le même calcul donne le même résultat en JavaScript, en C ou sur une calculatrice programmable. Aucun ordinateur ne peut stocker exactement le nombre 0,1. Pourquoi, et comment programmer sans tomber dans le piège ?

## L'idée : la règle graduée incomplète

Une règle graduée au millimètre ne permet pas de mesurer exactement un tiers de centimètre : on lit la graduation la plus proche. La machine fonctionne pareil. Elle a des graduations extrêmement serrées, mais **en nombre fini**. Tout nombre qui ne tombe pas pile sur une graduation est remplacé par la graduation la plus proche. L'erreur est minuscule, mais elle existe, et elle peut se voir.

## Les chiffres après la virgule en binaire

En base 10, les chiffres après la virgule valent des dixièmes, des centièmes, des millièmes. En base 2, c'est le même principe avec des puissances de 2 :

<div class="encadre">

Après la virgule, les bits valent $\frac12$, $\frac14$, $\frac18$, $\frac1{16}$…

$$
0{,}101_2 = \frac12 + \frac18 = 0{,}625
$$

</div>

**Pour convertir un nombre décimal en binaire**, on multiplie la partie après la virgule par 2, encore et encore, et on note à chaque fois la partie entière obtenue (0 ou 1). On s'arrête quand il ne reste plus rien après la virgule.

Pour $0{,}375$ : $0{,}375 \times 2 = 0{,}75$ (on note 0), $0{,}75 \times 2 = 1{,}5$ (on note 1, on garde 0,5), $0{,}5 \times 2 = 1$ (on note 1, il ne reste rien). Donc $0{,}375 = 0{,}011_2$. Vérification : $\frac14 + \frac18 = 0{,}375$.

## Les nombres qui ne tombent jamais juste

En base 10, $\frac13$ s'écrit $0{,}333\ldots$ sans fin : on ne peut pas l'écrire exactement avec un nombre fini de chiffres. En base 2, c'est **0,1** qui ne tombe pas juste. Appliquons la méthode :

$0{,}1 \times 2 = 0{,}2$ (0), $0{,}4$ (0), $0{,}8$ (0), $1{,}6$ (1, on garde 0,6), $1{,}2$ (1, on garde 0,2)… et on retombe sur 0,2 : le motif se répète à l'infini.

$$
0{,}1 = 0{,}0\,0011\,0011\,0011\ldots_2
$$

La machine coupe au bout d'un certain nombre de bits : elle range une valeur **très proche** de 0,1, mais pas 0,1. <mark>Seuls les nombres qui s'écrivent avec des demis, des quarts, des huitièmes… sont stockés exactement</mark> : 0,5, 0,25 ou 0,375 oui ; 0,1, 0,2 ou 0,3 non.

## Comment un flottant est rangé en mémoire

Un nombre à virgule s'appelle un **flottant** (type `float` en Python). Il est écrit comme en notation scientifique, mais en base 2 :

$$
x = (-1)^s \times m \times 2^e
$$

- $s$ est le **bit de signe** : 0 pour un positif, 1 pour un négatif ;
- $m$ est la **mantisse**, un nombre entre 1 et 2 écrit en binaire ;
- $e$ est l'**exposant**, un entier qui indique de combien de rangs on décale la virgule.

Exemple : $6{,}5 = 110{,}1_2 = 1{,}101_2 \times 2^2$. Le signe est 0, l'exposant 2, la mantisse $1{,}101_2$. C'est exactement comme écrire $650 = 6{,}5 \times 10^2$ en physique.

La norme **IEEE 754** en double précision, celle qu'utilise Python, range chaque flottant sur **64 bits** : 1 bit de signe, 11 bits d'exposant et 52 bits de mantisse. Cela donne environ **15 à 16 chiffres significatifs** en décimal, et des nombres allant d'environ $10^{-308}$ à $10^{308}$. C'est très précis, mais pas infiniment.

Le nom « flottant » vient de là : la virgule n'est pas à une place fixe, elle « flotte » selon l'exposant. On peut donc écrire aussi bien la masse d'un électron que la distance entre deux galaxies, avec le même nombre de chiffres significatifs.

## Les conséquences pour le programmeur

- **L'égalité est trompeuse** : `0.1 + 0.2 == 0.3` vaut `False`, parce que les petites erreurs sur 0,1 et 0,2 s'ajoutent et ne tombent pas sur l'arrondi de 0,3.
- **L'addition n'est pas toujours associative** : `(a + b) + c` et `a + (b + c)` peuvent donner des résultats différents. Par exemple, `(1e16 + 1) - 1e16` vaut `0.0`, alors que `(1e16 - 1e16) + 1` vaut `1.0`. Ajouté à un nombre énorme, le 1 se perd dans l'arrondi.
- **Les erreurs s'accumulent** : ajouter 0,1 mille fois dans une boucle ne donne pas exactement 100.

## Comparer deux flottants

On ne teste jamais l'égalité de deux flottants avec `==`. On vérifie qu'ils sont **assez proches**, c'est-à-dire que leur écart est plus petit qu'une tolérance choisie :

```python
def presque_egal(a, b, eps=1e-9):
    return abs(a - b) < eps

presque_egal(0.1 + 0.2, 0.3)   # True
```

Python propose aussi `math.isclose(a, b)`, qui fait le même travail.

Pour l'argent, on évite complètement les flottants : on compte en **centimes entiers**. 12,30 € devient 1 230, et tous les calculs sont exacts, car les entiers de Python (`int`) ne sont jamais arrondis.

## Exemple guidé

Écris 0,8125 en binaire, puis prévois ce qu'affiche ce programme :

```python
x = 0
for i in range(10):
    x = x + 0.1
print(x == 1.0)
```

1. **Conversion** : $0{,}8125 \times 2 = 1{,}625$ (1), $0{,}625 \times 2 = 1{,}25$ (1), $0{,}25 \times 2 = 0{,}5$ (0), $0{,}5 \times 2 = 1$ (1). Donc $0{,}8125 = 0{,}1101_2$. Vérification : $\frac12 + \frac14 + \frac1{16} = 0{,}8125$.
2. **Stockage** : 0,8125 s'écrit avec un nombre fini de bits, il est donc stocké **exactement**.
3. **La boucle** : 0,1 n'est pas stocké exactement. En l'ajoutant dix fois, les petites erreurs s'additionnent : `x` vaut `0.9999999999999999`. Le programme affiche donc `False`.
4. **La bonne façon** : `print(abs(x - 1.0) < 1e-9)` affiche `True`.

## Retour au problème

<mark>0,1 a une écriture binaire infinie</mark>, comme $\frac13 = 0{,}333\ldots$ en décimal. L'ordinateur, qui n'a que 52 bits de mantisse, en garde une valeur approchée. Les petites erreurs de 0,1 et de 0,2 s'ajoutent, et le résultat tombe juste à côté de la valeur approchée de 0,3. La solution n'est pas de chercher un « meilleur » langage, mais de comparer avec une tolérance, ou de travailler en entiers quand l'exactitude compte.

## Les pièges

- Croire que l'erreur vient de Python : tous les langages ont le même comportement, car ils suivent la même norme.
- Tester l'égalité de deux flottants avec `==`.
- Oublier que les entiers Python (`int`) sont exacts : seuls les `float` sont approchés.
- Penser qu'un nombre « simple » en base 10 est simple en base 2 : 0,1 ne l'est pas, 0,375 l'est.
