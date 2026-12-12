---
titre: "Comment se comporte la fonction inverse et à quoi sert-elle ?"
court: "Fonction inverse"
description: "Mathématiques terminale voie technologique, analyse : fonction inverse, ensemble de définition, comportement aux bornes (en 0 et à l'infini), ordre de grandeur de l'inverse de petits et grands nombres, dérivée -1/x², sens de variation, courbe et asymptotes, fonctions combinant inverse et polynômes, coût moyen et prix unitaire. Exercices corrigés. Mathématiques terminale technologique."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**La fonction inverse est décroissante sur chacun de ses deux intervalles, mais pas sur tout son ensemble de définition.** On a −1 < 1 et 1/(−1) = −1 < 1/1 = 1 : l'ordre est conservé entre ces deux nombres. On doit donc toujours dire « décroissante sur ]−∞ ; 0[ et décroissante sur ]0 ; +∞[ », séparément."
pdf:
  cours: /pdf/maths-techno/terminale/fonction-inverse-cours.pdf
  fiche: /pdf/maths-techno/terminale/fonction-inverse-fiche.pdf
  exercices: /pdf/maths-techno/terminale/fonction-inverse-exercices.pdf
suivant: ajustement-affine
---

## Ce que tu vas comprendre

Le prix d'un trajet partagé entre amis, le coût par objet d'une production, le temps de trajet selon la vitesse : quand une quantité est **divisée** par une variable, la **fonction inverse** apparaît. Ce chapitre étudie son comportement quand $x$ devient très petit ou très grand, sa dérivée, sa courbe en deux morceaux et ses applications au **coût moyen**.

## L'idée : partager une pizza

Une pizza partagée entre $x$ personnes : chacun en reçoit $\dfrac{1}{x}$. À 2, une demi-pizza ; à 100, une miette ; à 1 000 000, presque rien. Et si l'on partage entre une « toute petite fraction » de personne, la part devient gigantesque. La fonction inverse décrit ce partage.

## Les mots du sujet

<div class="encadre">

- **Fonction inverse** : $f(x) = \dfrac{1}{x}$, définie pour $x \ne 0$, c'est-à-dire sur $]-\infty ; 0[ \cup ]0 ; +\infty[$.
- **Asymptote** : droite dont la courbe se rapproche de plus en plus, sans la toucher.
- **Coût moyen** : coût total divisé par la quantité produite, $C_M(q) = \dfrac{C(q)}{q}$.

</div>

## 1. Comportement aux bornes

**Quand $x$ devient très grand** : $\dfrac{1}{1\,000} = 0{,}001$, $\dfrac{1}{10^6} = 10^{-6}$. L'inverse d'un grand nombre est un **petit** nombre : $\dfrac{1}{x}$ se rapproche de 0. On note $\displaystyle\lim_{x \to +\infty} \frac{1}{x} = 0$. Même chose quand $x$ tend vers $-\infty$.

**Quand $x$ se rapproche de 0** : $\dfrac{1}{0{,}001} = 1\,000$, $\dfrac{1}{10^{-6}} = 10^6$. L'inverse d'un petit nombre positif est un **grand** nombre : $\dfrac{1}{x}$ devient aussi grand qu'on veut. Pour $x$ négatif proche de 0, $\dfrac{1}{x}$ est négatif et très grand en valeur absolue.

## 2. Dérivée et sens de variation

On calcule le taux de variation entre $a$ et $a + h$ (avec $a \ne 0$) :

$$
\frac{\frac{1}{a + h} - \frac{1}{a}}{h} = \frac{a - (a + h)}{h\,a(a + h)} = \frac{-1}{a(a + h)}
$$

Quand $h$ tend vers 0, il tend vers $-\dfrac{1}{a^2}$. Donc :

$$
f(x) = \frac{1}{x} \quad \Rightarrow \quad f'(x) = -\frac{1}{x^2}
$$

