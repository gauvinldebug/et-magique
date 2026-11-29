---
titre: "Géométrie dans l'espace : solides et sections planes"
court: "Géométrie dans l'espace"
description: "Mathématiques première bac pro, groupements A, B et C : solides usuels (cube, pavé droit, pyramide, cylindre droit, cône, boule), représentation en perspective et avec un logiciel, assemblages de solides, repérage dans l'espace (abscisse, ordonnée, altitude), section d'un solide par un plan, section plane passant par des points donnés, calculs de longueurs, d'aires et de volumes. Exercices corrigés. Mathématiques, première bac pro."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**La section d'un cylindre n'est pas toujours un disque.** Tout dépend de l'orientation du plan : parallèle à la base, on obtient un **disque** ; parallèle à l'axe, un **rectangle** ; incliné, une **ellipse**. Avant de calculer, il faut identifier la forme de la section."
pdf:
  cours: /pdf/maths-pro/premiere/geometrie-dans-l-espace-cours.pdf
  fiche: /pdf/maths-pro/premiere/geometrie-dans-l-espace-fiche.pdf
  exercices: /pdf/maths-pro/premiere/geometrie-dans-l-espace-exercices.pdf
suivant: vecteurs-du-plan
---

## Ce que tu vas comprendre

Découper un tube, scier une poutre, lire un plan en perspective, calculer le volume d'un silo : le travail en atelier se fait **en trois dimensions**. Ce chapitre t'aide à **reconnaître** et **représenter** les solides usuels, à te **repérer dans l'espace**, et surtout à déterminer la **section** d'un solide par un plan, c'est-à-dire la forme de la coupe.

## L'idée : trancher comme au couteau

Coupe une carotte en rondelles : tu obtiens des disques. Coupe-la dans la longueur : tu obtiens un rectangle allongé. Coupe-la en biais : une ellipse. La **section plane**, c'est la face qui apparaît quand on tranche un solide d'un coup droit.

## Les mots du sujet

<div class="encadre">

- **Solide usuel** : cube, pavé droit, pyramide, cylindre droit, cône de révolution, boule.
- **Arête**, **face**, **sommet** : éléments d'un polyèdre (solide à faces planes comme le cube ou la pyramide).
- **Perspective cavalière** : représentation en deux dimensions d'un solide où les arêtes cachées sont en pointillés et les arêtes parallèles restent parallèles.
- **Repère de l'espace** : trois axes perpendiculaires ; un point est repéré par son **abscisse**, son **ordonnée** et son **altitude** $(x ; y ; z)$.
- **Section plane** : intersection d'un solide et d'un plan.

</div>

## 1. Les solides usuels et leurs volumes

| Solide | Faces | Volume |
|---|---|---|
| Cube d'arête $a$ | 6 carrés | $a^3$ |
| Pavé droit | 6 rectangles | $L \times \ell \times h$ |
| Pyramide | base polygonale + triangles | $\dfrac{1}{3} \times \mathcal{B} \times h$ |
| Cylindre droit | 2 disques + surface latérale | $\pi R^2 h$ |
| Cône | 1 disque + surface latérale | $\dfrac{1}{3}\pi R^2 h$ |
| Boule | aucune face plane | $\dfrac{4}{3}\pi R^3$ |

($\mathcal{B}$ désigne l'aire de la base.) Les formules de la pyramide, du cône et de la boule sont en général fournies.

Un objet réel est souvent un **assemblage** : une cuve = un cylindre et deux demi-boules ; une trémie = une pyramide renversée sur un pavé. On calcule chaque partie puis on additionne (ou on retire un évidement).

## 2. Se repérer dans l'espace

Dans un pavé droit $ABCDEFGH$ posé sur un sol, on place l'origine en $A$, l'axe des abscisses sur $[AB]$, celui des ordonnées sur $[AD]$ et celui des altitudes sur $[AE]$. Si $AB = 4$, $AD = 3$ et $AE = 2$, le sommet $G$ opposé à $A$ a pour coordonnées $(4 ; 3 ; 2)$.

Un logiciel de géométrie dynamique ou un logiciel métier (CAO) permet de faire tourner le solide pour mieux voir sa forme.

## 3. Les sections planes des solides usuels

| Solide | Plan | Section |
|---|---|---|
| Cube ou pavé | parallèle à une face | carré ou rectangle identique à la face |
| Cube ou pavé | parallèle à une arête | rectangle |
| Cylindre | parallèle à la base | disque de même rayon |
| Cylindre | parallèle à l'axe | rectangle |
| Pyramide ou cône | parallèle à la base | réduction de la base (polygone ou disque plus petit) |
| Cône | passant par le sommet et l'axe | triangle isocèle |
| Boule | quelconque | disque |

**Pyramide et cône coupés parallèlement à la base** : la section est une **réduction** de la base. Si le plan coupe la hauteur au tiers à partir du sommet, les longueurs de la section sont le tiers de celles de la base, son aire est multipliée par $\left(\frac{1}{3}\right)^2 = \frac{1}{9}$.

**Boule** : coupée par un plan à la distance $d$ du centre, la section est un disque de rayon $r$ tel que $r^2 = R^2 - d^2$ (Pythagore).

## 4. Construire une section passant par des points donnés

Règles utiles pour un polyèdre :

1. deux points de la section situés **sur la même face** se relient directement ;
2. si le plan coupe deux faces **parallèles**, les segments obtenus sont **parallèles** ;
3. la section est un polygone dont les côtés sont sur les faces du solide.

Exemple : dans un cube $ABCDEFGH$, le plan passant par les sommets $B$, $D$ et $E$ coupe trois faces ; la section est le triangle $BDE$, dont les trois côtés sont des **diagonales de faces** de même longueur $a\sqrt{2}$ : c'est un triangle **équilatéral**.

## Exemple guidé

Un silo est formé d'un cylindre de rayon 2 m et de hauteur 6 m, surmontant un cône de même rayon et de hauteur 1,5 m (pointe en bas).

1. **Volume du cylindre** : $\pi \times 2^2 \times 6 = 24\pi \approx 75{,}4$ m³.
2. **Volume du cône** : $\dfrac{1}{3} \times \pi \times 2^2 \times 1{,}5 = 2\pi \approx 6{,}3$ m³.
3. **Volume total** : $26\pi \approx 81{,}7$ m³.
4. **Section horizontale dans le cylindre** : un disque de rayon 2 m, d'aire $4\pi \approx 12{,}6$ m².
5. **Section horizontale du cône à mi-hauteur** (0,75 m au-dessus de la pointe) : réduction de rapport $\frac{1}{2}$, disque de rayon 1 m.
6. **Section verticale passant par l'axe** : un rectangle de 4 m sur 6 m surmontant un triangle isocèle de base 4 m et de hauteur 1,5 m.

## Les pièges

- Croire qu'une section a toujours la forme de la base.
- Oublier le facteur $\dfrac{1}{3}$ dans le volume d'une pyramide ou d'un cône.
- Confondre le **diamètre** et le **rayon**.
- Relier deux points qui ne sont **pas sur la même face** du solide.
- Mélanger les unités (m et cm) dans un même calcul de volume.
