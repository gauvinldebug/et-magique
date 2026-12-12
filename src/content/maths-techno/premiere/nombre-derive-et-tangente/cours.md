---
titre: "Comment mesurer la vitesse d'évolution d'une fonction en un point ?"
court: "Nombre dérivé et tangente"
description: "Mathématiques première voie technologique, dérivation : sécantes passant par un point, taux de variation en un point, tangente comme position limite des sécantes, nombre dérivé comme limite du taux de variation, coefficient directeur de la tangente, construction de la tangente, équation réduite de la tangente, vitesse instantanée, coût marginal. Exercices corrigés. Mathématiques première technologique."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**Le nombre dérivé f'(a) n'est pas l'image f(a).** f(a) est la hauteur du point de la courbe ; f'(a) est la pente de la tangente en ce point. Une courbe peut être très haute avec une tangente horizontale (f'(a) = 0, au sommet d'une colline) ou très basse avec une tangente très raide."
pdf:
  cours: /pdf/maths-techno/premiere/nombre-derive-et-tangente-cours.pdf
  fiche: /pdf/maths-techno/premiere/nombre-derive-et-tangente-fiche.pdf
  exercices: /pdf/maths-techno/premiere/nombre-derive-et-tangente-exercices.pdf
suivant: fonction-derivee-et-variations
---

## Ce que tu vas comprendre

Le taux de variation donne une vitesse **moyenne** entre deux instants. Mais le compteur d'une voiture affiche la vitesse **à un instant précis**. Ce chapitre explique comment passer de la vitesse moyenne à la vitesse instantanée : en rapprochant les deux instants jusqu'à les confondre. On obtient le **nombre dérivé**, qui est aussi la pente de la **tangente** à la courbe.

## L'idée : le zoom

Si tu zoomes très fort sur un point d'une courbe lisse, elle finit par ressembler à une **droite**. Cette droite, c'est la tangente. Sa pente indique si la courbe monte ou descend à cet endroit, et à quelle vitesse.

## Les mots du sujet

<div class="encadre">

- **Sécante** : droite qui coupe la courbe en deux points $A$ et $M$.
- **Tangente** en $A$ : droite qui « frôle » la courbe en $A$ ; position limite des sécantes $(AM)$ quand $M$ se rapproche de $A$.
- **Nombre dérivé** de $f$ en $a$, noté $f'(a)$ : limite du taux de variation de $f$ entre $a$ et $a + h$ quand $h$ se rapproche de 0.
- **Limite** : valeur dont une quantité se rapproche autant qu'on veut.

</div>

## 1. Des sécantes à la tangente

On fixe un point $A(a ; f(a))$ sur la courbe et un point $M(a + h ; f(a + h))$ proche. Le taux de variation entre $a$ et $a + h$ est la pente de la sécante $(AM)$ :

$$
\frac{f(a + h) - f(a)}{h}
$$

Quand $h$ se rapproche de 0, le point $M$ glisse vers $A$ et la sécante pivote : elle se rapproche d'une droite limite, la **tangente** en $A$. Un logiciel de géométrie dynamique permet de voir ce mouvement.

## 2. Le nombre dérivé

**Exemple avec $f(x) = x^2$ en $a = 3$** :

$$
\frac{(3 + h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = 6 + h
$$

| $h$ | 1 | 0,1 | 0,01 | 0,001 |
|---|---|---|---|---|
| taux | 7 | 6,1 | 6,01 | 6,001 |

Quand $h$ se rapproche de 0, le taux se rapproche de 6. On écrit $f'(3) = 6$ : c'est le **nombre dérivé** de $f$ en 3.

**Interprétation** : $f'(a)$ est le **coefficient directeur de la tangente** à la courbe au point d'abscisse $a$.

- $f'(a) > 0$ : la courbe monte en ce point ;
- $f'(a) < 0$ : elle descend ;
- $f'(a) = 0$ : la tangente est **horizontale** (souvent un sommet ou un creux).

**Lire un nombre dérivé sur un graphique** : on lit le coefficient directeur de la tangente tracée, en avançant de 1 vers la droite et en comptant de combien on monte ou descend.

## 3. Construire la tangente

Pour tracer la tangente en $A(a ; f(a))$ connaissant $f'(a)$ : on place $A$, puis on part de $A$, on avance de 1 horizontalement et on monte de $f'(a)$ (ou on descend si $f'(a) < 0$) ; on relie les deux points.

## 4. L'équation de la tangente

La tangente en $a$ passe par $A(a ; f(a))$ et a pour coefficient directeur $f'(a)$ :

$$
y = f'(a)(x - a) + f(a)
$$

Exemple : pour $f(x) = x^2$ en $a = 3$ : $f(3) = 9$, $f'(3) = 6$, donc $y = 6(x - 3) + 9 = 6x - 9$.

## 5. Le nombre dérivé en contexte

- **Mouvement** : si $d(t)$ est la position d'un mobile, le taux entre deux instants est une vitesse moyenne et $d'(t)$ est la **vitesse instantanée**.
- **Économie** : si $C(q)$ est le coût de production de $q$ objets, $C'(q)$ est le **coût marginal**, coût approximatif d'un objet supplémentaire quand on en produit déjà $q$.

## Exemple guidé

Une balle lâchée parcourt $d(t) = 4{,}9t^2$ mètres en $t$ secondes. Quelle est sa vitesse à $t = 2$ s ?

1. **Taux entre 2 et $2 + h$** : $\dfrac{4{,}9(2 + h)^2 - 4{,}9 \times 4}{h} = \dfrac{4{,}9(4h + h^2)}{h} = 4{,}9(4 + h)$.
2. **Limite** : quand $h$ tend vers 0, le taux tend vers $4{,}9 \times 4 = 19{,}6$.
3. **Conclusion** : $d'(2) = 19{,}6$ ; la vitesse instantanée est de **19,6 m/s**.

## Deuxième exemple guidé, commenté

Soit $f(x) = x^2$. Détermine l'équation de la tangente au point d'abscisse 3, puis utilise-la pour estimer $3{,}1^2$.

1. **Taux de variation** entre 3 et $3 + h$ : $\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$.
2. **Nombre dérivé** : quand $h$ tend vers 0, le taux tend vers 6. Donc $f'(3) = 6$.
3. **Tangente** : elle passe par $(3 ; 9)$ avec un coefficient directeur 6. Son équation est $y = f'(3)(x - 3) + f(3) = 6(x - 3) + 9 = 6x - 9$.
4. **Estimation** : pour $x = 3{,}1$, la tangente donne $6 \times 3{,}1 - 9 = 9{,}6$. La valeur exacte est $3{,}1^2 = 9{,}61$.

*Commentaire* : près du point de contact, la courbe et sa tangente se confondent presque, d'où l'idée du zoom. L'écart (0,01) est minuscule à 3,1 ; il grandirait si on s'éloignait : à $x = 4$, la tangente donne 15 au lieu de 16. La tangente est une **bonne approximation locale**, pas une approximation partout.

## Les pièges

- Confondre $f(a)$ (ordonnée) et $f'(a)$ (pente).
- Oublier le $f(a)$ dans l'équation de la tangente.
- Lire la pente d'une tangente sans tenir compte des unités des axes.
