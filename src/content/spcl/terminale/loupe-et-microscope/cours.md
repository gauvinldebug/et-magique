---
titre: "Comment voir une cellule de 10 micromètres ?"
court: "Loupe et microscope"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : œil emmétrope au repos, diamètre apparent, pouvoir séparateur de l'œil, loupe, image virtuelle, construction et relation de conjugaison, grossissement commercial G = d_m/f' avec d_m = 25 cm, modélisation du microscope par deux lentilles convergentes, objectif et oculaire, grandissement de l'objectif, grossissement commercial du microscope G = |γ_ob| × G_oc, choix d'un microscope commercial, pouvoir de résolution limité par la diffraction, ouverture numérique, ordre de grandeur, microscope à force atomique. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 17
publie: 2026-11-28T19:17:00
video:
  youtube: ""
piege: "**Augmenter le grossissement ne permet pas de voir des détails plus fins que la limite de résolution.** Au-delà d'environ 0,2 µm en lumière visible, la diffraction brouille l'image : on la voit plus grande, mais pas plus nette. C'est le grossissement « vide »."
pdf:
  cours: /pdf/spcl/terminale/loupe-et-microscope-cours.pdf
  fiche: /pdf/spcl/terminale/loupe-et-microscope-fiche.pdf
  exercices: /pdf/spcl/terminale/loupe-et-microscope-exercices.pdf
suivant: lunette-miroirs-et-telescope
---

## Ce que tu vas comprendre

L'œil humain ne distingue pas un détail de 50 µm à 25 cm. La **loupe** grossit un peu, le **microscope** beaucoup plus. Ce chapitre caractérise un instrument par son **grossissement** (de combien il agrandit l'angle sous lequel on voit l'objet) et son **pouvoir de résolution** (le plus petit détail qu'il permet de distinguer). Il modélise la loupe et le microscope avec des lentilles convergentes, et présente le **microscope à force atomique**.

## L'idée : la clé de la serrure

Pour lire une petite inscription sur une clé, on la rapproche de l'œil, jusqu'à ce qu'elle devienne floue : l'œil ne peut pas accommoder davantage. La loupe permet de la rapprocher encore tout en voyant net. Le microscope va plus loin : il fabrique d'abord une grande image de la clé, puis la regarde à la loupe.

## Les mots du sujet

<div class="encadre">

