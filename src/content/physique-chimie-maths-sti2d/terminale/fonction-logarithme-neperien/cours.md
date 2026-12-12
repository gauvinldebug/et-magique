---
titre: "Comment résoudre une équation où l'inconnue est en exposant ?"
court: "Logarithme népérien"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : définition du logarithme népérien comme solution de e^x = a, notation ln, ln 1 = 0 et ln e = 1, sens de variation, propriétés algébriques ln(ab), ln(a/b), ln(aⁿ), ln(√a), ln(aˣ), lien avec le logarithme décimal, courbe, limites en 0 et +∞, dérivée 1/x, équations et inéquations e^(ax) = b et ln x = b, étude de fonctions, demi-vie, pH et niveau sonore. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 16
publie: 2026-11-28T18:16:00
video:
  youtube: ""
piege: "**ln(a + b) n'est pas égal à ln a + ln b.** Le logarithme transforme les produits en sommes : ln(ab) = ln a + ln b. Et ln n'est défini que pour des nombres strictement positifs : ln(0) et ln(−2) n'existent pas."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/fonction-logarithme-neperien-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/fonction-logarithme-neperien-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/fonction-logarithme-neperien-exercices.pdf
suivant: equations-differentielles
---

## Ce que tu vas comprendre

Au bout de combien de temps un condensateur atteint-il 90 % de sa charge ? Après combien d'années une source radioactive est-elle divisée par mille ? Pour répondre, il faut **retrouver un exposant**. C'est le rôle du **logarithme népérien**, la fonction réciproque de l'exponentielle. Ce chapitre le définit, donne ses **propriétés**, sa **courbe**, sa **dérivée**, et l'utilise pour résoudre des équations.

## L'idée : la touche retour

L'exponentielle est une machine : on lui donne $x$, elle rend $e^x$. Le logarithme est la touche « retour » : on lui donne le résultat, il retrouve $x$. Comme le logarithme décimal du tronc commun, mais avec la base $e$ au lieu de 10.

## Les mots du sujet

<div class="encadre">

- **Logarithme népérien** de $a > 0$ : unique réel $x$ tel que $e^x = a$, noté $\ln a$.
- $e^{\ln a} = a$ pour $a > 0$ et $\ln(e^x) = x$ pour tout réel $x$.
- **Logarithme décimal** : $\log a = \dfrac{\ln a}{\ln 10}$.

</div>

## 1. Définition et premières valeurs

$$
\ln 1 = 0 \quad (e^0 = 1) \qquad \ln e = 1 \qquad \ln a < 0 \text{ si } 0 < a < 1 \qquad \ln a > 0 \text{ si } a > 1
$$

