---
titre: "Savoir si une mesure est fiable"
court: "Métrologie"
description: "Biochimie-biologie-biotechnologies, terminale STL : modèle de mesure, grandeurs d'entrée et de sortie, points critiques et erreurs évitables, erreur aléatoire et fidélité, erreur systématique et justesse, moyenne, biais, écart-type, répétabilité et reproductibilité, acceptabilité d'une valeur mesurée avec un étalon de contrôle, erreur maximale tolérée, intervalle d'acceptabilité, compatibilité de deux valeurs mesurées, écart-type de répétabilité, valeur retenue, diagramme cause-effet et 5 M, incertitude, expression du résultat et chiffres significatifs. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 42
publie: 2026-11-28T21:42:00
video:
  youtube: ""
piege: "**Fidèle ne veut pas dire juste.** Une pipette qui délivre toujours 980 µL au lieu de 1 000 µL est très fidèle (les valeurs sont serrées) mais pas juste (elles sont toutes décalées). Un faible écart-type ne dit rien sur le biais : il faut une valeur de référence pour juger la justesse."
pdf:
  cours: /pdf/biotechnologies/terminale/fidelite-justesse-acceptabilite-et-compatibilite-des-mesures-cours.pdf
  fiche: /pdf/biotechnologies/terminale/fidelite-justesse-acceptabilite-et-compatibilite-des-mesures-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/fidelite-justesse-acceptabilite-et-compatibilite-des-mesures-exercices.pdf
suivant: bioinformatique-programmation-et-ethique-du-numerique
---

## Ce que tu vas comprendre

Un résultat de dosage n'a de valeur que si l'on sait à quel point on peut lui faire confiance. La **métrologie** est la science de la mesure. Ce chapitre t'apprend à écrire le modèle de mesure d'une procédure, à analyser la **fidélité** et la **justesse** d'un instrument par un calcul statistique, à vérifier l'**acceptabilité** d'une série avec un étalon de contrôle, à juger la **compatibilité** de deux mesures, à repérer les sources d'**incertitude** et à exprimer correctement un résultat.

## L'idée : le tir sur cible

Imagine des fléchettes lancées sur une cible. Si elles sont toutes groupées, le lanceur est **fidèle**. Si leur centre est au milieu de la cible, il est **juste**. On peut être fidèle sans être juste (toutes groupées dans un coin), juste sans être fidèle (dispersées autour du centre), ou les deux : c'est l'**exactitude**.

## Les mots du sujet

<div class="encadre">

- **Modèle de mesure** : relation mathématique qui donne la grandeur de sortie (le résultat) à partir des grandeurs d'entrée (volumes, absorbances, masses).
- **Erreur aléatoire** : variation imprévisible d'une mesure à l'autre ; elle détermine la **fidélité**.
- **Erreur systématique** : décalage constant dans le même sens ; elle détermine la **justesse**.
- **Biais** : écart entre la moyenne des valeurs mesurées et la valeur de référence.
- **Écart-type** : mesure de la dispersion des valeurs autour de leur moyenne.
- **Erreur maximale tolérée** (EMT) : écart maximal accepté entre la valeur mesurée d'un étalon de contrôle et sa valeur de référence.
- **Incertitude** : intervalle dans lequel se trouve vraisemblablement la valeur vraie.

</div>

## 1. Le modèle de mesure

À partir du **principe de mesure**, on écrit l'équation qui donne le résultat. Pour un dosage spectrophotométrique par étalon unique, la loi de Beer-Lambert donne :

$$
C_{\text{essai}} = C_{\text{étalon}} \times \frac{A_{\text{essai}}}{A_{\text{étalon}}}
$$

La **grandeur de sortie** est $C_{\text{essai}}$ ; les **grandeurs d'entrée** sont $C_{\text{étalon}}$, $A_{\text{essai}}$ et $A_{\text{étalon}}$. Chaque grandeur d'entrée apporte sa propre incertitude au résultat. Si l'essai a été dilué, le facteur de dilution devient une grandeur d'entrée de plus.

## 2. Fidélité et justesse

### Les points critiques

On repère d'abord les **points critiques** de la procédure, où une **erreur évitable** peut se produire : pipette mal choisie (une pipette de 5 mL pour prélever 0,2 mL), cône mal enfoncé, lecture du ménisque, homogénéisation oubliée, cuve rayée. Les erreurs évitables se corrigent ; les erreurs aléatoires et systématiques s'étudient par la statistique.

### L'étude statistique

