---
titre: "Résoudre graphiquement f(x) = g(x) et f(x) ≥ g(x)"
court: "Résolution graphique"
description: "Mathématiques première bac pro, groupements A, B et C : résolution graphique ou à l'aide d'un outil numérique d'équations de la forme f(x) = g(x) et d'inéquations de la forme f(x) ≥ g(x), lecture des abscisses des points d'intersection, position relative de deux courbes, balayage pour encadrer une solution, interprétation dans un problème concret. Exercices corrigés. Mathématiques, première bac pro."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**Les solutions se lisent sur l'axe des abscisses.** Quand deux courbes se coupent au point $(4 ; 120)$, la solution de $f(x) = g(x)$ est $x = 4$, pas 120. L'ordonnée 120 est la **valeur commune** des deux fonctions, utile pour interpréter, mais ce n'est pas la solution."
pdf:
  cours: /pdf/maths-pro/premiere/resolution-graphique-cours.pdf
  fiche: /pdf/maths-pro/premiere/resolution-graphique-fiche.pdf
  exercices: /pdf/maths-pro/premiere/resolution-graphique-exercices.pdf
suivant: polynomes-du-second-degre
---

## Ce que tu vas comprendre

Deux offres de prix, deux réservoirs qui se vident, la température d'un four et celle d'une pièce : on veut savoir **quand** deux grandeurs sont égales, ou **quand** l'une dépasse l'autre. Quand les calculs sont trop compliqués, on lit la réponse **sur un graphique**. Ce chapitre t'apprend à résoudre graphiquement $f(x) = g(x)$ et $f(x) \geq g(x)$, et à encadrer une solution par **balayage**.

## L'idée : deux routes sur une carte

Les courbes de $f$ et $g$ sont deux routes. Là où elles se **croisent**, les deux fonctions ont la même valeur. Là où la route de $f$ passe **au-dessus** de celle de $g$, $f$ est plus grande. Il suffit de lire, sur l'axe horizontal, **où** se trouvent ces croisements et ces portions.

## Les mots du sujet

<div class="encadre">

- $\mathcal{C}_f$ et $\mathcal{C}_g$ : courbes représentatives des fonctions $f$ et $g$, définies sur un même intervalle.
- **Point d'intersection** : point commun aux deux courbes.
- **Position relative** : on dit que $\mathcal{C}_f$ est au-dessus de $\mathcal{C}_g$ sur un intervalle si $f(x) \geq g(x)$ pour tout $x$ de cet intervalle.
- **Ensemble des solutions** : ensemble de toutes les valeurs de $x$ qui vérifient l'équation ou l'inéquation, souvent noté $S$.
- **Balayage** : méthode qui teste des valeurs de $x$ de plus en plus rapprochées pour encadrer une solution.

</div>

## 1. Résoudre f(x) = g(x)

Méthode :

1. tracer (ou utiliser) les deux courbes $\mathcal{C}_f$ et $\mathcal{C}_g$ dans le même repère ;
2. repérer les **points d'intersection** ;
3. lire leurs **abscisses** : ce sont les solutions.

Il peut y avoir **zéro**, **une** ou **plusieurs** solutions. Une lecture graphique donne en général une valeur **approchée** : on écrit « $x \approx 3{,}2$ » et on peut vérifier par le calcul.

Cas particulier connu : si $g$ est constante ($g(x) = c$), on retrouve la résolution de $f(x) = c$ vue en seconde : la courbe de $g$ est la droite horizontale d'équation $y = c$.

## 2. Résoudre f(x) ≥ g(x)

1. repérer les portions de l'intervalle où $\mathcal{C}_f$ est **au-dessus** de $\mathcal{C}_g$ (ou la touche) ;
2. lire les **abscisses** correspondantes ;
3. écrire l'ensemble des solutions avec des **intervalles**.

Pour $f(x) > g(x)$ (inégalité stricte), on **exclut** les abscisses des points d'intersection : crochets ouverts. Pour $f(x) \geq g(x)$, on les **inclut** : crochets fermés.

Pour $f(x) \leq g(x)$, on regarde où $\mathcal{C}_f$ est **en dessous**.

Si les solutions forment plusieurs morceaux, on les réunit avec le symbole $\cup$ : par exemple $S = [0 ; 2] \cup [5 ; 8]$.

## 3. Avec un outil numérique

- **Grapheur ou calculatrice** : on trace les deux courbes et on utilise la fonction « intersection » pour obtenir les coordonnées précises.
- **Tableur** : on calcule $f(x)$ et $g(x)$ en colonnes pour des valeurs de $x$ régulières, et on repère quand l'écart $f(x) - g(x)$ change de signe.
- **Balayage** : si l'on sait qu'une solution existe entre 2 et 3, on teste 2 ; 2,1 ; 2,2… jusqu'au changement de signe de $f(x) - g(x)$, puis on recommence avec un pas de 0,01.

```python
def balayage(f, g, a, pas):
    x = a
    while f(x) - g(x) < 0:
        x = x + pas
    return x
```

Cette fonction renvoie la première valeur, avec le pas choisi, où $f(x)$ rattrape $g(x)$ (en supposant que $f(a) < g(a)$ et qu'une solution existe plus loin).

## 4. Interpréter dans un problème

Dans une situation concrète :

- on vérifie l'**intervalle** de définition (une durée, une quantité positive) ;
- on **traduit** la question en équation ou inéquation (« quand le stock A dépasse-t-il le stock B ? » devient $A(t) \geq B(t)$) ;
- on répond par une **phrase**, avec les unités et des valeurs arrondies raisonnables.

## Exemple guidé

Deux cuves se remplissent : la cuve A contient $f(t) = 0{,}5t^2$ litres après $t$ minutes, la cuve B contient $g(t) = 4t + 10$ litres, pour $t \in [0 ; 12]$. Les courbes sont tracées au grapheur.

1. **Lecture** : la parabole de $f$ part de 0, la droite de $g$ part de 10. Elles se coupent en un seul point de l'intervalle, d'abscisse proche de 10.
2. **Précision** (fonction intersection du grapheur) : le point d'intersection est $(10 ; 50)$.
3. **Vérification** : $f(10) = 0{,}5 \times 100 = 50$ et $g(10) = 40 + 10 = 50$ : la solution de $f(t) = g(t)$ est exactement $t = 10$.
4. **Inéquation** $f(t) \geq g(t)$ : la parabole est au-dessus de la droite après l'intersection : $S = [10 ; 12]$.
5. **Interprétation** : les deux cuves contiennent 50 L au bout de 10 minutes ; ensuite, la cuve A contient plus que la cuve B.

## Les pièges

- Donner l'**ordonnée** du point d'intersection comme solution.
- Oublier une intersection en ne regardant qu'une partie du graphique.
- Confondre « au-dessus » et « en dessous » selon le sens de l'inégalité.
- Mettre des crochets fermés pour une inégalité **stricte**.
- Sortir de l'**intervalle** de définition imposé par la situation.
