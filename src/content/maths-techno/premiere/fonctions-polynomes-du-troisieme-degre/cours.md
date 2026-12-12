---
titre: "Comment étudier une fonction polynôme du troisième degré ?"
court: "Polynômes du troisième degré"
description: "Mathématiques première voie technologique, analyse : fonctions x ↦ ax³ et x ↦ ax³ + b, allure des courbes, racines et signe de a(x − x₁)(x − x₂)(x − x₃), tableau de signes, équation x³ = c, racine cubique et notations c^(1/3). Exercices corrigés. Mathématiques première technologique."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Contrairement à x² = c, l'équation x³ = c n'a qu'une seule solution.** Un cube conserve le signe : (−2)³ = −8. L'équation x³ = 8 a donc pour unique solution 2, et x³ = −8 a pour unique solution −2. Il n'y a pas de « ± » avec la racine cubique."
pdf:
  cours: /pdf/maths-techno/premiere/fonctions-polynomes-du-troisieme-degre-cours.pdf
  fiche: /pdf/maths-techno/premiere/fonctions-polynomes-du-troisieme-degre-fiche.pdf
  exercices: /pdf/maths-techno/premiere/fonctions-polynomes-du-troisieme-degre-exercices.pdf
suivant: nombre-derive-et-tangente
---

## Ce que tu vas comprendre

Le volume d'un cube selon son arête, certaines courbes de coût ou de production, le volume d'une boîte qu'on fabrique en découpant les coins d'une feuille : ces situations font apparaître des **fonctions polynômes du troisième degré**. Ce chapitre étudie les plus simples, $ax^3$ et $ax^3 + b$, la forme factorisée qui donne les racines et le signe, et l'équation $x^3 = c$ qui définit la **racine cubique**.

## L'idée : le cube et le côté

Si un cube a un volume de 27 cm³, quelle est son arête ? On cherche le nombre qui, multiplié trois fois par lui-même, donne 27 : c'est 3. Ce nombre s'appelle la **racine cubique** de 27. Elle fait pour le cube ce que la racine carrée fait pour le carré.

## Les mots du sujet

<div class="encadre">

- **Fonction polynôme du troisième degré** : fonction qui peut s'écrire $ax^3 + bx^2 + cx + d$ avec $a \ne 0$.
- **Racine cubique** de $c$ : unique nombre dont le cube vaut $c$, noté $\sqrt[3]{c}$ ou $c^{\frac{1}{3}}$.
- **Tableau de signes** : tableau qui donne le signe de chaque facteur et du produit selon les valeurs de $x$.

</div>

## 1. La fonction cube et ses variantes

**$x \mapsto x^3$** : elle est croissante sur tout l'intervalle des réels ; $(-x)^3 = -x^3$, sa courbe est **symétrique par rapport à l'origine**. Elle est négative pour $x < 0$, positive pour $x > 0$.

**$x \mapsto ax^3$** :

- $a > 0$ : courbe croissante, même allure que $x^3$ (plus ou moins aplatie) ;
- $a < 0$ : courbe **décroissante**, retournée.

**$x \mapsto ax^3 + b$** : la courbe de $ax^3$ **translatée verticalement** de $b$ ; le point de symétrie devient $(0 ; b)$.

## 2. Racines et signe de la forme factorisée

Pour $f(x) = a(x - x_1)(x - x_2)(x - x_3)$ :

- **les racines** sont $x_1$, $x_2$ et $x_3$ ;
- **le signe** s'obtient par un tableau de signes, avec une ligne par facteur.

Exemple : $f(x) = 2(x + 1)(x - 1)(x - 3)$.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $2$ | | + | | + | | + | | + | |
| $x + 1$ | | − | 0 | + | | + | | + | |
| $x - 1$ | | − | | − | 0 | + | | + | |
| $x - 3$ | | − | | − | | − | 0 | + | |
| $f(x)$ | | − | 0 | + | 0 | − | 0 | + | |

La fonction change de signe à chaque racine. Pour $a > 0$, elle est négative tout à gauche et positive tout à droite.

**Vérifier une racine conjecturée** : on lit sur la courbe une valeur probable, par exemple 2, et on calcule $f(2)$ : si le résultat est 0, c'est bien une racine.

## 3. L'équation $x^3 = c$ et la racine cubique

Pour tout réel $c$, l'équation $x^3 = c$ a **une seule solution** : $\sqrt[3]{c}$.

- $x^3 = 64$ donne $x = 4$ ;
- $x^3 = 10$ donne $x = \sqrt[3]{10} = 10^{\frac{1}{3}} \approx 2{,}154$ (touche ou commande de la calculatrice) ;
- $x^3 = -27$ donne $x = -3$.

Le programme se limite aux cas où $c$ est positif pour l'écriture $c^{\frac{1}{3}}$.

**Application** : un aquarium cubique doit contenir 125 L, soit 125 dm³. Son arête mesure $\sqrt[3]{125} = 5$ dm, soit 50 cm.

## 4. Lien entre longueur et volume

Si l'on multiplie toutes les longueurs d'un solide par $k$, son volume est multiplié par $k^3$. Inversement, pour multiplier un volume par 8, il suffit de multiplier les longueurs par $\sqrt[3]{8} = 2$.

## Exemple guidé

Résoudre $f(x) \ge 0$ pour $f(x) = -(x + 2)(x - 1)(x - 4)$.

1. **Racines** : $-2$, $1$ et $4$.
2. **Signe** : avec $a = -1 < 0$, $f$ est positive tout à gauche, puis change de signe à chaque racine : $+$ sur $]-\infty ; -2[$, $-$ sur $]-2 ; 1[$, $+$ sur $]1 ; 4[$, $-$ sur $]4 ; +\infty[$.
3. **Solutions** : $S = ]-\infty ; -2] \cup [1 ; 4]$, en incluant les racines puisque l'inégalité est large.

## Deuxième exemple guidé, commenté

**a) Retrouver un côté à partir d'un volume.** Une boîte cubique doit contenir 50 cm³. Quelle est la longueur de son arête ?

On résout $x^3 = 50$. La solution est la racine cubique : $x = 50^{\frac{1}{3}} \approx 3{,}68$ cm. *Vérification* : $3{,}68^3 \approx 49{,}8$, très proche de 50.

**b) Doubler le volume.** On veut une boîte cubique deux fois plus grande en volume. Faut-il doubler l'arête ?

Si l'arête est multipliée par $k$, le volume est multiplié par $k^3$. On veut $k^3 = 2$, donc $k = 2^{\frac{1}{3}} \approx 1{,}26$. Il suffit d'augmenter l'arête d'environ **26 %**.

*Commentaire* : doubler l'arête multiplierait le volume par $2^3 = 8$. C'est une erreur courante dans la vie quotidienne : une casserole deux fois plus large (et deux fois plus haute) contient huit fois plus, pas deux fois plus. Les longueurs, les aires et les volumes ne réagissent pas de la même façon à un agrandissement.

## Les pièges

- Donner deux solutions à $x^3 = c$.
- Oublier le facteur $a$ dans le tableau de signes.
- Exclure les racines d'une inéquation large ($\ge$).
