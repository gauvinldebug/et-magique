---
titre: Succession d'épreuves et loi binomiale
court: Loi binomiale
description: La loi binomiale expliquée avec une planche de Galton, l'épreuve et le schéma de Bernoulli, la formule des probabilités, l'espérance, la variance et la calculatrice, avec des exercices corrigés type bac. Terminale spécialité maths.
ordre: 12
publie: 2026-11-22T20:22:00
video:
  youtube: "9-RqzKRFBOU"
  sortie: "2026-12-18T17:00:00Z"
piege: "**Pas de binomiale sans indépendance.** Tirer 5 boules **sans remise** n'est pas un schéma de Bernoulli : la probabilité change à chaque tirage. Il faut des épreuves identiques et indépendantes (tirages **avec remise**, ou population très grande)."
pdf:
  cours: /pdf/maths/terminale/loi-binomiale-cours.pdf
  fiche: /pdf/maths/terminale/loi-binomiale-fiche.pdf
  exercices: /pdf/maths/terminale/loi-binomiale-exercices.pdf
suivant: loi-des-grands-nombres
---

## Le problème

Un basketteur réussit 70 % de ses lancers francs. Il en tente 10. Quelle est la probabilité qu'il en réussisse exactement 7 ? Au moins 8 ? Combien en réussira-t-il en moyenne ?

On pourrait faire un arbre, mais avec 10 lancers il aurait $2^{10} = 1\,024$ branches. Il faut une formule.

## L'idée : la planche de Galton

Une bille tombe sur une planche hérissée de clous. À chaque clou, elle part **à droite** avec la probabilité $p$, ou **à gauche** avec la probabilité $1 - p$. Il y a $n$ rangées de clous, et chaque rebond ne dépend pas des précédents.

En bas, la bille tombe dans une case numérotée par **le nombre de fois où elle est partie à droite**. Ce nombre, c'est une variable aléatoire qui suit une <span class="o">loi binomiale</span>.

- Chaque clou est une **épreuve de Bernoulli** : deux issues, succès (droite) ou échec (gauche).
- La descente complète est un **schéma de Bernoulli** : $n$ épreuves identiques et indépendantes.
- Pour arriver dans la case $k$, la bille doit faire $k$ rebonds à droite parmi $n$ : il y a <mark>$\binom{n}{k}$ chemins</mark> qui y mènent (voir le chapitre [Dénombrement](/maths/terminale/denombrement/cours/)).

## Épreuve et schéma de Bernoulli

<div class="encadre">

Une **épreuve de Bernoulli** de paramètre $p$ est une expérience à deux issues : succès (probabilité $p$) et échec (probabilité $1 - p$).

Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.

</div>

## La loi binomiale

<div class="encadre">

La variable aléatoire $X$ qui compte le nombre de succès dans un schéma de Bernoulli de paramètres $n$ et $p$ suit la **loi binomiale** $\mathcal{B}(n\,;p)$. Pour tout entier $k$ entre $0$ et $n$ :

$$
P(X = k) = \binom{n}{k}\,p^k\,(1 - p)^{n - k}
$$

</div>

D'où vient la formule ? Un chemin précis avec $k$ succès et $n - k$ échecs a pour probabilité $p^k(1 - p)^{n - k}$ (on multiplie le long des branches). Et il y a $\binom{n}{k}$ chemins de ce type, autant que de façons de placer les $k$ succès parmi les $n$ épreuves.

Retour au basketteur : $X \sim \mathcal{B}(10\,;0{,}7)$.

$$
P(X = 7) = \binom{10}{7} \times 0{,}7^7 \times 0{,}3^3 = 120 \times 0{,}7^7 \times 0{,}3^3 \approx \cvert{0{,}267}
$$

<div class="labo" data-labo="binomiale"></div>

## Espérance, variance, écart type

<div class="encadre">

Si $X \sim \mathcal{B}(n\,;p)$ :

$$
E(X) = np \qquad V(X) = np(1 - p) \qquad \sigma(X) = \sqrt{np(1 - p)}
$$

</div>

Le basketteur réussit en moyenne $E(X) = 10 \times 0{,}7 = 7$ lancers sur 10, avec un écart type $\sqrt{10 \times 0{,}7 \times 0{,}3} \approx 1{,}45$.

Sur la planche de Galton, la case la plus remplie se trouve vers $np$ : c'est là que les billes s'accumulent.

## Avec la calculatrice

| On cherche | Commande |
|---|---|
| $P(X = k)$ | « Binomiale FdP » (ou « binomFdp ») |
| $P(X \le k)$ | « Binomiale FRép » (ou « binomFRép ») |
| $P(X \ge k)$ | $1 - P(X \le k - 1)$ |
| $P(a \le X \le b)$ | $P(X \le b) - P(X \le a - 1)$ |

