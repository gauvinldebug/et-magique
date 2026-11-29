---
titre: "Fonctions exponentielles et logarithme décimal"
court: "Exponentielles et log"
description: "Mathématiques terminale bac pro, groupements A, B et C : fonctions exponentielles x ↦ q^x, variations et propriétés opératoires, lien avec les suites géométriques, fonction logarithme décimal, log(10^x) = x, propriétés, résolution de q^x = a, log(x) = a et des inéquations associées, décibels et pH. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Diviser par un logarithme négatif renverse l'inégalité.** Pour résoudre $0{,}9^x \\leq 0{,}2$, on écrit $x \\log(0{,}9) \\leq \\log(0{,}2)$. Or $\\log(0{,}9)$ est **négatif** (0,9 est inférieur à 1) : en divisant, le sens change et on obtient $x \\geq \\dfrac{\\log(0{,}2)}{\\log(0{,}9)} \\approx 15{,}3$. Garder $\\leq$ donnerait l'inverse du bon résultat."
pdf:
  cours: /pdf/maths-pro/terminale/exponentielles-et-logarithme-cours.pdf
  fiche: /pdf/maths-pro/terminale/exponentielles-et-logarithme-fiche.pdf
  exercices: /pdf/maths-pro/terminale/exponentielles-et-logarithme-exercices.pdf
suivant: interets-composes-et-emprunts
---

## Ce que tu vas comprendre

Une suite géométrique donne des valeurs aux rangs entiers : après 1 an, 2 ans, 3 ans. Mais un médicament s'élimine aussi après 2,5 heures, et une machine se déprécie aussi en cours d'année. Les **fonctions exponentielles** prolongent les suites géométriques à toutes les valeurs. Le **logarithme décimal** est l'outil qui permet de résoudre les équations où l'inconnue est **en exposant** : « au bout de combien de temps… ? ». On l'utilise aussi pour mesurer le bruit (décibels) et l'acidité (pH).

## L'idée : le logarithme compte les zéros

$10^3 = 1\,000$ : il faut **3** zéros. Le logarithme décimal fait le chemin inverse : $\log(1\,000) = 3$. Il répond à la question « à quelle puissance faut-il élever 10 pour obtenir ce nombre ? ». Pour $\log(500)$, la réponse est entre 2 et 3 (environ 2,7), parce que 500 est entre 100 et 1 000.

## Les mots du sujet

<div class="encadre">

- **Fonction exponentielle de base** $q$ : la fonction $x \mapsto q^x$, avec $q > 0$ et $q \neq 1$.
- **Logarithme décimal** de $b > 0$ : l'unique nombre $x$ tel que $10^x = b$. On le note $\log(b)$.
- **Équation exponentielle** : équation où l'inconnue est en exposant, comme $1{,}05^x = 2$.

</div>

## 1. Les fonctions exponentielles $x \mapsto q^x$

La suite géométrique $u_n = q^n$ (premier terme 1, raison $q$) prend des valeurs aux entiers. La fonction $x \mapsto q^x$ relie ces points par une courbe lisse : $1{,}1^{2{,}5}$ a un sens (environ 1,269), la calculatrice le donne. On pose aussi $q^{-x} = \dfrac{1}{q^x}$.

**Variations** (admises) :

| Base | Fonction $x \mapsto q^x$ |
|---|---|
| $q > 1$ | croissante, de plus en plus vite |
| $0 < q < 1$ | décroissante, en s'aplatissant vers 0 |

Toutes ces courbes passent par le point $(0 ; 1)$, car $q^0 = 1$, et $q^x$ est toujours **strictement positif**.

**Propriétés opératoires**, pour tous réels $a$ et $b$ :

$$q^{a+b} = q^a \times q^b \qquad q^{a-b} = \frac{q^a}{q^b} \qquad (q^a)^b = q^{ab} \qquad q^{-a} = \frac{1}{q^a}$$

Exemple : $1{,}02^{10} \times 1{,}02^5 = 1{,}02^{15}$ ; $\dfrac{0{,}8^7}{0{,}8^4} = 0{,}8^3 = 0{,}512$.

## 2. La fonction logarithme décimal

La fonction $x \mapsto 10^x$ est croissante et prend toutes les valeurs strictement positives : pour chaque $b > 0$, l'équation $10^x = b$ a **une seule** solution, c'est $\log(b)$.

| $b$ | $0{,}01$ | $0{,}1$ | $1$ | $10$ | $100$ | $1\,000$ |
|---|---|---|---|---|---|---|
| $\log(b)$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

