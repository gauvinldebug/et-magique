---
titre: "Comment calculer directement un terme ou une somme de termes d'une suite ?"
court: "Suites : terme général et sommes"
description: "Mathématiques terminale voie technologique, analyse : moyenne arithmétique et moyenne géométrique, trois termes consécutifs, expression de u(n) en fonction de n pour les suites arithmétiques et géométriques, somme des n premiers termes, notation Σ, placements à intérêts composés avec versements réguliers, algorithmes d'accumulation. Exercices corrigés. Mathématiques terminale technologique."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Compter les termes d'une somme demande de l'attention.** De u(0) à u(n), il y a n + 1 termes, pas n. De u(1) à u(12), il y en a 12. Une erreur d'une unité sur le nombre de termes fausse toute la somme : on compte toujours « dernier rang − premier rang + 1 »."
pdf:
  cours: /pdf/maths-techno/terminale/suites-terme-general-et-sommes-cours.pdf
  fiche: /pdf/maths-techno/terminale/suites-terme-general-et-sommes-fiche.pdf
  exercices: /pdf/maths-techno/terminale/suites-terme-general-et-sommes-exercices.pdf
suivant: fonctions-exponentielles
---

## Ce que tu vas comprendre

En première, on calculait les termes d'une suite un par un. En terminale, on veut aller plus vite : connaître **directement** le salaire dans 15 ans, ou le **total** versé sur un livret après 10 ans de dépôts mensuels. Ce chapitre donne les formules du **terme général** et de la **somme** des termes des suites arithmétiques et géométriques, avec la notation $\Sigma$.

## L'idée : l'escalier vu de loin

Pour savoir à quelle hauteur on sera à la 20ᵉ marche d'un escalier régulier, inutile de monter marche par marche : on multiplie la hauteur d'une marche par 20. Pour une boule de neige qui grossit de 10 % à chaque tour, on multiplie 20 fois par 1,1, c'est-à-dire par $1{,}1^{20}$.

## Les mots du sujet

<div class="encadre">

- **Terme général** : expression de $u(n)$ en fonction de $n$.
- **Moyenne arithmétique** de $a$ et $b$ : $\dfrac{a + b}{2}$. **Moyenne géométrique** de $a$ et $b$ positifs : $\sqrt{ab}$.
- **Notation $\Sigma$** : $\displaystyle\sum_{k=1}^{n} u(k) = u(1) + u(2) + \dots + u(n)$, « somme des $u(k)$ pour $k$ allant de 1 à $n$ ».
- **Intérêts composés** : intérêts ajoutés au capital et produisant eux-mêmes des intérêts.

</div>

## 1. Suites arithmétiques

Pour une suite arithmétique de raison $r$ :

$$
u(n) = u(0) + n\,r \qquad u(n) = u(p) + (n - p)\,r
$$

**Trois termes consécutifs** $a$, $b$, $c$ d'une suite arithmétique : $b - a = c - b$, donc $b = \dfrac{a + c}{2}$ ; le terme du milieu est la **moyenne arithmétique** des deux autres.

**Somme de termes consécutifs** :

$$
S = \text{nombre de termes} \times \frac{\text{premier terme} + \text{dernier terme}}{2}
$$

Exemple : $1 + 2 + \dots + 100 = 100 \times \dfrac{1 + 100}{2} = 5\,050$.

## 2. Suites géométriques

Pour une suite géométrique de raison $q > 0$ :

$$
u(n) = u(0) \times q^n \qquad u(n) = u(p) \times q^{\,n-p}
$$

**Trois termes consécutifs** positifs $a$, $b$, $c$ : $\dfrac{b}{a} = \dfrac{c}{b}$, donc $b^2 = ac$ et $b = \sqrt{ac}$ ; le terme du milieu est la **moyenne géométrique** des deux autres.

**Somme de termes consécutifs** (si $q \ne 1$) :

$$
S = \text{premier terme} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q}
$$

