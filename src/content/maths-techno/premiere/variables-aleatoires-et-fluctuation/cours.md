---
titre: "Comment décrire un gain aléatoire et la fluctuation d'un échantillon ?"
court: "Variables aléatoires et fluctuation"
description: "Mathématiques première voie technologique, probabilités : variable aléatoire discrète, événements {X = a} et {X ≤ a}, loi de probabilité, espérance et interprétation, loi de Bernoulli et son espérance, simulation d'échantillons de taille n en Python, fluctuation d'échantillonnage, écart-type des fréquences de l'ordre de 1/√n, intervalles p ± ks. Exercices corrigés. Mathématiques première technologique."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**L'espérance n'est pas forcément une valeur que X peut prendre.** Si un jeu donne une espérance de gain de −0,40 €, on ne perd jamais exactement 40 centimes en une partie : on gagne ou on perd des sommes précises. L'espérance est la moyenne des gains sur un très grand nombre de parties."
pdf:
  cours: /pdf/maths-techno/premiere/variables-aleatoires-et-fluctuation-cours.pdf
  fiche: /pdf/maths-techno/premiere/variables-aleatoires-et-fluctuation-fiche.pdf
  exercices: /pdf/maths-techno/premiere/variables-aleatoires-et-fluctuation-exercices.pdf
---

## Ce que tu vas comprendre

Dans un jeu, le gain dépend du hasard ; dans un sondage, la proportion observée change d'un échantillon à l'autre. Une **variable aléatoire** associe un nombre à chaque issue d'une expérience. Ce chapitre apprend à écrire sa loi, à calculer son **espérance** (sa valeur moyenne à long terme) et à observer, par simulation, comment la fréquence d'un échantillon **fluctue** autour de la probabilité.

## L'idée : la moyenne des parties

Si tu joues un million de fois au même jeu, ton gain moyen par partie se stabilise vers un nombre : l'**espérance**. Positive, le jeu est favorable au joueur ; négative, il est favorable à l'organisateur. Les casinos vivent de l'espérance négative des joueurs.

## Les mots du sujet

<div class="encadre">

- **Variable aléatoire** $X$ : nombre qui dépend du résultat d'une expérience aléatoire (gain, nombre de succès).
- **Loi de probabilité** de $X$ : tableau donnant chaque valeur possible $x_i$ et sa probabilité $P(X = x_i)$.
- **Espérance** $E(X)$ : moyenne des valeurs pondérées par leurs probabilités.
- **Loi de Bernoulli** de paramètre $p$ : $X$ vaut 1 (succès) avec la probabilité $p$, 0 (échec) avec $1 - p$.
- **Échantillon** de taille $n$ : résultats de $n$ répétitions indépendantes d'une expérience.

</div>

## 1. Loi de probabilité

Un jeu : on paie 2 € et on lance un dé. On gagne 10 € si on obtient 6, 3 € si on obtient 5, rien sinon. Le gain net $X$ (gain moins mise) :

| $x_i$ | 8 | 1 | −2 |
|---|---|---|---|
| $P(X = x_i)$ | 1/6 | 1/6 | 4/6 |

La somme des probabilités vaut 1.

**Lire les notations** : $\{X = 8\}$ est l'événement « gagner 8 € net » ; $\{X \le 1\}$ est l'événement « gagner au plus 1 € » : $P(X \le 1) = \dfrac{1}{6} + \dfrac{4}{6} = \dfrac{5}{6}$.

## 2. Espérance

$$
E(X) = x_1 P(X = x_1) + x_2 P(X = x_2) + \dots
$$

Pour le jeu : $E(X) = 8 \times \dfrac{1}{6} + 1 \times \dfrac{1}{6} - 2 \times \dfrac{4}{6} = \dfrac{8 + 1 - 8}{6} = \dfrac{1}{6} \approx 0{,}17$.

**Interprétation** : sur un grand nombre de parties, le joueur gagne en moyenne environ 17 centimes par partie : le jeu lui est (légèrement) **favorable**. Un jeu est **équitable** si $E(X) = 0$.

## 3. La loi de Bernoulli

Une variable de Bernoulli de paramètre $p$ a pour loi :

| $x_i$ | 1 | 0 |
|---|---|---|
| $P(X = x_i)$ | $p$ | $1 - p$ |

Son espérance vaut $E(X) = 1 \times p + 0 \times (1 - p) = p$.

**Reconnaître** : toute situation à deux issues codées 1 (succès) et 0 (échec) : une pièce défectueuse ou non, un électeur qui vote pour A ou non, un tir réussi ou raté.

## 4. Simuler des échantillons

`random()` renvoie un nombre au hasard entre 0 et 1 ; la condition `random() < p` est vraie avec la probabilité $p$.

```python
from random import random

def frequence(n, p):
    succes = 0
    for i in range(n):
        if random() < p:
            succes = succes + 1
    return succes / n

liste = [frequence(100, 0.3) for k in range(500)]
```

La fonction simule un échantillon de taille $n$ et renvoie la **fréquence** des succès ; la liste contient les fréquences de 500 échantillons.

## 5. La fluctuation d'échantillonnage

D'un échantillon à l'autre, la fréquence observée **varie** autour de $p$ : c'est la **fluctuation d'échantillonnage**. Sur un histogramme des 500 fréquences, on observe :

- les fréquences sont regroupées autour de $p$ ;
- si $s$ est l'**écart-type** de la série des fréquences, environ **68 %** des fréquences sont dans l'intervalle $[p - s ; p + s]$, environ **95 %** dans $[p - 2s ; p + 2s]$ et presque toutes (99,7 %) dans $[p - 3s ; p + 3s]$ ;
- $s$ est de l'ordre de $\dfrac{1}{\sqrt{n}}$ (plus précisément environ $\dfrac{\sqrt{p(1-p)}}{\sqrt{n}}$) : plus l'échantillon est grand, plus les fréquences sont **resserrées**.

Pour **diviser la dispersion par 2**, il faut multiplier la taille de l'échantillon par **4** ; pour la diviser par $k$, par $k^2$.

**Interpréter une observation** : une fréquence à moins de $2s$ de $p$ est une situation **fréquente** dans le cadre du modèle ; à plus de $3s$, c'est une situation **rare**, qui peut faire douter du modèle (pièce truquée, machine déréglée).

## Exemple guidé

Une machine produit 10 % de pièces défectueuses. Sur 500 échantillons simulés de 100 pièces, l'écart-type des fréquences vaut $s = 0{,}03$. Un contrôle trouve 19 pièces défectueuses sur 100. Que penser ?

1. **Intervalle à $3s$** : $[0{,}10 - 0{,}09 ; 0{,}10 + 0{,}09] = [0{,}01 ; 0{,}19]$.
2. **Observation** : 0,19 est à la limite de cet intervalle, à $3s$ de $p$.
3. **Conclusion** : situation **rare** si la machine fonctionne normalement ; on peut soupçonner un dérèglement et refaire un contrôle.

## Les pièges

- Oublier de retirer la mise dans le calcul d'un gain net.
- Croire que l'espérance est une valeur que l'on obtient à chaque partie.
- Penser qu'un échantillon deux fois plus grand divise la dispersion par 2.
