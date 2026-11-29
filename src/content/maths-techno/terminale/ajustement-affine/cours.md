---
titre: "Comment résumer un nuage de points par une droite pour prévoir ?"
court: "Ajustement affine"
description: "Mathématiques terminale voie technologique, statistiques : séries statistiques à deux variables, nuage de points, point moyen, ajustement affine, méthode des moindres carrés, droite de régression à la calculatrice, interpolation et extrapolation, changement de variable pour se ramener à un ajustement affine, programmation en Python. Exercices corrigés. Mathématiques terminale technologique."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Une droite d'ajustement n'est valable que là où elle a été construite.** Prévoir à l'intérieur de la plage des données (interpolation) est raisonnable. Prévoir loin en dehors (extrapolation) suppose que la tendance continue, ce que rien ne garantit : on le dit toujours avec prudence."
pdf:
  cours: /pdf/maths-techno/terminale/ajustement-affine-cours.pdf
  fiche: /pdf/maths-techno/terminale/ajustement-affine-fiche.pdf
  exercices: /pdf/maths-techno/terminale/ajustement-affine-exercices.pdf
suivant: probabilites-conditionnelles-et-independance
---

## Ce que tu vas comprendre

Quand on relève deux grandeurs sur les mêmes individus (la taille et la masse, le prix et les ventes, l'année et la consommation), on obtient une **série statistique à deux variables**. Ce chapitre montre comment la représenter, comment la résumer par une **droite** quand les points sont presque alignés, et comment se servir de cette droite pour **estimer** ou **prévoir**.

## L'idée : tendre une ficelle à travers les points

Imagine des clous plantés un peu n'importe comment le long d'une direction. Tu tends une ficelle qui passe « au plus près » de tous les clous, sans forcément en toucher un seul. Cette ficelle, c'est la **droite d'ajustement** : elle ne décrit pas chaque point, elle décrit la **tendance**.

## Les mots du sujet

<div class="encadre">

- **Série à deux variables** : liste de couples $(x_i ; y_i)$ mesurés sur les mêmes individus.
- **Nuage de points** : l'ensemble des points $M_i(x_i ; y_i)$ dans un repère.
- **Point moyen** $G(\bar{x} ; \bar{y})$ : $\bar{x}$ est la moyenne des $x_i$, $\bar{y}$ celle des $y_i$.
- **Ajustement affine** : remplacer le nuage par une droite $y = ax + b$.
- **Résidu** : écart vertical $y_i - (a x_i + b)$ entre un point et la droite.
- **Interpolation** : estimation à l'intérieur de la plage des $x_i$ ; **extrapolation** : au-delà.

</div>

## 1. Représenter : le nuage de points

On place chaque couple $(x_i ; y_i)$ dans un repère, la variable explicative en abscisse. On regarde la forme du nuage :

- points à peu près **alignés** : un ajustement affine est pertinent ;
- points dessinant une **courbe** : une droite serait un mauvais résumé ;
- points **dispersés sans forme** : pas de lien simple entre les deux grandeurs.

Le **point moyen** $G(\bar{x} ; \bar{y})$ est le « centre de gravité » du nuage. Toute bonne droite d'ajustement passe par lui.

## 2. Ajuster : la méthode des moindres carrés

Plusieurs droites semblent convenir. Pour en choisir une seule, on mesure l'erreur commise par la droite $y = ax + b$ sur chaque point, le **résidu** $y_i - (a x_i + b)$, et on additionne leurs **carrés** :

$$
S(a ; b) = \sum_{i=1}^{n} \big(y_i - (a x_i + b)\big)^2
$$

On élève au carré pour que les écarts positifs et négatifs ne se compensent pas, et pour pénaliser davantage les gros écarts. La **droite des moindres carrés** (ou droite de régression de $y$ en $x$) est celle qui rend $S$ **le plus petit possible**. Elle passe par le point moyen $G$.

**En pratique**, ses coefficients $a$ et $b$ s'obtiennent à la **calculatrice** ou au **tableur** (menu « régression linéaire », fonction `DROITEREG`). On les arrondit comme demandé par l'énoncé.

**En Python**, on peut calculer $S$ pour une droite donnée et comparer deux droites :

```python
def somme_carres(X, Y, a, b):
    s = 0
    for i in range(len(X)):
        s = s + (Y[i] - (a * X[i] + b))**2
    return s
```

La droite qui donne la plus petite valeur est la meilleure des deux au sens des moindres carrés.

## 3. Utiliser la droite : estimer et prévoir

Une fois l'équation $y = ax + b$ trouvée :

- pour **estimer $y$** connaissant $x$, on calcule $ax + b$ ;
- pour **trouver $x$** donnant un $y$ voulu, on résout $ax + b = y$.

Si la valeur de $x$ est dans la plage des données, c'est une **interpolation**, plutôt fiable. Si elle est en dehors, c'est une **extrapolation** : on suppose que la tendance continue, hypothèse à signaler.

## 4. Quand le nuage n'est pas droit : le changement de variable

Si le nuage a une forme de courbe, on peut parfois le « redresser » en transformant une variable :

- croissance de type exponentiel : on pose $z = \log(y)$ ; si les points $(x ; z)$ sont alignés, on ajuste $z = ax + b$, puis $y = 10^{ax+b}$ ;
- forme parabolique : on pose $u = x^2$ et on ajuste $y$ en fonction de $u$ ;
- grandeur partagée : on pose $u = \dfrac{1}{t}$.

On fait l'ajustement affine sur les nouvelles variables, puis on revient aux grandeurs de départ.

## Exemple guidé

Le chiffre d'affaires d'un site de vente (en milliers d'euros) selon le rang de l'année :

| Rang $x_i$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| CA $y_i$ | 42 | 47 | 51 | 58 | 62 |

1. **Point moyen** : $\bar{x} = 3$ ; $\bar{y} = \dfrac{42 + 47 + 51 + 58 + 62}{5} = 52$. $G(3 ; 52)$.
2. **Droite** (calculatrice) : $y = 5{,}1x + 36{,}7$. Vérification : $5{,}1 \times 3 + 36{,}7 = 52$, elle passe bien par $G$.
3. **Prévision** pour le rang 8 : $5{,}1 \times 8 + 36{,}7 = 77{,}5$ milliers d'euros, extrapolation à prendre avec prudence.
4. **Seuil** : $5{,}1x + 36{,}7 \geq 80$ donne $x \geq 8{,}5$ environ ; le CA dépasserait 80 000 € au rang 9.

## Les pièges

- Ajuster par une droite un nuage visiblement courbé.
- Oublier de revenir à la variable de départ après un changement de variable.
- Présenter une extrapolation lointaine comme une certitude.
- Inverser les rôles de $x$ et $y$ en lisant la calculatrice.
