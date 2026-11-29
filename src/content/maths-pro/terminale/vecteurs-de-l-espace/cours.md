---
titre: "Vecteurs dans l'espace"
court: "Vecteurs de l'espace"
description: "Mathématiques terminale bac pro, groupement B : repère orthonormé de l'espace, coordonnées d'un point et d'un vecteur, représentation, norme d'un vecteur √(x² + y² + z²), somme de deux vecteurs, produit par un réel, vecteurs égaux et colinéaires. Cours complet, fiche, exercices corrigés et QCM. Exercices corrigés. Mathématiques, terminale bac pro."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**La norme se calcule avec les trois coordonnées.** Pour $\\vec{u}(2 ; 3 ; 6)$, on n'écrit pas $\\sqrt{2^2 + 3^2} \\approx 3{,}6$ en oubliant la hauteur : $\\|\\vec{u}\\| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{49} = 7$. Dans l'espace, chaque longueur dépend de la largeur, de la profondeur **et** de la hauteur."
pdf:
  cours: /pdf/maths-pro/terminale/vecteurs-de-l-espace-cours.pdf
  fiche: /pdf/maths-pro/terminale/vecteurs-de-l-espace-fiche.pdf
  exercices: /pdf/maths-pro/terminale/vecteurs-de-l-espace-exercices.pdf
suivant: trigonometrie-et-fresnel
---

## Ce que tu vas comprendre

En première, tu as utilisé des vecteurs dans le plan, avec deux coordonnées. Mais une grue, un drone, une force sur une charpente agissent dans l'**espace** : il faut une troisième direction, la hauteur. Ce chapitre étend tout ce que tu sais sur les vecteurs du plan à l'espace : coordonnées, norme, somme, produit par un nombre et colinéarité.

## L'idée : le coin d'une pièce

Place-toi dans le coin d'une pièce. Le long du mur de gauche au sol, c'est l'axe des abscisses. Le long du mur de droite au sol, l'axe des ordonnées. Et le long de l'arête verticale vers le plafond, l'axe des **cotes**. N'importe quel point de la pièce (une ampoule, un coin de table) se repère par trois nombres : combien on avance, combien on va de côté, combien on monte.

## Les mots du sujet

<div class="encadre">

- **Repère orthonormé de l'espace** $(O ; \vec{i}, \vec{j}, \vec{k})$ : une origine $O$ et trois axes perpendiculaires deux à deux, avec la même unité.
- **Coordonnées d'un point** $M(x ; y ; z)$ : abscisse, ordonnée et **cote**.
- **Coordonnées d'un vecteur** $\vec{u}(x ; y ; z)$ : les déplacements selon les trois axes.
- **Norme** $\|\vec{u}\|$ : la longueur du vecteur.
- **Vecteurs colinéaires** : vecteurs de même direction ; l'un est un multiple de l'autre.

</div>

## 1. Coordonnées d'un point et d'un vecteur

Pour placer $M(3 ; 2 ; 4)$ : on avance de 3 sur l'axe des abscisses, de 2 parallèlement à l'axe des ordonnées, puis on monte de 4. Sur un dessin en perspective, on trace souvent le **pavé** qui a $O$ et $M$ pour sommets opposés.

Le vecteur $\overrightarrow{AB}$ a pour coordonnées les **différences** des coordonnées, « arrivée moins départ » :

$$\overrightarrow{AB}(x_B - x_A \ ; \ y_B - y_A \ ; \ z_B - z_A)$$

Exemple : $A(1 ; 2 ; 0)$ et $B(3 ; -1 ; 4)$ donnent $\overrightarrow{AB}(2 ; -3 ; 4)$.

**Lire graphiquement** : on compte, comme pour un point, combien d'unités on se déplace selon chaque axe en allant de l'origine à l'extrémité du vecteur.

## 2. Norme d'un vecteur

La norme d'un vecteur est la longueur d'un de ses représentants. Dans un repère orthonormé :

$$\|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$$

D'où vient la formule ? On applique **deux fois** le théorème de Pythagore : d'abord dans le plan du sol ($\sqrt{x^2 + y^2}$), puis dans le triangle vertical qui ajoute la hauteur $z$.

Exemple : avec $\overrightarrow{AB}(2 ; -3 ; 4)$, $AB = \sqrt{4 + 9 + 16} = \sqrt{29} \approx 5{,}39$.

## 3. Somme et produit par un réel

On calcule **coordonnée par coordonnée**, comme dans le plan :

- **Somme** : $\vec{u}(x ; y ; z) + \vec{v}(x' ; y' ; z') = (x + x' \ ; \ y + y' \ ; \ z + z')$.
- **Produit par un réel** $k$ : $k\vec{u}(kx ; ky ; kz)$.

En mécanique, la somme de deux forces est la **résultante** : $\vec{F_1}(3 ; 0 ; -2)$ et $\vec{F_2}(1 ; 4 ; 2)$ ont pour résultante $\vec{F}(4 ; 4 ; 0)$, de norme $\sqrt{32} \approx 5{,}66$ N.

## 4. Vecteurs égaux et colinéaires

- Deux vecteurs sont **égaux** s'ils ont les **mêmes coordonnées**.
- Deux vecteurs sont **colinéaires** s'il existe un réel $k$ tel que $\vec{v} = k\vec{u}$ : leurs coordonnées sont **proportionnelles**.

Exemple : $\vec{u}(2 ; -1 ; 3)$ et $\vec{v}(-6 ; 3 ; -9)$ : $\vec{v} = -3\vec{u}$, ils sont colinéaires (de sens contraires). En revanche, $\vec{w}(4 ; -2 ; 5)$ n'est pas colinéaire à $\vec{u}$ : $4 = 2 \times 2$ et $-2 = 2 \times (-1)$, mais $5 \neq 2 \times 3$.

Trois points $A$, $B$, $C$ sont **alignés** quand $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires.

## Exemple guidé

Un carton a la forme d'un pavé droit de 60 cm de long, 30 cm de large et 20 cm de haut. On veut savoir si une tige de 72 cm peut y entrer en diagonale. On place un repère d'origine un coin du fond, unité le centimètre.

1. **Points** : $O(0 ; 0 ; 0)$ et le coin opposé $G(60 ; 30 ; 20)$.
2. **Vecteur** : $\overrightarrow{OG}(60 ; 30 ; 20)$.
3. **Norme** : $OG = \sqrt{60^2 + 30^2 + 20^2} = \sqrt{3\,600 + 900 + 400} = \sqrt{4\,900} = 70$ cm.
4. **Comparaison** : la plus grande longueur possible dans le carton est 70 cm, inférieure à 72 cm.
5. **Conclusion** : la tige **ne rentre pas**, même en diagonale. Une tige de 68 cm, elle, passerait.

## Les pièges

- Oublier la troisième coordonnée dans la norme.
- Calculer $\overrightarrow{AB}$ en faisant « départ moins arrivée » : le vecteur change de sens.
- Ajouter les **normes** au lieu d'ajouter les **vecteurs** : $\|\vec{u} + \vec{v}\|$ n'est pas $\|\vec{u}\| + \|\vec{v}\|$ en général.
- Conclure à la colinéarité après avoir vérifié seulement deux coordonnées sur trois.
