---
titre: "Comment modéliser une évolution continue à taux constant ?"
court: "Fonctions exponentielles"
description: "Mathématiques terminale voie technologique, analyse : fonctions x ↦ aˣ (a > 0) prolongeant les suites géométriques, définition pour les exposants négatifs, sens de variation selon a, allure de la courbe, fonctions x ↦ k aˣ, propriétés algébriques, exposant 1/n et taux d'évolution moyen équivalent, moyenne géométrique. Exercices corrigés. Mathématiques terminale technologique."
ordre: 2
publie: 2026-11-28T18:02:00
video:
  youtube: ""
piege: "**Le taux moyen n'est pas la moyenne des taux.** Si un prix augmente de 10 % puis de 30 %, le coefficient global est 1,1 × 1,3 = 1,43. Le taux moyen annuel est (1,43)^(1/2) − 1 ≈ 19,6 %, et non 20 %. On prend la racine n-ième du coefficient global, jamais la moyenne des pourcentages."
pdf:
  cours: /pdf/maths-techno/terminale/fonctions-exponentielles-cours.pdf
  fiche: /pdf/maths-techno/terminale/fonctions-exponentielles-fiche.pdf
  exercices: /pdf/maths-techno/terminale/fonctions-exponentielles-exercices.pdf
suivant: logarithme-decimal
---

## Ce que tu vas comprendre

Une suite géométrique décrit une évolution par étapes entières : chaque année, chaque mois. Mais une population, un placement ou une désintégration radioactive évoluent **en continu**. Comment parler de la population dans 2,5 ans ? Les **fonctions exponentielles** $x \mapsto a^x$ prolongent les suites géométriques à toutes les valeurs de $x$. Elles permettent aussi de calculer un **taux moyen** équivalent à plusieurs évolutions.

## L'idée : relier les points

Une suite géométrique est un nuage de points isolés $(0 ; 1)$, $(1 ; a)$, $(2 ; a^2)$… La fonction exponentielle de base $a$ est la **courbe lisse** qui passe par tous ces points. Entre deux points, on remplit les trous avec des puissances non entières : $a^{0,5}$, $a^{2,5}$…

## Les mots du sujet

<div class="encadre">

- **Fonction exponentielle de base $a$** ($a > 0$) : fonction $x \mapsto a^x$ définie pour tout réel $x$.
- **Exposant négatif** : $a^{-x} = \dfrac{1}{a^x}$.
- **Exposant $\dfrac{1}{n}$** : $a^{\frac{1}{n}}$ est le nombre positif dont la puissance $n$ vaut $a$ (racine $n$-ième).
- **Taux moyen** : taux constant qui, appliqué $n$ fois, donne le même résultat que $n$ évolutions successives.

</div>

## 1. Du discret au continu

Pour une suite géométrique $u(n) = a^n$, on sait calculer $a^0 = 1$, $a^1 = a$, $a^2$… La fonction $x \mapsto a^x$ prend les mêmes valeurs pour les entiers, et elle est définie aussi entre eux, par exemple $a^{0{,}5} = \sqrt{a}$ (la moyenne géométrique de $a^0$ et $a^1$). Pour les $x$ négatifs, on pose $a^{-x} = \dfrac{1}{a^x}$ : $2^{-3} = \dfrac{1}{8}$.

La calculatrice donne toutes ces valeurs : $1{,}05^{2{,}5} \approx 1{,}130$.

## 2. Sens de variation et allure

| Valeur de $a$ | Sens de variation de $x \mapsto a^x$ | Allure |
|---|---|---|
| $a > 1$ | croissante | monte de plus en plus vite, proche de 0 à gauche |
| $a = 1$ | constante (égale à 1) | droite horizontale |
| $0 < a < 1$ | décroissante | descend et se rapproche de 0 à droite |

Toutes les courbes passent par le point $(0 ; 1)$ et restent **au-dessus** de l'axe des abscisses : $a^x > 0$.

**Fonctions $x \mapsto k\,a^x$** : si $k > 0$, même sens de variation que $a^x$ ; si $k < 0$, sens contraire. La courbe passe par $(0 ; k)$.

