---
titre: "Énergie, puissance et rendement"
court: "Puissance et rendement"
description: "Les grandeurs énergétiques en SI première : énergie et puissance, puissance électrique P = U·I, mécanique en rotation P = C·ω et en translation P = F·v, rendement d'un composant et d'une chaîne, pertes, avec l'image du tuyau qui fuit. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 3
publie: 2026-11-28T05:03:00
video:
  youtube: ""
piege: "**Les rendements d'une chaîne se multiplient, ils ne s'additionnent pas.** Deux composants à 90 % donnent 0,9 × 0,9 = 81 %, pas 90 % ni 180 %."
pdf:
  cours: /pdf/si/premiere/energie-puissance-rendement-cours.pdf
  fiche: /pdf/si/premiere/energie-puissance-rendement-fiche.pdf
  exercices: /pdf/si/premiere/energie-puissance-rendement-exercices.pdf
suivant: statique
---

## Le problème

Une batterie de vélo électrique contient une certaine énergie. Pourtant, toute cette énergie n'arrive pas à la roue : une partie se perd en chaleur dans le moteur, les engrenages, les câbles. Comment calculer ce qui arrive vraiment ?

## L'idée : le tuyau qui fuit

Une chaîne de puissance est un **tuyau qui fuit** à chaque raccord. L'eau qui entre est la puissance absorbée, celle qui sort est la puissance utile. Chaque raccord laisse échapper un peu d'eau : ce sont les pertes, le plus souvent sous forme de chaleur.

## Les mots du sujet

<div class="encadre">

- **Énergie** E, en joules (J) ou en wattheures (Wh) : 1 Wh = 3 600 J.
- **Puissance** P, en watts (W) : énergie par seconde. E = P × t.
- **Rendement** η : rapport entre puissance utile et puissance absorbée, sans unité, entre 0 et 1.

</div>

## 1. Calculer une puissance

| Domaine | Formule | Unités |
|---|---|---|
| Électrique (continu) | P = U × I | V, A |
| Rotation | P = C × ω | N·m, rad/s |
| Translation | P = F × v | N, m/s |

Conversion utile : ω (rad/s) = N (tr/min) × 2π / 60.

## 2. Le rendement

<div class="etape o">

η = P utile / P absorbée.
Pertes = P absorbée − P utile.
Pour une chaîne : η totale = η1 × η2 × η3…

</div>

Un moteur électrique a souvent un rendement de 70 à 95 %, un réducteur à engrenages de 90 à 98 %, une transmission par vis sans fin parfois moins de 50 %.

## 3. Énergie et autonomie

Avec une batterie d'énergie E et une puissance absorbée P, l'autonomie est t = E / P. Une batterie de 500 Wh qui alimente un moteur absorbant 250 W tient 2 h, si l'on néglige les autres consommations.

## 4. Énergie potentielle et énergie cinétique

Quand un système soulève une charge ou la met en mouvement, l'énergie fournie se retrouve sous deux formes mécaniques :

- l'**énergie potentielle de pesanteur** : Ep = m × g × h. Soulever 100 kg de 3 m demande au moins 100 × 9,81 × 3 ≈ 2 943 J ;
- l'**énergie cinétique** : Ec = ½ × m × v² en translation, Ec = ½ × J × ω² en rotation. Elle augmente avec le carré de la vitesse : doubler la vitesse multiplie l'énergie par quatre.

Ces formules permettent de calculer la **puissance utile moyenne** d'un système : P = E / t. Un monte-charge qui élève 300 kg de 12 m en 20 s fournit une puissance utile moyenne de 300 × 9,81 × 12 / 20 ≈ 1 766 W.

## 5. Le bilan énergétique d'une chaîne

Un **bilan énergétique** représente, étape par étape, l'énergie entrante, l'énergie transmise et les pertes. On le dessine souvent sous forme de flèches dont la largeur est proportionnelle à l'énergie (diagramme de Sankey).

Les pertes ont des origines différentes :

- **effet Joule** dans les câbles et les bobinages (échauffement) ;
- **frottements** dans les engrenages, les roulements, les guidages ;
- **pertes magnétiques** dans les moteurs et transformateurs.

Toutes finissent en **chaleur**. C'est pourquoi les moteurs et les batteries chauffent, et qu'il faut parfois les refroidir. Améliorer le rendement, c'est réduire ces pertes : câbles plus gros, roulements de meilleure qualité, moteurs plus efficaces.

Le stockage d'énergie est souvent donné en **ampères-heures** pour une batterie. L'énergie vaut alors E = U × Q : une batterie de 36 V et 10 Ah stocke 360 Wh.

## Exemple guidé

Un moteur absorbe 36 V × 8 A. Il entraîne un réducteur de rendement 0,9. En sortie, le couple vaut 40 N·m à 60 tr/min.

1. **Puissance absorbée** : P = 36 × 8 = 288 W.
2. **Puissance utile** : ω = 60 × 2π / 60 ≈ 6,28 rad/s ; P = 40 × 6,28 ≈ 251 W.
3. **Rendement total** : 251 / 288 ≈ 0,87.
4. **Rendement du moteur** : 0,87 / 0,9 ≈ 0,97.

## Les pièges

- Utiliser N en tr/min dans P = C × ω.
- Additionner les rendements d'une chaîne.
- Confondre énergie (Wh) et puissance (W).
- Trouver un rendement supérieur à 1 : c'est le signe d'une erreur.
