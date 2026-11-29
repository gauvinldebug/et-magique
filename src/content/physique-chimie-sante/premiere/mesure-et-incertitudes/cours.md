---
titre: "Comment exprimer le résultat d'une mesure ?"
court: "Mesure et incertitudes"
description: "Physique-chimie pour la santé première ST2S : variabilité d'une mesure, série de mesures indépendantes, histogramme, moyenne, écart-type, incertitude-type, chiffres significatifs, comparaison à une valeur de référence. Exercices corrigés. Physique-chimie pour la santé première ST2S."
ordre: 1
publie: 2026-11-28T16:01:00
video:
  youtube: ""
piege: "**L'écart-type n'est pas l'incertitude sur la moyenne.** L'écart-type σ décrit la dispersion des mesures individuelles. Quand on donne la moyenne de N mesures, son incertitude-type est plus petite : u = σ ÷ √N. Plus on fait de mesures, plus la moyenne est fiable."
pdf:
  cours: /pdf/physique-chimie-sante/premiere/mesure-et-incertitudes-cours.pdf
  fiche: /pdf/physique-chimie-sante/premiere/mesure-et-incertitudes-fiche.pdf
  exercices: /pdf/physique-chimie-sante/premiere/mesure-et-incertitudes-exercices.pdf
suivant: quantite-de-matiere-et-concentrations
---

## Ce que tu vas comprendre

Prends ta tension trois fois de suite : tu n'obtiendras presque jamais trois fois le même résultat. Ce n'est pas forcément une erreur : toute mesure **varie** un peu. Ce chapitre montre comment exploiter une série de mesures, comment chiffrer la confiance qu'on accorde au résultat (l'**incertitude-type**) et comment décider si un résultat est compatible avec une valeur de référence, par exemple une valeur normale d'analyse médicale.

## L'idée : le tir sur cible

Imagine des fléchettes lancées sur une cible. Elles ne tombent pas toutes au même endroit : elles forment un nuage autour d'un point. Le centre du nuage, c'est la **moyenne** ; la taille du nuage, c'est l'**écart-type**. Un bon instrument et un bon protocole resserrent le nuage.

## Les mots du sujet

<div class="encadre">

- **Mesurande** : grandeur que l'on veut mesurer (une masse, un volume, une température).
- **Mesures indépendantes** : mesures répétées dans les mêmes conditions, chacune sans tenir compte des autres.
- **Moyenne** : somme des valeurs divisée par leur nombre ; c'est la meilleure estimation de la valeur.
- **Écart-type σ** : indicateur de la dispersion des valeurs autour de la moyenne.
- **Incertitude-type u** : estimation de l'écart probable entre le résultat donné et la valeur vraie, inconnue.

</div>

## 1. La variabilité d'une mesure

Les sources de variabilité sont nombreuses :

- **l'instrument** : sa précision (graduations d'une éprouvette, résolution d'un thermomètre) ;
- **le protocole** : façon de lire (erreur de parallaxe), température de la salle, moment de la mesure ;
- **l'opérateur** : deux personnes ne lisent pas exactement de la même façon ;
- **le mesurande lui-même** : la tension d'une personne varie réellement d'une minute à l'autre.

Changer d'instrument ou améliorer le protocole réduit la dispersion : une pipette jaugée donne des volumes beaucoup plus resserrés qu'une éprouvette graduée.

## 2. Exploiter une série de mesures

Avec N mesures x₁, x₂, …, x_N :

<div class="etape o">

- **Histogramme** : on regroupe les valeurs par intervalles et on trace des barres dont la hauteur est le nombre de mesures dans chaque intervalle. On voit la forme de la répartition, souvent « en cloche » autour de la moyenne.
- **Moyenne** : $\bar{x} = \dfrac{x_1 + x_2 + \dots + x_N}{N}$.
- **Écart-type** : calculé par la calculatrice ou un tableur (fonction ECARTYPE). Environ deux tiers des mesures se situent entre $\bar{x} - \sigma$ et $\bar{x} + \sigma$.

</div>

## 3. L'incertitude-type

Pour une série de N mesures indépendantes, l'incertitude-type sur la moyenne s'évalue de façon **statistique** :

$$
u(\bar{x}) = \frac{\sigma}{\sqrt{N}}
$$

Pour une **mesure unique**, on l'évalue à partir des caractéristiques de l'instrument (souvent indiquées par le fabricant ou liées à la graduation).

Le résultat s'écrit : **x = valeur ± u, avec l'unité**. Par exemple, m = 12,4 g ± 0,1 g.

## 4. Les chiffres significatifs

Les chiffres significatifs sont tous les chiffres d'un nombre en partant du premier chiffre non nul à gauche : 0,0250 a trois chiffres significatifs (2, 5 et 0).

- L'incertitude-type s'écrit en général avec **un ou deux chiffres significatifs**.
- La valeur est arrondie **au même rang** que l'incertitude : 12,437 g avec u = 0,1 g s'écrit 12,4 g.
- Un résultat calculé ne peut pas être plus précis que les données utilisées : on garde le nombre de chiffres significatifs de la donnée la moins précise.

## 5. Comparer à une valeur de référence

En santé, on compare souvent une mesure à une valeur de référence (glycémie normale, température normale du corps). On calcule l'écart entre le résultat et la référence, et on le compare à l'incertitude-type :

<div class="etape o">

- Si l'écart est **petit devant u** (de l'ordre de deux fois u au plus), le résultat est **compatible** avec la référence.
- Si l'écart est **grand devant u**, le résultat n'est **pas compatible** : soit la mesure a un problème, soit la valeur est réellement différente (et cela peut avoir un sens médical).

</div>

## Exemple guidé

On mesure cinq fois le volume délivré par une pipette de 10 mL : 10,02 ; 9,98 ; 10,01 ; 9,99 ; 10,00 mL. La calculatrice donne σ = 0,016 mL.

1. **Moyenne** : (10,02 + 9,98 + 10,01 + 9,99 + 10,00) ÷ 5 = **10,00 mL**.
2. **Incertitude-type** : u = 0,016 ÷ √5 ≈ 0,007 mL.
3. **Résultat** : V = 10,000 mL ± 0,007 mL.
4. **Comparaison** : l'écart à 10 mL est nul : le résultat est compatible avec l'indication du fabricant.

## Les pièges

- Donner un résultat sans unité ou sans incertitude.
- Écrire trop de chiffres : 12,43721 g avec une balance au dixième n'a pas de sens.
- Croire qu'une valeur différente de la référence est forcément fausse : il faut la comparer à l'incertitude.