Exemple : $1 + 2 + 4 + \dots + 2^9 = 1 \times \dfrac{1 - 2^{10}}{1 - 2} = 1\,023$.

## 3. La notation $\Sigma$

- $\displaystyle\sum_{k=1}^{5} k^2 = 1 + 4 + 9 + 16 + 25 = 55$ ;
- $\displaystyle\sum_{k=0}^{n} 3 \times 2^k$ est la somme des $n + 1$ premiers termes de la suite géométrique de premier terme 3 et de raison 2.

**En Python**, une somme se programme avec un **accumulateur** :

```python
def somme_carres(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k**2
    return s
```

`s = 0` est l'initialisation, `k` le compteur, `s = s + k**2` l'accumulation ; la boucle s'arrête après $k = n$, comme l'indice du haut du $\Sigma$.

## 4. Placements avec versements réguliers

On verse 1 000 € au début de chaque année sur un placement à 3 % par an, pendant 10 ans. À la fin de la 10ᵉ année :

- le premier versement a rapporté 10 ans : $1\,000 \times 1{,}03^{10}$ ;
- le dernier a rapporté 1 an : $1\,000 \times 1{,}03$.

La valeur acquise est la somme $1\,000 \times (1{,}03 + 1{,}03^2 + \dots + 1{,}03^{10})$, somme de 10 termes géométriques :

$$
1\,000 \times 1{,}03 \times \frac{1 - 1{,}03^{10}}{1 - 1{,}03} \approx 11\,808 \text{ €}
$$

On a versé 10 000 € ; les intérêts composés ont rapporté environ 1 808 €.

## Exemple guidé

Un club compte 250 adhérents en 2025 et gagne 18 adhérents par an. Combien en aura-t-il en 2040 ? Combien de cotisations annuelles (une par adhérent et par an) aura-t-il encaissées de 2025 à 2040 inclus ?

1. **Modèle** : suite arithmétique $u(0) = 250$, $r = 18$ ; 2040 correspond à $n = 15$.
2. **Terme** : $u(15) = 250 + 15 \times 18 = 520$ adhérents.
3. **Somme** : de $u(0)$ à $u(15)$, 16 termes : $16 \times \dfrac{250 + 520}{2} = 6\,160$ cotisations.

## Deuxième exemple guidé, commenté

On propose à une salariée deux contrats sur 10 ans, avec un premier salaire mensuel de 1 800 €.

- **Contrat A** : augmentation de 27 € par an (suite arithmétique, $r = 27$).
- **Contrat B** : augmentation de 1,5 % par an (suite géométrique, $q = 1{,}015$).

Compare la somme des salaires mensuels de la première à la dixième année.

1. **Contrat A** : dix termes, de 1 800 à $1\,800 + 9 \times 27 = 2\,043$. Somme : $10 \times \dfrac{1\,800 + 2\,043}{2} = 19\,215$ €.
2. **Contrat B** : dix termes, de premier terme 1 800 et de raison 1,015. Somme : $1\,800 \times \dfrac{1 - 1{,}015^{10}}{1 - 1{,}015} \approx 19\,265$ €.
3. **Conclusion** : le contrat B rapporte environ 50 € de plus sur la période.

*Commentaire* : la première année, 1,5 % de 1 800 € font exactement 27 € : les deux contrats démarrent pareil. Mais l'augmentation en pourcentage s'applique à un salaire qui grandit, alors que l'augmentation fixe reste de 27 €. Sur 10 ans, l'écart est petit ; sur 30 ans, il deviendrait très net. C'est toute la différence entre croissance linéaire et croissance exponentielle.

*Méthode* : pour chaque somme, compte d'abord le **nombre de termes** (ici 10, de l'année 1 à l'année 10). C'est l'erreur la plus fréquente.

## Les pièges

- Se tromper d'une unité dans le nombre de termes.
- Écrire $u(n) = u(0) \times q \times n$ au lieu de $u(0) \times q^n$.
- Utiliser la formule de la somme géométrique avec $q = 1$.
