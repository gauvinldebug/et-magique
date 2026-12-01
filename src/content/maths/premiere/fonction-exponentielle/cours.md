---
titre: La fonction exponentielle
court: Fonction exponentielle
description: La fonction exponentielle expliquée avec une pâte à pain qui lève, la définition f' = f, les règles de calcul, le nombre e, les variations et les fonctions exp(kx), avec des exercices corrigés pas à pas. Première spécialité maths.
ordre: 4
publie: 2026-11-22T20:40:00
video:
  youtube: ""
piege: "**L'exponentielle ne transforme pas une somme en somme.** $\\mathrm{e}^{a + b} = \\mathrm{e}^{a} \\times \\mathrm{e}^{b}$ : la somme devient un **produit**. Et $\\mathrm{e}^{\\corange{x}}$ est **toujours strictement positive**, donc $\\mathrm{e}^{\\corange{x}} = 0$ ou $\\mathrm{e}^{\\corange{x}} = -2$ n'ont aucune solution."
pdf:
  cours: /pdf/maths/premiere/fonction-exponentielle-cours.pdf
  fiche: /pdf/maths/premiere/fonction-exponentielle-fiche.pdf
  exercices: /pdf/maths/premiere/fonction-exponentielle-exercices.pdf
suivant: trigonometrie
---

## Le problème

Une pâte à pain lève : plus elle est grosse, plus elle gonfle vite. Une population de bactéries grandit : plus il y a de bactéries, plus il en naît. Dans ces situations, la **vitesse de croissance est proportionnelle à la quantité**. Quelle fonction décrit ce phénomène ?

## L'idée : la pâte qui lève

Imagine une pâte magique dont la vitesse de gonflement est **exactement égale** à sa taille. Quand elle fait 1 litre, elle gonfle d'1 litre par heure ; quand elle fait 3 litres, de 3 litres par heure.

En langage mathématique : une fonction égale à sa propre dérivée, <mark>$\cbleu{f}' = \cbleu{f}$</mark>. Avec, au départ, une taille de 1 : $\cbleu{f}(0) = 1$. Cette fonction, c'est l'<span class="o">exponentielle</span>.

## La définition

<div class="encadre">

Il existe une **unique** fonction $\cbleu{f}$ dérivable sur $\mathbb{R}$ telle que $\cbleu{f}' = \cbleu{f}$ et $\cbleu{f}(0) = 1$. C'est la fonction **exponentielle**, notée $\exp$.

On note $\mathrm{e} = \exp(1) \approx 2{,}718$, et $\exp(\corange{x}) = \mathrm{e}^{\corange{x}}$.

</div>

<div class="labo" data-labo="exponentielle"></div>

## Les règles de calcul

<div class="encadre">

Pour tous réels $a$ et $b$ et tout entier $n$ :

$$
\begin{aligned}
\mathrm{e}^{a + b} &= \mathrm{e}^{a} \times \mathrm{e}^{b} && \text{la somme devient un produit} \\
\mathrm{e}^{-a} &= \frac{1}{\mathrm{e}^{a}} \\
\mathrm{e}^{a - b} &= \frac{\mathrm{e}^{a}}{\mathrm{e}^{b}} \\
(\mathrm{e}^{a})^n &= \mathrm{e}^{na}
\end{aligned}
$$

</div>

Ce sont les mêmes règles que pour les puissances : $\mathrm{e}^{\corange{x}}$ se manipule comme « $\mathrm{e}$ puissance $\corange{x}$ ».

## Signe et variations

<div class="encadre">

- Pour tout réel $\corange{x}$, $\mathrm{e}^{\corange{x}} > 0$.
- $(\mathrm{e}^{\corange{x}})' = \mathrm{e}^{\corange{x}} > 0$, donc l'exponentielle est **strictement croissante** sur $\mathbb{R}$.
- Conséquences : $\mathrm{e}^{a} = \mathrm{e}^{b} \iff a = b$ et $\mathrm{e}^{a} < \mathrm{e}^{b} \iff a < b$.

</div>

La pâte n'a jamais un volume nul ou négatif, et elle ne fait que gonfler. Valeurs à retenir : $\mathrm{e}^0 = 1$, $\mathrm{e}^{\corange{x}} > 1$ si $\corange{x} > 0$, $0 < \mathrm{e}^{\corange{x}} < 1$ si $\corange{x} < 0$.

## La fonction $\mathrm{e}^{k\corange{x}}$

<div class="encadre">

Pour tout réel $k$, la fonction $\corange{x} \mapsto \mathrm{e}^{k\corange{x}}$ est dérivable sur $\mathbb{R}$ et :

$$
(\mathrm{e}^{k\corange{x}})' = k\,\mathrm{e}^{k\corange{x}} \qquad\qquad \big(\mathrm{e}^{a\corange{x} + b}\big)' = a\,\mathrm{e}^{a\corange{x} + b}
$$

</div>

- Si $k > 0$, $\mathrm{e}^{k\corange{x}}$ est croissante : c'est une croissance (la pâte qui lève).
- Si $k < 0$, $\mathrm{e}^{k\corange{x}}$ est décroissante : c'est une décroissance (un médicament éliminé, un corps qui refroidit).

