---
titre: "Comment une fonction modélise-t-elle une évolution continue ?"
court: "Fonctions et taux de variation"
description: "Mathématiques première voie technologique, analyse : fonction comme modèle, expression et représentation graphique, notations y = f(x) et x ↦ f(x), images et antécédents, résolution graphique de f(x) = k et f(x) < k, taux de variation et pente de la sécante, fonctions monotones, grandeurs inversement proportionnelles, balayage. Exercices corrigés. Mathématiques première technologique."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**Le taux de variation n'est pas la variation.** Si une température passe de 12 °C à 20 °C en 4 heures, la variation est de 8 °C, mais le taux de variation est 8 ÷ 4 = 2 °C par heure. Le taux divise la variation de y par la variation de x : c'est une vitesse moyenne d'évolution."
pdf:
  cours: /pdf/maths-techno/premiere/fonctions-et-taux-de-variation-cours.pdf
  fiche: /pdf/maths-techno/premiere/fonctions-et-taux-de-variation-fiche.pdf
  exercices: /pdf/maths-techno/premiere/fonctions-et-taux-de-variation-exercices.pdf
suivant: fonctions-polynomes-du-second-degre
---

## Ce que tu vas comprendre

La hauteur d'une balle selon le temps, le coût d'une production selon le nombre d'objets, la concentration d'un médicament dans le sang heure après heure : ces grandeurs varient **en continu**. Une **fonction** associe à chaque valeur de la variable une valeur de la grandeur étudiée. Ce chapitre apprend à lire et exploiter une fonction donnée par une formule ou une courbe, et à mesurer la vitesse moyenne de son évolution grâce au **taux de variation**.

## L'idée : la machine et son ticket

Une fonction est une machine : on entre un nombre $x$, elle rend **un seul** nombre $f(x)$. La courbe est le relevé de tous les tickets $(x ; f(x))$ que la machine peut imprimer. Lire une image, c'est lire un ticket ; chercher un antécédent, c'est chercher quel nombre on a pu entrer pour obtenir un ticket donné.

## Les mots du sujet

<div class="encadre">

- **Image** de $x$ : le nombre $f(x)$. **Antécédent** de $k$ : tout nombre $x$ tel que $f(x) = k$.
- **Courbe représentative** $\mathcal{C}_f$ : ensemble des points de coordonnées $(x ; f(x))$.
- **Taux de variation** entre $a$ et $b$ : $\dfrac{f(b) - f(a)}{b - a}$.
- **Fonction croissante** sur un intervalle : si $x$ augmente, $f(x)$ augmente. **Décroissante** : si $x$ augmente, $f(x)$ diminue. **Monotone** : soit l'un, soit l'autre sur tout l'intervalle.

</div>

## 1. Représenter une fonction

Une fonction peut être donnée par :

- une **expression** : $f(x) = 0{,}5x^2 - 2x + 3$, notée aussi $x \mapsto 0{,}5x^2 - 2x + 3$ ;
- un **tableau de valeurs**, calculé à la main, à la calculatrice ou au tableur ;
- une **courbe**.

La variable peut s'appeler $t$ (temps), $q$ (quantité)… : $h(t)$ est la hauteur à l'instant $t$.

**Exploiter l'équation d'une courbe** : le point $A(2 ; 1)$ est sur la courbe de $f$ si $f(2) = 1$. Ici $f(2) = 0{,}5 \times 4 - 4 + 3 = 1$ : oui.

## 2. Résoudre graphiquement

- **$f(x) = k$** : on trace la droite horizontale d'équation $y = k$ et on lit les abscisses des points d'intersection avec la courbe.
- **$f(x) < k$** : on lit les abscisses des points de la courbe situés **sous** cette droite ; la réponse est un intervalle ou une réunion d'intervalles.
- **Signe de $f$** : $f(x) > 0$ là où la courbe est au-dessus de l'axe des abscisses.

Les solutions graphiques sont des valeurs **approchées** : on peut les affiner par le calcul ou par **balayage** (on calcule $f(x)$ pour des valeurs de $x$ de plus en plus serrées autour de la solution).

## 3. Le taux de variation

$$
\text{taux} = \frac{f(b) - f(a)}{b - a}
$$

Il mesure la **vitesse moyenne** d'évolution de $f$ entre $a$ et $b$.

**Interprétation géométrique** : c'est le **coefficient directeur** de la droite qui passe par les points $A(a ; f(a))$ et $B(b ; f(b))$ de la courbe, appelée **sécante**. Un taux positif : la sécante monte ; négatif : elle descend.

**Exemple de la fonction carré** entre $x_1$ et $x_2$ : $\dfrac{x_2^2 - x_1^2}{x_2 - x_1} = \dfrac{(x_2 - x_1)(x_2 + x_1)}{x_2 - x_1} = x_1 + x_2$. Entre 1 et 3, le taux vaut 4.

**En contexte** : si $d(t)$ est la distance parcourue, le taux entre deux instants est la **vitesse moyenne** ; si $C(q)$ est un coût de production, c'est le coût moyen d'un objet supplémentaire sur cette tranche.

## 4. Fonctions monotones et taux

Si une fonction est **croissante** sur un intervalle, tous ses taux de variation sur cet intervalle sont **positifs** ; si elle est **décroissante**, ils sont **négatifs**. On résume les variations dans un **tableau de variations**, avec des flèches.

## 5. Grandeurs inversement proportionnelles

Deux grandeurs sont **inversement proportionnelles** si leur produit est constant : $x \times y = k$, soit $y = \dfrac{k}{x}$. Exemple : pour parcourir 120 km, le temps est $t = \dfrac{120}{v}$. Si on trace $y$ en fonction de $\dfrac{1}{x}$, on obtient une **droite** passant par l'origine : c'est une façon de reconnaître cette relation à partir de mesures.

## Exemple guidé

La concentration d'un médicament dans le sang vaut 8 mg/L à $t = 1$ h et 2 mg/L à $t = 7$ h. Calculer et interpréter le taux de variation.

1. **Calcul** : $\dfrac{2 - 8}{7 - 1} = \dfrac{-6}{6} = -1$.
2. **Unité** : mg/L par heure.
3. **Interprétation** : en moyenne, la concentration **diminue de 1 mg/L par heure** entre la 1ʳᵉ et la 7ᵉ heure.

## Les pièges

- Confondre image (on lit sur l'axe vertical) et antécédent (sur l'axe horizontal).
- Donner un seul antécédent alors qu'il y en a plusieurs.
- Oublier de diviser par $b - a$ dans le taux.