La dérivée est **toujours négative** : la fonction inverse est **décroissante sur $]-\infty ; 0[$** et **décroissante sur $]0 ; +\infty[$**.

## 3. La courbe : une hyperbole

La courbe a deux branches :

- une dans le quart de plan $x > 0$, $y > 0$, qui descend ;
- une dans le quart $x < 0$, $y < 0$, symétrique de la première par rapport à l'origine.

**Asymptotes** : la courbe se rapproche de l'axe des abscisses quand $x$ devient très grand ou très petit (asymptote horizontale $y = 0$), et de l'axe des ordonnées quand $x$ se rapproche de 0 (asymptote verticale $x = 0$).

## 4. Combiner inverse et polynômes

On étudie des fonctions comme $g(x) = 2x + \dfrac{8}{x}$ sur $]0 ; +\infty[$ avec les règles de dérivation :

$$
g'(x) = 2 - \frac{8}{x^2} = \frac{2x^2 - 8}{x^2} = \frac{2(x - 2)(x + 2)}{x^2}
$$

Sur $]0 ; +\infty[$, $x^2 > 0$ et $x + 2 > 0$ : $g'(x)$ a le signe de $x - 2$. $g$ décroît sur $]0 ; 2]$ et croît sur $[2 ; +\infty[$ : **minimum** $g(2) = 4 + 4 = 8$.

## 5. Coût moyen et prix unitaire

Une entreprise a des coûts fixes de 1 200 € et un coût de 15 € par objet : $C(q) = 15q + 1\,200$. Le **coût moyen** par objet :

$$
C_M(q) = \frac{C(q)}{q} = 15 + \frac{1\,200}{q}
$$

Plus on produit, plus les coûts fixes sont partagés : $C_M$ **diminue** et se rapproche de 15 € quand $q$ devient grand (asymptote horizontale $y = 15$). Pour 100 objets, $C_M = 27$ € ; pour 1 000 objets, $C_M = 16{,}20$ €.

## Exemple guidé

Pour parcourir 300 km, le temps de trajet est $t(v) = \dfrac{300}{v}$ (heures, $v$ en km/h). Comment évolue $t$ quand la vitesse augmente ? Combien gagne-t-on en passant de 100 à 120 km/h ?

1. **Dérivée** : $t'(v) = -\dfrac{300}{v^2} < 0$ : le temps diminue quand la vitesse augmente.
2. **Valeurs** : $t(100) = 3$ h ; $t(120) = 2{,}5$ h.
3. **Gain** : **30 minutes**, au prix d'une consommation et d'un risque plus élevés.

## Deuxième exemple guidé, commenté

Un atelier a 2 000 € de frais fixes par mois (loyer, machines) et chaque objet fabriqué coûte 5 € de matière. Pour $q$ objets, le coût total est $C(q) = 2\,000 + 5q$ et le **coût moyen** par objet est :

$$
C_M(q) = \frac{C(q)}{q} = 5 + \frac{2\,000}{q}
$$

1. **Valeurs** : pour 100 objets, $C_M = 5 + 20 = 25$ € par objet ; pour 400 objets, $C_M = 5 + 5 = 10$ €.
2. **Variations** : la dérivée de $\dfrac{2\,000}{q}$ est $-\dfrac{2\,000}{q^2}$, toujours négative. Le coût moyen **diminue** quand la production augmente.
3. **Limite** : quand $q$ devient très grand, $\dfrac{2\,000}{q}$ se rapproche de 0, et $C_M$ se rapproche de 5 € sans jamais l'atteindre. La droite $y = 5$ est une **asymptote**.

*Commentaire* : les frais fixes sont « partagés » entre tous les objets, comme une pizza entre de plus en plus de convives. Chaque part diminue, mais le coût de la matière, lui, ne se partage pas : le coût moyen ne peut pas descendre sous 5 €. C'est l'explication mathématique des **économies d'échelle**.

## Les pièges

- Dire que la fonction inverse est décroissante sur tout son ensemble de définition.
- Oublier que $\dfrac{1}{x}$ n'existe pas en 0.
- Écrire la dérivée $\dfrac{1}{x^2}$ sans le signe moins.
