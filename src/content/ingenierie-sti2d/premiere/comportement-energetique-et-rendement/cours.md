---
titre: "Où passe l'énergie dans un produit, et combien en perd-on ?"
court: "Comportement énergétique et rendement"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : conservation de l'énergie, système isolé et échanges avec l'extérieur, énergie et puissance, pertes (effet Joule, frottements, pertes de charge), rendement d'un constituant et d'une chaîne, rendement en puissance et rendement énergétique sur un cycle, réversibilité d'un convertisseur, sources et charges, point de fonctionnement, régime transitoire et régime établi, bilan énergétique. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 14
publie: 2026-11-28T18:14:00
video:
  youtube: ""
piege: "**Le rendement global d'une chaîne n'est pas la somme mais le produit des rendements.** Trois constituants à 90 % donnent 0,9 × 0,9 × 0,9 ≈ 73 %, pas 90 % ni 270 %. Plus la chaîne est longue, plus les pertes s'accumulent."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/comportement-energetique-et-rendement-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/comportement-energetique-et-rendement-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/comportement-energetique-et-rendement-exercices.pdf
suivant: structures-enveloppes-et-assemblages
---

## Ce que tu vas comprendre

Une trottinette électrique prend de l'énergie au réseau, la stocke dans sa batterie, puis la transforme en mouvement. À chaque étape, une partie s'échappe sous forme de chaleur. Ce chapitre explique la **conservation de l'énergie**, la différence entre **énergie** et **puissance**, le calcul des **rendements**, la notion de **réversibilité** et la manière d'établir un **bilan énergétique**.

## L'idée : le tuyau qui fuit

Imagine l'eau qui circule dans un tuyau percé de petits trous. Toute l'eau qui entre ressort, soit au bout, soit par les fuites : rien ne disparaît. L'énergie se comporte pareil. Ce qui sort « utilement » au bout de la chaîne, plus les fuites (les **pertes**), égale ce qui est entré.

## Les mots du sujet

<div class="encadre">

- **Énergie** $W$ : en joules (J) ou en wattheures (1 Wh = 3 600 J).
- **Puissance** $P$ : énergie transférée par seconde, en watts (W). $W = P \times t$.
- **Pertes** : énergie qui n'est pas utile, presque toujours dissipée en chaleur.
- **Rendement** $\eta$ : part de l'énergie (ou de la puissance) absorbée qui ressort utile.
- **Réversible** : constituant qui peut fonctionner dans les deux sens (moteur qui devient générateur au freinage).

</div>

## 1. La conservation de l'énergie

L'énergie ne se crée pas et ne se détruit pas : elle se **transforme** et se **transfère**. Pour un constituant :

$$
W_{\text{absorbée}} = W_{\text{utile}} + W_{\text{pertes}}
$$

Un **système isolé** n'échange pas d'énergie avec l'extérieur ; un produit réel en échange toujours (il reçoit de l'électricité, rejette de la chaleur). Faire un bilan, c'est fixer une frontière autour du système et compter ce qui la traverse.

## 2. Les pertes

- **Effet Joule** : un courant $I$ dans une résistance $R$ dissipe $P = R\,I^2$ en chaleur (câbles, bobinages, batteries).
- **Frottements** mécaniques : dans les roulements, les engrenages, au contact de l'air.
- **Pertes de charge** : chute de pression dans les tuyaux et coudes d'un circuit hydraulique ou de ventilation.
- Pertes **magnétiques** dans les moteurs et transformateurs.

## 3. Le rendement

Pour un constituant :

$$
\eta = \frac{P_{\text{utile}}}{P_{\text{absorbée}}}
$$

$\eta$ est compris entre 0 et 1 (on l'exprime aussi en %). Pour une **chaîne** de constituants en série :

$$
\eta_{\text{global}} = \eta_1 \times \eta_2 \times \eta_3 \times \dots
$$

On distingue :

- le **rendement en puissance** (instantané), à un instant donné ;
- le **rendement énergétique** sur un **cycle** complet (une journée, un trajet) : $\eta = \dfrac{W_{\text{utile}}}{W_{\text{absorbée}}}$. Il tient compte des phases de faible charge, de veille, de démarrage, où le rendement est souvent moins bon.

## 4. Sources, charges et point de fonctionnement

Une **source** fournit l'énergie (batterie, réseau, panneau solaire), une **charge** la consomme (moteur, résistance chauffante, lampe). Chacune a sa caractéristique, par exemple la tension d'une batterie qui baisse quand le courant augmente. Le **point de fonctionnement** est l'état où source et charge s'accordent en régime établi.

Quand on allume un appareil, il passe d'abord par un **régime transitoire** (démarrage du moteur, charge d'un condensateur), puis se stabilise en **régime établi**. On retrouve ces analogies dans tous les domaines : une masse qui accélère ressemble à une bobine dont le courant s'établit, un réservoir qui se remplit à un condensateur qui se charge.

## 5. Réversibilité et efficacité

Un moteur électrique de voiture devient **générateur** au freinage et recharge la batterie : c'est la **récupération d'énergie**. Un accumulateur est réversible, une pile ne l'est pas. Améliorer l'efficacité d'une chaîne, c'est :

- réduire les pertes (câbles plus gros, roulements de qualité, moins de coudes) ;
- faire travailler chaque constituant près de son **meilleur rendement** ;
- **récupérer** l'énergie qui serait perdue ;
- supprimer les étapes de conversion inutiles.

## Exemple guidé

Une pompe de piscine est alimentée par le réseau. Le variateur a un rendement de 97 %, le moteur de 85 %, la pompe de 60 %. La puissance hydraulique utile vaut 600 W. La pompe fonctionne 8 h par jour.

1. **Rendement global** : $0{,}97 \times 0{,}85 \times 0{,}60 \approx 0{,}495$.
2. **Puissance absorbée** : $\dfrac{600}{0{,}495} \approx 1\,212$ W.
3. **Énergie par jour** : $1{,}212 \text{ kW} \times 8 \text{ h} \approx 9{,}7$ kWh.
4. **Pertes** : $1\,212 - 600 \approx 612$ W, surtout dans la pompe : c'est là qu'il faut agir en priorité.

## Les pièges

- Additionner les rendements au lieu de les multiplier.
- Confondre kW (puissance) et kWh (énergie).
- Trouver un rendement supérieur à 1 : c'est le signe d'une erreur.
- Oublier les phases de veille dans un rendement sur cycle.
