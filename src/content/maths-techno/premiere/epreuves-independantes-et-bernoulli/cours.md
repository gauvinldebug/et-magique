---
titre: "Comment calculer des probabilités quand on répète une expérience ?"
court: "Épreuves indépendantes et Bernoulli"
description: "Mathématiques première voie technologique, probabilités : expérience à deux épreuves indépendantes, arbre de probabilités, probabilité d'un chemin comme produit des probabilités des branches, épreuve de Bernoulli (succès, échec, paramètre p), répétition de n épreuves de Bernoulli identiques et indépendantes avec n ≤ 4. Exercices corrigés. Mathématiques première technologique."
ordre: 11
publie: 2026-11-28T18:11:00
video:
  youtube: ""
piege: "**Plusieurs chemins peuvent mener au même événement.** Pour « obtenir exactement un succès en deux épreuves », il y a deux chemins : succès puis échec, et échec puis succès. On calcule la probabilité de chaque chemin par produit, puis on additionne les chemins."
pdf:
  cours: /pdf/maths-techno/premiere/epreuves-independantes-et-bernoulli-cours.pdf
  fiche: /pdf/maths-techno/premiere/epreuves-independantes-et-bernoulli-fiche.pdf
  exercices: /pdf/maths-techno/premiere/epreuves-independantes-et-bernoulli-exercices.pdf
suivant: variables-aleatoires-et-fluctuation
---

## Ce que tu vas comprendre

On lance deux fois une pièce, un joueur tire trois penalties, une machine fabrique quatre pièces dont chacune peut être défectueuse : on répète une expérience aléatoire. Si les répétitions n'influent pas les unes sur les autres, on dit qu'elles sont **indépendantes**, et un **arbre** permet de calculer toutes les probabilités. Ce chapitre étudie en particulier la répétition d'une épreuve à deux issues, l'**épreuve de Bernoulli**.

## L'idée : la proportion d'une proportion

Si 60 % des élèves prennent le bus et que, de façon indépendante, 30 % des élèves sont en seconde, alors environ $0{,}6 \times 0{,}3 = 18\,\%$ des élèves sont en seconde et prennent le bus. Pour deux épreuves indépendantes, la probabilité d'une suite de résultats est le **produit** des probabilités, comme une proportion de proportion.

## Les mots du sujet

<div class="encadre">

- **Épreuves indépendantes** : le résultat de l'une ne change pas les probabilités de l'autre (tirage avec remise, lancers successifs).
- **Arbre de probabilités** : schéma où chaque branche porte la probabilité d'une issue ; un **chemin** est une suite de branches.
- **Épreuve de Bernoulli** : expérience à deux issues, **succès** (probabilité $p$) et **échec** (probabilité $1 - p$) ; $p$ est le **paramètre**.

</div>

## 1. Deux épreuves indépendantes

On lance une pièce équilibrée puis un dé à six faces. Chaque issue est un couple : (pile ; 6), (face ; 3)…

**L'arbre** : un premier niveau avec pile (1/2) et face (1/2), puis, au bout de chaque branche, six branches de probabilité 1/6.

**Règle du produit** : la probabilité d'un chemin est le **produit** des probabilités des branches qui le composent. $P(\text{pile et } 6) = \dfrac{1}{2} \times \dfrac{1}{6} = \dfrac{1}{12}$.

**Règle de la somme** : la probabilité d'un événement est la **somme** des probabilités des chemins qui le réalisent.

**Vérification** : sur chaque nœud, la somme des probabilités des branches vaut 1 ; la somme des probabilités de tous les chemins vaut 1.

## 2. Répéter une épreuve de Bernoulli

Un joueur réussit un lancer franc avec une probabilité $p = 0{,}7$ ; ses tirs sont supposés indépendants. Il en tire 3. On note S un succès et E un échec.

L'arbre a 3 niveaux et $2^3 = 8$ chemins. Quelques probabilités :

| Chemin | Calcul | Probabilité |
|---|---|---|
| SSS | $0{,}7^3$ | 0,343 |
| SSE | $0{,}7 \times 0{,}7 \times 0{,}3$ | 0,147 |
| SES | $0{,}7 \times 0{,}3 \times 0{,}7$ | 0,147 |
| ESS | $0{,}3 \times 0{,}7 \times 0{,}7$ | 0,147 |
| EEE | $0{,}3^3$ | 0,027 |

**Exactement 2 succès** : trois chemins (SSE, SES, ESS) de même probabilité : $3 \times 0{,}147 = 0{,}441$.

**Au moins un succès** : on passe par le contraire, « aucun succès » : $1 - 0{,}027 = 0{,}973$.

## 3. Méthode

<div class="etape o">

- **Vérifier** que l'on répète la même épreuve à deux issues, de façon indépendante, et identifier $p$.
- **Construire l'arbre** (au plus 4 niveaux) ou l'imaginer.
- **Repérer** les chemins qui réalisent l'événement.
- **Calculer** chaque chemin par produit.
- **Additionner** les chemins ; penser à l'événement contraire pour « au moins un ».

</div>

## 4. Indépendance ou non ?

Tirer deux boules **avec remise** dans une urne : épreuves indépendantes, mêmes probabilités au second tirage. **Sans remise** : la composition de l'urne change, les épreuves ne sont pas indépendantes ; on peut encore utiliser un arbre, mais les probabilités du second niveau dépendent du premier tirage (programme de terminale).

## Exemple guidé

Une machine produit des pièces défectueuses avec une probabilité de 0,05, indépendamment d'une pièce à l'autre. On prélève 4 pièces. Quelle est la probabilité qu'aucune ne soit défectueuse ? qu'au moins une le soit ?

1. **Bernoulli** : succès « défectueuse », $p = 0{,}05$ ; 4 répétitions indépendantes.
2. **Aucune** : un seul chemin, $0{,}95^4 \approx 0{,}815$.
3. **Au moins une** : $1 - 0{,}815 = 0{,}185$, soit environ **18,5 %**.

## Deuxième exemple guidé, commenté

Un élève répond au hasard aux 3 questions d'un QCM ; chaque question a 4 réponses dont une seule juste. On note $B$ « bonne réponse », avec $p = 0{,}25$.

1. **Les trois justes** : un seul chemin, $0{,}25^3 \approx 0{,}016$, soit environ 1,6 %.
2. **Aucune juste** : $0{,}75^3 \approx 0{,}422$.
3. **Exactement une juste** : trois chemins ($B\bar{B}\bar{B}$, $\bar{B}B\bar{B}$, $\bar{B}\bar{B}B$), chacun de probabilité $0{,}25 \times 0{,}75^2$. Donc $3 \times 0{,}25 \times 0{,}5625 \approx 0{,}422$.
4. **Au moins une juste** : événement contraire de « aucune », $1 - 0{,}422 = 0{,}578$.

*Commentaire* : pour « exactement une », l'erreur classique est d'oublier qu'il y a **plusieurs chemins**. La bonne réponse peut être la première, la deuxième ou la troisième. On compte les chemins, puis on multiplie par la probabilité d'un chemin. Pour « au moins une », l'événement contraire est presque toujours le plus rapide.

## Les pièges

- Additionner les probabilités le long d'un chemin au lieu de les multiplier.
- Oublier des chemins qui réalisent le même événement.
- Calculer « au moins un » chemin par chemin au lieu de passer par le contraire.
