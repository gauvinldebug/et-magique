---
titre: "Fonctions : représenter, lire, étudier les variations"
court: "Notion de fonction"
description: "Mathématiques seconde bac pro, algèbre et analyse : modes de représentation d'une fonction (expression, tableau de valeurs, courbe), variable, image, antécédent, notation f(x), intervalles, fonction linéaire et proportionnalité, fonction croissante ou décroissante, tableau de variations, maximum et minimum, équation y = f(x) d'une courbe, courbes de f(x) + k et variations de kf. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**L'image se lit sur l'axe vertical, l'antécédent sur l'axe horizontal.** Pour trouver l'image de 3, on part de 3 **sur l'axe des abscisses**, on monte jusqu'à la courbe, puis on lit l'ordonnée. Pour trouver les antécédents de 3, on part de 3 **sur l'axe des ordonnées**. Un nombre a **une seule** image, mais peut avoir **plusieurs** antécédents, ou aucun."
pdf:
  cours: /pdf/maths-pro/seconde/notion-de-fonction-cours.pdf
  fiche: /pdf/maths-pro/seconde/notion-de-fonction-fiche.pdf
  exercices: /pdf/maths-pro/seconde/notion-de-fonction-exercices.pdf
suivant: fonction-affine-et-fonction-carre
---

## Ce que tu vas comprendre

La distance de freinage dépend de la vitesse, le prix d'une course de taxi dépend de la distance, la température d'un four dépend du temps de chauffe. Une **fonction** décrit ce lien entre deux grandeurs. Ce chapitre t'apprend à passer d'une **expression** à un **tableau** puis à une **courbe**, à lire des **images** et des **antécédents**, et à décrire les **variations** d'une fonction.

## L'idée : une machine à transformer les nombres

Une fonction est une machine : tu lui donnes un nombre $x$ à l'entrée, elle te rend **un seul** nombre $f(x)$ à la sortie. Par exemple, la machine « prix d'une course » prend la distance en kilomètres et rend le prix en euros. Tu ne peux pas obtenir deux prix différents pour la même distance : c'est ce qui en fait une fonction.

## Les mots du sujet

<div class="encadre">

- **Variable** : nombre que l'on fait varier, souvent noté $x$ (ou $t$ pour le temps).
- **Fonction** $f$ : procédé qui, à chaque valeur de $x$, associe un **unique** nombre noté $f(x)$.
- **Image** de $x$ : le nombre $f(x)$.
- **Antécédent** de $y$ : toute valeur de $x$ telle que $f(x) = y$.
- **Courbe représentative** : ensemble des points de coordonnées $(x ; f(x))$ ; elle a pour équation $y = f(x)$.
- **Fonction croissante** sur un intervalle : quand $x$ augmente, $f(x)$ augmente.
- **Fonction décroissante** sur un intervalle : quand $x$ augmente, $f(x)$ diminue.

</div>

## 1. Trois façons de représenter une fonction

Prenons la fonction qui donne le prix (en €) d'une course de taxi : $f(x) = 2x + 4$, où $x$ est la distance en km.

**Par une expression** : $f(x) = 2x + 4$. On calcule une image en remplaçant $x$ : $f(10) = 2 \times 10 + 4 = 24$.

**Par un tableau de valeurs** :

| $x$ (km) | 0 | 5 | 10 | 15 | 20 |
|---|---|---|---|---|---|
| $f(x)$ (€) | 4 | 14 | 24 | 34 | 44 |

**Par une courbe** : on place les points $(0 ; 4)$, $(5 ; 14)$, $(10 ; 24)$… dans un repère et on les relie. Ici, on obtient une droite.

On passe de l'une à l'autre : de l'expression au tableau (on calcule), du tableau à la courbe (on place les points), de la courbe au tableau (on lit). Le **tableur** et la **calculatrice** font ces passages rapidement.

## 2. Image et antécédent

- **Par le calcul** : l'image de 7 est $f(7) = 2 \times 7 + 4 = 18$. Les antécédents de 30 sont les solutions de $2x + 4 = 30$, soit $x = 13$.
- **Sur la courbe** : pour l'image, on part de l'axe des abscisses ; pour un antécédent, on part de l'axe des ordonnées.

