---
titre: "Pipeter quelques microlitres sans se tromper"
court: "Micro-volumes et mix"
description: "Biochimie-biologie-biotechnologies, terminale STL : micro-volumes, choix de la micropipette, exactitude, points critiques du pipetage, calcul de volumes à partir de solutions concentrées exprimées en X ou en pourcentage masse/volume, concentration initiale et finale, préparation d'un prémix ou mix de PCR, risques de contamination, traçabilité, règles d'étiquetage, lieux et températures de stockage, armoire ventilée. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 27
publie: 2026-11-28T21:27:00
video:
  youtube: ""
piege: "**On prépare toujours un mix pour un peu plus de tubes qu'il n'en faut.** À chaque prélèvement, une petite fraction du liquide reste dans le cône ou sur la paroi du tube : un mix calculé pour exactement 10 réactions ne permet souvent d'en remplir que 9. On calcule donc pour n + 1 réactions (ou n + 10 %). Et l'ADN à analyser ne va jamais dans le mix commun : il s'ajoute tube par tube."
pdf:
  cours: /pdf/biotechnologies/terminale/micro-volumes-mix-pcr-etiquetage-et-stockage-cours.pdf
  fiche: /pdf/biotechnologies/terminale/micro-volumes-mix-pcr-etiquetage-et-stockage-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/micro-volumes-mix-pcr-etiquetage-et-stockage-exercices.pdf
suivant: reactions-antigene-anticorps-agglutination-precipitation-elisa
---

## Ce que tu vas comprendre

En biologie moléculaire, on manipule des volumes de quelques microlitres, parfois moins. Une erreur d'un microlitre sur une réaction de 25 µL, c'est 4 % d'erreur. Ce chapitre t'apprend à choisir et utiliser une micropipette, à calculer les volumes d'un **mélange réactionnel** à partir de solutions concentrées, à éviter les contaminations, puis à étiqueter et ranger correctement les solutions.

## L'idée : la recette multipliée

Pour faire dix gâteaux identiques, tu ne pèses pas dix fois chaque ingrédient : tu prépares une grande pâte commune, puis tu la répartis dans dix moules. C'est le **mix**. Il garantit que chaque tube reçoit exactement la même chose, et il limite le nombre de pipetages, donc les erreurs. Seule la garniture propre à chaque gâteau (ici l'ADN) s'ajoute moule par moule.

## Les mots du sujet

<div class="encadre">

- **Micro-volume** : volume de l'ordre du microlitre (1 µL = 10⁻³ mL).
- **Exactitude** : proximité entre le volume réellement délivré et le volume affiché.
- **Solution « 10X »** : solution dix fois plus concentrée que la concentration de travail, notée « 1X ».
- **Pourcentage masse/volume** (% m/V) : masse de soluté en grammes pour 100 mL de solution.
- **Mix** (ou prémix) : mélange commun de tous les réactifs d'une réaction, préparé pour plusieurs tubes.
- **Traçabilité** : possibilité de retrouver l'origine et l'historique d'une solution.

</div>

## 1. Choisir et utiliser une micropipette

| Micropipette | Gamme usuelle |
|---|---|
| P2 | 0,2 à 2 µL |
| P10 | 0,5 à 10 µL |
| P20 | 2 à 20 µL |
| P200 | 20 à 200 µL |
| P1000 | 200 à 1 000 µL |

Une micropipette est moins exacte au bas de sa gamme : pour 15 µL, on prend une **P20** et non une P200. On choisit la plus petite pipette dont la gamme contient le volume.

### Les points critiques

- Régler le volume sans dépasser les limites de la pipette.
- Mettre un cône adapté, bien enfoncé.
- Appuyer jusqu'au **premier cran** avant de plonger, plonger de quelques millimètres seulement, pipette **verticale**, relâcher **lentement**.
- Délivrer contre la paroi ou dans le liquide, jusqu'au premier cran, puis au **second cran** pour expulser le reste.
- Vérifier visuellement qu'il n'y a ni bulle ni goutte sur le cône.
- **Changer de cône** entre deux solutions.

On s'entraîne en déposant des gouttes de solutions colorées sur une lame : des gouttes de même taille montrent un geste régulier.

## 2. Calculer les volumes

La relation de dilution s'applique à toutes les unités de concentration :

