---
titre: "Quelle fonction est égale à sa propre dérivée ?"
court: "Fonction exponentielle"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : nombre e et fonction exponentielle, tangente en 0 de pente 1, dérivée de e^x et de e^(kx), propriétés algébriques, courbe représentative, signe et variations, limites en −∞ et +∞, croissances comparées e^x/xⁿ et xⁿe^(−x), étude de fonctions combinant exponentielles et polynômes, valeur approchée de e. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 15
publie: 2026-11-28T18:15:00
video:
  youtube: ""
piege: "**Les règles de l'exponentielle ne transforment pas une somme en somme.** e^(a + b) = e^a × e^b, mais e^a + e^b n'est pas égal à e^(a + b). Et (e^a)ⁿ = e^(na), pas e^(aⁿ)."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/fonction-exponentielle-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/fonction-exponentielle-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/fonction-exponentielle-exercices.pdf
suivant: fonction-logarithme-neperien
---

## Ce que tu vas comprendre

La charge d'un condensateur, le refroidissement d'un objet, la décroissance radioactive, la croissance d'une population de bactéries : toutes ces évolutions suivent une **exponentielle**. En voie technologique, on a vu les fonctions $x \mapsto a^x$. Ce chapitre choisit la base la plus naturelle, le nombre **e**, étudie la fonction $x \mapsto e^x$, sa **dérivée**, ses **limites**, et apprend à étudier des fonctions qui la contiennent.

## L'idée : l'argent qui rapporte en continu

Imagine un compte où les intérêts sont versés à chaque instant et rapportent eux-mêmes des intérêts tout de suite. Plus il y a d'argent, plus il en arrive vite : la vitesse de croissance est égale à la quantité elle-même. La fonction qui décrit ce compte, c'est l'exponentielle.

## Les mots du sujet

<div class="encadre">