Une fonction est souvent définie sur un **intervalle** : la distance d'une course est positive, la fonction est définie sur $[0 ; +\infty[$, ou sur $[0 ; 50]$ si le taxi ne fait pas plus de 50 km.

## 3. La fonction linéaire et la proportionnalité

Une situation de **proportionnalité** se modélise par une **fonction linéaire** : $f(x) = ax$. Sa courbe est une **droite qui passe par l'origine**.

Exemple : le câble électrique coûte 1,80 € le mètre. Le prix de $x$ mètres est $f(x) = 1{,}8x$. On reconnaît la proportionnalité : le tableau de valeurs a un **coefficient constant** ($\dfrac{f(x)}{x} = 1{,}8$), et la droite passe par $(0 ; 0)$.

Le taxi n'est **pas** une situation de proportionnalité : il y a 4 € de prise en charge, la droite ne passe pas par l'origine.

## 4. Variations et extremums

On décrit les variations dans un **tableau de variations** : les flèches montent quand la fonction est croissante et descendent quand elle est décroissante.

Exemple : la température $T(t)$ d'une pièce traitée dans un four, sur $[0 ; 60]$ minutes, monte de 20 °C à 180 °C pendant 25 minutes, puis redescend jusqu'à 60 °C.

| $t$ | 0 | | 25 | | 60 |
|---|---|---|---|---|---|
| $T(t)$ | 20 | ↗ | 180 | ↘ | 60 |

- **maximum** : 180 °C, atteint pour $t = 25$ ;
- **minimum** : 20 °C, atteint pour $t = 0$.

Le maximum est une valeur de $f(x)$ (en ordonnée) ; on précise toujours **pour quelle valeur** de $x$ il est atteint.

## 5. L'équation d'une courbe

Un point $M(x ; y)$ appartient à la courbe de $f$ si et seulement si $y = f(x)$.

- Le point $A(3 ; 10)$ appartient-il à la courbe du taxi ? $f(3) = 10$ : **oui**.
- Le point $B(6 ; 15)$ ? $f(6) = 16 \neq 15$ : **non**.

## 6. Transformer une fonction

- **Ajouter une constante** : la courbe de $x \mapsto f(x) + k$ s'obtient en **déplaçant** celle de $f$ verticalement de $k$ (vers le haut si $k > 0$, vers le bas si $k < 0$). Les variations ne changent pas.
- **Multiplier par une constante** : si $k > 0$, $kf$ a **les mêmes variations** que $f$ ; si $k < 0$, ses variations sont **inversées** (là où $f$ croît, $kf$ décroît).

Exemple : si le taxi augmente sa prise en charge de 1,50 €, la nouvelle fonction est $g(x) = f(x) + 1{,}5$ ; la droite monte de 1,5.

## Exemple guidé

La hauteur $h$ (en m) d'un projectile lancé par une machine est donnée sur $[0 ; 4]$ secondes par ce tableau : $h(0) = 0$, $h(1) = 15$, $h(2) = 20$, $h(3) = 15$, $h(4) = 0$.

1. **Image de 1** : $h(1) = 15$ m.
2. **Antécédents de 15** : $t = 1$ et $t = 3$ (deux antécédents).
3. **Variations** : croissante sur $[0 ; 2]$, décroissante sur $[2 ; 4]$.
4. **Maximum** : 20 m, atteint à $t = 2$ s.
5. **Antécédent de 25** : aucun, puisque le maximum est 20.
6. **Avec une plate-forme de 3 m** : la hauteur devient $h(t) + 3$, maximum 23 m, toujours à $t = 2$ s.

## Les pièges

- Inverser **image** (ordonnée) et **antécédent** (abscisse).
- Croire qu'un nombre a toujours un seul antécédent.
- Donner le maximum sans dire **où** il est atteint.
- Confondre fonction **linéaire** (proportionnalité, passe par l'origine) et fonction affine quelconque.
- Penser que $f(x) + k$ change les variations : il **déplace** seulement la courbe.
