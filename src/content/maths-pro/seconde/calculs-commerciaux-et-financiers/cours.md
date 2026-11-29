---
titre: "Calculs commerciaux et financiers : factures, remises, intérêts"
court: "Calculs commerciaux"
description: "Mathématiques seconde bac pro (spécialités sans physique-chimie) : pourcentages, coefficients multiplicateurs, hausse et baisse en pourcentage, facture, bon de commande et devis, prix, coût, marge, taxe (TVA), réductions commerciales (remise, rabais, ristourne), taux, intérêt simple, capital, taux annuel, durée de placement en jours, quinzaines, mois ou années, valeur acquise. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Deux remises successives ne s'additionnent pas.** Une remise de 10 % puis une remise de 5 % ne font pas 15 % : la seconde s'applique au prix **déjà réduit**. On multiplie les coefficients : $0{,}90 	imes 0{,}95 = 0{,}855$, soit une réduction totale de 14,5 %."
pdf:
  cours: /pdf/maths-pro/seconde/calculs-commerciaux-et-financiers-cours.pdf
  fiche: /pdf/maths-pro/seconde/calculs-commerciaux-et-financiers-fiche.pdf
  exercices: /pdf/maths-pro/seconde/calculs-commerciaux-et-financiers-exercices.pdf
suivant: geometrie-plane-et-solides
---

## Ce que tu vas comprendre

Établir un devis, vérifier une facture, comparer deux placements : en entreprise comme dans la vie, on calcule sans cesse avec des **pourcentages**. Ce chapitre t'apprend à utiliser les **coefficients multiplicateurs**, à compléter une **facture** avec ses **réductions** et sa **TVA**, à calculer une **marge**, et à calculer un **intérêt simple** et une **valeur acquise**.

## L'idée : un seul geste, multiplier

Augmenter de 20 %, c'est multiplier par 1,20. Baisser de 15 %, c'est multiplier par 0,85. Une fois ce réflexe acquis, tous les calculs de prix deviennent une suite de **multiplications**, faciles à enchaîner à la calculatrice ou au tableur.

## Les mots du sujet

<div class="encadre">

