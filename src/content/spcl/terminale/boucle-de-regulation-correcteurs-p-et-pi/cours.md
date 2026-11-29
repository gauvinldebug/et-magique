---
titre: "Comment garder une grandeur stable malgré les perturbations ?"
court: "Régulation continue P et PI"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : boucle de régulation (capteur-transmetteur, régulateur, actionneur, procédé), grandeur réglée, grandeur réglante, perturbations, consigne et mesure, écart, schéma fonctionnel, caractéristique statique d'un procédé stable, régulation tout ou rien à un et deux seuils, régulation continue, correcteur proportionnel, gain du correcteur, point de fonctionnement et écart statique, correcteur proportionnel intégral (PI), critères de performance (précision, rapidité, stabilité), écart statique, temps de réponse à 5 %, premier dépassement, programmation sur microcontrôleur. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 23
publie: 2026-11-28T19:23:00
video:
  youtube: ""
piege: "**Un correcteur proportionnel seul laisse presque toujours un écart statique.** Pour que l'actionneur fournisse une action, il faut un écart non nul entre consigne et mesure. Augmenter le gain réduit cet écart mais rend le système moins stable ; c'est l'action intégrale qui l'annule."
pdf:
  cours: /pdf/spcl/terminale/boucle-de-regulation-correcteurs-p-et-pi-cours.pdf
  fiche: /pdf/spcl/terminale/boucle-de-regulation-correcteurs-p-et-pi-fiche.pdf
  exercices: /pdf/spcl/terminale/boucle-de-regulation-correcteurs-p-et-pi-exercices.pdf
suivant: transferts-thermiques-echangeurs-et-chaudieres
---

## Ce que tu vas comprendre

En première, la régulation se faisait en **tout ou rien** : chauffage allumé ou éteint. Elle est simple, mais la grandeur oscille autour de la consigne. La **régulation continue** dose l'action selon l'écart : un peu de chauffe si l'écart est petit, beaucoup s'il est grand. Ce chapitre décrit une **boucle de régulation**, définit ses grandeurs, introduit les correcteurs **proportionnel** (P) et **proportionnel intégral** (PI), et les critères qui jugent une régulation : **précision**, **rapidité**, **stabilité**.

## L'idée : le conducteur et la pédale

Un conducteur veut rouler à 90 km/h. S'il appuie sur l'accélérateur proportionnellement à l'écart de vitesse, il n'atteint jamais tout à fait 90 dans une montée : il faut un écart pour qu'il appuie. Un bon conducteur, voyant que l'écart dure, appuie un peu plus avec le temps : c'est l'action intégrale, qui finit par annuler l'écart.

## Les mots du sujet

<div class="encadre">

- **Grandeur réglée** : celle qu'on veut maintenir (température d'un bain, niveau d'une cuve).
- **Grandeur réglante** : celle sur laquelle agit l'actionneur (puissance de chauffe, débit d'entrée).
- **Perturbation** : grandeur extérieure qui modifie la grandeur réglée (température ambiante, débit de soutirage).
- **Consigne** $w$ : valeur souhaitée ; **mesure** $x$ : valeur réelle donnée par le capteur ; **écart** $\varepsilon = w - x$.
- **Régulateur** : élément qui compare mesure et consigne et calcule la commande de l'actionneur.

</div>

## 1. La boucle de régulation

On la représente par un schéma fonctionnel :

1. le **capteur-transmetteur** mesure la grandeur réglée ;
2. le **régulateur** compare la mesure à la consigne et calcule une **commande** ;
3. l'**actionneur** (résistance chauffante, vanne, pompe) agit sur la grandeur réglante ;
4. le **procédé** répond, en subissant les perturbations.

La mesure revient au régulateur : c'est une **boucle fermée**. Exemple : régulation du niveau d'une cuve, grandeur réglée le niveau, grandeur réglante le débit d'entrée, perturbation le débit de sortie, actionneur une vanne.

