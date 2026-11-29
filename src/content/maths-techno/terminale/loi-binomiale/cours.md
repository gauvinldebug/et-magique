---
titre: "Comment compter les succès quand on répète la même épreuve ?"
court: "Loi binomiale"
description: "Mathématiques terminale voie technologique, probabilités : variable aléatoire et espérance, épreuve et schéma de Bernoulli, coefficients binomiaux comme nombres de chemins, triangle de Pascal, formule de Pascal, loi binomiale B(n, p), formule de P(X = k), espérance np, calculatrice et Python. Exercices corrigés. Mathématiques terminale technologique."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**La loi binomiale exige des répétitions identiques et indépendantes.** Tirer 5 cartes sans remise dans un petit paquet n'est pas un schéma de Bernoulli, car la probabilité change à chaque tirage. Avant d'écrire B(n, p), on justifie toujours : deux issues, même probabilité p à chaque fois, épreuves indépendantes, n répétitions."
pdf:
  cours: /pdf/maths-techno/terminale/loi-binomiale-cours.pdf
  fiche: /pdf/maths-techno/terminale/loi-binomiale-fiche.pdf
  exercices: /pdf/maths-techno/terminale/loi-binomiale-exercices.pdf
---

## Ce que tu vas comprendre

Un joueur tire 10 penaltys, une machine fabrique 20 pièces, un QCM compte 8 questions. À chaque fois, on répète la **même** épreuve à deux issues et on veut savoir **combien de succès** on obtient. Ce chapitre construit l'outil qui répond : la **loi binomiale**. Il commence par rappeler l'**espérance** d'une variable aléatoire et montre comment **compter les chemins** d'un arbre.

## L'idée : un sentier à embranchements

Chaque épreuve est un carrefour où l'on part à gauche (succès) ou à droite (échec). Après $n$ carrefours, beaucoup de sentiers différents mènent au même nombre de succès. La probabilité d'avoir $k$ succès, c'est **le nombre de ces sentiers** multiplié par **la probabilité d'un seul sentier**.

## Les mots du sujet

<div class="encadre">

- **Variable aléatoire** $X$ : nombre associé à chaque issue d'une expérience.
- **Espérance** $E(X)$ : moyenne des valeurs de $X$ pondérées par leurs probabilités.
- **Épreuve de Bernoulli** : expérience à deux issues, succès (probabilité $p$) ou échec ($1 - p$).
- **Schéma de Bernoulli** : $n$ épreuves de Bernoulli **identiques et indépendantes**.
- **Coefficient binomial** $\dbinom{n}{k}$, lu « $k$ parmi $n$ » : nombre de chemins à $k$ succès dans l'arbre de $n$ épreuves.

</div>

## 1. Espérance d'une variable aléatoire

Si $X$ prend les valeurs $x_1, \dots, x_r$ avec les probabilités $p_1, \dots, p_r$ :

$$
E(X) = x_1 p_1 + x_2 p_2 + \dots + x_r p_r
$$

L'espérance est la **valeur moyenne** que l'on obtiendrait en répétant l'expérience un très grand nombre de fois. Pour un jeu, si $X$ est le gain, $E(X) > 0$ signifie que le jeu est favorable au joueur sur le long terme.

## 2. Compter les chemins : les coefficients binomiaux

Dans l'arbre d'un schéma de Bernoulli à $n$ épreuves, on note $\dbinom{n}{k}$ le nombre de chemins comportant exactement $k$ succès.

- $\dbinom{n}{0} = 1$ (un seul chemin : que des échecs) et $\dbinom{n}{n} = 1$ ;
- $\dbinom{n}{1} = n$ (le succès peut être à n'importe laquelle des $n$ places) ;
- **symétrie** : $\dbinom{n}{k} = \dbinom{n}{n-k}$.

**Formule de Pascal** : un chemin à $k$ succès sur $n + 1$ épreuves commence soit par un succès (il reste $k - 1$ succès à placer sur $n$), soit par un échec (il en reste $k$) :

$$
\binom{n+1}{k+1} = \binom{n}{k} + \binom{n}{k+1}
$$

**Triangle de Pascal** : chaque nombre est la somme des deux nombres au-dessus de lui.

| $n$ | $k=0$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | | | | |
| 2 | 1 | 2 | 1 | | | |
| 3 | 1 | 3 | 3 | 1 | | |
| 4 | 1 | 4 | 6 | 4 | 1 | |
| 5 | 1 | 5 | 10 | 10 | 5 | 1 |

Par exemple, $\dbinom{4}{2} = 6$ : il y a 6 façons d'avoir 2 succès en 4 essais (SSEE, SESE, SEES, ESSE, ESES, EESS). La calculatrice donne ces nombres directement (touche `nCr` ou `Combinaison`).

## 3. La loi binomiale

Dans un schéma de Bernoulli de paramètres $n$ et $p$, la variable $X$ égale au **nombre de succès** suit la **loi binomiale** $\mathcal{B}(n ; p)$. Pour tout entier $k$ de 0 à $n$ :

$$
P(X = k) = \binom{n}{k} \, p^k \, (1 - p)^{n-k}
$$

- $p^k (1-p)^{n-k}$ : probabilité d'**un** chemin à $k$ succès et $n - k$ échecs ;
- $\dbinom{n}{k}$ : **nombre** de ces chemins.

**Espérance** :

$$
E(X) = n \times p
$$

Sur 20 penaltys réussis chacun avec la probabilité 0,75, on attend en moyenne $20 \times 0{,}75 = 15$ buts.

**À la calculatrice**, $P(X = k)$ s'obtient avec « binomFdp » (ou « Binomiale »), et $P(X \leq k)$ avec « binomFRép » (cumulée). Pour $P(X \geq k)$, on calcule $1 - P(X \leq k - 1)$.

**En Python** :

```python
from math import comb

def proba_binomiale(n, p, k):
    return comb(n, k) * p**k * (1 - p)**(n - k)
```

## Exemple guidé

Un QCM compte 8 questions à 4 réponses dont une seule juste. Un élève répond entièrement au hasard. $X$ est le nombre de bonnes réponses.

1. **Justification** : 8 épreuves identiques et indépendantes, deux issues (juste avec $p = 0{,}25$, fausse) : $X$ suit $\mathcal{B}(8 ; 0{,}25)$.
2. **Exactement 2 bonnes réponses** : $\dbinom{8}{2} \times 0{,}25^2 \times 0{,}75^6 = 28 \times 0{,}0625 \times 0{,}178 \approx 0{,}311$.
3. **Aucune** : $0{,}75^8 \approx 0{,}100$.
4. **Au moins une** : $1 - 0{,}100 = 0{,}900$.
5. **Espérance** : $8 \times 0{,}25 = 2$ bonnes réponses en moyenne.

## Les pièges

- Utiliser la loi binomiale pour des tirages sans remise.
- Oublier le coefficient $\dbinom{n}{k}$ et ne calculer qu'un seul chemin.
- Confondre $P(X = k)$ et $P(X \leq k)$ à la calculatrice.
- Calculer « au moins un » autrement que par $1 - P(X = 0)$.
