---
titre: "Fonction affine, fonction carré et systèmes"
court: "Affine et carré"
description: "Mathématiques seconde bac pro, algèbre et analyse : fonction affine, droite représentative, coefficient directeur et ordonnée à l'origine, équation réduite y = ax + b, sens de variation selon le signe de a, pente et taux d'accroissement, détermination à partir de deux points, droites parallèles, système de deux équations à deux inconnues résolu graphiquement, fonction carré et parabole, fonction kx², résolution de f(x) = c et f(x) < c. Exercices corrigés. Mathématiques, seconde bac pro."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Le coefficient directeur se calcule « vertical sur horizontal », dans cet ordre.** $a = \\dfrac{y_B - y_A}{x_B - x_A}$. Si tu inverses, tu obtiens $\\dfrac{1}{a}$, et ta droite n'a plus du tout la même pente."
pdf:
  cours: /pdf/maths-pro/seconde/fonction-affine-et-fonction-carre-cours.pdf
  fiche: /pdf/maths-pro/seconde/fonction-affine-et-fonction-carre-fiche.pdf
  exercices: /pdf/maths-pro/seconde/fonction-affine-et-fonction-carre-exercices.pdf
suivant: calculs-commerciaux-et-financiers
---

## Ce que tu vas comprendre

Un abonnement avec un prix fixe et un prix par unité, une rampe d'accès qui monte régulièrement, une distance de freinage qui grimpe très vite avec la vitesse : on rencontre partout deux fonctions de référence, la **fonction affine** et la **fonction carré**. Ce chapitre t'apprend à les **tracer**, à les **reconnaître**, à trouver l'expression d'une fonction affine, à résoudre graphiquement un **système** et à résoudre des équations du type $f(x) = c$.

## L'idée : la ligne droite et la courbe en U

Une fonction affine augmente (ou diminue) **du même montant** à chaque pas : sa courbe est une **droite**. La fonction carré, elle, accélère : passer de 1 à 2 fait gagner 3, passer de 9 à 10 fait gagner 19 ; sa courbe est une **parabole** en forme de U.

## Les mots du sujet

<div class="encadre">

- **Fonction affine** : fonction définie par $f(x) = ax + b$, où $a$ et $b$ sont des nombres réels.
- **Coefficient directeur** $a$ : variation de $f(x)$ quand $x$ augmente de 1 ; il donne la **pente** de la droite.
- **Ordonnée à l'origine** $b$ : valeur de $f(0)$, ordonnée du point où la droite coupe l'axe vertical.
- **Équation réduite** d'une droite non verticale : $y = ax + b$.
- **Système de deux équations à deux inconnues** : deux équations que les mêmes nombres $x$ et $y$ doivent vérifier en même temps.
- **Fonction carré** : fonction définie par $f(x) = x^2$ ; sa courbe est une **parabole**.

</div>

## 1. La fonction affine et sa droite

La courbe de $f(x) = ax + b$ est une **droite** d'équation $y = ax + b$.

- $b$ se lit sur l'axe vertical : la droite passe par $(0 ; b)$ ;
- $a$ se lit en se déplaçant : quand on avance de 1 vers la droite, on monte de $a$ (ou on descend si $a < 0$).

**Sens de variation** :

| Signe de $a$ | Droite | Fonction |
|---|---|---|
| $a > 0$ | monte | croissante |
| $a < 0$ | descend | décroissante |
| $a = 0$ | horizontale | constante |

Cas particuliers : si $b = 0$, la fonction est **linéaire** (proportionnalité) ; si $a = 0$, elle est **constante**.

**Pour tracer** une droite, deux points suffisent : on calcule deux images, on place les points, on les relie.

## 2. Le coefficient directeur, une pente

Avec deux points $A(x_A ; y_A)$ et $B(x_B ; y_B)$ de la droite :

$$a = \\dfrac{y_B - y_A}{x_B - x_A}$$

C'est un **taux d'accroissement** : l'augmentation de $y$ pour une augmentation de 1 de $x$. Dans un repère orthonormé, il représente la **pente** : une rampe de pente 0,05 monte de 5 cm pour 1 m parcouru à l'horizontale, soit 5 %.

**Trouver l'expression** d'une fonction affine à partir de deux nombres et de leurs images :

1. on calcule $a$ avec la formule ;
2. on trouve $b$ en remplaçant les coordonnées d'un point dans $y = ax + b$.