- $\log$ n'est défini que pour $x > 0$.
- $\log(10^x) = x$ et $10^{\log(b)} = b$ : les deux fonctions se « défont » l'une l'autre.
- La fonction $\log$ est **croissante** sur $]0 ; +\infty[$. Elle est négative sur $]0 ; 1[$, nulle en 1, positive après.

**Propriétés opératoires**, pour $a > 0$ et $b > 0$ :

$$\log(ab) = \log(a) + \log(b) \qquad \log\left(\frac{a}{b}\right) = \log(a) - \log(b) \qquad \log(a^n) = n \log(a)$$

La dernière est la plus utile : elle fait **descendre l'exposant**.

## 3. Résoudre des équations

**Type** $q^x = a$ (avec $a > 0$) : on prend le logarithme des deux côtés.

$$q^x = a \iff x \log(q) = \log(a) \iff x = \frac{\log(a)}{\log(q)}$$

Exemple : $0{,}85^x = 0{,}5 \iff x = \dfrac{\log(0{,}5)}{\log(0{,}85)} \approx 4{,}27$.

**Type** $\log(x) = a$ : on revient à la définition, $x = 10^a$.

Exemple : $\log(x) = 1{,}5 \iff x = 10^{1{,}5} \approx 31{,}6$.

## 4. Résoudre des inéquations

**Type** $q^x \geq a$ : même méthode, mais attention au signe de $\log(q)$.

- Si $q > 1$, $\log(q) > 0$ : le sens est **conservé**. $1{,}02^x \geq 1{,}5 \iff x \geq \dfrac{\log(1{,}5)}{\log(1{,}02)} \approx 20{,}5$.
- Si $0 < q < 1$, $\log(q) < 0$ : le sens **change**. $0{,}9^x \leq 0{,}2 \iff x \geq \dfrac{\log(0{,}2)}{\log(0{,}9)} \approx 15{,}3$.

**Type** $\log(x) \geq a$ : la fonction log est croissante, donc $\log(x) \geq a \iff x \geq 10^a$ (avec $x > 0$). Exemple : $\log(x) \leq 2 \iff 0 < x \leq 100$.

On peut aussi résoudre **graphiquement** (lecture sur la courbe) ou par **balayage** au tableur.

## 5. Deux échelles logarithmiques

**Le niveau sonore** : $L = 10 \log\left(\dfrac{I}{I_0}\right)$, en décibels, avec $I_0 = 10^{-12}$ W/m². Pour $I = 10^{-5}$ W/m², $L = 10 \log(10^7) = 70$ dB. Doubler l'intensité ajoute $10 \log(2) \approx 3$ dB : deux machines identiques font 3 dB de plus qu'une seule, pas le double.

**Le pH** : $\text{pH} = -\log[\text{H}_3\text{O}^+]$. Une solution avec $[\text{H}_3\text{O}^+] = 10^{-3}$ mol/L a un pH de 3. Perdre 1 point de pH, c'est une concentration **multipliée par 10**.

Le papier **semi-logarithmique** utilise la même idée : une évolution exponentielle y devient une **droite**.

## Exemple guidé

Après une injection, la concentration d'un médicament dans le sang vaut 50 mg/L et baisse de 20 % par heure. On modélise par $C(t) = 50 \times 0{,}8^t$, $t$ en heures.

1. **Après 2 h 30** : $C(2{,}5) = 50 \times 0{,}8^{2{,}5} \approx 28{,}6$ mg/L.
2. **Sens de variation** : $0 < 0{,}8 < 1$, donc $C$ est décroissante.
3. **Seuil** : le médicament n'agit plus sous 10 mg/L. On résout $50 \times 0{,}8^t \leq 10$, soit $0{,}8^t \leq 0{,}2$.
4. **Logarithme** : $t \log(0{,}8) \leq \log(0{,}2)$. Comme $\log(0{,}8) < 0$, le sens change : $t \geq \dfrac{\log(0{,}2)}{\log(0{,}8)} \approx 7{,}21$.
5. **Vérification** : $C(7) \approx 10{,}5$ et $C(8) \approx 8{,}4$ : cohérent.
6. **Conclusion** : la concentration passe sous 10 mg/L après environ **7 h 13 min**.

## Les pièges

- Écrire $\log(a + b) = \log(a) + \log(b)$ : c'est faux, la propriété concerne le **produit**.
- Oublier de **changer le sens** de l'inégalité en divisant par le logarithme d'un nombre inférieur à 1.
- Chercher le logarithme d'un nombre **négatif** ou nul.
- Confondre $\dfrac{\log(a)}{\log(q)}$ avec $\log\left(\dfrac{a}{q}\right)$.
- Additionner des décibels comme des intensités.
