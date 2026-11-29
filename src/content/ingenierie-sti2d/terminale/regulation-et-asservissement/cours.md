---
titre: "Comment un système garde-t-il la valeur qu'on lui demande ?"
court: "Régulation et asservissement"
description: "Ingénierie, innovation et développement durable, terminale STI2D : système en boucle ouverte et en boucle fermée, consigne, grandeur réglée, perturbation, capteur, comparateur, écart, correcteur, actionneur, schéma-bloc d'une boucle, différence entre régulation et asservissement, régulation tout ou rien et hystérésis, correction proportionnelle, performances (stabilité, précision, rapidité, dépassement, temps de réponse à 5 %), réglage d'un point de fonctionnement. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Un système en boucle ouverte ne sait pas s'il a atteint son objectif.** Un grille-pain chauffe pendant un temps fixé, qu'il fasse chaud ou froid dans la cuisine. Sans capteur qui mesure le résultat et le compare à la consigne, aucune correction n'est possible."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/regulation-et-asservissement-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/regulation-et-asservissement-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/regulation-et-asservissement-exercices.pdf
suivant: representation-et-description-de-l-information
---

## Ce que tu vas comprendre

Le régulateur de vitesse d'une voiture, le thermostat d'un chauffage, le maintien de la pression dans un réseau d'eau : tous gardent une grandeur au plus près d'une **consigne**, même quand des **perturbations** la font varier. Ce chapitre explique la **boucle fermée**, ses constituants, la différence entre **régulation** et **asservissement**, et les **performances** qu'on attend d'un système réglé.

## L'idée : la douche

Tu règles le mitigeur, tu touches l'eau, elle est trop froide, tu tournes un peu vers le chaud, tu vérifies encore. Ta main est le **capteur**, ton cerveau **compare** à la température voulue et décide, ton bras est l'**actionneur**. Si quelqu'un tire la chasse d'eau (perturbation), tu corriges. Tu fais une boucle fermée.

## Les mots du sujet

<div class="encadre">

- **Consigne** : valeur demandée (20 °C, 90 km/h).
- **Grandeur réglée** (ou de sortie) : valeur réelle qu'on veut maîtriser.
- **Perturbation** : cause extérieure qui modifie la sortie (vent, pente, fenêtre ouverte).
- **Écart** (ou erreur) : consigne moins mesure.
- **Correcteur** : élément qui calcule la commande à partir de l'écart.
- **Boucle ouverte** : commande sans mesure du résultat. **Boucle fermée** : la sortie est mesurée et comparée à la consigne.

</div>

## 1. Boucle ouverte et boucle fermée

En **boucle ouverte**, on envoie une commande et on espère le bon résultat : simple et bon marché, mais aveugle aux perturbations. En **boucle fermée**, un **capteur** mesure la sortie, un **comparateur** calcule l'écart, un **correcteur** élabore la commande, un **actionneur** agit sur le système.

Le schéma-bloc d'une boucle fermée :

consigne → **comparateur** (+ consigne, − mesure) → écart → **correcteur** → commande → **actionneur et système** → sortie, avec un retour par le **capteur** vers le comparateur. Les perturbations entrent au niveau du système.

## 2. Régulation ou asservissement

- **Régulation** : la consigne est **fixe** et le rôle principal est de **compenser les perturbations**. Exemple : maintenir une serre à 22 °C.
- **Asservissement** : la consigne **varie** et la sortie doit la **suivre**. Exemple : un bras de robot qui suit une trajectoire, une antenne qui suit un satellite.

## 3. Deux façons de corriger

**Tout ou rien (TOR)** : la commande est soit maximale, soit nulle. Un thermostat de radiateur allume à 19,5 °C et coupe à 20,5 °C. Cet écart volontaire, l'**hystérésis**, évite que le relais claque sans arrêt. La température oscille autour de la consigne.

**Proportionnel** : la commande est proportionnelle à l'écart, $u = K_p \times \varepsilon$. Plus on est loin de la consigne, plus on agit fort. Augmenter $K_p$ rend le système plus **rapide** et plus **précis**, mais trop grand, il provoque des **oscillations** et peut le rendre **instable**. On ajoute souvent des actions **intégrale** (qui annule l'écart restant) et **dérivée** (qui anticipe) : c'est le correcteur PID, réglé avec un logiciel ou par essais.

## 4. Les performances

On les lit sur la **réponse à un échelon** (la consigne passe brusquement d'une valeur à une autre) :

| Performance | Ce qu'on mesure | Ce qu'on veut |
|---|---|---|
| **Stabilité** | la sortie se stabilise-t-elle ? | oui, sans oscillations durables |
| **Précision** | écart restant en régime établi (erreur statique) | faible ou nulle |
| **Rapidité** | temps de réponse à 5 % : instant à partir duquel la sortie reste dans ± 5 % de sa valeur finale | court |
| **Dépassement** | valeur maximale au-delà de la valeur finale, en % | limité |

Ces critères sont souvent **contradictoires** : un réglage très rapide dépasse davantage. Le cahier des charges fixe le compromis.

## Exemple guidé

On teste le régulateur de vitesse d'un vélo électrique. Consigne 25 km/h. La vitesse monte, atteint 27,5 km/h à 3 s, puis se stabilise à 24,5 km/h. Elle reste entre 23,3 et 25,7 km/h à partir de 6 s. Le cahier des charges impose : dépassement ≤ 15 %, erreur ≤ 1 km/h, temps de réponse ≤ 8 s.

1. **Dépassement** : $\dfrac{27{,}5 - 24{,}5}{24{,}5} \approx 12$ % : conforme.
2. **Précision** : $25 - 24{,}5 = 0{,}5$ km/h : conforme.
3. **Rapidité** : bande à ± 5 % de 24,5 km/h, soit de 23,3 à 25,7 km/h, atteinte définitivement à 6 s : conforme.
4. **Conclusion** : le réglage respecte le cahier des charges ; une action intégrale annulerait les 0,5 km/h restants.

## Les pièges

- Confondre consigne et mesure.
- Calculer le dépassement par rapport à la consigne au lieu de la valeur finale.
- Croire qu'augmenter le gain améliore toujours le système.
- Oublier l'hystérésis dans un réglage tout ou rien.