- **Nombre e** (nombre d'Euler) : $e \approx 2{,}718$, unique base $a$ telle que la courbe de $x \mapsto a^x$ ait une tangente de pente 1 en 0.
- **Fonction exponentielle** : $x \mapsto e^x$, définie sur $\mathbb{R}$.
- **Croissances comparées** : comparaison de la vitesse à laquelle deux fonctions tendent vers l'infini.

</div>

## 1. Définition et dérivée

Parmi toutes les fonctions $x \mapsto a^x$, une seule a une tangente de pente exactement 1 en 0 : c'est celle de base $e$. On peut approcher $e$ en cherchant, par balayage, la valeur de $a$ pour laquelle le taux $\dfrac{a^h - 1}{h}$ (avec $h$ petit) vaut 1.

Grâce à $e^{x_0 + \Delta x} - e^{x_0} = e^{x_0}\left(e^{\Delta x} - 1\right)$, le taux de variation en $x_0$ vaut $e^{x_0} \times \dfrac{e^{\Delta x} - 1}{\Delta x}$, qui tend vers $e^{x_0} \times 1$. Donc :

$$
(e^x)' = e^x \qquad (e^{kx})' = k\,e^{kx}
$$

La seconde formule vient de la dérivée de $f(ax + b)$.

## 2. Propriétés algébriques

Pour tous réels $a$, $b$ et tout entier $n$ :

$$
e^0 = 1 \qquad e^{a + b} = e^a \times e^b \qquad e^{-a} = \frac{1}{e^a} \qquad e^{a - b} = \frac{e^a}{e^b} \qquad (e^a)^n = e^{na}
$$

On les utilise pour simplifier : $\dfrac{e^{3x} \times e^{-x}}{e^{x}} = e^{3x - x - x} = e^x$.

## 3. Courbe, signe et variations

- $e^x > 0$ pour tout $x$ : la courbe est toujours au-dessus de l'axe des abscisses.
- Sa dérivée $e^x$ est positive : la fonction est **strictement croissante** sur $\mathbb{R}$.
- La courbe passe par $(0 ; 1)$ avec une tangente $y = x + 1$, et par $(1 ; e)$.

## 4. Limites

$$
\lim_{x \to -\infty} e^x = 0 \qquad \lim_{x \to +\infty} e^x = +\infty
$$

En $-\infty$, l'axe des abscisses est **asymptote horizontale**.

**Croissances comparées** : l'exponentielle l'emporte sur toute puissance. Pour tout entier $n \geq 1$ :

$$
\lim_{x \to +\infty} \frac{e^x}{x^n} = +\infty \qquad \lim_{x \to +\infty} x^n e^{-x} = 0
$$

Ces résultats s'étendent, sans formalisme, à $\dfrac{e^{kx}}{x^n}$ et $x^n e^{-kx}$ pour $k > 0$.

## 5. Étudier une fonction

On dérive avec les règles habituelles (produit, quotient) et on factorise par l'exponentielle, toujours positive, pour étudier le signe.

Exemple : $f(x) = (x - 1)e^x$. $f'(x) = e^x + (x - 1)e^x = x\,e^x$. Comme $e^x > 0$, $f'$ a le signe de $x$ : $f$ décroît sur $]-\infty ; 0]$, croît sur $[0 ; +\infty[$, minimum $f(0) = -1$.

## Exemple guidé

La tension aux bornes d'un condensateur qui se charge est $u(t) = 12\left(1 - e^{-t/\tau}\right)$ avec $\tau = 0{,}5$ s.

1. **Dérivée** : $u'(t) = 12 \times \dfrac{1}{\tau} e^{-t/\tau} = 24\,e^{-2t} > 0$ : la tension croît.
2. **Limite** : $e^{-2t} \to 0$ quand $t \to +\infty$, donc $u(t) \to 12$ V.
3. **À $t = 5\tau = 2{,}5$ s** : $u = 12(1 - e^{-5}) \approx 11{,}92$ V, soit 99 % de la valeur finale.

## Deuxième exemple guidé, commenté

**Étudie $f(x) = x\,e^{-x}$ sur $[0 ; +\infty[$.** Cette forme décrit par exemple une impulsion qui monte puis s'éteint.

1. **Dérivée** : c'est un produit, avec $u = x$ ($u' = 1$) et $v = e^{-x}$ ($v' = -e^{-x}$). Donc $f'(x) = e^{-x} - x\,e^{-x} = (1 - x)\,e^{-x}$.
2. **Signe** : $e^{-x} > 0$, donc $f'(x)$ a le signe de $1 - x$ : positive avant 1, négative après.
3. **Variations** : $f$ croît sur $[0 ; 1]$, décroît sur $[1 ; +\infty[$. Maximum : $f(1) = e^{-1} \approx 0{,}37$.
4. **Limite en $+\infty$** : c'est le cas $x^n e^{-x}$ avec $n = 1$. Par croissances comparées, $f(x) \to 0$.

*Commentaire* : la factorisation par l'exponentielle est le geste clé. Elle transforme une étude difficile en l'étude du signe d'un polynôme, puisque l'exponentielle ne change jamais de signe.

## Reconnaître une exponentielle dans des mesures

Une grandeur suit une loi $y = A\,e^{kt}$ si, sur des intervalles de temps **égaux**, elle est multipliée par un **même facteur**. En effet $\dfrac{A\,e^{k(t + \Delta t)}}{A\,e^{kt}} = e^{k\Delta t}$, qui ne dépend pas de $t$.

Exemple : un objet chaud a un écart de 60 °C avec la pièce, puis 30 °C après 10 minutes, puis 15 °C après 20 minutes. L'écart est divisé par 2 toutes les 10 minutes : c'est une décroissance exponentielle, avec $e^{10k} = 0{,}5$. Le logarithme népérien, vu dans le chapitre suivant, donne $k = -\dfrac{\ln 2}{10} \approx -0{,}069$ par minute.

## Les pièges

- Écrire $e^a + e^b = e^{a+b}$.
- Oublier le facteur $k$ en dérivant $e^{kx}$.
- Croire qu'une exponentielle peut être négative ou nulle.
