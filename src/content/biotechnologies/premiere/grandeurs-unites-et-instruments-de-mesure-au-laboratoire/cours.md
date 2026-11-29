---
titre: "Pipette ou éprouvette : laquelle choisir ?"
court: "Grandeurs et instruments"
description: "Biotechnologies, première STL : mesurage et mesurande, grandeurs de base et grandeurs dérivées, symboles, unités et indices (entité, matrice), conventions d'écriture, caractéristiques métrologiques des instruments, tolérance et intervalle des indications, verrerie jaugée « in » et « ex », pipettes et fioles, étapes de mesure d'une procédure, points critiques, spécificité, seuil de détectabilité, grandeurs d'influence, intervalle de mesure. Exercices corrigés. Biotechnologies, première STL."
ordre: 3
publie: 2026-11-28T21:03:00
video:
  youtube: ""
piege: "**Une fiole jaugée est « in », une pipette jaugée est « ex ».** La fiole est étalonnée pour contenir exactement son volume : on y prépare une solution. La pipette est étalonnée pour délivrer exactement son volume : la goutte qui reste dans la pointe ne doit pas être soufflée. Utiliser une fiole pour verser un volume précis, ou souffler une pipette, fausse la mesure."
pdf:
  cours: /pdf/biotechnologies/premiere/grandeurs-unites-et-instruments-de-mesure-au-laboratoire-cours.pdf
  fiche: /pdf/biotechnologies/premiere/grandeurs-unites-et-instruments-de-mesure-au-laboratoire-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/grandeurs-unites-et-instruments-de-mesure-au-laboratoire-exercices.pdf
suivant: modele-de-mesure-etalonnage-et-acceptabilite-des-resultats
---

## Ce que tu vas comprendre

Un résultat de laboratoire n'a de valeur que si la mesure est fiable. Cela commence par des notions simples : bien nommer ce que l'on mesure, écrire correctement une grandeur et son unité, et choisir le bon instrument. Ce chapitre t'apprend le vocabulaire de base de la **métrologie**, les caractéristiques de la verrerie, et la façon de repérer les **points critiques** d'une procédure.

## L'idée : la règle d'écolier et le pied à coulisse

Pour mesurer l'épaisseur d'une pièce de monnaie, une règle graduée au millimètre ne sert presque à rien ; un pied à coulisse, précis au dixième de millimètre, convient. Au laboratoire, c'est pareil : une éprouvette suffit pour verser 100 mL d'eau de rinçage, mais il faut une pipette jaugée pour prélever exactement 10 mL d'un échantillon à doser.

## Les mots du sujet

<div class="encadre">

- **Mesurande** : grandeur que l'on veut mesurer (la concentration en glucose d'un sérum).
- **Mesurage** : ensemble des opérations qui permettent d'obtenir une valeur.
- **Indication** : valeur fournie par l'instrument (le nombre affiché, le trait lu).
- **Grandeurs de base** : longueur (m), masse (kg), temps (s), quantité de matière (mol), température (K), intensité électrique (A), intensité lumineuse (cd).
- **Grandeur dérivée** : grandeur obtenue à partir des grandeurs de base, comme un volume (m³) ou une concentration (mol/L ou g/L).
- **Grandeur d'influence** : grandeur qui n'est pas le mesurande mais qui modifie le résultat (température, durée).

</div>

## 1. Écrire une grandeur correctement

Une grandeur s'écrit avec un **symbole**, des **indices**, une **valeur** et une **unité** :

$$
\rho_{\text{glucose, sérum}} = 0{,}95\ \text{g·L}^{-1}
$$

- Le symbole est en italique : $\rho$ pour une concentration en masse, $C$ pour une concentration en quantité de matière, $V$ pour un volume, $m$ pour une masse.
- Les **indices** précisent l'**entité** mesurée (le glucose) et la **matrice** dans laquelle elle se trouve (le sérum). Sans indices, on ne sait pas de quoi on parle : « $\rho$ = 0,95 g/L » peut désigner n'importe quoi.
- L'unité suit la valeur après un espace.

