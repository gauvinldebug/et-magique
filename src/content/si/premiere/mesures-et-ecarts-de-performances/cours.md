---
titre: "Mesurer et comparer : écarts de performances"
court: "Mesures et écarts"
description: "Quantifier les écarts de performances en SI première : performance attendue (cahier des charges), mesurée et simulée, ordre de grandeur, appareils de mesure et raccordement, erreurs de mesure, valeur moyenne, écart type, incertitude, écart absolu et écart relatif, choix des critères de comparaison et interprétation des écarts. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 9
publie: 2026-11-28T22:02:00
video:
  youtube: ""
piege: "**Un écart relatif se calcule par rapport à la valeur de référence.** On divise par la valeur attendue (ou celle à laquelle on se compare), pas par la valeur mesurée. Changer de référence change le pourcentage."
pdf:
  cours: /pdf/si/premiere/mesures-et-ecarts-de-performances-cours.pdf
  fiche: /pdf/si/premiere/mesures-et-ecarts-de-performances-fiche.pdf
  exercices: /pdf/si/premiere/mesures-et-ecarts-de-performances-exercices.pdf
suivant: innover-et-imaginer-une-solution
---

## Ce que tu vas comprendre

Le cahier des charges d'un drone demande 20 minutes d'autonomie. La simulation annonce 22 minutes, l'essai réel donne 18 minutes. Le drone est-il conforme ? Le modèle est-il bon ? Toute la démarche de l'ingénieur repose sur cette comparaison entre trois valeurs, et sur la façon de mesurer et chiffrer leurs écarts.

## L'idée : les trois domaines

On compare toujours trois mondes :

- le **domaine du client**, avec la performance **attendue** (le cahier des charges) ;
- le **domaine du laboratoire**, avec la performance **mesurée** sur le produit réel ;
- le **domaine de la simulation**, avec la performance **simulée** sur le modèle numérique.

<div class="encadre">

| Écart entre | Ce qu'il révèle |
|---|---|
| attendu et mesuré | le produit répond-il au besoin ? |
| mesuré et simulé | le modèle est-il fidèle ? |
| attendu et simulé | la solution imaginée peut-elle convenir ? |

</div>

## Avant de mesurer : l'ordre de grandeur

Avant toute mesure, on **prévoit l'ordre de grandeur** : une batterie de 12 V, un moteur de quelques dizaines de watts, un courant de quelques ampères. Cela permet de choisir le **calibre** de l'appareil, de repérer immédiatement une mesure aberrante et de travailler **en sécurité**.

## Appareils et raccordement

- Le **voltmètre** se branche **en dérivation**, aux bornes du composant.
- L'**ampèremètre** se branche **en série**, dans la branche.
- Le **wattmètre** combine les deux.
- Un **capteur** associé à une carte ou à un smartphone permet d'**acquérir** une grandeur dans le temps (vitesse, accélération, température).

On respecte le protocole, on coupe l'alimentation avant de câbler, on commence sur le plus grand calibre.

## Les erreurs de mesure

Une mesure n'est jamais parfaite :

- les **erreurs aléatoires** changent d'une mesure à l'autre (lecture, bruit, conditions) : on les réduit en **répétant** les mesures ;
- les **erreurs systématiques** décalent toutes les mesures dans le même sens (appareil mal réglé, capteur mal placé, résistance des fils) : répéter ne les supprime pas, il faut corriger le protocole.

## Traiter une série de mesures

<div class="encadre">

Pour $n$ mesures $x_1, \dots, x_n$ :

- la **valeur moyenne** : $\bar{x} = \dfrac{x_1 + \dots + x_n}{n}$ ;
- l'**écart type** $s$, calculé par le tableur ou la calculatrice, qui mesure la **dispersion** des valeurs autour de la moyenne ;
- l'**incertitude** sur la moyenne, de l'ordre de $\dfrac{s}{\sqrt{n}}$, et le résultat s'écrit $x = \bar{x} \pm u$, avec son unité.

</div>

Un tableau et un graphique bien choisis rendent ces résultats lisibles : on y voit immédiatement les valeurs isolées et les tendances.

## Écart absolu et écart relatif

<div class="encadre">

- **Écart absolu** : $\Delta = |x_{\text{mesuré}} - x_{\text{référence}}|$, dans l'unité de la grandeur.
- **Écart relatif** :

$$\varepsilon = \dfrac{|x_{\text{mesuré}} - x_{\text{référence}}|}{x_{\text{référence}}}$$

exprimé en pourcentage.

</div>

L'écart relatif permet de comparer des grandeurs différentes : 2 mm d'écart sur une pièce de 10 mm, c'est énorme (20 %) ; sur un pont de 100 m, c'est négligeable.

## Interpréter un écart

Un chiffre ne suffit pas : il faut **chercher les causes**.

- Écart **mesuré / simulé** : le modèle néglige peut-être un frottement, un échauffement, une perte dans les câbles ; ou ses paramètres (masse, rendement) sont mal estimés. On **recale** le modèle.
- Écart **attendu / mesuré** : le produit ne répond pas au cahier des charges ; on modifie la solution, la commande ou les composants.
- On choisit des **critères de comparaison** pertinents : une autonomie, une vitesse maximale, un temps de réponse, une précision.

Un modèle est **validé** lorsque l'écart avec la mesure est jugé acceptable pour l'usage visé, par exemple moins de 5 %.

## Exemple guidé

Pour le drone : attendu 20 min, simulé 22 min, mesuré 18 min. Calcule les écarts et conclus.

1. **Attendu / mesuré** : $\varepsilon = \dfrac{|18 - 20|}{20} = 0{,}10$, soit **10 %** en dessous du cahier des charges.
2. **Mesuré / simulé** : en prenant la mesure comme référence, $\varepsilon = \dfrac{|22 - 18|}{18} \approx 0{,}22$, soit **22 %**.
3. **Interprétation** : le modèle est trop optimiste. Il néglige sans doute le vent, la baisse de tension de la batterie en fin de décharge, ou sous-estime la masse.
4. **Conclusion** : <mark>le drone n'est pas conforme (10 % sous l'attendu) et le modèle n'est pas validé (22 % d'écart) : il faut d'abord recaler le modèle, puis s'en servir pour améliorer le drone</mark>.

## Les pièges

- **Diviser par la mauvaise valeur** dans l'écart relatif : on divise par la référence choisie.
- **Donner un résultat sans unité** ou sans incertitude.
- **Croire qu'un modèle est faux dès qu'il y a un écart** : tout modèle simplifie ; la question est de savoir si l'écart est acceptable.
- **Répéter les mesures pour corriger une erreur systématique** : cela ne change rien.
- **Mesurer sans prévoir l'ordre de grandeur** : on risque un mauvais calibre et une mesure aberrante non détectée.
