---
titre: Les suites numériques
court: Suites numériques
description: Les suites numériques expliquées avec un escalier et une photocopieuse, les suites arithmétiques et géométriques, le sens de variation, les sommes de termes et la notion de limite, avec des exercices corrigés pas à pas. Première spécialité maths.
ordre: 2
publie: 2026-11-22T20:31:00
video:
  youtube: ""
piege: "**On ajoute ou on multiplie ?** Une suite arithmétique **ajoute** toujours la même raison ($\\unn = \\un + r$). Une suite géométrique **multiplie** toujours par la même raison ($\\unn = q \\times \\un$). Une hausse de 3 % par an, c'est multiplier par 1,03 : la suite est géométrique, pas arithmétique."
pdf:
  cours: /pdf/maths/premiere/suites-numeriques-cours.pdf
  fiche: /pdf/maths/premiere/suites-numeriques-fiche.pdf
  exercices: /pdf/maths/premiere/suites-numeriques-exercices.pdf
suivant: derivation
---

## Le problème

Léa place 1 000 € sur un livret. Deux offres : on lui ajoute **50 € par an**, ou on augmente son capital de **4 % par an**. Laquelle est la plus intéressante au bout de 10 ans ? Au bout de 30 ans ?

Pour répondre, il faut suivre une liste de nombres année après année : c'est une **suite**.

## L'idée : l'escalier et la photocopieuse

Une suite, c'est une liste de nombres numérotés : $\uz$, $u_1$, $u_2$… Le numéro $\corange{n}$ s'appelle l'**indice**, et $\un$ est le **terme de rang $\corange{n}$**.

Deux machines fabriquent les suites les plus importantes.

- **L'escalier.** Chaque marche a la même hauteur $r$. Pour passer d'une marche à la suivante, on <mark>ajoute</mark> $r$. C'est une suite <span class="o">arithmétique</span>.
- **La photocopieuse.** Elle agrandit (ou réduit) chaque copie avec le même zoom $q$. Pour passer d'une copie à la suivante, on <mark>multiplie</mark> par $q$. C'est une suite <span class="o">géométrique</span>.

L'offre « + 50 € » est un escalier. L'offre « + 4 % » est une photocopieuse réglée sur $1{,}04$.

## Deux façons de définir une suite

- **Formule explicite** : $\un = \cbleu{f}(\corange{n})$, par exemple $\un = 3\corange{n} + 2$. On calcule directement n'importe quel terme.
- **Relation de récurrence** : on donne le premier terme et la façon de passer d'un terme au suivant, par exemple $\uz = 1$ et $\unn = 2\un + 3$. Pour connaître $u_{10}$, il faut calculer tous les termes avant.

## Suites arithmétiques

<div class="encadre">

$\cbleu{u}$ est **arithmétique** de raison $r$ si, pour tout $\corange{n}$, $\unn = \un + r$.

- Terme général : $\un = \uz + \corange{n}\,r$ (et plus généralement $\un = u_p + (\corange{n} - p)\,r$).
- Sens de variation : croissante si $r > 0$, décroissante si $r < 0$.
- Somme : $1 + 2 + \dots + \corange{n} = \dfrac{\corange{n}(\corange{n} + 1)}{2}$.

</div>

Pour prouver qu'une suite est arithmétique, on calcule $\unn - \un$ et on montre que c'est une **constante**.

## Suites géométriques

<div class="encadre">

$\cbleu{u}$ est **géométrique** de raison $q$ si, pour tout $\corange{n}$, $\unn = q \times \un$.

- Terme général : $\un = \uz \times q^{\corange{n}}$ (et plus généralement $\un = u_p \times q^{\corange{n} - p}$).
- Sens de variation (si $\uz > 0$) : croissante si $q > 1$, décroissante si $0 < q < 1$.
- Somme : $1 + q + q^2 + \dots + q^{\corange{n}} = \dfrac{1 - q^{\corange{n}+1}}{1 - q}$ pour $q \ne 1$.

</div>

Pour prouver qu'une suite à termes non nuls est géométrique, on calcule $\dfrac{\unn}{\un}$ et on montre que c'est une **constante**.

Une **évolution de $t\,\%$** correspond à une multiplication par $1 + \frac{t}{100}$ : une hausse de 4 %, c'est $\times 1{,}04$ ; une baisse de 20 %, c'est $\times 0{,}8$.

<div class="labo" data-labo="suite"></div>

## Sens de variation d'une suite

<div class="encadre">

$\cbleu{u}$ est **croissante** si $\unn \ge \un$ pour tout $\corange{n}$, **décroissante** si $\unn \le \un$ pour tout $\corange{n}$.

</div>

