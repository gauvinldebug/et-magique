---
titre: Dénombrement et combinatoire
court: Dénombrement
description: Le dénombrement expliqué avec un vestiaire, un podium et une poignée de cartes, le principe multiplicatif, les k-uplets, les arrangements, les permutations et les combinaisons, avec des exercices corrigés. Terminale spécialité maths.
ordre: 11
publie: 2026-11-22T20:21:00
video:
  youtube: "Arz5j-SnKI4"
  sortie: "2026-12-17T17:00:00Z"
piege: "**L'ordre compte-t-il ?** Un podium (1er, 2e, 3e) n'est pas une poignée de cartes. Si l'ordre compte, ce sont des arrangements ; s'il ne compte pas, des combinaisons. Se tromper donne un résultat $k!$ fois trop grand ou trop petit."
pdf:
  cours: /pdf/maths/terminale/denombrement-cours.pdf
  fiche: /pdf/maths/terminale/denombrement-fiche.pdf
  exercices: /pdf/maths/terminale/denombrement-exercices.pdf
suivant: loi-binomiale
---

## Le problème

Combien de codes différents pour un cadenas à 4 chiffres ? Combien de podiums possibles dans une course de 8 coureurs ? Combien de mains de 5 cartes dans un jeu de 32 ? On ne peut pas tout écrire : il faut **compter sans énumérer**.

## L'idée : le vestiaire, le podium et la poignée de cartes

Trois situations reviennent tout le temps.

- **Le vestiaire.** Tu as 3 t-shirts et 4 pantalons. Pour chaque t-shirt, 4 pantalons possibles : $3 \times 4 = 12$ tenues. Les choix s'enchaînent, <mark>les nombres se multiplient</mark>.
- **Le podium.** 8 coureurs, 3 places. Pour l'or, 8 choix ; pour l'argent, il en reste 7 ; pour le bronze, 6. L'ordre compte et on ne peut pas être deux fois sur le podium : $8 \times 7 \times 6 = 336$.
- **La poignée de cartes.** Tu prends 3 cartes d'un coup. L'ordre ne compte pas : avoir « roi, dame, as » ou « as, roi, dame », c'est la même main.

Toute la difficulté du chapitre est de reconnaître dans quelle situation on est.

## Le principe multiplicatif

<div class="encadre">

**Cardinal d'un produit cartésien.** Si $E$ a $n$ éléments et $F$ en a $p$, alors $E \times F$ a $n \times p$ éléments.

**$k$-uplets.** Le nombre de $k$-uplets d'éléments d'un ensemble à $n$ éléments (on choisit $k$ fois, **avec répétition**, **ordre important**) est $n^k$.

</div>

Le cadenas à 4 chiffres : $10^4 = 10\,000$ codes. Une même roue peut afficher le même chiffre que sa voisine.

Le nombre de **parties** d'un ensemble à $n$ éléments est $2^n$ : pour chaque élément, deux choix, dedans ou dehors.

## Arrangements et permutations

<div class="encadre">

Un **arrangement** de $k$ éléments parmi $n$ est un $k$-uplet d'éléments **distincts** (ordre important, **sans répétition**). Leur nombre est :

$$
n \times (n - 1) \times \dots \times (n - k + 1) = \frac{n!}{(n - k)!}
$$

Une **permutation** de $n$ éléments est un arrangement des $n$ éléments. Il y en a $n! = n \times (n - 1) \times \dots \times 2 \times 1$.

</div>

Par convention, $0! = 1$. Exemple : il y a $5! = 120$ façons de ranger 5 livres sur une étagère.

## Les combinaisons

<div class="encadre">

Une **combinaison** de $k$ éléments parmi $n$ est une **partie** à $k$ éléments (ordre **sans importance**, sans répétition). Leur nombre est :

$$
\binom{n}{k} = \frac{n!}{k!\,(n - k)!}
$$

</div>

D'où vient la formule ? Chaque poignée de $k$ cartes donne $k!$ podiums différents (on peut ranger les $k$ cartes de $k!$ façons). Donc le nombre de poignées est le nombre de podiums divisé par $k!$.

Mains de 5 cartes dans un jeu de 32 : $\binom{32}{5} = \frac{32 \times 31 \times 30 \times 29 \times 28}{5 \times 4 \times 3 \times 2 \times 1} = 201\,376$.

## Les propriétés des coefficients binomiaux

<div class="encadre">

- $\binom{n}{0} = \binom{n}{n} = 1$ et $\binom{n}{1} = n$.
- **Symétrie** : $\binom{n}{k} = \binom{n}{n - k}$. Choisir les $k$ cartes qu'on garde, c'est choisir les $n - k$ qu'on laisse.
- **Relation de Pascal** : $\binom{n}{k} + \binom{n}{k + 1} = \binom{n + 1}{k + 1}$.
- $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$.

</div>