La fonction $\ln$ est définie sur $]0 ; +\infty[$ et **strictement croissante** (car l'exponentielle l'est) : $a < b \iff \ln a < \ln b$.

## 2. Propriétés algébriques

Pour $a > 0$, $b > 0$, $n$ entier et $x$ réel :

$$
\ln(ab) = \ln a + \ln b \qquad \ln\left(\frac{a}{b}\right) = \ln a - \ln b \qquad \ln\left(\frac{1}{b}\right) = -\ln b
$$

$$
\ln(a^n) = n \ln a \qquad \ln(\sqrt{a}) = \frac{1}{2}\ln a \qquad \ln(a^x) = x \ln a
$$

La dernière permet de « faire descendre » un exposant.

## Pourquoi ces propriétés sont vraies

Elles viennent toutes de celles de l'exponentielle. Prenons $\ln(ab)$. Par définition, c'est le nombre dont l'exponentielle vaut $ab$. Or :

$$
e^{\ln a + \ln b} = e^{\ln a} \times e^{\ln b} = a \times b
$$

Le nombre $\ln a + \ln b$ a donc pour exponentielle $ab$ : c'est $\ln(ab)$. Le logarithme **transforme les produits en sommes**, exactement comme l'exponentielle transforme les sommes en produits. On en déduit les autres : $\ln(a^n) = \ln(a \times a \times \dots \times a) = n\ln a$, et $\ln\left(\dfrac{a}{b}\right) + \ln b = \ln a$.

C'est cette propriété qui rend le logarithme si utile en physique : une grandeur qui **double** voit son logarithme **augmenter** d'une quantité fixe ($\ln 2 \approx 0{,}69$), quelle que soit sa valeur de départ. Les échelles en décibels et le pH reposent sur cette idée.

## 3. Courbe, limites, dérivée

$$
\lim_{x \to 0^+} \ln x = -\infty \qquad \lim_{x \to +\infty} \ln x = +\infty \qquad (\ln x)' = \frac{1}{x}
$$

L'axe des ordonnées est **asymptote verticale**. La courbe est la symétrique de celle de l'exponentielle par rapport à la droite $y = x$. Elle croît de plus en plus lentement : $\ln(1\,000\,000) \approx 13{,}8$ seulement.

**Justification de la dérivée** : en dérivant $e^{\ln x} = x$, on obtient $(\ln x)' \times e^{\ln x} = 1$, soit $(\ln x)' \times x = 1$.

## 4. Résoudre des équations et inéquations

- $e^{ax} = b$ avec $b > 0$ : $ax = \ln b$, donc $x = \dfrac{\ln b}{a}$.
- $e^{ax} > b$ : même chose avec une inégalité ; si $a < 0$, on **change le sens** en divisant.
- $\ln x = b$ : $x = e^b$.
- $\ln x > b$ (avec $x > 0$) : $x > e^b$.

## 5. Applications en physique-chimie

- **Demi-vie** : $N(0)e^{-\lambda t_{1/2}} = \dfrac{N(0)}{2}$ donne $t_{1/2} = \dfrac{\ln 2}{\lambda}$.
- **pH** : $\text{pH} = -\log[\text{H}_3\text{O}^+]$ et **niveau sonore** $L = 10\log\dfrac{I}{I_0}$ utilisent le logarithme décimal, qui se calcule avec $\ln$ : $\log a = \dfrac{\ln a}{\ln 10}$.
- **Durée de charge** d'un condensateur : $1 - e^{-t/\tau} = 0{,}9$ donne $t = \tau \ln 10 \approx 2{,}3\tau$.

## Exemple guidé

Résous $3e^{0{,}2x} - 1 = 11$, puis étudie $f(x) = x - \ln x$ sur $]0 ; +\infty[$.

1. **Équation** : $e^{0{,}2x} = 4$, donc $0{,}2x = \ln 4$ et $x = 5\ln 4 \approx 6{,}93$.
2. **Dérivée de $f$** : $f'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$.
3. **Variations** : négative sur $]0 ; 1[$, positive après : minimum $f(1) = 1$.

## Deuxième exemple guidé, commenté

**a) Décharge d'un condensateur.** La tension vaut $u(t) = 12\,e^{-t/\tau}$ avec $\tau = 2$ ms. Au bout de combien de temps descend-elle à 3 V ?

On isole l'exponentielle : $e^{-t/\tau} = \dfrac{3}{12} = 0{,}25$. On applique $\ln$ aux deux membres, ce qui est permis car les deux sont positifs : $-\dfrac{t}{\tau} = \ln 0{,}25 = -\ln 4$. Donc $t = \tau \ln 4 \approx 2 \times 1{,}386 \approx 2{,}77$ ms.

*Commentaire* : la méthode est toujours la même. On isole d'abord l'exponentielle seule d'un côté, **ensuite** seulement on prend le logarithme. Prendre le logarithme de $12\,e^{-t/\tau} - 3$ ne mène nulle part, car $\ln$ ne se distribue pas sur une différence.

**b) Deux haut-parleurs.** Un haut-parleur produit un niveau de 70 dB. On en ajoute un second identique : l'intensité sonore double. Le nouveau niveau vaut :

$$
L' = 10\log\frac{2I}{I_0} = 10\log 2 + 10\log\frac{I}{I_0} \approx 3 + 70 = 73 \text{ dB}
$$

*Commentaire* : doubler l'intensité n'ajoute que 3 dB, et non 70. C'est la propriété $\log(ab) = \log a + \log b$ qui le montre en une ligne.

**c) Inéquation.** Pour quelles durées a-t-on $e^{-0{,}5t} < 0{,}01$ ? On applique $\ln$, qui est croissante et conserve donc le sens : $-0{,}5t < \ln 0{,}01$. On divise par $-0{,}5$, négatif, ce qui **change le sens** : $t > -2\ln 0{,}01 = 2\ln 100 \approx 9{,}2$.

## Les pièges

- Écrire $\ln(a + b) = \ln a + \ln b$.
- Oublier que $\ln$ n'existe que pour $x > 0$.
- Oublier de changer le sens d'une inégalité en divisant par un nombre négatif.
