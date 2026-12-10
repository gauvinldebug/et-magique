---
titre: Fonctions et modélisation
court: Fonctions et modèles
description: Fonction, image et antécédent, lecture graphique, fonctions affines et coefficient directeur, fonctions carré et inverse, résolution graphique pour comparer deux offres, expliquées avec le compteur d'un taxi, avec des exercices corrigés pas à pas. Première, maths du tronc commun.
ordre: 3
publie: 2026-11-23T02:22:00
video:
  youtube: ""
piege: >-
  **Une fonction affine n'est pas forcément proportionnelle.** $f(x) = 1{,}5x + 4$ ne double pas quand $x$ double, à cause de la prise en charge de 4. Seule $f(x) = ax$ (droite passant par l'origine) traduit une situation de proportionnalité.
pdf:
  cours: /pdf/maths/premiere-tronc-commun/fonctions-et-modeles-cours.pdf
  fiche: /pdf/maths/premiere-tronc-commun/fonctions-et-modeles-fiche.pdf
  exercices: /pdf/maths/premiere-tronc-commun/fonctions-et-modeles-exercices.pdf
suivant: suites-et-modelisation
---

## Le problème

Le taxi A facture 4 € de prise en charge, puis 1,50 € par kilomètre. Le taxi B ne prend rien au départ, mais facture 2 € par kilomètre. Quel taxi choisir selon la distance ?

## L'idée : le compteur du taxi

Quand tu montes dans un taxi, le compteur affiche déjà un montant : la **prise en charge**. Puis, à chaque kilomètre, il ajoute **toujours la même somme**.

C'est une **fonction affine** : un point de départ (l'**ordonnée à l'origine**) et une pente constante (le **coefficient directeur**). Sur un graphique, c'est une droite.

## Fonctions

<div class="encadre">

Une **fonction** $f$ associe à chaque nombre $x$ un **unique** nombre $f(x)$, son **image**. Si $f(a) = k$, on dit que $a$ est un **antécédent** de $k$.

La **courbe** de $f$ est l'ensemble des points $(x\,;f(x))$. Résoudre $f(x) = k$ graphiquement, c'est lire les abscisses des points de la courbe à la hauteur $k$.

</div>

Avec le taxi A, le prix d'une course de $x$ kilomètres est $A(x) = 1{,}5x + 4$. L'**image** de 10 est $A(10) = 15 + 4 = 19$ : dix kilomètres coûtent 19 €. Dans l'autre sens, chercher un **antécédent** de 16, c'est chercher la distance qui coûte 16 € : $1{,}5x + 4 = 16$ donne $x = 8$ km. Calculer une image, c'est remplacer ; chercher un antécédent, c'est résoudre une équation (ou lire le graphique).

## Fonctions affines

<div class="encadre">

$f(x) = ax + b$. Sa courbe est une **droite**.

- $b = f(0)$ est l'**ordonnée à l'origine** (la prise en charge).
- $a$ est le **coefficient directeur** (le prix au kilomètre) : $\corange{a = \frac{f(x_2) - f(x_1)}{x_2 - x_1}}$.
- Si $a > 0$, $f$ est croissante ; si $a < 0$, décroissante.

</div>

Le coefficient directeur a toujours une **unité** et un sens concret : ici, des euros par kilomètre. C'est ce qu'on ajoute à chaque fois que $x$ augmente de 1. L'ordonnée à l'origine est la valeur au départ, quand $x = 0$. Une fonction affine avec $b = 0$, comme celle du taxi B, est **linéaire** : elle traduit une situation de proportionnalité.

**Retrouver la formule à partir de deux points.** Si l'on connaît deux points de la droite, on calcule d'abord $a$ avec la formule ci-dessus (écart des ordonnées divisé par écart des abscisses), puis $b$ en remplaçant l'un des points dans $f(x) = ax + b$. L'exemple guidé applique cette méthode.

## Fonctions carré et inverse

<div class="encadre">

- **Carré** : $f(x) = x^2$. Sa courbe est une **parabole**, décroissante sur $]-\infty\,;0]$ et croissante sur $[0\,;+\infty[$. Elle modélise des aires, des distances de freinage.
- **Inverse** : $f(x) = \frac{1}{x}$ ($x \ne 0$). Sa courbe est une **hyperbole**. Elle modélise des quantités inversement proportionnelles (temps de trajet selon la vitesse).

</div>

Ces deux fonctions ne sont **pas** affines : leur courbe n'est pas une droite, et ce qu'elles ajoutent à chaque pas n'est pas constant.

- **La distance de freinage** d'une voiture est à peu près proportionnelle au **carré** de la vitesse. Si la vitesse double, la distance de freinage est multipliée par $2^2 = 4$, et pas par 2. C'est pour cela qu'un petit excès de vitesse a de grandes conséquences.
- **Le temps de trajet** pour 120 km vaut $\dfrac{120}{v}$ heures : 2 h à 60 km/h, 1 h à 120 km/h. Doubler la vitesse **divise** le temps par 2. Plus on va vite, moins on gagne : passer de 60 à 90 km/h fait gagner 40 minutes, passer de 90 à 120 km/h n'en fait gagner que 20.

## Résoudre graphiquement une inéquation

Résoudre $f(x) < g(x)$, c'est chercher les abscisses des points où la courbe de $f$ est **en dessous** de celle de $g$. On repère d'abord les points d'intersection, puis on lit de quel côté chaque courbe passe au-dessus.

## Exemple guidé

Une salle de sport facture 7 € pour 2 séances et 13 € pour 5 séances, avec un tarif affine. Trouve la formule du prix.

1. **Points connus** : $f(2) = 7$ et $f(5) = 13$.
2. **Coefficient directeur** : $a = \dfrac{13 - 7}{5 - 2} = \dfrac{6}{3} = 2$. Chaque séance coûte 2 €.
3. **Ordonnée à l'origine** : $f(2) = 2 \times 2 + b = 7$, donc $b = 3$. C'est le prix fixe d'inscription.
4. **Vérification** : $f(5) = 2 \times 5 + 3 = 13$.
5. **Conclusion** : <mark>$f(x) = 2x + 3$, soit 3 € d'inscription et 2 € par séance</mark>.

## Retour au problème

Le prix vaut $A(x) = 1{,}5x + 4$ pour le taxi A et $B(x) = 2x$ pour le taxi B, où $x$ est la distance en km.

$A(x) < B(x) \iff 1{,}5x + 4 < 2x \iff 4 < 0{,}5x \iff x > 8$. Les deux droites se croisent au point $(8\,;16)$.

<mark>Pour moins de 8 km, le taxi B est moins cher ; au-delà de 8 km, c'est le taxi A</mark>.

La suite : [suites et modélisation](/maths/premiere-tronc-commun/suites-et-modelisation/cours/). Pour revoir les bases : [généralités sur les fonctions](/maths/seconde/generalites-sur-les-fonctions/cours/).

## Les pièges

- **Inverser la formule du coefficient directeur** : on divise l'écart des **ordonnées** par l'écart des **abscisses**, pas l'inverse.
- **Croire qu'une fonction affine est proportionnelle** : c'est le cas seulement si $b = 0$ (le taxi B, pas le taxi A).
- **Dire que $x^2$ est toujours croissante** : elle décroît sur les nombres négatifs.
- **Calculer $\frac{1}{0}$** : la fonction inverse n'est pas définie en 0.
- **Lire une intersection sans unités** : $(8\,;16)$ veut dire 8 km et 16 €, il faut le dire.