On vérifie qu'une grandeur dérivée correspond à ses grandeurs de base par les unités : une concentration en masse est une masse divisée par un volume, donc des g/L ; une concentration en quantité de matière, des mol/L.

## 2. Les caractéristiques des instruments

Chaque instrument a des **caractéristiques métrologiques**, indiquées sur l'instrument ou sa fiche technique :

- la **capacité** (le volume nominal) ;
- la **tolérance**, ou erreur maximale tolérée, qui donne l'**intervalle** dans lequel se trouve le vrai volume. Une pipette jaugée de 10 mL de classe A affichant « ± 0,02 mL » délivre entre 9,98 et 10,02 mL ;
- la **classe** : A (la plus précise) ou B ;
- la mention **« in »** ou **« ex »**.

| Instrument | Type | Usage | Fiabilité |
|---|---|---|---|
| Bécher, erlenmeyer | non jaugé | contenir, mélanger | très faible |
| Éprouvette graduée | « in » | volume approximatif | faible |
| Pipette graduée | « ex » | volume variable | moyenne |
| **Pipette jaugée** | **« ex »** | prélever un volume précis | élevée |
| **Fiole jaugée** | **« in »** | préparer un volume précis de solution | élevée |
| Micropipette réglable | « ex » | petits volumes (µL) | élevée si bien réglée |

- **« in »** (pour *in*, contenir) : l'instrument **contient** exactement le volume indiqué.
- **« ex »** (pour *ex*, délivrer) : il **délivre** exactement le volume indiqué, en tenant compte du liquide qui reste sur les parois et dans la pointe.

On choisit l'instrument en fonction de la précision demandée par l'étape : inutile d'utiliser une pipette jaugée pour ajouter un réactif en excès, indispensable pour prélever l'échantillon à doser.

## 3. Lire une procédure en métrologue

Dans une procédure, on repère :

- les **étapes de mesure** : pesée, prélèvement d'un volume, lecture d'une absorbance, chronométrage ;
- les **points critiques** : les étapes où une erreur affecterait directement le résultat. Pour un dosage, ce sont le prélèvement de l'échantillon, la préparation des étalons, la lecture finale. Ajouter un réactif en large excès n'est pas critique ;
- les **grandeurs d'influence** : par exemple la température, qui modifie la vitesse d'une réaction enzymatique et donc la couleur obtenue au bout d'un temps donné ; il faut la maîtriser (bain-marie à 37 °C).

## 4. Qualifier une méthode

- La **spécificité** : une méthode est spécifique si elle ne réagit qu'avec le mesurande. Un dosage enzymatique du glucose (par la glucose oxydase) est spécifique du glucose ; un dosage chimique des sucres réducteurs réagit avec le glucose, mais aussi avec le maltose, le lactose, le galactose…
- Le **seuil de détectabilité** : plus petite quantité que la méthode peut détecter. En dessous, le résultat est « non détecté », ce qui ne veut pas dire « absent ».
- L'**intervalle de mesure** : domaine de valeurs dans lequel la méthode donne un résultat fiable. Au-dessus, il faut diluer l'échantillon.

## Exemple guidé

Une procédure demande : « Prélever 1,00 mL de sérum, ajouter environ 3 mL de réactif, incuber 10 min à 37 °C, lire l'absorbance. »

1. **Étapes de mesure** : prélèvement du sérum, durée et température d'incubation, lecture.
2. **Instruments** : pipette jaugée de 1 mL (ou micropipette) pour le sérum ; une pipette graduée suffit pour le réactif, « environ » indiquant qu'il est en excès.
3. **Point critique** : le prélèvement du sérum.
4. **Grandeurs d'influence** : température et durée, à maîtriser par un bain-marie et un chronomètre.

## Les pièges

- Écrire une concentration sans préciser l'entité et la matrice.
- Souffler la dernière goutte d'une pipette jaugée « ex ».
- Utiliser une éprouvette pour un volume qui doit être précis.