C'est le même résultat que pour les suites géométriques : raison supérieure à 1, croissance ; entre 0 et 1, décroissance.

## 3. Propriétés algébriques

Elles prolongent celles des puissances entières :

$$
a^{x+y} = a^x \times a^y \qquad a^{x-y} = \frac{a^x}{a^y} \qquad a^{nx} = (a^x)^n
$$

Exemple : $5^{1{,}5} \times 5^{0{,}5} = 5^2 = 25$.

## 4. Le taux moyen

Si une grandeur subit $n$ évolutions de coefficient global $CM$, le **coefficient moyen** $c$ vérifie $c^n = CM$, donc :

$$
c = CM^{\frac{1}{n}} \qquad t_{moyen} = CM^{\frac{1}{n}} - 1
$$

**Exemple** : une population passe de 20 000 à 26 000 habitants en 8 ans. $CM = \dfrac{26\,000}{20\,000} = 1{,}3$ ; $c = 1{,}3^{\frac{1}{8}} \approx 1{,}0333$ : le taux moyen est d'environ **+3,33 % par an**.

**Taux mensuel équivalent** : un taux annuel de 6 % correspond à un taux mensuel $t$ tel que $(1 + t)^{12} = 1{,}06$, soit $t = 1{,}06^{\frac{1}{12}} - 1 \approx 0{,}487\,\%$ par mois (et non $6 \div 12 = 0{,}5\,\%$).

## 5. Modéliser avec une exponentielle

Une grandeur qui évolue à **taux relatif constant** $t$ par unité de temps se modélise par $f(x) = f(0) \times (1 + t)^x$ :

- un médicament éliminé de 20 % par heure : $C(x) = C_0 \times 0{,}8^x$ ;
- un capital placé à 2 % par an : $K(x) = K_0 \times 1{,}02^x$, valable pour $x$ non entier si les intérêts sont calculés en continu.

## Exemple guidé

La concentration d'un médicament est $C(t) = 12 \times 0{,}75^t$ (mg/L, $t$ en heures). Que vaut-elle au bout de 2 h 30 ? La fonction est-elle croissante ?

1. **Calcul** : $C(2{,}5) = 12 \times 0{,}75^{2{,}5} \approx 12 \times 0{,}487 \approx 5{,}85$ mg/L.
2. **Variations** : $k = 12 > 0$ et $0 < 0{,}75 < 1$ : la fonction est **décroissante**.
3. **Interprétation** : la concentration baisse de 25 % par heure.

## Deuxième exemple guidé, commenté

Un smartphone acheté 800 € perd 30 % de sa valeur chaque année. Sa valeur au bout de $x$ années est modélisée par $V(x) = 800 \times 0{,}7^x$.

1. **Variations** : $k = 800 > 0$ et $0 < 0{,}7 < 1$, donc $V$ est décroissante. Le téléphone perd de la valeur, de plus en plus lentement en euros.
2. **Au bout d'un an et demi** : $V(1{,}5) = 800 \times 0{,}7^{1{,}5} \approx 469$ €. *Commentaire* : la suite géométrique ne donnait que les valeurs aux années entières ; la fonction exponentielle donne aussi les instants intermédiaires.
3. **Taux mensuel équivalent** : on cherche $t$ tel que $(1 + t)^{12} = 0{,}7$, soit $1 + t = 0{,}7^{\frac{1}{12}} \approx 0{,}9707$. La valeur baisse d'environ **2,9 % par mois**.

*Commentaire* : on ne divise pas 30 % par 12, ce qui donnerait 2,5 % par mois. Les baisses mensuelles se **multiplient** : douze baisses de 2,5 % donnent $0{,}975^{12} \approx 0{,}74$, soit seulement −26 % sur l'année. Pour retrouver −30 %, il faut un taux mensuel un peu plus fort.

## Les pièges

- Faire la moyenne des pourcentages au lieu de prendre la racine $n$-ième.
- Croire que $a^x$ peut être négatif.
- Diviser un taux annuel par 12 pour obtenir un taux mensuel équivalent.