La relation de Pascal permet de construire le **triangle de Pascal**, ligne après ligne : chaque nombre est la somme des deux nombres au-dessus de lui.

| $n$ | | | | | |
|---|---|---|---|---|---|
| 0 | 1 | | | | |
| 1 | 1 | 1 | | | |
| 2 | 1 | 2 | 1 | | |
| 3 | 1 | 3 | 3 | 1 | |
| 4 | 1 | 4 | 6 | 4 | 1 |

## Le tableau de décision

| L'ordre compte ? | Répétitions possibles ? | Outil | Nombre |
|---|---|---|---|
| oui | oui | $k$-uplets | $n^k$ |
| oui | non | arrangements | $\frac{n!}{(n-k)!}$ |
| non | non | combinaisons | $\binom{n}{k}$ |

## Document : le triangle de Yang Hui

<figure class="document">
<a href="/documents/maths/terminale/denombrement-1.webp"><img src="/documents/maths/terminale/denombrement-1.webp" width="500" height="778" alt="Page d&#x27;un livre chinois ancien : un triangle de nombres écrits en caractères chinois, reliés par des traits" loading="lazy" decoding="async"></a>
<figcaption><strong>Le triangle arithmétique dans un traité chinois de Zhu Shijie, 1303.</strong> En Chine, on l'appelle « triangle de Yang Hui », du nom d'un mathématicien du XIIIe siècle. <span class="credit">Zhu Shijie, Siyuan yujian. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Yanghui_triangle.gif" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : les nombres sont disposés en triangle. Sur les bords, il n'y a que des 1. Chaque nombre à l'intérieur est la somme des deux nombres situés juste au-dessus de lui.

**Ce qu'il faut comprendre** : c'est le triangle que l'on appelle en France **triangle de Pascal**, d'après le traité que Blaise Pascal lui consacre en 1654. Mais il était connu bien avant, en Chine, en Inde et dans le monde arabe. Le nombre placé à la ligne $n$ et à la colonne $k$ est le coefficient binomial $\binom{n}{k}$ : le nombre de façons de choisir $k$ objets parmi $n$. La règle de construction du triangle est la **relation de Pascal**.

## Dans la vraie vie : pourquoi un long mot de passe vaut mieux qu'un compliqué

Un pirate qui a récupéré une base de mots de passe chiffrés peut en essayer des milliards par seconde. Pour un mot de passe tiré **au hasard**, la seule protection est le nombre de possibilités. Et ce nombre, c'est un $k$-uplet : $n^k$, avec $n$ caractères possibles et $k$ caractères de long.

On prend un ordre de grandeur de $10^{10}$ essais par seconde.

| Mot de passe | Possibilités | Temps pour tout essayer |
|---|---|---|
| 8 minuscules | $26^8 \approx 2{,}1 \times 10^{11}$ | environ 21 secondes |
| 8 caractères variés (majuscules, chiffres, symboles : 94 au choix) | $94^8 \approx 6{,}1 \times 10^{15}$ | environ 7 jours |
| 12 minuscules | $26^{12} \approx 9{,}5 \times 10^{16}$ | environ 110 jours |
| 16 minuscules | $26^{16} \approx 4{,}4 \times 10^{22}$ | plus de 100 000 ans |

La leçon se lit dans la formule $n^k$ : la variété des caractères est dans la **base**, la longueur est dans l'**exposant**. Ajouter des caractères fait bien plus que compliquer ceux qu'on a déjà. Attention, tout cela suppose un tirage au hasard : un mot du dictionnaire ou une date de naissance tombe en une fraction de seconde, quelle que soit sa longueur.

Le même calcul explique le code PIN de ta carte SIM : $10^4 = 10\,000$ codes possibles, c'est très peu. Ce qui le protège, c'est le blocage au bout de 3 erreurs : un voleur qui tente au hasard n'a que $\frac{3}{10\,000}$ de chances de tomber juste.

## Exemple guidé

Une classe compte 30 élèves, 12 filles et 18 garçons. Combien de façons d'élire un délégué et un suppléant ? De former un groupe de 3 ? Un groupe de 3 avec au moins une fille ?

1. **Délégué puis suppléant** : l'ordre compte et on ne répète pas. C'est un arrangement, $30 \times 29 = 870$.
2. **Groupe de 3** : l'ordre ne compte pas. C'est une combinaison, $\dbinom{30}{3} = \dfrac{30 \times 29 \times 28}{3 \times 2 \times 1} = 4\,060$.
3. **Au moins une fille** : on passe par le contraire, « aucune fille », c'est-à-dire 3 garçons parmi 18 : $\dbinom{18}{3} = 816$.
4. <mark>Il reste $4\,060 - 816 = 3\,244$ groupes avec au moins une fille.</mark>

Les deux questions à se poser avant tout calcul : l'ordre compte-t-il ? peut-on répéter ? Et dès qu'on lit « au moins un », on pense au contraire.