Exemple : $f(2) = 7$ et $f(5) = 16$. $a = \dfrac{16 - 7}{5 - 2} = 3$. Puis $7 = 3 \times 2 + b$, donc $b = 1$. Ainsi $f(x) = 3x + 1$.

**Droites parallèles** : deux droites d'équations $y = ax + b$ et $y = a'x + b'$ sont parallèles si et seulement si elles ont **le même coefficient directeur** : $a = a'$.

## 3. Résoudre graphiquement un système

Un système comme

$$\begin{cases} y = 2x + 1 \\ y = -x + 7 \end{cases}$$

se résout graphiquement : on trace les deux droites ; la solution est le couple de **coordonnées du point d'intersection**. Ici, les droites se coupent en $(2 ; 5)$ : la solution est $x = 2$, $y = 5$. On vérifie : $2 \times 2 + 1 = 5$ et $-2 + 7 = 5$.

Deux droites parallèles et distinctes ne se coupent pas : le système n'a **pas de solution**.

Dans un problème : on traduit deux conditions par deux équations, puis on lit l'intersection (à la main, à la calculatrice ou avec un grapheur).

## 4. La fonction carré

$f(x) = x^2$ est définie sur $\mathbb{R}$.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $x^2$ | 9 | 4 | 1 | 0 | 1 | 4 | 9 |

- sa courbe est une **parabole** de sommet $(0 ; 0)$, symétrique par rapport à l'axe vertical ;
- elle est **décroissante** sur $]-\infty ; 0]$ et **croissante** sur $[0 ; +\infty[$ ;
- son **minimum** est 0, atteint en $x = 0$ ;
- un carré est toujours **positif ou nul**.

**La fonction** $x \mapsto kx^2$ :

- si $k > 0$, la parabole est tournée vers le **haut** (en U), plus resserrée si $k$ est grand ;
- si $k < 0$, elle est tournée vers le **bas** (en ∩), avec un **maximum** en 0.

Exemple : la distance de freinage d'un véhicule sur route sèche est souvent modélisée par $d(v) = kv^2$ : quand la vitesse double, la distance est multipliée par 4.

## 5. Résoudre f(x) = c et f(x) < c

**Fonction affine** : on résout par le calcul (chapitre du premier degré) ou on lit les abscisses des points de la droite situés à la hauteur $c$ (ou en dessous).

**Fonction** $kx^2$ : on isole $x^2$ puis on cherche les nombres dont le carré vaut ce résultat.

$$2x^2 = 50 \iff x^2 = 25 \iff x = 5 \text{ ou } x = -5$$

Graphiquement, on trace la parabole et la droite horizontale $y = c$ et on lit les abscisses des points d'intersection. Pour $x^2 < 25$, on lit les abscisses des points de la parabole situés **sous** la droite : $x \in ]-5 ; 5[$.

Dans un problème concret, une seule solution a souvent du sens (une vitesse ou une longueur est positive).

## Exemple guidé

Une entreprise de location de bennes propose : **offre 1** : 60 € de livraison + 15 € par jour ; **offre 2** : 25 € par jour sans frais de livraison.

1. **Fonctions** : $f_1(x) = 15x + 60$ et $f_2(x) = 25x$, avec $x$ le nombre de jours.
2. **Nature** : $f_1$ affine ($a = 15$, $b = 60$), $f_2$ linéaire ($a = 25$). Les deux sont croissantes.
3. **Système** : on cherche $x$ et $y$ tels que $y = 15x + 60$ et $y = 25x$.
4. **Intersection** : $25x = 15x + 60$, donc $10x = 60$ et $x = 6$ ; $y = 150$. Les droites se coupent en $(6 ; 150)$.
5. **Lecture** : avant 6 jours, la droite de $f_2$ est en dessous : l'offre 2 est moins chère ; après 6 jours, c'est l'offre 1.
6. **Réponse** : pour une location de plus de 6 jours, on choisit l'offre 1 ; pour exactement 6 jours, les deux coûtent 150 €.

## Les pièges

- Inverser le calcul du coefficient directeur (horizontal sur vertical).
- Confondre $b$ (ordonnée à l'origine) et le point où la droite coupe l'axe horizontal.
- Oublier la solution **négative** de $x^2 = c$, ou la garder alors qu'elle n'a pas de sens dans le problème.
- Croire que $x^2$ peut être négatif.
- Penser que deux droites de même coefficient directeur se coupent : elles sont **parallèles**.