Pour le basketteur, $P(X \ge 8) = 1 - P(X \le 7) \approx 1 - 0{,}617 = \cvert{0{,}383}$.

## Chercher un seuil

Une question classique : « Combien de lancers faut-il pour que la probabilité de réussir **au moins un** lancer dépasse 0,999 ? »

$$
P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}3^{n} \ge 0{,}999 \iff 0{,}3^{n} \le 0{,}001 \iff n \ge \frac{\ln 0{,}001}{\ln 0{,}3} \approx 5{,}7
$$

Il faut donc <mark>au moins 6 lancers</mark>. Attention : $\ln 0{,}3 < 0$, le sens de l'inégalité change quand on divise.

## Document : la planche de Galton

<figure class="document">
<a href="/documents/maths/terminale/loi-binomiale-1.webp"><img src="/documents/maths/terminale/loi-binomiale-1.webp" width="500" height="388" alt="Trois schémas d&#x27;une boîte verticale : des billes tombent à travers des rangées de clous et s&#x27;empilent dans des compartiments en bas" loading="lazy" decoding="async"></a>
<figcaption><strong>La planche de Galton, schémas de Francis Galton, 1889.</strong> Extrait de son livre Natural Inheritance. <span class="credit">Francis Galton. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Quincunx_(Galton_Box)_-_Galton_1889_diagram.png" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : des billes tombent du haut de la planche. À chaque clou, une bille part à gauche ou à droite, avec la même probabilité. En bas, elles s'accumulent dans des compartiments. Le tas forme une **cloche** : beaucoup de billes au milieu, très peu sur les bords.

**Ce qu'il faut comprendre** : chaque rebond est une épreuve de Bernoulli de paramètre $\frac{1}{2}$. Le compartiment où arrive une bille dépend du nombre de fois où elle est partie à droite : c'est une variable aléatoire qui suit une **loi binomiale** $\mathcal{B}(n\,;\,\frac{1}{2})$, où $n$ est le nombre de rangées de clous. Il est rare d'aller toujours du même côté, et fréquent d'équilibrer gauche et droite : d'où la forme en cloche.

## Dans la vraie vie : pourquoi les compagnies aériennes vendent trop de billets

Sur un vol, une partie des passagers ne se présente jamais à l'embarquement. Pour ne pas voler avec des sièges vides, les compagnies vendent plus de billets que de places : c'est la **surréservation**, et la loi binomiale permet de mesurer le risque.

Un avion a 100 places. On suppose que chaque passager se présente avec une probabilité de 0,95, indépendamment des autres. La compagnie vend $n$ billets, et $X$ compte les passagers présents : $X$ suit la loi $\mathcal{B}(n\,;0{,}95)$. Le problème arrive quand $X > 100$.

| Billets vendus $n$ | Passagers présents en moyenne $E(X)$ | $P(X > 100)$ |
|---|---|---|
| 101 | 95,95 | environ 0,006 |
| 102 | 96,9 | environ 0,034 |
| 103 | 97,85 | environ 0,107 |
| 104 | 98,8 | environ 0,231 |

Si la compagnie accepte au plus 5 % de risque de laisser quelqu'un à terre, elle peut vendre <mark>102 billets</mark>, pas un de plus : à 103, le risque dépasse 10 %. C'est exactement la démarche de « Chercher un seuil », faite à la calculatrice. Remarque que l'espérance seule (98,8 passagers pour 104 billets, sous les 100 places) ne suffisait pas à voir le danger.

Le modèle a ses limites : une famille qui voyage ensemble ne se présente pas de façon indépendante. Les vraies compagnies affinent leurs calculs avec leurs données, mais l'idée est la même.

## Exemple guidé

Un QCM a 10 questions, chacune avec 4 réponses dont une seule juste. Un élève répond au hasard. $X$ est le nombre de bonnes réponses.

1. **Reconnaître la loi** : 10 épreuves identiques et indépendantes, deux issues (juste ou faux), succès de probabilité $\frac{1}{4}$. Donc $X$ suit $\mathcal{B}(10\,;0{,}25)$.
2. **Aucune bonne réponse** : $P(X = 0) = 0{,}75^{10} \approx 0{,}056$.
3. **Au moins une** : $P(X \geq 1) = 1 - P(X = 0) \approx 0{,}944$.
4. **Exactement 5** : $P(X = 5) = \dbinom{10}{5} \times 0{,}25^5 \times 0{,}75^5 \approx 0{,}058$.
5. **En moyenne** : $E(X) = 10 \times 0{,}25 = 2{,}5$ bonnes réponses.

<mark>Répondre au hasard donne la moyenne dans moins de 8 % des cas</mark> : $P(X \geq 5) \approx 0{,}078$, à la calculatrice.
