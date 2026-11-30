---
titre: "La dynamique : le principe fondamental"
court: "La dynamique"
description: "La dynamique en SI terminale : principe fondamental de la dynamique en translation (ΣF = m × a) et en rotation (ΣC = J × α), inertie, dimensionnement d'un moteur pour accélérer une charge, avec l'image du chariot de supermarché. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 2
publie: 2026-11-28T05:02:00
video:
  youtube: ""
piege: "**Pour accélérer, il faut plus de couple que pour maintenir la vitesse.** Un moteur dimensionné seulement pour le régime constant peut être incapable de démarrer la charge assez vite."
pdf:
  cours: /pdf/si/terminale/dynamique-cours.pdf
  fiche: /pdf/si/terminale/dynamique-fiche.pdf
  exercices: /pdf/si/terminale/dynamique-exercices.pdf
suivant: asservissement
---

## Le problème

Une porte de garage lourde, un ascenseur, un robot qui doit déplacer son bras en une demi-seconde. Le moteur doit non seulement compenser le poids et les frottements, mais aussi fournir l'effort nécessaire pour mettre la charge en mouvement. Comment le calculer ?

## L'idée : le chariot de supermarché

Un **chariot de supermarché** plein est dur à lancer, puis facile à pousser une fois en mouvement. Ce qui résiste au démarrage, c'est l'**inertie** : la masse en translation, le moment d'inertie en rotation. La dynamique chiffre cet effort supplémentaire.

## Les mots du sujet

<div class="encadre">

- **Accélération** a en m/s² (translation), **accélération angulaire** α en rad/s² (rotation).
- **Masse** m en kg : inertie en translation.
- **Moment d'inertie** J en kg·m² : inertie en rotation, d'autant plus grande que la masse est loin de l'axe.

</div>

## 1. Le principe fondamental de la dynamique

<div class="etape o">

En translation : Σ F = m × a.
En rotation autour d'un axe fixe : Σ C = J × α.

</div>

Si l'accélération est nulle (vitesse constante ou repos), on retrouve le principe fondamental de la statique.

## 2. Dimensionner un moteur

Pour soulever une charge de masse m avec une accélération a, le câble doit exercer : T = m × g + m × a (on néglige les frottements). Le couple au tambour vaut C = T × R. On remonte ensuite au moteur avec le rapport du réducteur et son rendement.

| Phase | Effort nécessaire |
|---|---|
| Accélération | poids + frottements + m × a |
| Vitesse constante | poids + frottements |
| Décélération | poids + frottements − m × a |

C'est la phase d'accélération qui fixe le couple maximal du moteur.

## 3. L'inertie ramenée

Dans une chaîne avec réducteur, l'inertie de la charge « vue » par le moteur est divisée par le carré du rapport de réduction. C'est l'une des raisons pour lesquelles on utilise des réducteurs : un petit moteur rapide peut entraîner une grosse charge lente.

## 4. Les frottements

Les frottements s'opposent toujours au mouvement. Deux modèles simples sont utilisés :

- le **frottement sec** (loi de Coulomb) : entre deux solides qui glissent, la force tangentielle vaut T = f × N, où N est l'effort normal et f le coefficient de frottement (environ 0,1 pour de l'acier lubrifié, 0,6 à 0,8 pour un pneu sur route sèche) ;
- le **frottement visqueux** : dans un fluide ou un palier lubrifié, l'effort est proportionnel à la vitesse. Il augmente quand on accélère.

Dans le PFD, les frottements s'ajoutent au bilan avec un signe opposé au mouvement. Un chariot de 50 kg poussé avec 100 N et freiné par 20 N de frottements a une accélération a = (100 − 20) / 50 = 1,6 m/s².

## 5. Énergie cinétique et freinage

L'énergie cinétique accumulée pendant l'accélération doit être dissipée au freinage. Un véhicule de 1 000 kg à 10 m/s possède Ec = ½ × 1 000 × 10² = 50 000 J. Les freins la transforment en chaleur.

Les systèmes modernes cherchent à **récupérer** cette énergie : un véhicule électrique utilise son moteur comme générateur pendant le freinage et recharge la batterie. Un ascenseur peut renvoyer de l'énergie au réseau quand il descend chargé.

L'**inertie ramenée** permet aussi de calculer le temps d'accélération : pour un moteur de couple C entraînant une inertie totale J, α = C / J, et le temps pour atteindre ω vaut t = ω / α.

## Exemple guidé

Monte-charge : m = 200 kg, accélération 0,5 m/s², tambour de rayon 0,1 m. Couple au tambour pendant l'accélération ?

1. **Bilan** : T − m × g = m × a.
2. **Tension** : T = 200 × (9,81 + 0,5) ≈ 2 062 N.
3. **Couple** : C = 2 062 × 0,1 ≈ 206 N·m.
4. **À vitesse constante** : C = 200 × 9,81 × 0,1 ≈ 196 N·m. L'accélération demande 5 % de couple en plus.

## Les pièges

- Oublier le poids dans le bilan des forces.
- Dimensionner le moteur sur la phase à vitesse constante.
- Confondre masse et moment d'inertie.
- Utiliser des tr/min² au lieu de rad/s².
