---
titre: "Statistique à deux variables : choisir un modèle d'ajustement"
court: "Choisir un ajustement"
description: "Mathématiques terminale bac pro, groupements A, B et C : ajustement d'un nuage de points à deux variables quantitatives, choix d'un modèle adapté (affine, exponentiel, puissance, polynôme de degré 2, logarithmique) avec un outil numérique, changement de variable (z = log y, z = 1/x, z = q^x) pour se ramener à un ajustement affine, coefficient de détermination, interpolation et extrapolation. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Un bon $R^2$ ne suffit pas à choisir un modèle.** Sur un petit intervalle, une courbe exponentielle ressemble à une droite et l'ajustement affine peut donner $R^2 = 0{,}97$. Il faut aussi regarder la **forme** du nuage et le **sens** de la situation : une valeur qui baisse chaque année du même **pourcentage** suit un modèle exponentiel, pas affine."
pdf:
  cours: /pdf/maths-pro/terminale/ajustements-cours.pdf
  fiche: /pdf/maths-pro/terminale/ajustements-fiche.pdf
  exercices: /pdf/maths-pro/terminale/ajustements-exercices.pdf
suivant: arbres-de-probabilites
---

## Ce que tu vas comprendre

En première, tu as ajusté des nuages par une **droite**. Mais beaucoup de phénomènes ne sont pas affines : la valeur d'une voiture perd un pourcentage fixe chaque année, la puissance d'une éolienne grimpe avec le cube de la vitesse du vent. Ce chapitre t'apprend à **choisir un modèle** adapté avec un outil numérique, et à utiliser un **changement de variable** pour se ramener à un ajustement affine.

## L'idée : essayer plusieurs gabarits

Un menuisier qui doit reproduire une courbe essaie plusieurs gabarits jusqu'à trouver celui qui épouse le mieux la forme. Avec un nuage de points, on fait pareil : on essaie une droite, une exponentielle, une parabole… et on garde le modèle qui colle le mieux **et** qui a du sens.

## Les mots du sujet

<div class="encadre">

- **Modèle d'ajustement** : fonction choisie pour représenter la tendance d'un nuage (affine, exponentiel, puissance…).
- **Modèle exponentiel** : $y = k \times q^x$ ; la grandeur est multipliée par le même nombre $q$ à chaque augmentation de 1 de $x$.
- **Modèle puissance** : $y = k \times x^n$.
- **Changement de variable** : on remplace $y$ (ou $x$) par une autre grandeur, par exemple $z = \log(y)$, pour obtenir un nuage aligné.
- **Coefficient de détermination** $R^2$ : il mesure la qualité d'un ajustement affine ; plus il est proche de 1, meilleur est l'alignement.

</div>

## 1. Reconnaître la forme du nuage

| Forme du nuage | Modèle possible | Exemple |
|---|---|---|
| points alignés | affine $y = ax + b$ | coût d'une course de taxi |
| croissance ou décroissance de plus en plus rapide, à pourcentage constant | exponentiel $y = kq^x$ | dépréciation d'un véhicule, croissance d'une population |
| parabole | polynôme de degré 2 | trajectoire, bénéfice |
| croissance de plus en plus lente | logarithmique | niveau sonore selon l'intensité |

On vérifie aussi avec les **données** : si les rapports $\dfrac{y_{i+1}}{y_i}$ sont à peu près constants (pour un pas constant de $x$), le modèle exponentiel est adapté ; si ce sont les différences $y_{i+1} - y_i$ qui sont constantes, c'est le modèle affine.

## 2. Ajuster avec un outil numérique

La calculatrice (menu régression) et le tableur (courbe de tendance) proposent plusieurs modèles : linéaire, exponentiel, puissance, polynomial, logarithmique. Ils affichent l'équation et souvent $R^2$.

Méthode :

1. tracer le nuage ;
2. choisir un ou deux modèles plausibles d'après la forme et la situation ;
3. comparer les ajustements (graphiquement et avec $R^2$) ;
4. retenir le modèle le plus **pertinent** et l'utiliser pour interpoler ou extrapoler.

## 3. Le changement de variable

Pour un modèle $y = k \times q^x$, on pose $z = \log(y)$ (logarithme décimal). Les propriétés du logarithme donnent :

$$z = \log(k) + x \log(q)$$

C'est une relation **affine** entre $x$ et $z$. On fait donc un ajustement affine de $z$ en fonction de $x$ : $z = ax + b$, puis on revient à $y$ : $q = 10^a$ et $k = 10^b$.

D'autres changements de variable sont possibles, toujours **indiqués** dans l'énoncé : $z = \dfrac{1}{x}$ (pour une relation du type $y = \dfrac{a}{x} + b$), $z = x^2$, etc. Le $R^2$ entre les **nouvelles** variables indique si le modèle est pertinent.

## Exemple guidé

La cote d'un utilitaire (en €) selon son âge $x$ (en années) : 0 : 20 000 ; 1 : 17 000 ; 2 : 14 450 ; 3 : 12 283 ; 4 : 10 440 ; 5 : 8 874.

1. **Forme** : décroissance qui ralentit. Rapports : $\dfrac{17\,000}{20\,000} = 0{,}85$ ; $\dfrac{14\,450}{17\,000} = 0{,}85$… constants : modèle **exponentiel**.
2. **Changement de variable** $z = \log(y)$ : $z$ vaut environ 4,301 ; 4,230 ; 4,160 ; 4,089 ; 4,019 ; 3,948.
3. **Ajustement affine** de $z$ en $x$ : $z \approx -0{,}0706x + 4{,}301$, avec $R^2 \approx 1$.
4. **Retour à** $y$ : $q = 10^{-0{,}0706} \approx 0{,}85$ et $k = 10^{4{,}301} \approx 20\,000$, d'où $y \approx 20\,000 \times 0{,}85^x$.
5. **Interprétation** : le véhicule perd 15 % de sa valeur chaque année.
6. **Extrapolation à 8 ans** : $20\,000 \times 0{,}85^8 \approx 5\,450$ €.

## Les pièges

- Choisir un modèle uniquement d'après $R^2$, sans regarder la forme du nuage.
- Oublier de **revenir** aux variables initiales après un changement de variable.
- Confondre différences constantes (affine) et rapports constants (exponentiel).
- Extrapoler très loin sans esprit critique.
- Arrondir trop tôt les coefficients, ce qui fausse les puissances.
