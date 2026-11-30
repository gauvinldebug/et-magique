---
titre: La résistance et la loi d'Ohm
court: Loi d'Ohm
description: Le rôle d'une résistance dans un circuit, l'ohm et l'ohmmètre, la caractéristique d'un conducteur ohmique, la loi d'Ohm U = R × I et ses usages, avec l'image d'un couloir étroit. Exercices corrigés type brevet. Quatrième physique-chimie.
ordre: 4
publie: 2026-11-24T01:59:00
video:
  youtube: ""
piege: "**Dans U = R × I, l'intensité doit être en ampères.** Avec des milliampères, le résultat est 1000 fois trop grand."
pdf:
  cours: /pdf/physique/4e/la-loi-d-ohm-cours.pdf
  fiche: /pdf/physique/4e/la-loi-d-ohm-fiche.pdf
  exercices: /pdf/physique/4e/la-loi-d-ohm-exercices.pdf
suivant: lumiere-et-couleurs
---

## Le problème

Une LED branchée directement sur une pile de 9 V grille en un instant. Avec une petite pièce cylindrique à rayures colorées en série, elle brille tranquillement pendant des heures. Cette petite pièce, c'est une **résistance**. Que fait-elle exactement ?

## L'idée : le couloir étroit

À la sortie d'un concert, la foule quitte la salle. Si la sortie est un grand hall, tout le monde sort vite. Si la sortie est un **couloir étroit**, le flot ralentit.

Une résistance, c'est un couloir étroit pour le courant. <mark>Plus la résistance est grande, plus le courant est faible</mark>, pour une même tension. Et pour faire passer le même courant dans un couloir plus étroit, il faut pousser plus fort : une tension plus grande.

## La résistance

<div class="encadre">

La **résistance** $R$ d'un dipôle mesure sa capacité à **s'opposer** au passage du courant. Elle s'exprime en **ohms** ($\Omega$) et se mesure avec un **ohmmètre**, branché aux bornes du dipôle **hors du circuit**.

</div>

Ajouter une résistance en série dans un circuit **diminue l'intensité**. C'est ce qui protège la LED.

$1\ \mathrm{k\Omega} = 1000\ \Omega$.

## La caractéristique d'un conducteur ohmique

On fait varier la tension aux bornes d'une résistance et on mesure à chaque fois l'intensité. On trace $U$ en fonction de $I$.

Pour une résistance, on obtient une **droite qui passe par l'origine** : la tension est **proportionnelle** à l'intensité. Un tel dipôle est appelé **conducteur ohmique**.

## La loi d'Ohm

<div class="encadre">

$$
\cbleu{U} = \corange{R} \times \cvert{I}
$$

$U$ en volts (V), $R$ en ohms ($\Omega$), $I$ en ampères (A).

On en tire : $I = \dfrac{U}{R}$ et $R = \dfrac{U}{I}$.

</div>

Le coefficient directeur de la caractéristique est la résistance $R$.

La loi d'Ohm ne s'applique **qu'aux conducteurs ohmiques**. Une lampe ou une diode ne la suivent pas : leur caractéristique n'est pas une droite.

## L'effet Joule

Une résistance traversée par un courant **chauffe**. C'est l'**effet Joule**. Il est utile dans un grille-pain, un radiateur, une bouilloire. Il est gênant dans les câbles, qui perdent de l'énergie et peuvent s'échauffer dangereusement.


## Mesurer une résistance

On peut mesurer directement une résistance avec un **ohmmètre**, c'est-à-dire un multimètre réglé sur la position $\Omega$.

<div class="etape o">

1. On **retire** le dipôle du circuit : un ohmmètre ne se branche jamais sur un circuit alimenté.
2. On relie le dipôle aux bornes **COM** et **$\Omega$**.
3. On choisit d'abord le **plus grand calibre**, puis on descend jusqu'à lire une valeur précise.

</div>