- **Pourcentage** : proportion exprimée sur 100 ; $t\ \%$ de $A$ vaut $A \times \dfrac{t}{100}$.
- **Coefficient multiplicateur** : nombre par lequel on multiplie une valeur pour obtenir sa valeur après évolution.
- **Prix brut** (ou prix catalogue) : prix hors taxes avant réductions.
- **Remise** : réduction accordée sur le prix catalogue (quantité, client fidèle, professionnel).
- **Rabais** : réduction accordée pour un défaut de qualité ou un retard de livraison.
- **Ristourne** : réduction calculée sur l'ensemble des achats d'une période (fin d'année), selon le volume.
- **Net commercial** : prix hors taxes après déduction des réductions.
- **TVA** (taxe sur la valeur ajoutée) : taxe ajoutée au prix hors taxes ; le taux normal est de 20 % en France.
- **Capital** : somme placée ou prêtée. **Intérêt** : rémunération de ce capital.

</div>

## 1. Pourcentages et coefficients multiplicateurs

| Évolution | Coefficient | Exemple sur 250 € |
|---|---|---|
| hausse de $t\ \%$ | $1 + \dfrac{t}{100}$ | hausse de 8 % : $250 \times 1{,}08 = 270$ € |
| baisse de $t\ \%$ | $1 - \dfrac{t}{100}$ | baisse de 12 % : $250 \times 0{,}88 = 220$ € |

**Retrouver le taux** : si un prix passe de 80 € à 92 €, le coefficient est $\dfrac{92}{80} = 1{,}15$, soit une hausse de 15 %.

**Retrouver la valeur de départ** : on divise par le coefficient. Un article à 102 € après une hausse de 20 % valait $\dfrac{102}{1{,}20} = 85$ €.

**Évolutions successives** : on **multiplie** les coefficients.

## 2. La facture

Une facture (ou un devis, ou un bon de commande) suit toujours le même ordre :

| Ligne | Calcul |
|---|---|
| **Prix brut HT** | quantité × prix unitaire |
| − remise | prix brut × taux de remise |
| − rabais éventuel | sur le montant après remise |
| **Net commercial HT** | prix brut − réductions |
| + frais de port éventuels | |
| **Total HT** | |
| + TVA | total HT × taux de TVA |
| **Total TTC (net à payer)** | total HT + TVA, ou total HT × 1,20 |

Les **réductions** se calculent **en cascade** : chacune s'applique au montant obtenu juste avant. La TVA s'applique en **dernier**, au montant hors taxes.

## 3. Prix, coût, marge et taux

- **Marge** $=$ prix de vente HT $-$ coût (coût d'achat pour un commerçant, coût de revient pour un fabricant).
- **Taux de marge** $= \dfrac{\text{marge}}{\text{coût d'achat}} \times 100$.
- **Taux de marque** $= \dfrac{\text{marge}}{\text{prix de vente HT}} \times 100$.

Ces deux taux ne se calculent pas sur la même base : un article acheté 50 € et vendu 80 € HT a une marge de 30 €, un taux de marge de 60 % et un taux de marque de 37,5 %. Dans un exercice, la formule utilisée est toujours précisée.

## 4. L'intérêt simple

Quand on place un capital $C$ à un taux annuel $t$ pendant une durée $n$ (exprimée **en années**), l'intérêt simple est :

$$I = C \times t \times n$$

où $t$ est écrit sous forme décimale (3 % s'écrit 0,03).

**La durée** doit être convertie en années :

| Durée donnée | $n$ en années |
|---|---|
| $m$ mois | $\dfrac{m}{12}$ |
| $q$ quinzaines | $\dfrac{q}{24}$ |
| $j$ jours | $\dfrac{j}{360}$ (année commerciale de 360 jours, sauf indication contraire) |

**La valeur acquise** est le capital augmenté des intérêts :

$$A = C + I$$

Exemple : 4 000 € placés à 2,5 % pendant 9 mois. $I = 4\,000 \times 0{,}025 \times \dfrac{9}{12} = 75$ €. Valeur acquise : $4\,075$ €.

**Retrouver le taux ou la durée** : on isole l'inconnue. Un capital de 5 000 € rapporte 150 € en 1 an : $150 = 5\,000 \times t \times 1$, d'où $t = 0{,}03$, soit 3 %. Graphiquement, l'intérêt en fonction de la durée est représenté par une **droite passant par l'origine** : c'est une situation de proportionnalité.

## Exemple guidé

Un installateur commande 40 radiateurs à 85 € HT l'unité. Le fournisseur accorde une remise de 10 % puis, un radiateur ayant été livré rayé, un rabais de 2 %. Les frais de port sont de 30 € HT. TVA : 20 %.

1. **Prix brut** : $40 \times 85 = 3\,400$ €.
2. **Remise 10 %** : $3\,400 \times 0{,}10 = 340$ € ; reste $3\,060$ €.
3. **Rabais 2 %** : $3\,060 \times 0{,}02 = 61{,}20$ € ; net commercial $2\,998{,}80$ €.
4. **Total HT** : $2\,998{,}80 + 30 = 3\,028{,}80$ €.
5. **TVA** : $3\,028{,}80 \times 0{,}20 = 605{,}76$ €.
6. **Net à payer** : $3\,634{,}56$ € TTC.
7. **Vérification par coefficients** : $3\,400 \times 0{,}90 \times 0{,}98 = 2\,998{,}80$ €.

## Les pièges

- **Additionner** des pourcentages successifs au lieu de multiplier les coefficients.
- Calculer la TVA **avant** les réductions.
- Oublier de convertir la durée en **années** dans la formule de l'intérêt.
- Écrire le taux en pourcentage (3) au lieu de la forme décimale (0,03) dans la formule.
- Confondre **taux de marge** (sur le coût) et **taux de marque** (sur le prix de vente).
