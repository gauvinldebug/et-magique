---
titre: "Comment calculer une probabilité sachant qu'un événement est réalisé ?"
court: "Probabilités conditionnelles"
description: "Mathématiques première voie technologique, probabilités : expérience aléatoire de tirage d'un individu, probabilité d'un événement à partir d'un tableau croisé, intersection, réunion, événement contraire, probabilité conditionnelle P_A(B) = card(A ∩ B) / card(A), tests diagnostiques, faux positifs, faux négatifs, sensibilité et spécificité. Exercices corrigés. Mathématiques première technologique."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Un test très fiable peut donner beaucoup de faux positifs.** Si une maladie est rare, même un test qui détecte 99 % des malades et se trompe seulement chez 2 % des personnes saines produit plus de faux positifs que de vrais positifs, car les personnes saines sont bien plus nombreuses. La probabilité d'être malade sachant que le test est positif peut rester faible."
pdf:
  cours: /pdf/maths-techno/premiere/probabilites-conditionnelles-cours.pdf
  fiche: /pdf/maths-techno/premiere/probabilites-conditionnelles-fiche.pdf
  exercices: /pdf/maths-techno/premiere/probabilites-conditionnelles-exercices.pdf
suivant: epreuves-independantes-et-bernoulli
---

## Ce que tu vas comprendre

On choisit une personne au hasard dans une population et on se demande : « quelle est la probabilité qu'elle soit malade, **sachant** que son test est positif ? » C'est une **probabilité conditionnelle**. Ce chapitre transpose le travail sur les fréquences conditionnelles aux probabilités, à partir de tableaux croisés, et l'applique aux **tests diagnostiques** utilisés en médecine.

## L'idée : on éteint la lumière dans les autres salles

Savoir qu'un événement A est réalisé, c'est comme **éteindre la lumière partout sauf dans la salle A** : on ne regarde plus que les individus de A. La probabilité de B sachant A est alors la part de B **dans cette salle**.

## Les mots du sujet

<div class="encadre">

- **Expérience aléatoire** : ici, choisir au hasard un individu dans la population ; tous ont la même chance d'être choisis.
- **Événement** : ensemble d'individus ayant une propriété (A : « être malade »).
- **$A \cap B$** (A inter B) : « A et B ». **$A \cup B$** (A union B) : « A ou B ». **$\bar{A}$** : contraire de A.
- **Probabilité conditionnelle** de B sachant A : $P_A(B) = \dfrac{\text{card}(A \cap B)}{\text{card}(A)}$, où card désigne le nombre d'individus.

</div>

## 1. Probabilités à partir d'un tableau

Quand on choisit un individu au hasard, la probabilité d'un événement est sa **fréquence** dans la population :

$$
P(A) = \frac{\text{card}(A)}{\text{card}(\text{total})}
$$

- $P(\bar{A}) = 1 - P(A)$ ;
- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (on ne compte pas deux fois les individus de A et B).

## 2. La probabilité conditionnelle

$$
P_A(B) = \frac{\text{card}(A \cap B)}{\text{card}(A)}
$$

C'est une fréquence conditionnelle : on divise par l'effectif de A, pas par l'effectif total. En général, $P_A(B) \ne P_B(A)$.

## 3. Le vocabulaire des tests diagnostiques

On fait passer un test à 10 000 personnes ; 100 sont malades (M), 9 900 ne le sont pas. T désigne « test positif ».

| | T (positif) | $\bar{T}$ (négatif) | Total |
|---|---|---|---|
| M (malade) | 95 | 5 | 100 |
| $\bar{M}$ (sain) | 495 | 9 405 | 9 900 |
| Total | 590 | 9 410 | 10 000 |

- **Vrais positifs** : malades testés positifs (95). **Faux négatifs** : malades testés négatifs (5).
- **Faux positifs** : personnes saines testées positives (495). **Vrais négatifs** : 9 405.
- **Sensibilité** : probabilité qu'un malade soit positif, $P_M(T) = \dfrac{95}{100} = 95\,\%$.
- **Spécificité** : probabilité qu'une personne saine soit négative, $P_{\bar{M}}(\bar{T}) = \dfrac{9\,405}{9\,900} = 95\,\%$.

**La question qui intéresse le patient** : « Je suis positif, quelle est la probabilité que je sois malade ? »

$$
P_T(M) = \frac{95}{590} \approx 0{,}16
$$

Seulement **16 %** ! Bien que le test soit sensible et spécifique à 95 %, la maladie est rare (1 %) : les 5 % d'erreurs sur une grande population de personnes saines donnent beaucoup de faux positifs. C'est pourquoi un test positif est toujours **confirmé** par un second examen.

## 4. Méthode

<div class="etape o">

- **Identifier** l'événement connu (après « sachant que », « parmi », « si ») : c'est A, la population de référence.
- **Lire** card(A), total de la ligne ou de la colonne de A.
- **Lire** card(A ∩ B), la case à l'intersection.
- **Diviser**.

</div>

## Exemple guidé

Dans le tableau ci-dessus, on choisit une personne au hasard. Calculer $P(T)$, puis la probabilité qu'une personne testée négative soit malade.

1. **$P(T)$** : $\dfrac{590}{10\,000} = 0{,}059$.
2. **Sachant $\bar{T}$** : population de référence 9 410 ; malades parmi eux 5.
3. **$P_{\bar{T}}(M)$** : $\dfrac{5}{9\,410} \approx 0{,}0005$ ; un test négatif est très rassurant.

## Deuxième exemple guidé, commenté

Un magasin interroge 400 clients. 240 ont la carte de fidélité ; parmi eux, 180 se disent satisfaits. Parmi les 160 clients sans carte, 80 se disent satisfaits. On note $C$ « avoir la carte » et $S$ « être satisfait ».

1. **Tableau** : on complète les totaux. Satisfaits : $180 + 80 = 260$ ; non satisfaits : $400 - 260 = 140$.
2. **Probabilité simple** : $P(S) = \dfrac{260}{400} = 0{,}65$.
3. **Sachant $C$** : on ne regarde que les 240 porteurs de carte. $P_C(S) = \dfrac{180}{240} = 0{,}75$.
4. **Sachant $\bar{C}$** : $P_{\bar{C}}(S) = \dfrac{80}{160} = 0{,}5$.
5. **Dans l'autre sens** : parmi les 260 satisfaits, combien ont la carte ? $P_S(C) = \dfrac{180}{260} \approx 0{,}69$.

*Commentaire* : $P_C(S) = 0{,}75$ et $P_S(C) \approx 0{,}69$ ne sont pas égales, parce que la population de référence change : 240 personnes dans un cas, 260 dans l'autre. Avant chaque calcul, demande-toi « parmi qui ? ». La réponse est le dénominateur.

*Interprétation* : les porteurs de carte sont plus souvent satisfaits (75 % contre 50 %). Attention, cela ne prouve pas que la carte **rend** satisfait : il se peut que ce soient les clients déjà contents qui prennent la carte.

## Les pièges

- Confondre $P_A(B)$ et $P(A \cap B)$ : le dénominateur n'est pas le même.
- Confondre sensibilité $P_M(T)$ et $P_T(M)$.
- Oublier de retirer $P(A \cap B)$ dans $P(A \cup B)$.
