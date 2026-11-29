---
titre: Introduction aux fonctions
court: Introduction aux fonctions
description: Une grandeur qui dépend d'une autre, tableau de valeurs, formule, représentation graphique, lire une image et un antécédent, expliqués avec la courbe de température d'une journée, avec des exercices corrigés pas à pas. 4e maths.
ordre: 11
suivant: statistiques
publie: 2026-11-23T01:14:00
video:
  youtube: ""
piege: >-
  **Sur un graphique, l'heure se lit en bas, la température à gauche.** Pour une image, on part de l'axe horizontal et on lit sur l'axe vertical. Pour un antécédent, c'est l'inverse. Se tromper de sens donne un résultat absurde.
pdf:
  cours: /pdf/maths/4e/introduction-aux-fonctions-cours.pdf
  fiche: /pdf/maths/4e/introduction-aux-fonctions-fiche.pdf
  exercices: /pdf/maths/4e/introduction-aux-fonctions-exercices.pdf
---

## Le problème

Une station météo relève la température toutes les deux heures. Il faisait 4 °C à 6 h, 15 °C à 14 h, et 8 °C à 22 h. Quelle température faisait-il à 10 h ? À quelle heure a-t-il fait 12 °C ? Un **graphique** répond aux deux questions d'un coup d'oeil.

## L'idée : la courbe de température

À chaque heure de la journée correspond **une seule** température : la température **dépend** de l'heure. Les mathématiciens disent que la température est une **fonction** de l'heure.

On peut décrire cette fonction de trois façons :

- un **tableau** (les relevés de la station) ;
- un **graphique** (la courbe de la journée) ;
- une **formule** (quand on en a une).

## Tableau de valeurs

<div class="encadre">

Un **tableau de valeurs** donne, pour quelques valeurs de la grandeur de départ, la valeur de la grandeur qui en dépend.

| Heure | 6 | 10 | 14 | 18 | 22 |
|---|---|---|---|---|---|
| Température (°C) | 4 | 11 | 15 | 12 | 8 |

</div>

On dit que 11 est l'**image** de 10, et que 10 est un **antécédent** de 11.

## Formule

<div class="encadre">

Quand on connaît une formule, on calcule l'image en **remplaçant**. On note $\cbleu{f}(\corange{x})$ le résultat obtenu à partir de $\corange{x}$.

Exemple : le prix de $\corange{x}$ kg de pommes à 2,50 € le kg est $\cbleu{f}(\corange{x}) = 2{,}5\corange{x}$. Pour 4 kg : $\cbleu{f}(4) = 10$ €.

</div>

## Représentation graphique

<div class="encadre">

Dans un repère, on place les points dont l'**abscisse** est la grandeur de départ et l'**ordonnée** la grandeur qui en dépend, puis on les relie.

- **Lire une image** : on part de la valeur sur l'axe horizontal, on monte jusqu'à la courbe, on lit sur l'axe vertical.
- **Lire un antécédent** : on part de la valeur sur l'axe vertical, on va horizontalement jusqu'à la courbe, on lit sur l'axe horizontal. Il peut y en avoir plusieurs, ou aucun.

</div>


## La notation $f : x \mapsto$

On note une fonction avec une lettre, souvent $f$. L'écriture $f : x \mapsto 3x - 2$ se lit « $f$ est la fonction qui à $x$ associe $3x - 2$ ». Elle dit la même chose que $f(x) = 3x - 2$.

- **Image** de 4 : $f(4) = 3 \times 4 - 2 = 10$. On écrit $f : 4 \mapsto 10$.
- Un nombre n'a **qu'une seule image**, mais une image peut avoir **plusieurs antécédents**.

## Construire un tableau et une courbe à partir d'une formule

Pour $g(x) = x^2 - 2$, on choisit des valeurs de $x$ régulièrement espacées et on calcule :

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $g(x)$ | $2$ | $-1$ | $-2$ | $-1$ | $2$ |

On place les points $(-2\,;\,2)$, $(-1\,;\,-1)$… puis on les relie par une courbe **lisse**, sans règle : la fonction ne fait pas de « coins ». Ici, 2 a deux antécédents, $-2$ et $2$, et $-2$ n'en a qu'un seul, 0.

Le tableur fait ce travail très vite : on écrit les $x$ dans une colonne et la formule `=A2^2-2` dans la colonne voisine, puis on l'étire.

## Exemple guidé

Pour $h(x) = 5 - 2x$, calcule l'image de $-3$ et trouve l'antécédent de $1$.

1. **Image** : on remplace $x$ par $-3$. $h(-3) = 5 - 2 \times (-3) = 5 + 6 = 11$.
2. **Antécédent** : on cherche $x$ tel que $h(x) = 1$, c'est une équation.
3. **Résoudre** : $5 - 2x = 1$, donc $-2x = -4$, donc $x = 2$.
4. **Vérifier** : $h(2) = 5 - 4 = 1$.
5. **Conclusion** : <mark>l'image de $-3$ est 11, et l'antécédent de 1 est 2</mark>.

## Retour au problème

Le tableau donne directement : <mark>à 10 h, il faisait 11 °C</mark>.

Pour 12 °C, on cherche les antécédents de 12. La courbe passe par 12 °C deux fois : **en montant**, entre 10 h et 14 h (vers 11 h), et **en redescendant**, à 18 h. <mark>Il a fait 12 °C deux fois dans la journée</mark>.

En 3e, on étudiera des familles précises : les [fonctions linéaires et affines](/maths/3e/fonctions-lineaires-et-affines/cours/).

## Les pièges

- **Confondre image et antécédent** : l'image se lit sur l'axe **vertical**, l'antécédent sur l'axe **horizontal**.
- **Écrire $f(4) = 10$ à l'envers** : c'est « l'image de 4 est 10 », pas « l'image de 10 est 4 ».
- **Croire qu'il y a un seul antécédent** : une courbe peut passer plusieurs fois à la même hauteur.
- **Relier les points à la règle** : entre deux points, la courbe n'est pas forcément droite.
