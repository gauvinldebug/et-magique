---
titre: "Comment trouver une durée ou un exposant inconnu ?"
court: "Logarithme décimal"
description: "Mathématiques terminale voie technologique, analyse : logarithme décimal comme unique solution de 10ˣ = b, notation log, sens de variation, propriétés log(ab), log(a/b), log(aⁿ), résolution de aˣ = b, xᵃ = b, aⁿ < b, nombre de chiffres et ordre de grandeur, échelles logarithmiques (pH, décibels). Exercices corrigés. Mathématiques terminale technologique."
ordre: 3
publie: 2026-11-28T18:03:00
video:
  youtube: ""
piege: "**Le logarithme d'une somme n'est pas la somme des logarithmes.** On a log(ab) = log(a) + log(b), mais log(a + b) n'a pas de formule simple : log(10 + 10) = log(20) ≈ 1,30, alors que log(10) + log(10) = 2. Le logarithme transforme les produits en sommes, pas les sommes."
pdf:
  cours: /pdf/maths-techno/terminale/logarithme-decimal-cours.pdf
  fiche: /pdf/maths-techno/terminale/logarithme-decimal-fiche.pdf
  exercices: /pdf/maths-techno/terminale/logarithme-decimal-exercices.pdf
suivant: fonction-inverse
---

## Ce que tu vas comprendre

Un capital placé à 3 % par an : au bout de combien d'années aura-t-il doublé ? Il faut résoudre $1{,}03^n = 2$, où l'inconnue est un **exposant**. Le **logarithme décimal** est l'outil qui « descend » l'exposant. Il sert aussi à mesurer des grandeurs qui varient énormément : le pH, les décibels, la magnitude d'un séisme.

## L'idée : compter les zéros

$\log(1\,000) = 3$ car $1\,000 = 10^3$ : le logarithme décimal d'une puissance de 10, c'est le **nombre de zéros**. Pour les autres nombres, il donne un « nombre de zéros à virgule » : $\log(2\,000) \approx 3{,}3$, entre 3 et 4, car 2 000 est entre 1 000 et 10 000.

## Les mots du sujet

<div class="encadre">

- **Logarithme décimal** de $b > 0$ : l'unique nombre $x$ tel que $10^x = b$, noté $\log(b)$.
- **Échelle logarithmique** : graduation où chaque unité correspond à une multiplication par 10.

</div>

## 1. Définition et premières valeurs

$$
10^x = b \iff x = \log(b) \quad (b > 0)
$$

| $b$ | 0,01 | 0,1 | 1 | 10 | 100 | 1 000 |
|---|---|---|---|---|---|---|
| $\log(b)$ | −2 | −1 | 0 | 1 | 2 | 3 |

On a donc $\log(10^x) = x$ et $10^{\log(b)} = b$. Le logarithme n'est défini que pour les nombres **strictement positifs**.

