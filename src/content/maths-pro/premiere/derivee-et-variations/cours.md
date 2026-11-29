---
titre: "Fonction dérivée et étude des variations"
court: "Dérivée et variations"
description: "Mathématiques première bac pro, groupements A, B et C : sécantes et tangente à une courbe, nombre dérivé lu graphiquement, équation réduite de la tangente, fonction dérivée, dérivées des fonctions constantes, affines et carré, dérivée de ku et de u + v, polynômes de degré au plus 2, lien entre signe de la dérivée et sens de variation, tableau de variations, extremum local et global, fonction inverse. Exercices corrigés. Mathématiques, première bac pro."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Une dérivée nulle ne suffit pas pour affirmer qu'il y a un extremum.** Il faut que la dérivée **change de signe** à cet endroit. Pour $f(x) = x^3$, la dérivée $3x^2$ s'annule en 0, mais reste positive de chaque côté : la fonction est croissante partout, il n'y a ni maximum ni minimum en 0."
pdf:
  cours: /pdf/maths-pro/premiere/derivee-et-variations-cours.pdf
  fiche: /pdf/maths-pro/premiere/derivee-et-variations-fiche.pdf
  exercices: /pdf/maths-pro/premiere/derivee-et-variations-exercices.pdf
suivant: couts-et-interets
---

## Ce que tu vas comprendre

Le compteur de vitesse d'une voiture donne la vitesse **à un instant** : c'est l'idée de la **dérivée**. Elle mesure la façon dont une grandeur **change** à un instant précis. Ce chapitre t'apprend à lire un **nombre dérivé** comme la pente d'une **tangente**, à calculer des **fonctions dérivées** avec quelques règles, et surtout à utiliser le **signe** de la dérivée pour trouver les **variations** et les **extremums** d'une fonction.

## L'idée : la pente de la route sous tes pieds

Sur une route de montagne, la pente change à chaque virage. La dérivée en un point, c'est la pente **exacte** de la route **à cet endroit**. Si elle est positive, tu montes ; négative, tu descends ; nulle, tu es sur un replat, peut-être au sommet.

## Les mots du sujet

<div class="encadre">

- **Sécante** : droite qui coupe la courbe en deux points.
- **Tangente** en un point $A$ : droite qui « touche » la courbe en $A$ en suivant sa direction ; c'est la position limite des sécantes passant par $A$ quand le second point se rapproche de $A$.
- **Nombre dérivé** de $f$ en $a$, noté $f'(a)$ : coefficient directeur de la tangente à la courbe au point d'abscisse $a$.
- **Fonction dérivée** $f'$ : fonction qui à chaque $x$ associe le nombre dérivé $f'(x)$.
- **Extremum local** : maximum ou minimum de $f$ dans un voisinage d'un point ; **extremum global** : sur tout l'intervalle étudié.

</div>

## 1. Nombre dérivé et tangente

**Lecture graphique** : on trace la tangente au point $A(a ; f(a))$ et on lit son coefficient directeur (on avance de 1 horizontalement, on lit de combien elle monte ou descend). Ce nombre est $f'(a)$.

**Équation réduite de la tangente** au point d'abscisse $a$ :

$$y = f'(a)(x - a) + f(a)$$

Exemple : si $f(2) = 5$ et $f'(2) = 3$, la tangente a pour équation $y = 3(x - 2) + 5$, soit $y = 3x - 1$.

Près du point, la tangente est la **meilleure approximation affine** de la courbe : si on zoome très fort, la courbe ressemble à cette droite.

## 2. Calculer une fonction dérivée

| Fonction $f$ | Dérivée $f'$ |
|---|---|
| $f(x) = k$ (constante) | $f'(x) = 0$ |
| $f(x) = ax + b$ | $f'(x) = a$ |
| $f(x) = x^2$ | $f'(x) = 2x$ |
| $f(x) = \dfrac{1}{x}$ (pour $x \neq 0$) | $f'(x) = -\dfrac{1}{x^2}$ |

