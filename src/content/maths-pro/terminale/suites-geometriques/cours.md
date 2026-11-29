---
titre: "Suites géométriques et évolutions à taux fixe"
court: "Suites géométriques"
description: "Mathématiques terminale bac pro, groupements A, B et C : suite géométrique de raison strictement positive définie par u_{n+1} = u_n × q et son premier terme, terme de rang n, sens de variation selon q et le premier terme, nuage de points (n ; u_n), somme des n premiers termes, évolution à taux fixe et coefficient multiplicateur, seuil, lien avec les fonctions exponentielles. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Une hausse de 5 % par an pendant 10 ans ne fait pas +50 %.** Chaque année, la hausse s'applique à une valeur **déjà augmentée** : on multiplie dix fois par 1,05, soit $1{,}05^{10} \\approx 1{,}63$, c'est-à-dire **+63 %**. Les suites géométriques décrivent ces évolutions en pourcentage, les suites arithmétiques les évolutions en montant fixe."
pdf:
  cours: /pdf/maths-pro/terminale/suites-geometriques-cours.pdf
  fiche: /pdf/maths-pro/terminale/suites-geometriques-fiche.pdf
  exercices: /pdf/maths-pro/terminale/suites-geometriques-exercices.pdf
suivant: polynomes-de-degre-3
---

## Ce que tu vas comprendre

Une population qui augmente de 2 % par an, un loyer indexé, une machine qui perd 20 % de sa valeur chaque année, une épargne à intérêts composés : quand une grandeur évolue d'un **même pourcentage** à chaque étape, on la modélise par une **suite géométrique**. Ce chapitre t'apprend à calculer ses termes, à étudier son sens de variation, à calculer une somme de termes et à trouver un **seuil**.

## L'idée : la boule de neige

Une boule de neige qui roule grossit d'autant plus qu'elle est déjà grosse : elle prend chaque mètre **un pourcentage** de sa taille. Au début, c'est lent ; puis ça s'emballe. C'est la marque d'une suite géométrique de raison supérieure à 1.

## Les mots du sujet

<div class="encadre">

- **Suite géométrique** : suite où l'on passe d'un terme au suivant en **multipliant** toujours par le même nombre $q$, appelé **raison** : $u_{n+1} = u_n \times q$.
- **Coefficient multiplicateur** : une hausse de $t\ \%$ correspond à $q = 1 + \dfrac{t}{100}$ ; une baisse de $t\ \%$ à $q = 1 - \dfrac{t}{100}$.
- **Seuil** : premier rang à partir duquel la suite dépasse (ou passe sous) une valeur donnée.

</div>

## 1. Reconnaître et calculer

**Reconnaître** : on calcule les **quotients** $\dfrac{u_{n+1}}{u_n}$ ; s'ils sont tous égaux, la suite est géométrique de raison $q$.

Exemple : 500 ; 550 ; 605 ; 665,5 : quotients 1,1 ; la suite est géométrique de raison 1,1 (hausse de 10 %).

**Terme de rang** $n$ :

$$u_n = u_0 \times q^n \qquad \text{ou} \qquad u_n = u_1 \times q^{n-1}$$

Exemple : une ville de 2 500 habitants gagne 2 % par an. Dans 10 ans : $2\,500 \times 1{,}02^{10} \approx 3\,047$ habitants.

## 2. Sens de variation

Pour une suite géométrique de raison $q > 0$ et de premier terme **positif** :

| Raison | Suite |
|---|---|
| $q > 1$ | croissante |
| $0 < q < 1$ | décroissante |
| $q = 1$ | constante |

Le nuage de points $(n ; u_n)$ n'est **pas aligné** : il dessine une courbe qui monte de plus en plus vite ($q > 1$) ou qui descend en s'aplatissant vers 0 ($0 < q < 1$).

**Lien avec les fonctions exponentielles** : $u_n = u_0 \times q^n$ est la valeur en $n$ de la fonction $x \mapsto u_0 \times q^x$. Les points de la suite sont sur la courbe de cette fonction.

## 3. Somme des termes

La somme des $n$ premiers termes $u_0 + u_1 + \dots + u_{n-1}$ d'une suite géométrique de raison $q \neq 1$ vaut :

$$S = u_0 \times \frac{1 - q^n}{1 - q}$$

Cette formule n'est pas exigée : on peut faire le calcul au **tableur** ou avec une **boucle**.

Exemple : un salarié verse 1 000 € la première année sur un plan d'épargne, puis augmente son versement de 3 % chaque année. En 10 ans, il aura versé $1\,000 \times \dfrac{1 - 1{,}03^{10}}{1 - 1{,}03} \approx 11\,464$ €.

## 4. Trouver un seuil

Avec un programme :

```python
u = 20000
n = 0
while u > 10000:
    u = u * 0.85
    n = n + 1
print(n)
```

Ce programme cherche après combien d'années un véhicule de 20 000 € qui perd 15 % par an vaut moins de 10 000 € : il affiche `5` ($20\,000 \times 0{,}85^5 \approx 8\,874$ €, alors que $0{,}85^4 \times 20\,000 \approx 10\,440$ €).

On peut aussi utiliser le tableur, ou le **logarithme** (chapitre suivant).

## Exemple guidé

Une entreprise réduit ses émissions de CO₂ de 6 % par an. En 2025, elle émet 800 tonnes. On note $u_0 = 800$ (2025) et $u_n$ les émissions de l'année $2025 + n$.

1. **Nature** : chaque année, on multiplie par $1 - 0{,}06 = 0{,}94$ : suite géométrique de raison 0,94.
2. **Terme général** : $u_n = 800 \times 0{,}94^n$.
3. **En 2030** : $u_5 = 800 \times 0{,}94^5 \approx 587$ t.
4. **Variation** : $0 < q < 1$ et $u_0 > 0$ : la suite est décroissante.
5. **Seuil de 400 t** (moitié) : au tableur, $u_{11} \approx 404$ et $u_{12} \approx 380$ : l'objectif est atteint en 2037.
6. **Total émis de 2025 à 2034** (10 ans) : $800 \times \dfrac{1 - 0{,}94^{10}}{0{,}06} \approx 6\,061$ t.

## Les pièges

- **Additionner** les pourcentages au lieu de multiplier les coefficients.
- Confondre suite **arithmétique** (on ajoute) et **géométrique** (on multiplie).
- Utiliser $q = 0{,}06$ pour une baisse de 6 % au lieu de $q = 0{,}94$.
- Se tromper d'exposant selon que la suite commence à $u_0$ ou à $u_1$.
- Relier les points du nuage comme une courbe continue.
