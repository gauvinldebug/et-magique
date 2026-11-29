---
titre: "Statistique à deux variables : nuage de points et ajustement affine"
court: "Statistique à 2 variables"
description: "Mathématiques première bac pro, groupements A, B et C : série statistique à deux variables quantitatives, nuage de points, ajustement affine par la méthode des moindres carrés avec un outil numérique, équation réduite de la droite d'ajustement, interpolation et extrapolation, coefficient de détermination R², pertinence d'un ajustement, corrélation et causalité. Exercices corrigés. Mathématiques, première bac pro."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Une forte corrélation ne prouve pas une cause.** Dans une ville, les ventes de glaces et le nombre de coups de soleil augmentent ensemble, avec un $R^2$ proche de 1. Les glaces ne donnent pas de coups de soleil : c'est le **soleil** qui fait monter les deux. Le coefficient de détermination mesure si les points sont **alignés**, pas **pourquoi**."
pdf:
  cours: /pdf/maths-pro/premiere/statistique-a-deux-variables-cours.pdf
  fiche: /pdf/maths-pro/premiere/statistique-a-deux-variables-fiche.pdf
  exercices: /pdf/maths-pro/premiere/statistique-a-deux-variables-exercices.pdf
suivant: probabilites-conditionnelles
---

## Ce que tu vas comprendre

La consommation d'énergie d'un bâtiment baisse-t-elle avec l'isolation ? La distance de freinage augmente-t-elle avec la vitesse ? Pour étudier le lien entre **deux grandeurs**, on place les données dans un **nuage de points**, on cherche la **droite** qui passe au plus près de ces points, et on l'utilise pour **prévoir**. Ce chapitre t'apprend à faire cet **ajustement affine** avec la calculatrice ou le tableur, et à juger s'il est **pertinent**.

## L'idée : tendre un fil au milieu des points

Imagine des clous plantés un peu en désordre sur une planche, mais qui suivent à peu près une ligne. Tu tends un fil pour qu'il passe **au plus près** de tous les clous. Ce fil, c'est la droite d'ajustement : elle résume la tendance et permet de deviner où se trouverait un clou supplémentaire.

## Les mots du sujet

<div class="encadre">

- **Série statistique à deux variables** : liste de couples $(x_i ; y_i)$ observés sur les mêmes individus (année et consommation, vitesse et distance).
- **Nuage de points** : ensemble des points de coordonnées $(x_i ; y_i)$ dans un repère.
- **Ajustement affine** : remplacement du nuage par une droite d'équation $y = ax + b$.
- **Méthode des moindres carrés** : méthode qui choisit la droite rendant **la plus petite possible** la somme des carrés des écarts verticaux entre les points et la droite.
- **Interpoler** : estimer une valeur **à l'intérieur** de la plage des données.
- **Extrapoler** : estimer une valeur **en dehors** de cette plage (souvent dans le futur).
- **Coefficient de détermination** $R^2$ : nombre entre 0 et 1 qui mesure la qualité de l'ajustement affine.

</div>

## 1. Le nuage de points

On place chaque couple $(x_i ; y_i)$ dans un repère, la variable explicative $x$ en abscisse. On observe la **forme** du nuage :

- les points sont **à peu près alignés** : un ajustement affine est envisageable ;
- les points dessinent une **courbe** : un ajustement affine n'est pas adapté ;
- les points sont **dispersés** sans forme : pas de lien simple.

Le **point moyen** $G(\bar{x} ; \bar{y})$ a pour coordonnées les moyennes des $x_i$ et des $y_i$ ; la droite des moindres carrés passe toujours par lui.

## 2. La droite des moindres carrés

On ne calcule pas cette droite à la main : la **calculatrice** (mode statistique, « régression linéaire ») ou le **tableur** (fonctions `DROITEREG`, `PENTE` et `ORDONNEE.ORIGINE`, ou une courbe de tendance sur le graphique) donnent directement $a$ et $b$.

On indique toujours **quel ajustement** est fait : en général, $y$ en fonction de $x$, ce qui donne $y = ax + b$.

Le nom « moindres carrés » vient de la méthode : pour chaque point, on mesure l'écart vertical avec la droite, on l'élève au carré, et on choisit la droite pour laquelle la **somme** de ces carrés est la plus petite.

## 3. Interpoler et extrapoler

Une fois l'équation obtenue, on remplace $x$ par la valeur voulue.

- **Interpolation** : assez fiable, puisqu'on reste dans la zone observée.
- **Extrapolation** : plus risquée, car rien ne garantit que la tendance continue. Une baisse régulière de consommation ne peut pas durer indéfiniment : la consommation ne deviendra jamais négative.

On peut aussi chercher la valeur de $x$ pour un $y$ donné : on résout $ax + b = y$.

## 4. Le coefficient de détermination

La calculatrice ou le tableur donnent aussi $R^2$ (c'est le carré du coefficient de corrélation $r$).

| Valeur de $R^2$ | Interprétation |
|---|---|
| proche de 1 (par exemple 0,95 ou plus) | points très proches de la droite : ajustement **pertinent** |
| entre 0,7 et 0,9 environ | tendance affine nette mais imparfaite |
| proche de 0 | pas de lien affine : ajustement **non pertinent** |

Les seuils dépendent du domaine ; l'important est de **comparer** et de regarder aussi le nuage.

## 5. Corrélation ou causalité ?

Un $R^2$ proche de 1 indique une **corrélation** : les deux grandeurs varient ensemble. Cela ne prouve pas que l'une **cause** l'autre :

- une **troisième** grandeur peut expliquer les deux (le soleil pour les glaces et les coups de soleil) ;
- le lien peut être une **coïncidence** sur la période observée ;
- le sens de la cause peut être **inverse** de celui qu'on imagine.

Pour parler de cause, il faut une **explication** physique, technique ou économique, ou une expérience contrôlée.

## Exemple guidé

Une entreprise relève sa consommation d'électricité (en MWh) depuis qu'elle a commencé à rénover ses ateliers. Rang de l'année $x$ : 1 à 6 ; consommation $y$ : 52 ; 50 ; 49 ; 46 ; 45 ; 42.

1. **Nuage** : les points descendent de façon presque régulière : un ajustement affine semble adapté.
2. **Droite des moindres carrés** (calculatrice) : $y \approx -1{,}94x + 54{,}13$.
3. **Qualité** : $R^2 \approx 0{,}981$, très proche de 1 : l'ajustement est pertinent.
4. **Interprétation de** $a$ : la consommation baisse d'environ 1,94 MWh par an.
5. **Extrapolation pour l'année 8** : $y \approx -1{,}94 \times 8 + 54{,}13 \approx 38{,}6$ MWh, à condition que la rénovation se poursuive au même rythme.
6. **Objectif de 35 MWh** : $-1{,}94x + 54{,}13 = 35$ donne $x \approx 9{,}9$, donc vers l'année 10.
7. **Prudence** : la baisse est liée aux travaux, mais aussi peut-être à des hivers plus doux ou à une baisse d'activité. La corrélation ne suffit pas à le prouver.

## Les pièges

- Faire un ajustement affine sur un nuage **courbé**.
- Extrapoler très loin sans esprit critique.
- Croire qu'un $R^2$ proche de 1 prouve une **cause**.
- Inverser $x$ et $y$ dans la calculatrice.
- Arrondir trop tôt $a$ et $b$ avant de calculer une prévision.