**Sens de variation** : la fonction log est **croissante** sur $]0 ; +\infty[$. Elle est négative pour $b < 1$, positive pour $b > 1$. Elle conserve l'ordre : si $a < b$, alors $\log(a) < \log(b)$.

## 2. Propriétés algébriques

Pour $a > 0$, $b > 0$ et $n$ entier naturel :

$$
\log(ab) = \log(a) + \log(b) \qquad \log\left(\frac{a}{b}\right) = \log(a) - \log(b) \qquad \log(a^n) = n\log(a)
$$

et $\log\left(\dfrac{1}{b}\right) = -\log(b)$. La dernière propriété s'étend aux exposants réels : $\log(a^x) = x \log(a)$. C'est elle qui permet de « descendre » un exposant.

## 3. Résoudre des équations et inéquations

**$a^x = b$** (avec $a > 0$, $b > 0$) : on applique log aux deux membres.

$$
x \log(a) = \log(b) \quad \Rightarrow \quad x = \frac{\log(b)}{\log(a)}
$$

Exemple : $1{,}03^x = 2$ donne $x = \dfrac{\log 2}{\log 1{,}03} \approx 23{,}4$. Le capital double en un peu plus de 23 ans.

**$x^a = b$** (inconnue en base, $x > 0$) : on utilise l'exposant $\dfrac{1}{a}$, $x = b^{\frac{1}{a}}$. Exemple : $x^5 = 1{,}4$ donne $x = 1{,}4^{0{,}2} \approx 1{,}070$.

**$a^n < b$ avec $n$ entier** : on applique log, qui conserve l'ordre, puis on divise par $\log(a)$. **Attention** : si $0 < a < 1$, $\log(a) < 0$ et le sens de l'inégalité **change**.

Exemple : un médicament perd 15 % par heure ; à partir de quand reste-t-il moins de 10 % de la dose ? $0{,}85^n < 0{,}1$ ; $n\log(0{,}85) < \log(0{,}1)$ ; $n > \dfrac{\log 0{,}1}{\log 0{,}85} \approx 14{,}2$ : à partir de **15 heures**.

## 4. Ordre de grandeur et nombre de chiffres

Si $10^k \le N < 10^{k+1}$, alors $k \le \log(N) < k + 1$. Un entier $N$ a **$k + 1$ chiffres** où $k$ est la partie entière de $\log(N)$.

Exemple : $\log(2^{100}) = 100 \log 2 \approx 30{,}1$ : $2^{100}$ a **31 chiffres**.

## 5. Les échelles logarithmiques

- **pH** : $\text{pH} = -\log[H_3O^+]$. Un pH qui baisse de 1 correspond à une concentration multipliée par 10.
- **Niveau sonore** en décibels : $L = 10 \log\left(\dfrac{I}{I_0}\right)$ ; +10 dB = intensité × 10.
- **Repère semi-logarithmique** : l'axe vertical est gradué en puissances de 10. Une évolution exponentielle y apparaît comme une **droite**, ce qui permet de la reconnaître sur des données réelles.

## Exemple guidé

Un placement à 4 % par an. Au bout de combien d'années complètes un capital de 5 000 € dépassera-t-il 8 000 € ?

1. **Inéquation** : $5\,000 \times 1{,}04^n > 8\,000$, soit $1{,}04^n > 1{,}6$.
2. **Logarithme** : $n \log(1{,}04) > \log(1{,}6)$ ; $\log(1{,}04) > 0$, donc $n > \dfrac{\log 1{,}6}{\log 1{,}04} \approx 11{,}98$.
3. **Conclusion** : au bout de **12 ans**.

## Deuxième exemple guidé, commenté

**a) Combien de temps pour doubler ?** Une population augmente de 2 % par an. Au bout de combien d'années aura-t-elle doublé ?

On résout $1{,}02^n \geq 2$. Le logarithme conserve l'ordre : $n\log(1{,}02) \geq \log 2$. Comme $\log(1{,}02) > 0$, on divise sans changer le sens : $n \geq \dfrac{\log 2}{\log 1{,}02} \approx 35{,}003$.

Le plus petit entier qui convient est donc **36**. *Commentaire* : arrondir à 35 serait une erreur, et on peut le vérifier à la calculatrice : $1{,}02^{35} \approx 1{,}9999$, encore juste en dessous de 2. Quand la question porte sur un nombre d'années complètes, on prend toujours l'entier **au-dessus** du quotient trouvé.

**b) Comparer deux acidités.** Un jus de citron a un pH de 2,4, l'eau pure un pH de 7. Combien de fois la concentration en ions $H_3O^+$ est-elle plus grande dans le citron ?

La différence de pH vaut $7 - 2{,}4 = 4{,}6$. Chaque unité de pH correspond à un facteur 10, donc le rapport vaut $10^{4{,}6} \approx 40\,000$.

*Commentaire* : sur une échelle logarithmique, une **différence** se traduit par un **rapport**. C'est la propriété $\log(a) - \log(b) = \log\left(\dfrac{a}{b}\right)$ qui le dit. Un écart de 4,6 « seulement » sur l'échelle du pH cache un facteur 40 000 sur les concentrations.

## Les pièges

- Écrire $\log(a + b) = \log(a) + \log(b)$.
- Oublier de changer le sens de l'inégalité quand on divise par le logarithme d'un nombre inférieur à 1.
- Calculer le logarithme d'un nombre négatif ou nul.
