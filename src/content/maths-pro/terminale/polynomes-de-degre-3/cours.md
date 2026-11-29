---
titre: "Fonction cube et fonctions polynômes de degré 3"
court: "Polynômes de degré 3"
description: "Mathématiques terminale bac pro, groupements A, B et C : fonction cube, dérivée 3x², fonctions polynômes de degré 3, dérivée et signe de la dérivée, tableau de variations, nombre de solutions de f(x) = c, extremums locaux, balayage. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**Une dérivée nulle ne garantit pas un extremum.** La fonction cube a une dérivée $3x^2$ qui s'annule en 0, et pourtant elle est croissante partout : elle ne change pas de sens en 0. Il y a un extremum seulement si la dérivée **change de signe**. C'est le tableau de signes qui conclut, jamais la seule équation $f'(x) = 0$."
pdf:
  cours: /pdf/maths-pro/terminale/polynomes-de-degre-3-cours.pdf
  fiche: /pdf/maths-pro/terminale/polynomes-de-degre-3-fiche.pdf
  exercices: /pdf/maths-pro/terminale/polynomes-de-degre-3-exercices.pdf
suivant: exponentielles-et-logarithme
---

## Ce que tu vas comprendre

En première, tu as étudié les polynômes de degré 2 et leurs paraboles. Beaucoup de situations font intervenir un **cube** : le volume d'une boîte, la puissance d'une éolienne, certains coûts de production. Ce chapitre t'apprend à étudier la **fonction cube**, puis n'importe quelle fonction polynôme de degré 3 : dérivée, tableau de variations, extremums, et nombre de solutions d'une équation.

## L'idée : une route avec une bosse et un creux

Une parabole, c'est une route avec un seul virage : elle monte puis descend (ou l'inverse). La courbe d'un polynôme de degré 3 ressemble plutôt à une route de montagne : elle peut **monter, redescendre, puis remonter**. Il y a alors une bosse (un maximum local) et un creux (un minimum local). La dérivée sert de panneau de signalisation : elle dit où la route monte et où elle descend.

## Les mots du sujet

<div class="encadre">

- **Fonction cube** : la fonction $x \mapsto x^3$.
- **Fonction polynôme de degré 3** : fonction de la forme $f(x) = ax^3 + bx^2 + cx + d$, avec $a \neq 0$.
- **Dérivée** $f'$ : fonction qui donne, en chaque point, le coefficient directeur de la tangente. Son **signe** donne le sens de variation de $f$.
- **Extremum local** : maximum ou minimum de $f$ sur un petit intervalle autour d'un point.
- **Balayage** : méthode qui teste des valeurs régulièrement espacées pour encadrer une solution.

</div>

## 1. La fonction cube

| $x$ | $-2$ | $-1$ | $-0{,}5$ | $0$ | $0{,}5$ | $1$ | $2$ |
|---|---|---|---|---|---|---|---|
| $x^3$ | $-8$ | $-1$ | $-0{,}125$ | $0$ | $0{,}125$ | $1$ | $8$ |

- Le cube d'un nombre **négatif** est **négatif** : $(-2)^3 = -8$. C'est la grande différence avec le carré.
- Sa **dérivée** est $f'(x) = 3x^2$. Un carré est toujours positif ou nul, donc $f'(x) \geq 0$ : la fonction cube est **croissante** sur $\mathbb{R}$.
- Sa courbe passe par l'origine, s'aplatit en 0 (tangente horizontale) et elle est **symétrique par rapport à l'origine**.
- L'équation $x^3 = a$ a toujours **une seule** solution, notée $\sqrt[3]{a}$ ou $a^{1/3}$ : $x^3 = 27$ donne $x = 3$, $x^3 = -8$ donne $x = -2$.

**Attention** : $f'(0) = 0$ mais la fonction cube n'a **pas** d'extremum en 0, car la dérivée ne change pas de signe (elle est positive avant et après).

## 2. Dériver un polynôme de degré 3

On dérive **terme à terme** avec les règles connues :

| Fonction | Dérivée |
|---|---|
| $k$ (constante) | $0$ |
| $x$ | $1$ |
| $x^2$ | $2x$ |
| $x^3$ | $3x^2$ |
| $k \times u(x)$ | $k \times u'(x)$ |
| $u(x) + v(x)$ | $u'(x) + v'(x)$ |

Exemple : $f(x) = 2x^3 - 9x^2 + 12x + 1$ donne $f'(x) = 6x^2 - 18x + 12$.

La dérivée d'un polynôme de degré 3 est un **polynôme de degré 2**. Pour connaître son signe, tu réutilises la méthode de première : discriminant, racines, puis signe de $a$ à l'extérieur des racines.

## 3. Dresser le tableau de variations

Méthode, avec $f(x) = 2x^3 - 9x^2 + 12x$ sur $[0 ; 3]$ :

