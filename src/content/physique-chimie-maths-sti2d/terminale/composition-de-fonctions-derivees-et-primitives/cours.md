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

Une composée se reconnaît à une question simple : **quel calcul fais-tu en premier** quand tu évalues la fonction pour une valeur de $x$ ? Ce premier calcul, c'est la fonction intérieure $u$ ; ce que tu fais ensuite sur le résultat, c'est la fonction extérieure $v$.

- $\sqrt{3x + 1}$ : pour $x = 5$, tu calcules d'abord $3 \times 5 + 1 = 16$, puis $\sqrt{16} = 4$. Donc $u(x) = 3x + 1$ et $v(X) = \sqrt{X}$.
- $e^{-x^2}$ : d'abord $-x^2$, puis l'exponentielle. $u(x) = -x^2$, $v(X) = e^X$.
- $\cos(\omega t + \varphi)$ : d'abord $\omega t + \varphi$ (la **phase**), puis le cosinus. $u(t) = \omega t + \varphi$, $v(X) = \cos X$.
- $(2x + 1)^5$ : d'abord $2x + 1$, puis la puissance 5.

L'ordre compte : avec $u(x) = x + 1$ et $v(X) = X^2$, on a $v \circ u(x) = (x + 1)^2$ mais $u \circ v(x) = x^2 + 1$, deux fonctions différentes. En général $v \circ u \neq u \circ v$.

Attention aussi au **domaine** : $\ln(1 - x)$ n'existe que si $1 - x > 0$, c'est-à-dire $x < 1$. La fonction intérieure doit toujours donner une valeur où la fonction extérieure est définie.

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

## Deuxième exemple guidé, commenté

**a) Dérive $f(x) = \sqrt{1 + x^2}$.**

La racine carrée n'est pas dans le tableau des cas usuels : on applique directement la formule générale. Ici $u(x) = 1 + x^2$, donc $u'(x) = 2x$, et $v(X) = \sqrt{X}$, donc $v'(X) = \dfrac{1}{2\sqrt{X}}$.

$$
f'(x) = u'(x) \times v'\big(u(x)\big) = 2x \times \frac{1}{2\sqrt{1 + x^2}} = \frac{x}{\sqrt{1 + x^2}}
$$

*Commentaire* : le réflexe est d'écrire d'abord « $u = \dots$, $u' = \dots$ » sur la copie. C'est ce qui évite d'oublier le facteur $2x$, l'erreur la plus fréquente du chapitre.

**b) Trouve une primitive de $g(x) = 3x\,e^{-x^2}$.**

On cherche une forme $u'e^u$. L'exponentielle contient $u(x) = -x^2$, dont la dérivée est $u'(x) = -2x$. Le facteur devant n'est pas $-2x$ mais $3x$ : on compense la constante.

$$
3x\,e^{-x^2} = -\frac{3}{2} \times (-2x)\,e^{-x^2} = -\frac{3}{2}\,u'\,e^u \qquad \text{donc} \qquad G(x) = -\frac{3}{2}\,e^{-x^2}
$$

*Vérification* : $G'(x) = -\dfrac{3}{2} \times (-2x)\,e^{-x^2} = 3x\,e^{-x^2}$. On retrouve bien $g$.

*Commentaire* : on peut toujours ajuster une **constante** multiplicative, jamais une **variable**. Une primitive de $e^{-x^2}$ seule (sans le $x$ devant) ne s'obtient pas par cette méthode, et elle n'est d'ailleurs pas au programme.

**c) Application physique.** Une tension vaut $u(t) = 10\cos(100\pi t)$. L'intensité dans un condensateur de capacité $C$ est $i = C\,\dfrac{du}{dt}$. Avec la formule de $\cos u$ : $\dfrac{du}{dt} = -10 \times 100\pi \sin(100\pi t) = -1\,000\pi \sin(100\pi t)$. Le facteur $100\pi$, qui vient de la fonction intérieure, explique pourquoi l'intensité augmente avec la fréquence.

## Les pièges

- Oublier le facteur $u'$.
- Confondre $v \circ u$ et $u \circ v$.
- Écrire une primitive de $\dfrac{1}{x^2 + 1}$ en $\ln(x^2 + 1)$ : il manque $u' = 2x$ au numérateur.