**Règles** (admises) :

- $(k \times u)' = k \times u'$ : on garde la constante devant ;
- $(u + v)' = u' + v'$ : la dérivée d'une somme est la somme des dérivées.

Exemple : $f(x) = 3x^2 - 5x + 7$. $f'(x) = 3 \times 2x - 5 + 0 = 6x - 5$.

## 3. Signe de la dérivée et variations

**Théorème** (admis) : sur un intervalle,

- si $f'(x) > 0$, $f$ est **croissante** ;
- si $f'(x) < 0$, $f$ est **décroissante** ;
- si $f'(x) = 0$ pour tout $x$, $f$ est **constante**.

**Méthode pour étudier les variations** :

1. calculer $f'(x)$ ;
2. chercher où $f'(x) = 0$ et étudier le **signe** de $f'(x)$ ;
3. dresser le **tableau de variations** (une ligne pour le signe de $f'$, une ligne de flèches pour $f$) ;
4. calculer les valeurs de $f$ aux bornes et aux points où $f'$ s'annule.

Pour une fonction polynôme de degré 2, $f'(x) = 2ax + b$ est affine : elle s'annule en $x = -\dfrac{b}{2a}$, qui est l'abscisse du **sommet** de la parabole.

## 4. Extremums

Si $f'$ s'annule **en changeant de signe** en $x_0$ :

- de $+$ à $-$ : $f(x_0)$ est un **maximum** local ;
- de $-$ à $+$ : $f(x_0)$ est un **minimum** local.

Un extremum **global** sur un intervalle se trouve soit en un tel point, soit à une **borne** de l'intervalle : on compare toutes ces valeurs.

## 5. La fonction inverse

$f(x) = \dfrac{1}{x}$ est définie pour $x \neq 0$.

- $f'(x) = -\dfrac{1}{x^2} < 0$ : $f$ est **décroissante** sur $]-\infty ; 0[$ et sur $]0 ; +\infty[$ ;
- sa courbe est une **hyperbole** en deux morceaux, qui se rapproche des axes sans les toucher ;
- elle modélise les situations où une grandeur est **inversement proportionnelle** à une autre : le temps de trajet en fonction de la vitesse, le coût par pièce d'une dépense fixe partagée entre $x$ pièces.

## Exemple guidé

Le bénéfice mensuel (en €) d'une entreprise qui vend $x$ articles est $B(x) = -2x^2 + 120x - 1\,000$, pour $x \in [0 ; 60]$.

1. **Dérivée** : $B'(x) = -4x + 120$.
2. **Annulation** : $-4x + 120 = 0$ pour $x = 30$.
3. **Signe** : $B'(x) > 0$ pour $x < 30$ et $B'(x) < 0$ pour $x > 30$.
4. **Tableau de variations** : $B$ croissante sur $[0 ; 30]$, décroissante sur $[30 ; 60]$.
5. **Valeurs** : $B(0) = -1\,000$ ; $B(30) = -1\,800 + 3\,600 - 1\,000 = 800$ ; $B(60) = -7\,200 + 7\,200 - 1\,000 = -1\,000$.
6. **Conclusion** : le bénéfice est maximal, 800 €, pour 30 articles vendus.
7. **Tangente en** $x = 10$ : $B(10) = 0$ et $B'(10) = 80$, donc $y = 80(x - 10)$, soit $y = 80x - 800$ : autour de 10 articles, chaque article supplémentaire rapporte environ 80 €.

## Les pièges

- Oublier que la dérivée d'une **constante** est 0.
- Écrire $(x^2)' = x$ au lieu de $2x$.
- Conclure à un extremum dès que $f'(x) = 0$, sans vérifier le **changement de signe**.
- Oublier de comparer avec les **bornes** pour l'extremum global.
- Croire que la fonction inverse est décroissante sur $\mathbb{R}$ tout entier : elle n'est pas définie en 0.