Méthodes : étudier le signe de $\unn - \un$ ; ou, si $\un = \cbleu{f}(\corange{n})$, étudier les variations de $\cbleu{f}$ sur $[0\,;+\infty[$ ; ou, pour des termes strictement positifs, comparer $\frac{\unn}{\un}$ à 1.

## Une première idée de limite

Quand $\corange{n}$ devient très grand :

- l'escalier monte sans s'arrêter si $r > 0$ : $\un \to +\infty$ ;
- avec $q > 1$, la photocopieuse grossit l'image sans limite : $q^{\corange{n}} \to +\infty$ ;
- avec $0 < q < 1$, elle la rétrécit jusqu'à presque rien : $q^{\corange{n}} \to 0$.

Les limites seront étudiées en détail en Terminale, dans le chapitre [Limites de suites](/maths/terminale/limites-de-suites/cours/).

## Dans la vraie vie : le livret où l'on ajoute de l'argent

Sur un autre livret, à 3 % cette fois, Léa place 1 000 € et **ajoute 100 €** chaque année. À la fin de chaque année, deux choses se passent : la banque multiplie le capital par $1{,}03$ (la photocopieuse), puis Léa verse 100 € (une marche d'escalier).

<div class="encadre">

$u_0 = 1\,000$ et, pour tout $\corange{n}$, $u_{\corange{n}+1} = 1{,}03\,u_{\corange{n}} + 100$.

</div>

1. **On calcule pas à pas** : $u_1 = 1{,}03 \times 1\,000 + 100 = 1\,130$ ; $u_2 = 1{,}03 \times 1\,130 + 100 = 1\,263{,}90$ ; $u_3 \approx 1\,401{,}82$.
2. **Ce n'est ni un escalier ni une photocopieuse** : les écarts ($130$, puis $133{,}90$, puis $137{,}92$) ne sont pas constants, et les quotients non plus. Les deux machines travaillent ensemble.
3. **Le résultat** : au bout de 10 ans, $u_{10} \approx 2\,490$ €. Sans les versements, elle aurait seulement $1\,000 \times 1{,}03^{10} \approx 1\,344$ €. Elle a versé 1 000 €, et ces versements lui ont rapporté en plus environ 146 € d'intérêts.

La même formule « multiplier, puis ajouter » décrit beaucoup de situations réelles :

- un **crédit** : on emprunte 10 000 € à 0,5 % par mois et on rembourse 200 € par mois. Le capital restant dû suit $c_{\corange{n}+1} = 1{,}005\,c_{\corange{n}} - 200$ : $9\,850$ € après un mois, $9\,699{,}25$ € après deux. Il faut 58 mois pour tout rembourser, soit environ 11 536 € au total ;
- un **médicament** : chaque jour, le corps en élimine une partie (on multiplie par un nombre plus petit que 1), puis le patient reprend une dose (on ajoute). En Terminale, tu verras que la quantité dans le sang se stabilise : c'est ce que montre le chapitre [Limites de suites](/maths/terminale/limites-de-suites/cours/).

## Exemple guidé

$(u_n)$ est arithmétique avec $u_0 = 5$ et une raison 3. $(v_n)$ est géométrique avec $v_0 = 2$ et une raison 3. Calcule $u_{10}$, $v_5$, puis la somme des premiers termes.

1. **Terme général arithmétique** : $u_n = u_0 + nr = 5 + 3n$, donc $u_{10} = 35$.
2. **Somme arithmétique** : $u_0 + \dots + u_{10}$ compte 11 termes, elle vaut $11 \times \dfrac{5 + 35}{2} = 220$.
3. **Terme général géométrique** : $v_n = v_0 \times q^n = 2 \times 3^n$, donc $v_5 = 2 \times 243 = 486$.
4. **Somme géométrique** : $v_0 + \dots + v_5 = 2 \times \dfrac{3^6 - 1}{3 - 1} = 3^6 - 1 = 728$.

Même raison, comportements opposés : l'une ajoute 3 à chaque pas, l'autre multiplie par 3. Au rang 10, $u_{10} = 35$ alors que $v_{10} = 118\,098$.

## Retour au problème

Escalier : $a_{\corange{n}} = 1\,000 + 50\corange{n}$. Photocopieuse : $b_{\corange{n}} = 1\,000 \times 1{,}04^{\corange{n}}$.

| Année | 10 | 20 | 30 |
|---|---|---|---|
| $a_{\corange{n}}$ (+ 50 €) | 1 500 € | 2 000 € | 2 500 € |
| $b_{\corange{n}}$ (+ 4 %) | 1 480 € | 2 191 € | 3 243 € |

Au début, l'escalier est légèrement devant. Mais à partir de la 12e année, la photocopieuse le dépasse, et l'écart ne cesse de grandir : <mark>une croissance géométrique finit toujours par battre une croissance arithmétique</mark>.
