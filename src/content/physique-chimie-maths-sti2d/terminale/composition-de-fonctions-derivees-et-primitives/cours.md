---
titre: "Comment dériver et intégrer une fonction dans une fonction ?"
court: "Composition de fonctions"
description: "Physique-chimie et mathématiques terminale STI2D, mathématiques : composée de deux fonctions v ∘ u, identifier une composée, dérivée (v ∘ u)' = u' × v' ∘ u, dérivées de uⁿ, cos u, sin u, e^u, ln u, démonstration de la dérivée du quotient, primitives de f(ax + b), de u'uⁿ, de u'/u, de u'e^u, de u'cos u et u'sin u. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 18
publie: 2026-11-28T18:18:00
video:
  youtube: ""
piege: "**En dérivant une composée, on n'oublie jamais de multiplier par la dérivée de l'intérieur.** La dérivée de sin(x²) est 2x cos(x²), pas cos(x²). Et pour une primitive, il faut repérer u' dans l'expression : 2x e^(x²) a pour primitive e^(x²) parce que 2x est la dérivée de x²."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/composition-de-fonctions-derivees-et-primitives-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/composition-de-fonctions-derivees-et-primitives-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/composition-de-fonctions-derivees-et-primitives-exercices.pdf
suivant: nombres-complexes-forme-exponentielle-et-trigonometrie
---

## Ce que tu vas comprendre

En physique, les fonctions sont souvent emboîtées : $\cos(\omega t + \varphi)$, $e^{-t/\tau}$, $\sqrt{1 + x^2}$, $\ln(1 + t)$. Pour les dériver et en trouver des primitives, on a besoin d'une règle générale : la **dérivée d'une composée**. Ce chapitre définit la **composition**, donne la formule de dérivation, ses cas usuels, et la règle inverse pour les **primitives**.

## L'idée : les engrenages

Deux engrenages emboîtés : le premier tourne, il entraîne le second. Si le premier tourne 3 fois plus vite que la manivelle, et le second 2 fois plus vite que le premier, le second tourne $3 \times 2 = 6$ fois plus vite que la manivelle. Les vitesses de variation se **multiplient** : c'est la dérivée d'une composée.

## Les mots du sujet

<div class="encadre">

- **Composée** de $u$ suivie de $v$ : fonction $v \circ u$ définie par $(v \circ u)(x) = v\big(u(x)\big)$. On applique d'abord $u$, puis $v$.
- **Fonction intérieure** $u$ et **fonction extérieure** $v$.

</div>

## 1. Identifier une composée

- $\sqrt{3x + 1}$ : $u(x) = 3x + 1$, puis $v(X) = \sqrt{X}$.
- $e^{-x^2}$ : $u(x) = -x^2$, puis $v(X) = e^X$.
- $\cos(\omega t + \varphi)$ : $u(t) = \omega t + \varphi$, puis $v(X) = \cos X$.

Attention : en général $v \circ u \neq u \circ v$.

## 2. La dérivée d'une composée

$$
(v \circ u)' = u' \times (v' \circ u) \qquad \text{c'est-à-dire} \qquad \big[v(u(x))\big]' = u'(x) \times v'\big(u(x)\big)
$$

Elle s'explique par le taux de variation : $\dfrac{\Delta(v \circ u)}{\Delta x} = \dfrac{\Delta v}{\Delta u} \times \dfrac{\Delta u}{\Delta x}$, comme les engrenages.

**Cas usuels** :

| Fonction | Dérivée |
|---|---|
| $u^n$ ($n$ entier relatif) | $n\,u'\,u^{n-1}$ |
| $\cos u$ | $-u' \sin u$ |
| $\sin u$ | $u' \cos u$ |
| $e^u$ | $u'\,e^u$ |
| $\ln u$ ($u > 0$) | $\dfrac{u'}{u}$ |

Exemples : $\left[(2x + 1)^5\right]' = 10(2x + 1)^4$ ; $\left[e^{-x^2}\right]' = -2x\,e^{-x^2}$ ; $\left[\ln(1 + x^2)\right]' = \dfrac{2x}{1 + x^2}$.

**Démonstration de la dérivée du quotient** : $\dfrac{u}{v} = u \times v^{-1}$. Avec le produit et $(v^{-1})' = -v'v^{-2}$ : $\left(\dfrac{u}{v}\right)' = \dfrac{u'}{v} - \dfrac{uv'}{v^2} = \dfrac{u'v - uv'}{v^2}$.

## 3. Les primitives

On lit le tableau à l'envers :

- une primitive de $f(ax + b)$ est $\dfrac{1}{a}F(ax + b)$, où $F$ est une primitive de $f$ ;
- une primitive de $u'\,u^n$ ($n \neq -1$) est $\dfrac{u^{n+1}}{n + 1}$ ;
- une primitive de $\dfrac{u'}{u}$ (avec $u > 0$) est $\ln u$ ;
- une primitive de $u'\,e^u$ est $e^u$ ;
- une primitive de $u' \cos u$ est $\sin u$ ; de $u' \sin u$ est $-\cos u$.

**Méthode** : repérer $u$, vérifier que $u'$ est présent (à une constante multiplicative près, que l'on compense), puis conclure.

Exemple : une primitive de $\dfrac{x}{1 + x^2}$. Avec $u = 1 + x^2$, $u' = 2x$ : $\dfrac{x}{1 + x^2} = \dfrac{1}{2} \times \dfrac{u'}{u}$, donc $F(x) = \dfrac{1}{2}\ln(1 + x^2)$.

## Exemple guidé

Dérive $f(t) = 5\sin(100\pi t)$ et trouve une primitive de $g(x) = (3x - 2)^4$.

1. **Dérivée** : $u = 100\pi t$, $u' = 100\pi$ : $f'(t) = 500\pi \cos(100\pi t)$.
2. **Primitive** : $g = f(3x - 2)$ avec $f(X) = X^4$, $F(X) = \dfrac{X^5}{5}$ ; donc $G(x) = \dfrac{1}{3} \times \dfrac{(3x - 2)^5}{5} = \dfrac{(3x - 2)^5}{15}$.
3. **Vérification** : $G'(x) = \dfrac{5 \times 3 (3x - 2)^4}{15} = (3x - 2)^4$.

## Les pièges

- Oublier le facteur $u'$.
- Confondre $v \circ u$ et $u \circ v$.
- Écrire une primitive de $\dfrac{1}{x^2 + 1}$ en $\ln(x^2 + 1)$ : il manque $u' = 2x$ au numérateur.
