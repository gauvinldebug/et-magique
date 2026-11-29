---
titre: Périmètres et aires
court: Périmètres et aires
description: Périmètre et aire d'un rectangle, d'un carré, d'un triangle, périmètre du cercle et aire du disque, conversions d'unités d'aire, expliqués avec la clôture et la pelouse d'un jardin, avec des exercices corrigés pas à pas. 6e maths.
ordre: 11
publie: 2026-11-23T01:35:00
video:
  youtube: ""
piege: >-
  **$1\text{ m}^2 = 100\text{ dm}^2$, pas $10$.** Un carré de 1 m de côté contient 10 rangées de 10 petits carrés de 1 dm : $10 \times 10 = 100$. Pour les aires, on décale de **deux** rangs dans le tableau de conversion.
pdf:
  cours: /pdf/maths/6e/perimetres-et-aires-cours.pdf
  fiche: /pdf/maths/6e/perimetres-et-aires-fiche.pdf
  exercices: /pdf/maths/6e/perimetres-et-aires-exercices.pdf
suivant: solides-et-volumes
---

## Le problème

Un jardin rectangulaire mesure 12 m de long et 8 m de large. Il faut l'entourer d'une clôture et le recouvrir de gazon. Combien de mètres de clôture faut-il acheter ? Et combien de mètres carrés de gazon ?

## L'idée : la clôture et la pelouse

Pour un même jardin, on se pose deux questions très différentes :

- la **clôture** fait le **tour** du jardin : c'est le **périmètre**, une **longueur**, en mètres ;
- la **pelouse** recouvre **toute la surface** : c'est l'**aire**, en mètres **carrés**.

Deux jardins peuvent avoir la même clôture, mais pas la même pelouse. Ce ne sont pas les mêmes grandeurs.

## Le périmètre

<div class="encadre">

Le **périmètre** d'une figure est la longueur de son contour.

- Rectangle : $\mathcal{P} = 2 \times (\cbleu{L} + \corange{\ell})$.
- Carré de côté $c$ : $\mathcal{P} = 4 \times c$.
- Cercle de rayon $r$ : $\mathcal{P} = 2 \times \pi \times r$ (ou $\pi \times d$, avec $d$ le diamètre).

Le nombre $\pi$ vaut environ $3{,}14$.

</div>

## L'aire

<div class="encadre">

L'**aire** d'une figure est la mesure de sa surface. L'unité est le **mètre carré** ($\text{m}^2$) : l'aire d'un carré de 1 m de côté.

- Rectangle : $\mathcal{A} = \cbleu{L} \times \corange{\ell}$.
- Carré de côté $c$ : $\mathcal{A} = c \times c$.
- Triangle : $\mathcal{A} = \dfrac{\text{base} \times \text{hauteur}}{2}$ (un triangle, c'est la moitié d'un rectangle).
- Disque de rayon $r$ : $\mathcal{A} = \pi \times r \times r$.

</div>

## Les unités d'aire

<div class="encadre">

| km² | hm² | dam² | m² | dm² | cm² | mm² |
|---|---|---|---|---|---|---|

Chaque unité vaut **100 fois** l'unité à sa droite : on décale de **deux chiffres** par colonne.

$1\text{ m}^2 = 100\text{ dm}^2 = 10\,000\text{ cm}^2$. Pour les terrains : $1\text{ ha} = 1\text{ hm}^2 = 10\,000\text{ m}^2$.

</div>

## Calculer l'aire d'une figure composée

Beaucoup de figures ne sont ni des rectangles ni des triangles, mais on peut les **découper** en morceaux simples, ou les voir comme un grand rectangle auquel on a **enlevé** un morceau.

Exemple : une pièce en forme de L mesure 8 m sur 6 m, mais il lui manque un coin carré de 3 m de côté. Son aire vaut $8 \times 6 - 3 \times 3 = 48 - 9 = 39$ m².

Attention : pour le **périmètre**, on ne soustrait pas. On fait le tour de la figure, côté par côté. La pièce en L a le même périmètre que le rectangle de départ, 28 m, car le coin enlevé a remplacé deux côtés par deux autres de même longueur.

## Comparer sans calculer

On peut comparer deux aires en **découpant et recollant** : si une figure peut être découpée et réassemblée pour recouvrir exactement une autre, elles ont la même aire. Leurs périmètres, eux, peuvent être très différents.

## Exemple guidé

Un terrain rectangulaire de 30 m sur 20 m contient une piscine ronde de 4 m de rayon. On veut semer du gazon autour de la piscine, et clôturer le terrain.

1. **Clôture** : $\mathcal{P} = 2 \times (30 + 20) = 100$ m.
2. **Aire du terrain** : $30 \times 20 = 600$ m².
3. **Aire de la piscine** : $\pi \times 4 \times 4 \approx 3{,}14 \times 16 \approx 50{,}24$ m².
4. **Gazon** : $600 - 50{,}24 \approx 549{,}76$ m².
5. **Conclusion** : <mark>100 m de clôture et environ 550 m² de gazon</mark>.

## Retour au problème

- La clôture : $\mathcal{P} = 2 \times (12 + 8) = 2 \times 20 = 40$. <mark>Il faut 40 m de clôture</mark>.
- La pelouse : $\mathcal{A} = 12 \times 8 = 96$. <mark>Il faut 96 m² de gazon</mark>.

Un jardin carré de 10 m de côté aurait **le même périmètre** (40 m), mais une aire de 100 m² : un peu plus de pelouse pour la même clôture.

Pour des calculs de longueurs plus difficiles, il faudra le [théorème de Pythagore](/maths/4e/theoreme-de-pythagore/cours/) en 4e. Les mesures d'[angles](/maths/6e/angles/cours/) complètent cette boîte à outils.

## Les pièges

- **Confondre périmètre et aire** : le périmètre se mesure en m, l'aire en m².
- **Oublier de multiplier par 2** dans le périmètre du rectangle.
- **Convertir les aires comme des longueurs** : $1\text{ m}^2 = 100\text{ dm}^2$, pas $10\text{ dm}^2$.
- **Mélanger les unités** : on convertit toutes les longueurs dans la même unité avant de calculer.
- **Oublier de diviser par 2** dans l'aire du triangle.
