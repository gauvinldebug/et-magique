---
titre: Fonction exponentielle et fonction logarithme
court: Exponentielle et logarithme
description: Propriétés de l'exponentielle, fonction logarithme népérien, règles de calcul, résolution d'équations et d'inéquations, croissance et décroissance exponentielles, expliquées avec un nénuphar qui double, avec des exercices corrigés pas à pas. Terminale maths complémentaires.
ordre: 3
publie: 2026-11-23T02:12:00
video:
  youtube: ""
piege: >-
  **$\ln(a + b)$ n'est pas égal à $\ln a + \ln b$.** La règle est $\ln(ab) = \ln a + \ln b$ : le logarithme transforme les **produits** en sommes. Et $\ln x$ n'existe que pour $x > 0$ : $\ln 0$ et $\ln(-2)$ n'ont pas de sens.
pdf:
  cours: /pdf/maths/maths-complementaires/exponentielle-et-logarithme-cours.pdf
  fiche: /pdf/maths/maths-complementaires/exponentielle-et-logarithme-fiche.pdf
  exercices: /pdf/maths/maths-complementaires/exponentielle-et-logarithme-exercices.pdf
suivant: integrales-et-aires
---

## Le problème

Tu places 1 000 € à 4 % d'intérêts par an. Combien d'années faut-il attendre pour que ton capital **double** ?

## L'idée : le nénuphar qui double

Sur un étang, un nénuphar double de surface chaque jour. Le jour 30, il couvre tout l'étang. Quand en couvrait-il la moitié ? Le jour 29, la veille !

L'**exponentielle**, c'est ce nénuphar : une croissance qui se **multiplie** à chaque étape. Le **logarithme** répond à la question inverse : **combien d'étapes** faut-il pour atteindre une taille donnée ? Il transforme les multiplications en additions, comme on compte les doublements.

## La fonction exponentielle

<div class="encadre">

$\exp$ est la fonction définie sur $\mathbb{R}$, égale à sa dérivée, avec $e^0 = 1$. On note $e^x$, et $e \approx 2{,}718$.

- $e^x > 0$ pour tout $x$, et $\exp$ est **croissante**.
- $e^{a + b} = e^a e^b$, $e^{-a} = \frac{1}{e^a}$, $(e^a)^n = e^{na}$.
- $\lim\limits_{x \to +\infty} e^x = +\infty$ et $\lim\limits_{x \to -\infty} e^x = 0$.

</div>

**Modèles** : $f(t) = Ce^{kt}$ est une croissance exponentielle si $k > 0$, une décroissance si $k < 0$.

## Le logarithme népérien

<div class="encadre">

Pour $y > 0$, $\ln y$ est l'unique réel $x$ tel que $e^x = y$ :

$$
\corange{e^x = y \iff x = \ln y}.
$$

- $\ln 1 = 0$, $\ln e = 1$, $\ln$ est définie et croissante sur $]0\,;+\infty[$, $(\ln x)' = \frac{1}{x}$.
- $\ln(ab) = \ln a + \ln b$, $\ln\frac{a}{b} = \ln a - \ln b$, $\ln(a^n) = n\ln a$.

</div>

**Résoudre** : $e^{x} = 5 \iff x = \ln 5$. Et $q^n > S$ (avec $q > 1$) $\iff n > \frac{\ln S}{\ln q}$.

<div class="labo" data-labo="ln"></div>


## Résoudre équations et inéquations

Comme $\exp$ et $\ln$ sont **croissantes**, elles conservent le sens des inégalités :

- $e^{a} = e^{b} \iff a = b$ et $e^{a} < e^{b} \iff a < b$ ;
- pour $a > 0$ et $b > 0$ : $\ln a = \ln b \iff a = b$ et $\ln a < \ln b \iff a < b$.

Pour résoudre $3e^{2x} - 1 = 11$ : $e^{2x} = 4$, donc $2x = \ln 4$ et $x = \frac{\ln 4}{2} = \ln 2$.

**Attention au domaine** : $\ln x$ n'existe que pour $x > 0$. Avant de résoudre $\ln(x - 2) = 1$, on impose $x > 2$ ; on trouve $x - 2 = e$, soit $x = 2 + e$, qui convient.

## Temps de doublement et demi-vie

Pour un modèle $f(t) = Ce^{kt}$ avec $k > 0$, le **temps de doublement** est la durée $T$ telle que $f(t + T) = 2f(t)$ : $e^{kT} = 2$, soit $T = \frac{\ln 2}{k}$. Il ne dépend pas de la quantité de départ.

Avec $k < 0$, on parle de **demi-vie** : la durée au bout de laquelle la quantité est divisée par deux, $T = \frac{\ln 2}{-k}$. C'est le cas d'un médicament éliminé par le corps ou d'un élément radioactif.

## Exemple guidé

La quantité de médicament dans le sang est $Q(t) = 80e^{-0{,}2t}$ (en mg, $t$ en heures). Au bout de combien de temps reste-t-il moins de 10 mg ?

1. **Inéquation** : $80e^{-0{,}2t} < 10$, soit $e^{-0{,}2t} < \frac{1}{8}$.
2. **Logarithme** (fonction croissante) : $-0{,}2t < \ln\frac{1}{8} = -\ln 8$.
3. **Diviser par $-0{,}2$** (négatif) change le sens : $t > \frac{\ln 8}{0{,}2} = 5\ln 8 \approx 10{,}4$.
4. **Demi-vie** : $\frac{\ln 2}{0{,}2} \approx 3{,}5$ h, et $8 = 2^3$, donc il faut trois demi-vies.
5. **Conclusion** : <mark>il reste moins de 10 mg au bout d'environ 10 h 24 min</mark>.

## Retour au problème

Le capital après $n$ années vaut $1000 \times 1{,}04^n$. On cherche $1{,}04^n \ge 2$, soit $n \ln 1{,}04 \ge \ln 2$ :

$$
n \ge \frac{\ln 2}{\ln 1{,}04} \approx 17{,}7.
$$

<mark>Le capital double au bout de 18 ans</mark>.

La suite : [intégrales et calculs d'aires](/maths/maths-complementaires/integrales-et-aires/cours/). Pour aller plus loin : le [logarithme népérien de spécialité](/maths/terminale/logarithme-neperien/cours/).

## Les pièges

- **Écrire $\ln(a + b) = \ln a + \ln b$** : c'est faux, c'est $\ln(ab)$ qui vaut $\ln a + \ln b$.
- **Oublier le domaine** de $\ln$ : $x > 0$.
- **Ne pas changer le sens** en divisant par un nombre négatif, comme $\ln 0{,}5 < 0$.
- **Croire que $e^x$ peut être nul ou négatif** : $e^x > 0$ pour tout $x$.
- **Arrondir $n$ vers le bas** : si $n > 13{,}7$ et $n$ est entier, la réponse est 14.