## Lien avec les suites géométriques

Pour tout entier $\corange{n}$, $\mathrm{e}^{\corange{n}a} = (\mathrm{e}^{a})^{\corange{n}}$. La suite $u_{\corange{n}} = \mathrm{e}^{\corange{n}a}$ est donc **géométrique** de raison $\mathrm{e}^{a}$ : l'exponentielle est la version « continue » de la photocopieuse des [suites géométriques](/maths/premiere/suites-numeriques/cours/).

## Résoudre

Exemple : $\mathrm{e}^{2\corange{x} - 1} = \mathrm{e}^{\corange{x} + 3}$. Comme l'exponentielle est strictement croissante, $2\corange{x} - 1 = \corange{x} + 3$, soit <mark>$\corange{x} = 4$</mark>.

Exemple : $\mathrm{e}^{\corange{x}^2} \ge \mathrm{e}^{4}$. On compare les exposants : $\corange{x}^2 \ge 4$, soit $\corange{x} \le -2$ ou $\corange{x} \ge 2$.


## La courbe et sa tangente en 0

La tangente à la courbe de $\exp$ au point d'abscisse $0$ a pour équation $y = \exp'(0)(x - 0) + \exp(0)$, c'est-à-dire
$$y = x + 1.$$

<div class="encadre">

Pour tout réel $x$ : $\mathrm{e}^{x} \geqslant x + 1$. La courbe de l'exponentielle est **au-dessus** de sa tangente en $0$, et ne la touche qu'en ce point.

</div>

**Pourquoi ?** On étudie $g(x) = \mathrm{e}^{x} - x - 1$. Sa dérivée est $g'(x) = \mathrm{e}^{x} - 1$.

- Si $x < 0$, $\mathrm{e}^{x} < 1$ donc $g'(x) < 0$ : $g$ est décroissante.
- Si $x > 0$, $\mathrm{e}^{x} > 1$ donc $g'(x) > 0$ : $g$ est croissante.

$g$ admet donc un minimum en $0$, qui vaut $g(0) = 1 - 0 - 1 = 0$. Ainsi $g(x) \geqslant 0$ pour tout $x$.

**À quoi ça sert ?** Près de $0$, la courbe et la tangente sont presque confondues : $\mathrm{e}^{x} \approx 1 + x$ quand $x$ est petit. Par exemple $\mathrm{e}^{0{,}02} \approx 1{,}02$ (la calculatrice donne $1{,}0202\ldots$).

## Document : Leonhard Euler

<figure class="document">
<a href="/documents/maths/premiere/fonction-exponentielle-1.webp"><img src="/documents/maths/premiere/fonction-exponentielle-1.webp" width="774" height="1000" alt="Portrait peint d&#x27;un homme coiffé d&#x27;un turban de tissu, en robe de chambre rayée bleue" loading="lazy" decoding="async"></a>
<figcaption><strong>Leonhard Euler, par Jakob Emanuel Handmann, 1753.</strong> Kunstmuseum, Bâle. <span class="credit">Jakob Emanuel Handmann, Kunstmuseum Basel. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Leonhard_Euler_-_Jakob_Emanuel_Handmann_(Kunstmuseum_Basel).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : le mathématicien suisse Leonhard Euler (1707-1783) est l'un des plus grands de l'histoire. Il a écrit plus de 800 articles et livres, même après être devenu presque aveugle.

**Ce qu'il faut comprendre** : c'est Euler qui popularise la lettre $e$ pour désigner le nombre $e \approx 2{,}718$, base de la fonction exponentielle. Il montre que ce nombre apparaît naturellement dans les calculs d'intérêts composés et dans la limite de $\left(1 + \frac{1}{n}\right)^n$ quand $n$ devient très grand. Il étudie aussi la fonction $\exp$, qui est égale à sa propre dérivée. Beaucoup des notations que tu utilises viennent de lui : $f(x)$, $e$, $\pi$, $i$.

## Exemple guidé

Étudie les variations de $f(\corange{x}) = (\corange{x} - 1)\mathrm{e}^{\corange{x}}$ sur $\mathbb{R}$.

1. **Dériver un produit** : avec $u = \corange{x} - 1$ et $v = \mathrm{e}^{\corange{x}}$, on a $u' = 1$ et $v' = \mathrm{e}^{\corange{x}}$. Donc $f'(\corange{x}) = 1 \times \mathrm{e}^{\corange{x}} + (\corange{x} - 1)\mathrm{e}^{\corange{x}} = \corange{x}\,\mathrm{e}^{\corange{x}}$.
2. **Le signe** : $\mathrm{e}^{\corange{x}} > 0$ pour tout $\corange{x}$, donc $f'(\corange{x})$ a le signe de $\corange{x}$.
3. **Les variations** : $f$ est décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$.
4. <mark>Le minimum vaut $f(0) = (0 - 1) \times \mathrm{e}^0 = -1$.</mark>

C'est la méthode type : on factorise par $\mathrm{e}^{\corange{x}}$, qui est toujours positif, et il ne reste qu'un facteur simple à étudier.