$$
C_i \times V_i = C_f \times V_f \qquad \text{donc} \qquad V_i = \frac{C_f \times V_f}{C_i}
$$

- **En X** : pour un tampon 10X utilisé à 1X dans 25 µL : $V = 1 \times 25 / 10 = 2{,}5$ µL.
- **En % m/V** : pour un gel à 1 % d'agarose dans 50 mL, il faut $1 \times 50 / 100 = 0{,}5$ g d'agarose.
- **En mol·L⁻¹** : amorce à 10 µmol·L⁻¹, concentration finale 0,4 µmol·L⁻¹ dans 25 µL : $V = 0{,}4 \times 25 / 10 = 1$ µL.

Le volume d'**eau** complète au volume final : on le calcule en dernier, par différence.

## 3. Préparer un mix de PCR

On veut 8 réactions de 25 µL. On prépare pour **9** (8 + 1).

| Réactif | Solution mère | Concentration finale | Volume par tube | Mix pour 9 |
|---|---|---|---|---|
| Tampon | 10X | 1X | 2,5 µL | 22,5 µL |
| MgCl₂ | 25 mmol·L⁻¹ | 1,5 mmol·L⁻¹ | 1,5 µL | 13,5 µL |
| dNTP | 10 mmol·L⁻¹ chacun | 0,2 mmol·L⁻¹ | 0,5 µL | 4,5 µL |
| Amorce 1 | 10 µmol·L⁻¹ | 0,4 µmol·L⁻¹ | 1 µL | 9 µL |
| Amorce 2 | 10 µmol·L⁻¹ | 0,4 µmol·L⁻¹ | 1 µL | 9 µL |
| ADN polymérase | 5 U·µL⁻¹ | 1,25 U par tube | 0,25 µL | 2,25 µL |
| Eau | | | 17,25 µL | 155,25 µL |
| **Total mix** | | | **24 µL** | **216 µL** |
| ADN à analyser | | | 1 µL (ajouté tube par tube) | |

On répartit 24 µL de mix dans chaque tube, puis on ajoute 1 µL d'ADN.

L'**enzyme** s'ajoute en dernier, elle se conserve dans le glycérol : on la sort du congélateur au dernier moment, on la garde sur glace, et on pipette lentement car le glycérol est visqueux.

## 4. Éviter les contaminations

La PCR amplifie des millions de fois la moindre trace d'ADN. Une seule molécule d'ADN étrangère peut donner un faux positif.

- Travailler avec des **gants**, des **cônes à filtre**, des tubes et de l'eau stériles exempts de nucléases.
- Séparer la zone de préparation du mix (**pré-PCR**) de celle où l'on ouvre les tubes amplifiés (**post-PCR**).
- Toujours réaliser un **témoin négatif** (mix + eau à la place de l'ADN) : il doit rester négatif.
- Changer de cône à chaque tube, refermer les tubes aussitôt.

## 5. Étiqueter et stocker

Une étiquette assure la **traçabilité** et la sécurité. Elle porte au minimum :

- le nom de la solution et sa concentration ;
- la date de préparation et la date limite d'utilisation ;
- le nom ou les initiales du préparateur ;
- les **pictogrammes de danger** si la solution est dangereuse.

| Produit | Lieu de stockage |
|---|---|
| Solvants volatils, inflammables, toxiques | **armoire ventilée** adaptée, à l'écart des sources de chaleur |
| Acides et bases | séparés, dans des bacs de rétention |
| Tampons, milieux | 4 °C (réfrigérateur) |
| Enzymes, amorces, dNTP | −20 °C (congélateur) |
| Échantillons d'ADN à long terme | −20 °C ou −80 °C |
| Produits sensibles à la lumière | flacon brun ou à l'abri de la lumière |

La **fiche de données de sécurité** du fabricant indique les conditions de stockage et les incompatibilités.

## Exemple guidé

On veut 10 réactions de 50 µL avec un tampon 5X utilisé à 1X.

1. **Nombre de réactions calculées** : 10 + 1 = 11.
2. **Volume par tube** : $1 \times 50 / 5 = 10$ µL.
3. **Volume dans le mix** : 10 × 11 = 110 µL, à prélever avec une P200.

## Les pièges

- Choisir une P1000 pour 5 µL.
- Calculer le mix pour le nombre exact de tubes.
- Mettre l'ADN dans le mix commun.
- Oublier le témoin négatif.