On peut aussi la retrouver par le calcul. On mesure la tension $U$ aux bornes du dipôle avec un voltmètre en dérivation, et l'intensité $I$ avec un ampèremètre en série, puis on calcule $R = \dfrac{U}{I}$.

## Les unités et les multiples

La résistance s'exprime en **ohms** ($\Omega$). Les valeurs courantes vont de quelques ohms à plusieurs millions d'ohms, d'où les multiples :

| Notation | Nom | Valeur |
|---|---|---|
| $1\ \mathrm{k\Omega}$ | kiloohm | $1\,000\ \Omega$ |
| $1\ \mathrm{M\Omega}$ | mégaohm | $1\,000\,000\ \Omega$ |

Dans la loi d'Ohm, la tension doit être en **volts**, l'intensité en **ampères** et la résistance en **ohms**. Une intensité de $25\ \mathrm{mA}$ s'écrit donc $0{,}025\ \mathrm{A}$ avant tout calcul.

## Une résistance pour protéger

Pourquoi trouve-t-on une résistance devant chaque DEL d'un montage ? Une DEL supporte une intensité limitée, souvent une vingtaine de milliampères. Branchée seule sur une pile, elle laisserait passer trop de courant et grillerait. La résistance placée **en série** freine le courant et le ramène à une valeur sans danger : c'est une **résistance de protection**.

Plus la résistance est grande, plus l'intensité est faible pour une même tension. On peut le voir directement dans la loi : $I = \dfrac{U}{R}$.

## Document : Georg Simon Ohm

<figure class="document">
<a href="/documents/physique/4e/la-loi-d-ohm-1.webp"><img src="/documents/physique/4e/la-loi-d-ohm-1.webp" width="777" height="1000" alt="Portrait en noir et blanc d&#x27;un homme aux cheveux bouclés, en habit sombre, une médaille au cou" loading="lazy" decoding="async"></a>
<figcaption><strong>Georg Simon Ohm (1789-1854).</strong> <span class="credit">Auteur inconnu. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Georg_Simon_Ohm3.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : Georg Simon Ohm est un professeur de physique allemand. En 1827, il publie les résultats de ses expériences : en changeant la longueur et la matière des fils dans un circuit, il mesure comment le courant varie. Il trouve que, pour un même fil, le courant est proportionnel à la tension.

**Ce qu'il faut comprendre** : c'est la loi qui porte son nom, U = R × I. Elle a d'abord été mal reçue, certains savants la jugeant trop simple pour être vraie. Ohm a mis des années à être reconnu. Aujourd'hui, l'unité de résistance, l'**ohm** (Ω), porte son nom.

## Exemple guidé

On veut alimenter une LED rouge avec une pile de 9 V. La LED supporte 2 V à ses bornes et un courant de 20 mA. Quelle résistance mettre en série ?

1. **Tension aux bornes de la résistance** : dans un circuit en série, les tensions s'additionnent. $U_R = 9 - 2 = 7$ V.
2. **Intensité** : la même partout en série, $I = 20 \text{ mA} = 0{,}020$ A.
3. **Loi d'Ohm** : $R = \dfrac{U}{I} = \dfrac{7}{0{,}020} = 350\ \Omega$.
4. On choisit la valeur standard juste au-dessus, par exemple 390 Ω, pour ne pas dépasser 20 mA.

## Retour au problème

Sans résistance, la LED reçoit toute la tension de la pile, le courant devient énorme et elle grille. <mark>La résistance limite l'intensité du courant</mark> : elle « prend » une partie de la tension, selon la loi $U = R \times I$, et protège la LED.

## Les pièges

- Intensité en **ampères** : 20 mA = 0,020 A.
- L'ohmmètre se branche **hors tension**, sur le dipôle seul.
- La loi d'Ohm ne vaut que pour un **conducteur ohmique**.
- Plus $R$ est grand, plus $I$ est **petit**.
