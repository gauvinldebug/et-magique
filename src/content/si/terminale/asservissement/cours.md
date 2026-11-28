---
titre: "Les systèmes asservis"
court: "L'asservissement"
description: "Les systèmes asservis en SI terminale : boucle ouverte et boucle fermée, consigne, comparateur, écart, correcteur, capteur de retour, et les trois performances (stabilité, précision, rapidité, temps de réponse à 5 %), avec l'image du conducteur. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 3
publie: 2026-11-28T05:03:00
video:
  youtube: ""
piege: "**Augmenter le gain d'un correcteur ne rend pas tout meilleur.** Le système devient plus rapide et plus précis, mais aussi plus instable : il peut osciller ou dépasser fortement la consigne."
pdf:
  cours: /pdf/si/terminale/asservissement-cours.pdf
  fiche: /pdf/si/terminale/asservissement-fiche.pdf
  exercices: /pdf/si/terminale/asservissement-exercices.pdf
suivant: information-numerique
---

## Le problème

Un régulateur de vitesse doit maintenir la voiture à 110 km/h, en montée comme en descente. Un four doit rester à 180 °C, porte ouverte ou fermée. Commander le moteur ou la résistance « à l'aveugle » ne suffit pas. Comment garantir la valeur voulue malgré les perturbations ?

## L'idée : le conducteur

Un **conducteur** regarde le compteur (capteur), compare avec la vitesse voulue (consigne), et appuie plus ou moins sur l'accélérateur (correcteur). C'est exactement une boucle d'asservissement : mesurer, comparer, corriger, recommencer.

## Les mots du sujet

<div class="encadre">

- **Consigne** : valeur voulue.
- **Grandeur de sortie** : valeur réelle obtenue.
- **Écart** (ou erreur) : consigne − mesure.
- **Correcteur** : élabore la commande à partir de l'écart.
- **Perturbation** : action extérieure qui modifie la sortie (pente, vent, ouverture de porte).

</div>

## 1. Boucle ouverte, boucle fermée

En **boucle ouverte**, on envoie une commande sans vérifier le résultat : un grille-pain réglé sur 3 minutes. En **boucle fermée**, un **capteur** mesure la sortie et la renvoie vers un **comparateur** : le système corrige en permanence.

<div class="etape o">

Consigne → comparateur → correcteur → préactionneur et actionneur → sortie.
Sortie → capteur → retour vers le comparateur.

</div>

## 2. Les trois performances

| Performance | Question | Critère |
|---|---|---|
| Stabilité | la sortie se stabilise-t-elle ? | pas d'oscillation durable, dépassement limité |
| Précision | atteint-elle la consigne ? | écart statique |
| Rapidité | en combien de temps ? | temps de réponse à 5 % |

Le **temps de réponse à 5 %** est le temps au bout duquel la sortie reste dans une bande de ± 5 % autour de sa valeur finale.

## 3. Le correcteur proportionnel

Le plus simple : commande = K × écart. Plus K est grand, plus la réaction est forte : le système est plus rapide et l'écart final plus faible, mais le risque de **dépassement** et d'**oscillation** augmente. Le réglage est un compromis. D'autres correcteurs ajoutent une action **intégrale**, qui annule l'écart statique.

## Exemple guidé

Un four reçoit une consigne de 200 °C. Il atteint 190 °C et s'y stabilise après 12 min. Il était passé à 95 % de sa valeur finale à 8 min et n'en est plus sorti.

1. **Stabilité** : il se stabilise, il est stable.
2. **Précision** : écart statique = 200 − 190 = 10 °C, soit 5 %.
3. **Rapidité** : temps de réponse à 5 % ≈ 8 min.
4. **Amélioration** : un correcteur avec action intégrale annulerait l'écart de 10 °C.

## Les pièges

- Croire qu'une boucle ouverte peut compenser une perturbation.
- Confondre la consigne et la valeur atteinte.
- Mesurer le temps de réponse au premier passage à 95 %, sans vérifier que la sortie reste dans la bande.
- Penser qu'un gain plus élevé améliore toutes les performances.