## 2. La caractéristique statique du procédé

On ouvre la boucle, on impose une valeur constante de la grandeur réglante, on attend la stabilisation, et on note la valeur de la grandeur réglée. En répétant, on trace la **caractéristique statique** du procédé : grandeur réglée en fonction de la grandeur réglante, pour une perturbation donnée. Un procédé **stable** atteint toujours une valeur d'équilibre. Si la perturbation change, la caractéristique se décale.

## 3. Rappel : le tout ou rien

À un seuil, la grandeur oscille vite autour de la consigne ; avec deux seuils (hystérésis), elle oscille plus lentement entre les seuils. Dans les deux cas, la grandeur n'est jamais stable, mais le système est simple et peu coûteux.

## 4. Le correcteur proportionnel

La commande est proportionnelle à l'écart :

$$
Y = Y_0 + K_p \times \varepsilon
$$

où $K_p$ est le **gain** du correcteur et $Y_0$ une valeur de base. La **caractéristique statique du régulateur** est une droite de pente $K_p$.

Le **point de fonctionnement** est l'intersection de cette droite avec la caractéristique statique du procédé : c'est l'état d'équilibre atteint. En général, il ne correspond pas exactement à la consigne : il reste un **écart statique** $\varepsilon_s$.

- Augmenter $K_p$ **réduit** l'écart statique et rend la réponse **plus rapide**.
- Mais un $K_p$ trop grand provoque des **dépassements** et des oscillations : le système devient **instable**.
- Si la perturbation change, le point de fonctionnement **se déplace** et l'écart statique change.

## 5. Le correcteur proportionnel intégral

On ajoute à l'action proportionnelle une action qui **cumule** l'écart au cours du temps. Tant qu'il reste un écart, cette action augmente ou diminue la commande. À l'équilibre, l'écart est donc **nul** : le correcteur PI **annule l'écart statique**. Une action intégrale trop forte augmente le dépassement et peut ralentir la stabilisation.

## 6. Les critères de performance

On étudie la réponse du système bouclé à un **échelon** de consigne (on change brusquement $w$) ou de perturbation, et on mesure :

- la **précision** : l'**écart statique** une fois l'équilibre atteint ;
- la **rapidité** : le **temps de réponse à 5 %**, durée au bout de laquelle la grandeur reste dans une bande de ±5 % autour de sa valeur finale ;
- la **stabilité** : la valeur du **premier dépassement**, en pourcentage de la variation finale.

## 7. Sur un microcontrôleur

Un correcteur P se programme en quelques lignes : lire la mesure, calculer l'écart, calculer la commande, la limiter entre 0 et 100 %, l'envoyer à l'actionneur (par exemple en modulation de largeur d'impulsion pour une résistance chauffante). On complète le programme fourni en écrivant la ligne de calcul de la commande et en choisissant $K_p$.

## Exemple guidé

Régulation P d'un bain à 40 °C. Caractéristique du procédé : $\theta = 20 + 0{,}40\,P$ (θ en °C, P en % de puissance). Régulateur : $P = 10 \times (40 - \theta)$.

1. **Point de fonctionnement** : $\theta = 20 + 0{,}40 \times 10\,(40 - \theta) = 20 + 160 - 4\,\theta$, donc $5\,\theta = 180$ et $\theta = 36$ °C.
2. **Écart statique** : $40 - 36 = 4$ °C.
3. **Avec $K_p = 40$** : $\theta = 20 + 16\,(40 - \theta)$, $17\,\theta = 660$, $\theta \approx 38{,}8$ °C, écart 1,2 °C.
4. **Avec un PI** : écart statique nul.

## Les pièges

- Confondre grandeur réglée et grandeur réglante.
- Croire qu'un correcteur P atteint exactement la consigne.
- Augmenter le gain sans limite : instabilité.
- Mesurer le temps de réponse à la première arrivée à la consigne au lieu de l'entrée définitive dans la bande de 5 %.