1. **Dériver** : $f'(x) = 6x^2 - 18x + 12$.
2. **Racines de la dérivée** : $\Delta = (-18)^2 - 4 \times 6 \times 12 = 324 - 288 = 36$, d'où $x_1 = \dfrac{18 - 6}{12} = 1$ et $x_2 = \dfrac{18 + 6}{12} = 2$.
3. **Signe** : $a = 6 > 0$, donc $f'(x)$ est positive à l'extérieur des racines et négative entre elles.
4. **Variations** et **valeurs** aux bornes et aux racines : $f(0) = 0$, $f(1) = 5$, $f(2) = 4$, $f(3) = 9$.

| $x$ | $0$ | | $1$ | | $2$ | | $3$ |
|---|---|---|---|---|---|---|---|
| signe de $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| variations de $f$ | $0$ | ↗ | $5$ | ↘ | $4$ | ↗ | $9$ |

Quand la dérivée n'est pas facile à factoriser, l'**outil numérique** (calculatrice, GeoGebra) donne ses racines.

## 4. Exploiter le tableau

**Extremums locaux** : $f$ admet un **maximum local** égal à 5 en $x = 1$ (elle monte puis descend) et un **minimum local** égal à 4 en $x = 2$ (elle descend puis remonte). Sur tout l'intervalle $[0 ; 3]$, le maximum est 9, atteint en 3 : un maximum local n'est pas forcément le plus grand de tous.

**Nombre de solutions de** $f(x) = c$ : on regarde, sur chaque intervalle où $f$ est strictement monotone, si $c$ est compris entre les deux valeurs extrêmes. Chaque fois que c'est le cas, il y a **une** solution sur cet intervalle.

Pour $f(x) = 4{,}5$ :

- sur $[0 ; 1]$, $f$ passe de 0 à 5 : 4,5 est atteint **une** fois ;
- sur $[1 ; 2]$, $f$ passe de 5 à 4 : **une** fois ;
- sur $[2 ; 3]$, $f$ passe de 4 à 9 : **une** fois.

L'équation a donc **trois** solutions. Pour $f(x) = 7$, seule la dernière branche convient : **une** solution.

## 5. Encadrer une solution par balayage

On veut résoudre $x^3 + x - 5 = 0$ sur $[1 ; 2]$. La fonction $g(x) = x^3 + x - 5$ est croissante ($g'(x) = 3x^2 + 1 > 0$), $g(1) = -3$ et $g(2) = 5$ : il y a une seule solution.

On balaie avec un pas de 0,1, puis 0,01 :

```python
def g(x):
    return x**3 + x - 5

x = 1
while g(x) < 0:
    x = x + 0.01
print(round(x - 0.01, 2), round(x, 2))
```

Le programme affiche `1.51 1.52` : $g(1{,}51) \approx -0{,}05$ et $g(1{,}52) \approx 0{,}03$, donc la solution est comprise entre 1,51 et 1,52.

## Exemple guidé

On découpe un carré de côté $x$ dans chaque coin d'une plaque carrée de 30 cm de côté, puis on replie les bords pour former une boîte sans couvercle. Son volume est $V(x) = x(30 - 2x)^2 = 4x^3 - 120x^2 + 900x$, pour $x$ dans $[0 ; 15]$.

1. **Dérivée** : $V'(x) = 12x^2 - 240x + 900$.
2. **Racines** : $\Delta = 240^2 - 4 \times 12 \times 900 = 57\,600 - 43\,200 = 14\,400 = 120^2$, d'où $x_1 = \dfrac{240 - 120}{24} = 5$ et $x_2 = \dfrac{240 + 120}{24} = 15$.
3. **Signe** : positive avant 5, négative entre 5 et 15.
4. **Variations** : $V$ croît de $V(0) = 0$ à $V(5) = 5 \times 20^2 = 2\,000$, puis décroît jusqu'à $V(15) = 0$.
5. **Conclusion** : la boîte a un volume maximal de **2 000 cm³**, soit 2 litres, en découpant des carrés de **5 cm** de côté.
6. **Une contenance d'un litre** : $V(x) = 1\,000$ a deux solutions, une dans $[0 ; 5]$ et une dans $[5 ; 15]$ ; l'outil numérique donne environ 1,34 cm, et on vérifie que 10 cm convient exactement : $V(10) = 10 \times 10^2 = 1\,000$.

## Les pièges

- Croire que le cube d'un nombre négatif est positif : $(-3)^3 = -27$.
- Conclure à un extremum dès que $f'(x) = 0$, sans vérifier le **changement de signe**.
- Oublier de calculer les **images** des racines et des bornes dans le tableau.
- Compter les solutions de $f(x) = c$ sans regarder **chaque** intervalle de monotonie.
- Confondre maximum local et maximum sur tout l'intervalle.