On répète $n$ fois la même mesure, par exemple dix prélèvements de 1 000 µL avec la même micropipette, pesés sur une balance (1 mL d'eau pèse environ 1 g). On calcule :

- la **moyenne** $\bar{x} = \dfrac{\sum x_i}{n}$ ;
- le **biais** $= \bar{x} - x_{\text{réf}}$, qui quantifie le défaut de **justesse** ;
- l'**écart-type** $s = \sqrt{\dfrac{\sum (x_i - \bar{x})^2}{n-1}}$, qui quantifie le défaut de **fidélité** ;
- éventuellement le **coefficient de variation** $CV = \dfrac{s}{\bar{x}} \times 100$, en pourcentage.

La calculatrice ou le tableur donnent directement $\bar{x}$ et $s$ (fonction ECARTYPE.STANDARD ou équivalent).

### Répétabilité et reproductibilité

- **Répétabilité** : mesures dans les mêmes conditions (même opérateur, même matériel, même jour, même laboratoire). L'écart-type obtenu est l'**écart-type de répétabilité** $s_r$.
- **Reproductibilité** : mesures dans des conditions différentes (autres opérateurs, autre matériel, autres laboratoires). La dispersion est plus grande.

Comparer les valeurs obtenues en intra-laboratoire et en inter-laboratoires montre l'influence de l'opérateur et du matériel.

## 3. L'acceptabilité d'une série

Chaque série de dosages inclut un **étalon de contrôle**, de valeur de référence $Y_{\text{REF}}$ connue. On le dose comme un échantillon et on obtient $Y_{\text{EC}}$. La valeur est acceptable si elle se trouve dans l'**intervalle d'acceptabilité** :

$$
Y_{\text{REF}} - \text{EMT} \leq Y_{\text{EC}} \leq Y_{\text{REF}} + \text{EMT}
$$

- Si $Y_{\text{EC}}$ est dans l'intervalle, l'**exactitude** de la procédure est vérifiée dans les conditions du jour : les valeurs des échantillons sont exploitables.
- Sinon, on ne rend aucun résultat : on revient sur les points critiques, on cherche les erreurs évitables et on refait la série.

## 4. La compatibilité de deux valeurs

Quand on dose deux fois le même échantillon (essais 1 et 2), les deux valeurs diffèrent un peu. Sont-elles compatibles ? On compare leur écart à une **limite de répétabilité**, calculée à partir de l'écart-type de répétabilité de la méthode :

$$
|y_1 - y_2| \leq 2{,}77 \times s_r
$$

Le facteur 2,77 est donné dans l'aide-mémoire de métrologie (il vaut $1{,}96 \times \sqrt{2}$, pour un niveau de confiance de 95 %). Le **logigramme de compatibilité** suit ces étapes :

1. Calculer $|y_1 - y_2|$ et la limite $2{,}77 \times s_r$.
2. Si l'écart est inférieur ou égal à la limite, les valeurs sont **compatibles** : la **valeur retenue** est leur moyenne.
3. Sinon, elles sont incompatibles : on recherche une erreur évitable et on réalise de nouveaux essais.

## 5. Les sources d'incertitude : le diagramme cause-effet

Le **diagramme cause-effet** (ou diagramme d'Ishikawa, en arêtes de poisson) recense les sources d'incertitude d'une procédure en les rangeant selon les **5 M** :

- **Mesurande** : l'échantillon lui-même (homogénéité, stabilité) ;
- **Méthode** : la procédure (temps d'incubation, ordre des étapes) ;
- **Milieu** : température, lumière, humidité ;
- **Main-d'œuvre** : gestes du manipulateur (lecture du ménisque, vitesse de pipetage) ;
- **Matériel** : classe de la verrerie, étalonnage du spectrophotomètre.

Pour une dilution au dixième à la pipette jaugée et à la fiole jaugée, on y place par exemple : tolérance de la pipette et de la fiole (matériel), lecture des traits de jauge (main-d'œuvre), température de la solution (milieu), homogénéisation (méthode). Chaque source contribue à l'erreur aléatoire, à l'erreur systématique, ou aux deux. Le diagramme sert ensuite à **optimiser** la procédure : choisir une verrerie de classe A, travailler à température stable, homogénéiser par retournements.

## 6. Exprimer et critiquer le résultat

Le résultat de mesure s'écrit avec l'incertitude fournie $U$ :

$$
Y = y \pm U \quad \text{(unité)}
$$

- $U$ est arrondie **par excès** à un ou deux **chiffres significatifs** ;
- $y$ est arrondie à la **même décimale** que $U$.

Enfin, on s'interroge sur la **cohérence** du résultat : l'ordre de grandeur est-il plausible ? Une glycémie de 55 mmol/L chez une personne en bonne santé signale presque sûrement une erreur de calcul ou de dilution. Le même résultat peut aussi être conforme dans un contexte et non conforme dans un autre, selon la valeur de référence ou le critère utilisé.

## Exemple guidé

Cinq prélèvements avec une micropipette réglée sur 1 000 µL donnent, après pesée : 995, 1 002, 998, 1 001 et 994 µL.

1. **Moyenne** : $\bar{x} = 4\,990 / 5 = 998{,}0$ µL.
2. **Biais** : $998{,}0 - 1\,000 = -2{,}0$ µL, la pipette délivre un peu moins que prévu.
3. **Écart-type** : les écarts à la moyenne sont $-3$, $4$, $0$, $3$, $-4$ ; leurs carrés font $9 + 16 + 0 + 9 + 16 = 50$ ; $s = \sqrt{50/4} = \sqrt{12{,}5} \approx 3{,}5$ µL.
4. **Coefficient de variation** : $3{,}5 / 998 \times 100 \approx 0{,}35$ %.

Si le fabricant tolère un biais de ±8 µL et un écart-type de 3 µL à ce volume, la pipette est juste mais légèrement trop dispersée : on vérifie la gestuelle avant de la renvoyer en maintenance.

## Les pièges

- Confondre fidélité (dispersion) et justesse (décalage).
- Exploiter les échantillons alors que l'étalon de contrôle n'est pas acceptable.
- Faire la moyenne de deux valeurs sans vérifier leur compatibilité.
- Arrondir l'incertitude par défaut, ou donner plus de décimales à la valeur qu'à l'incertitude.
