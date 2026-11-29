---
titre: "Quelle lumière une lampe émet-elle vraiment ?"
court: "Ondes électromagnétiques et photométrie"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : célérité de la lumière dans le vide, indice d'un milieu n = c/v, spectre des ondes électromagnétiques et domaines, effets de l'exposition sur la matière inerte ou vivante, modèle ondulatoire et corpusculaire, énergie du photon E = hf, laser, flux énergétique et éclairement énergétique, énergie reçue et durée d'exposition, norme de sécurité, rayonnement d'un corps chaud, loi de Wien et loi de Stefan, température d'après un spectre, grandeurs photométriques (lumen, lux), efficacité lumineuse, température de couleur d'une source. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 13
publie: 2026-11-28T19:13:00
video:
  youtube: ""
piege: "**Un flux énergétique en watts et un flux lumineux en lumens ne mesurent pas la même chose.** Le lumen pondère la puissance par la sensibilité de l'œil. Une lampe infrarouge de 100 W a un flux lumineux presque nul : l'œil ne la voit pas."
pdf:
  cours: /pdf/spcl/terminale/ondes-electromagnetiques-rayonnement-et-photometrie-cours.pdf
  fiche: /pdf/spcl/terminale/ondes-electromagnetiques-rayonnement-et-photometrie-fiche.pdf
  exercices: /pdf/spcl/terminale/ondes-electromagnetiques-rayonnement-et-photometrie-exercices.pdf
suivant: refraction-reflexion-totale-et-polarisation
---

## Ce que tu vas comprendre

La lumière visible n'est qu'une petite partie des **ondes électromagnétiques**, qui vont des ondes radio aux rayons gamma. Ce chapitre précise leur **célérité**, leurs **domaines** et leurs **effets**, le lien entre fréquence et **énergie du photon**, puis les grandeurs qui décrivent une source : **flux** et **éclairement**, énergétiques ou **photométriques**. Il explique aussi pourquoi un corps chaud brille, avec les **lois de Wien et de Stefan**, et comment lire la fiche technique d'une lampe.

## L'idée : le piano invisible

Le spectre électromagnétique est un immense clavier, dont l'œil n'entend qu'une seule octave, celle du visible. Les touches graves sont les ondes radio, les aiguës les rayons X et gamma. Chaque touche correspond à une énergie de photon différente, et donc à des effets différents sur la matière.

## Les mots du sujet

<div class="encadre">

- **Célérité dans le vide** : $c = 3{,}00 \times 10^8$ m/s, la même pour toutes les ondes électromagnétiques.
- **Indice de réfraction** : $n = \dfrac{c}{v}$, avec $v$ la célérité dans le milieu ; $n \ge 1$.
- **Photon** : quantum d'énergie lumineuse, $E = h\,f = \dfrac{h\,c}{\lambda}$, $h = 6{,}63 \times 10^{-34}$ J·s.
- **Flux énergétique** $\Phi$ (W) et **éclairement énergétique** $E_e = \Phi/S$ (W/m²).
- **Flux lumineux** (lumen, lm) et **éclairement lumineux** (lux, lx = lm/m²) : grandeurs pondérées par la sensibilité de l'œil.

</div>

## 1. Les domaines du spectre

Par longueur d'onde dans le vide décroissante : ondes radio (km à mm), micro-ondes (cm à mm), infrarouge (1 mm à 800 nm), **visible** (800 à 400 nm), ultraviolet (400 à 10 nm), rayons X, rayons gamma. Plus la longueur d'onde est courte, plus la fréquence est élevée et plus le photon est énergétique.

## 2. Effets sur la matière

- **Ondes radio et micro-ondes** : échauffement (four à micro-ondes, normes d'exposition des antennes).
- **Infrarouge** : échauffement des surfaces.
- **UV** : réactions photochimiques, bronzage, coups de soleil, risque de cancer de la peau ; désinfection de l'eau.
- **X et gamma** : photons assez énergétiques pour **ioniser** la matière ; dangereux pour l'ADN, utiles en imagerie et en radiothérapie.

## 3. Le laser

Un laser émet une lumière **monochromatique**, très **directive** et **cohérente**, ce qui concentre une puissance modeste sur une très petite surface. Pour un faisceau de flux $\Phi$ sur une surface $S$ :

$$
E_e = \frac{\Phi}{S} \qquad W = \Phi \times \Delta t
$$

Les normes de sécurité fixent une **exposition maximale permise** (en W/m² ou en J/m²) selon la longueur d'onde et la durée. On compare l'éclairement reçu à cette valeur pour en déduire une **durée maximale d'exposition**. Les lasers sont classés de 1 (sans danger) à 4 (dangereux même par réflexion diffuse).

## 4. Le rayonnement d'un corps chaud

Tout corps émet un rayonnement qui dépend de sa **température**. Pour un corps idéal (corps noir) :

- **loi de Wien** : la longueur d'onde du maximum d'émission est inversement proportionnelle à la température absolue,

$$
\lambda_{\max} \times T = 2{,}90 \times 10^{-3} \text{ m·K}
$$

- **loi de Stefan** : la puissance rayonnée par unité de surface croît comme la puissance quatrième de la température, $P/S = \sigma\,T^4$, avec $\sigma = 5{,}67 \times 10^{-8}$ W·m⁻²·K⁻⁴.

Un fer chauffé passe du rouge sombre au blanc : $\lambda_{\max}$ diminue quand $T$ augmente. Le Soleil ($\lambda_{\max} \approx 500$ nm) a une surface à environ 5 800 K. En lisant $\lambda_{\max}$ sur un spectre d'émission, on estime la température d'une étoile ou d'un four.

## 5. Grandeurs énergétiques et photométriques

L'œil n'est pas également sensible à toutes les longueurs d'onde : sa sensibilité est maximale vers **555 nm** (jaune-vert) et nulle hors du visible. Les **grandeurs photométriques** traduisent ce que l'œil perçoit :

| Grandeur | Énergétique | Photométrique |
|---|---|---|
| Flux | watt (W) | lumen (lm) |
| Éclairement | W/m² | lux (lx) |

À 555 nm, 1 W de lumière correspond à 683 lm. Un luxmètre mesure l'éclairement lumineux : bureau 500 lx, plein soleil 100 000 lx.

## 6. Caractéristiques d'une lampe

La documentation d'une lampe indique :

- le **flux lumineux** (lm) : la quantité de lumière visible émise ;
- la **puissance électrique** (W) consommée ;
- l'**efficacité lumineuse** = flux lumineux / puissance électrique, en lm/W : environ 15 lm/W pour une lampe à incandescence, 100 à 150 lm/W pour une LED ;
- la **température de couleur** (K) : une lumière « chaude » (2 700 K) tire vers le jaune-orange, une lumière « froide » (6 500 K) vers le bleu. Elle fait référence au corps noir de même apparence.

## Exemple guidé

Un laser de 1,0 mW forme une tache de 2,0 mm² sur l'œil. L'exposition maximale permise pour 0,25 s est d'environ 25 W/m².

1. **Éclairement** : $E_e = 1{,}0 \times 10^{-3}/2{,}0 \times 10^{-6} = 500$ W/m².
2. **Comparaison** : 20 fois l'exposition maximale permise.
3. **Conclusion** : ne jamais diriger le faisceau vers l'œil, même brièvement.

## Les pièges

- Confondre lumens et watts.
- Utiliser la température en °C dans les lois de Wien et de Stefan : il faut des kelvins.
- Croire qu'un laser de faible puissance est sans danger : c'est l'éclairement qui compte.
- Penser qu'une lumière « chaude » vient d'une source plus chaude : c'est l'inverse.