- **Œil emmétrope** : œil normal ; au repos, il voit net à l'infini ; son punctum proximum est conventionnellement à $d_m = 25$ cm.
- **Diamètre apparent** $\alpha$ : angle sous lequel on voit un objet ; pour un objet de taille $h$ à la distance $d$, $\alpha \approx h/d$ (en radians).
- **Pouvoir séparateur de l'œil** : plus petit angle entre deux points vus séparés, environ $3 \times 10^{-4}$ rad (1 minute d'arc).
- **Grossissement** $G = \dfrac{\alpha'}{\alpha}$ : rapport du diamètre apparent de l'image vue dans l'instrument à celui de l'objet vu à l'œil nu.
- **Grossissement commercial** : grossissement calculé avec l'objet à l'œil nu placé à 25 cm et l'image à l'infini.

</div>

## 1. Ce que l'œil peut voir

Pour qu'un objet soit vu nettement, son image doit se former sur la rétine. Pour un œil emmétrope **au repos** (sans fatigue), l'objet ou l'image que l'on regarde doit être **à l'infini**. C'est pourquoi on règle les instruments pour que l'image finale soit à l'infini.

Pour distinguer deux points, leur diamètre apparent doit dépasser le pouvoir séparateur de l'œil. À 25 cm, deux points séparés de 75 µm sont à la limite.

## 2. La loupe

Une loupe est une lentille convergente de courte focale. On place l'objet **entre le foyer objet et la lentille** : l'image est **virtuelle, droite et agrandie**. On la détermine par construction graphique ou par la relation de conjugaison.

Si l'objet est **au foyer objet**, l'image est à l'infini : l'œil la voit sans accommoder. Le diamètre apparent est alors $\alpha' = h/f'$. Le **grossissement commercial** vaut :

$$
G = \frac{\alpha'}{\alpha} = \frac{h/f'}{h/d_m} = \frac{d_m}{f'} = \frac{0{,}25}{f'}
$$

Une loupe de 5 cm de focale grossit 5 fois (on note « ×5 »).

## 3. Le microscope

On le modélise par deux lentilles convergentes :

- l'**objectif**, de très courte focale (quelques mm), tourné vers l'objet : il donne de l'objet AB une **image intermédiaire** A₁B₁ **réelle, renversée et très agrandie** ;
- l'**oculaire**, qui joue le rôle d'une **loupe** pour regarder A₁B₁ ; pour une image finale à l'infini, A₁B₁ doit être dans le plan focal objet de l'oculaire.

Le grandissement de l'objectif se calcule avec la relation de conjugaison : $\gamma_{ob} = \dfrac{\overline{O_1A_1}}{\overline{O_1A}}$. Les objectifs commerciaux sont gravés « ×10 », « ×40 », « ×100 » (valeur absolue de $\gamma_{ob}$).

Le **grossissement commercial** du microscope est le produit :

$$
G = |\gamma_{ob}| \times G_{oc}
$$

Un objectif ×40 et un oculaire ×10 donnent ×400.

## 4. La limite de résolution

À cause de la **diffraction** par l'ouverture de l'objectif, l'image d'un point n'est pas un point mais une petite tache. Deux points trop proches donnent des taches qui se chevauchent. Le pouvoir de résolution (plus petite distance distinguable) vaut environ :

$$
d_{\min} \approx \frac{0{,}61\,\lambda}{ON}
$$

où $ON$ est l'**ouverture numérique** de l'objectif, gravée sur sa monture (de 0,1 à 1,4 avec immersion dans l'huile). En lumière visible, $d_{\min} \approx 0{,}2$ µm au mieux : on voit des bactéries, pas des virus. Un grossissement supérieur à environ 1 000 $\times ON$ n'apporte plus de détail.

## 5. Choisir un microscope

Dans une documentation, on cherche le grossissement des objectifs et oculaires, l'ouverture numérique, la distance de travail (espace entre l'objectif et la lamelle), le type d'éclairage, la présence d'un objectif à immersion. On choisit en fonction de la taille des objets à observer.

## 6. Le microscope à force atomique

Le **microscope à force atomique** (AFM) ne forme pas d'image avec de la lumière : une pointe extrêmement fine, au bout d'un levier, balaie la surface et suit son relief ; un laser réfléchi par le levier mesure ses déplacements. Sa résolution atteint le **nanomètre**, voire moins : on visualise des molécules, de l'ADN, la surface des matériaux.

## Exemple guidé

Un microscope a un objectif de grandissement $-40$ et un oculaire de focale 25 mm. On observe une cellule de 10 µm.

1. **Oculaire** : $G_{oc} = 0{,}25/0{,}025 = 10$.
2. **Microscope** : $G = 40 \times 10 = 400$.
3. **À l'œil nu** à 25 cm : $\alpha = 10 \times 10^{-6}/0{,}25 = 4 \times 10^{-5}$ rad, sous le pouvoir séparateur : invisible.
4. **Au microscope** : $\alpha' = 400 \times 4 \times 10^{-5} = 1{,}6 \times 10^{-2}$ rad : bien visible.

## Les pièges

- Croire que l'image d'une loupe peut être projetée sur un écran.
- Additionner grandissement de l'objectif et grossissement de l'oculaire au lieu de les multiplier.
- Penser qu'un grossissement énorme révèle des détails infinis.
- Confondre grandissement (rapport de tailles) et grossissement (rapport d'angles).
