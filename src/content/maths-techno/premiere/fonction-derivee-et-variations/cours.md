---
titre: "Comment la dérivée permet-elle d'étudier les variations d'une fonction ?"
court: "Fonction dérivée et variations"
description: "Mathématiques première voie technologique, dérivation : fonction dérivée, dérivées de x ↦ x² et x ↦ x³, dérivée d'une somme et de k f, dérivée d'un polynôme de degré inférieur ou égal à 3, lien entre signe de la dérivée et sens de variation, tableau de variations, extremums, optimisation. Exercices corrigés. Mathématiques première technologique."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Une dérivée nulle ne signifie pas toujours un extremum.** Pour f(x) = x³, f'(0) = 0, mais la fonction est croissante avant et après 0 : la tangente est horizontale sans qu'il y ait de maximum ou de minimum. Il faut que la dérivée change de signe en s'annulant."
pdf:
  cours: /pdf/maths-techno/premiere/fonction-derivee-et-variations-cours.pdf
  fiche: /pdf/maths-techno/premiere/fonction-derivee-et-variations-fiche.pdf
  exercices: /pdf/maths-techno/premiere/fonction-derivee-et-variations-exercices.pdf
suivant: tableaux-croises-et-frequences
---

## Ce que tu vas comprendre

Calculer un nombre dérivé point par point est long. On cherche plutôt une **formule** qui donne le nombre dérivé en n'importe quel point : la **fonction dérivée**. Son **signe** dit où la fonction monte et où elle descend. C'est l'outil le plus efficace pour dresser un tableau de variations et trouver un **maximum** ou un **minimum**, par exemple pour optimiser un bénéfice ou un volume.

## L'idée : le compteur et le relief

Imagine que tu parcours la courbe en vélo. La dérivée est l'**inclinomètre** : positif, tu montes ; négatif, tu descends ; nul, tu es sur un replat, souvent au sommet d'une côte ou au fond d'un creux. Lire le signe de la dérivée, c'est connaître tout le relief.

## Les mots du sujet

<div class="encadre">

- **Fonction dérivée** $f'$ : fonction qui à chaque $x$ associe le nombre dérivé $f'(x)$.
- **Tableau de variations** : tableau résumant les intervalles où $f$ est croissante ou décroissante, avec les valeurs aux bornes.
- **Maximum** (local) : plus grande valeur prise par $f$ sur un intervalle autour d'un point ; **minimum** : plus petite. On dit **extremum**.

</div>

## 1. Les dérivées à connaître

| Fonction $f(x)$ | Dérivée $f'(x)$ |
|---|---|
| $k$ (constante) | $0$ |
| $x$ | $1$ |
| $mx + p$ | $m$ |
| $x^2$ | $2x$ |
| $x^3$ | $3x^2$ |

On retrouve par exemple le résultat du chapitre précédent : pour $f(x) = x^2$, $f'(3) = 2 \times 3 = 6$.

## 2. Les règles de calcul

- **Somme** : $(u + v)' = u' + v'$.
- **Produit par un nombre** : $(k\,u)' = k\,u'$.

On peut donc dériver tout **polynôme de degré au plus 3**, terme par terme :

$$
f(x) = 2x^3 - 6x^2 + 5x - 1 \quad \Rightarrow \quad f'(x) = 6x^2 - 12x + 5
$$

## 3. Signe de la dérivée et variations

Sur un intervalle :

- si $f'(x) > 0$ (sauf éventuellement en des points isolés), $f$ est **croissante** ;
- si $f'(x) < 0$, $f$ est **décroissante** ;
- si $f'(x) = 0$ partout, $f$ est constante.

Cela se comprend avec les tangentes : une dérivée positive signifie des tangentes qui montent.

**Extremum** : si $f'$ s'annule en $a$ **en changeant de signe**, $f$ admet un extremum en $a$ : un **maximum** si $f'$ passe de $+$ à $-$, un **minimum** si $f'$ passe de $-$ à $+$.

## 4. La méthode complète

<div class="etape o">

- **Dériver** la fonction.
- **Étudier le signe** de $f'(x)$ : forme du premier degré, ou forme factorisée du second degré (tableau de signes).
- **Dresser le tableau de variations** : flèche montante où $f' > 0$, descendante où $f' < 0$.
- **Calculer** les valeurs de $f$ aux points où $f'$ s'annule et aux bornes.
- **Conclure** sur les extremums.

</div>

## 5. Un exemple complet

$f(x) = x^3 - 3x$ sur $[-2 ; 2]$.

1. $f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1)$.
2. Racines de $f'$ : $-1$ et $1$ ; $f'(x) > 0$ à l'extérieur, $< 0$ entre (coefficient $3 > 0$).
3. Valeurs : $f(-2) = -2$, $f(-1) = 2$, $f(1) = -2$, $f(2) = 2$.

| $x$ | $-2$ | | $-1$ | | $1$ | | $2$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | + | 0 | − | 0 | + | |
| $f(x)$ | $-2$ | ↗ | $2$ | ↘ | $-2$ | ↗ | $2$ |

$f$ admet un **maximum local** 2 en $x = -1$ et un **minimum local** $-2$ en $x = 1$.

## Exemple guidé : optimiser un bénéfice

Une entreprise fabrique $q$ objets (entre 0 et 50) ; son bénéfice est $B(q) = -2q^2 + 120q - 1\,000$ euros. Combien fabriquer pour un bénéfice maximal ?

1. **Dérivée** : $B'(q) = -4q + 120$.
2. **Signe** : $B'(q) = 0$ pour $q = 30$ ; $B'(q) > 0$ avant, $< 0$ après.
3. **Conclusion** : $B$ est maximal pour **30 objets** ; $B(30) = -1\,800 + 3\,600 - 1\,000 = 800$ €.

## Deuxième exemple guidé, commenté

Étudie les variations de $f(x) = x^3 - 12x + 1$ sur $[-3 ; 3]$ et donne son maximum et son minimum.

1. **Dérivée** : $f'(x) = 3x^2 - 12$.
2. **Factorisation** : $3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$. Les racines sont $-2$ et $2$.
3. **Signe** : un polynôme du second degré avec $a = 3 > 0$ est positif à l'extérieur de ses racines et négatif entre elles.
4. **Variations** : $f$ croît sur $[-3 ; -2]$, décroît sur $[-2 ; 2]$, croît sur $[2 ; 3]$.
5. **Valeurs** : $f(-3) = 10$, $f(-2) = 17$, $f(2) = -15$, $f(3) = -8$.
6. **Conclusion** : sur $[-3 ; 3]$, le maximum vaut 17 (en $x = -2$) et le minimum vaut $-15$ (en $x = 2$).

*Commentaire* : pour trouver le maximum sur un intervalle, on compare les extremums trouvés **et** les valeurs aux bornes. Ici les bornes ne gagnent pas, mais sur un intervalle plus large, comme $[-3 ; 5]$, la valeur $f(5) = 66$ deviendrait le maximum.

## Les pièges

- Dériver $x^3$ en $3x$ au lieu de $3x^2$.
- Oublier la dérivée nulle d'une constante.
- Conclure à un extremum dès que $f'(a) = 0$ sans vérifier le changement de signe.
