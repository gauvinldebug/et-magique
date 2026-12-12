---
titre: "Pourquoi la pression augmente-t-elle avec la profondeur ?"
court: "Pression et statique des fluides"
description: "Physique-chimie et mathématiques terminale STI2D, énergie mécanique : force pressante, pression P = F/S en pascals, bar, pression absolue et pression relative, manomètre, fluide incompressible en équilibre, principe fondamental de l'hydrostatique, variation de pression avec la profondeur, applications : barrage, plongée, vérin hydraulique, flottabilité. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**La pression dans un liquide ne dépend que de la profondeur, pas de la forme du récipient.** Au fond d'un tuyau fin de 10 m de haut, la pression est la même qu'au fond d'un lac de 10 m. Et un manomètre de pneu affiche une pression relative : il faut ajouter la pression atmosphérique pour avoir la pression absolue."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/pression-et-statique-des-fluides-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/pression-et-statique-des-fluides-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/pression-et-statique-des-fluides-exercices.pdf
suivant: photon-et-conversions-photovoltaique-et-photothermique
---

## Ce que tu vas comprendre

Un barrage plus épais à la base, des oreilles qui font mal en plongée, un vérin hydraulique qui soulève une voiture, un sous-marin qui flotte entre deux eaux : tout cela repose sur la **pression** dans les fluides. Ce chapitre définit la **force pressante** et la **pression**, distingue pression **absolue** et **relative**, et énonce le **principe fondamental de l'hydrostatique**.

## L'idée : la pile de matelas

Imagine une pile de matelas. Celui du dessus ne porte rien ; celui du bas porte le poids de tous les autres et il est très écrasé. Dans l'eau, chaque couche porte le poids des couches au-dessus : plus on descend, plus il y a d'eau au-dessus de soi, plus la pression est grande.

## Les mots du sujet

<div class="encadre">

- **Force pressante** : force exercée par un fluide sur une surface, perpendiculaire à cette surface.
- **Pression** $P = \dfrac{F}{S}$ en pascals (Pa) : force par unité de surface. $1 \text{ bar} = 10^5$ Pa.
- **Pression atmosphérique** au niveau de la mer : environ $1{,}013 \times 10^5$ Pa, soit 1 bar.
- **Pression absolue** : pression réelle. **Pression relative** : écart avec la pression atmosphérique, $P_{\text{rel}} = P_{\text{abs}} - P_{\text{atm}}$.
- **Fluide incompressible** : fluide dont le volume ne change pas sous pression (un liquide, en bonne approximation).

</div>

## 1. Force pressante et pression

$$
P = \frac{F}{S} \qquad F = P \times S
$$

Une même force produit une pression d'autant plus grande que la surface est petite : un clou s'enfonce par la pointe, des raquettes empêchent de s'enfoncer dans la neige.

**Mesure** : un **manomètre** mesure une pression, le plus souvent **relative** (pneu, circuit hydraulique). Un **baromètre** mesure la pression atmosphérique. Un pneu « gonflé à 2,2 bar » est à environ 3,2 bar en pression absolue.

## 2. Le principe fondamental de l'hydrostatique

Dans un fluide incompressible au repos, de masse volumique $\rho$, la différence de pression entre deux points A et B séparés d'une hauteur $h$ (B plus bas que A) vaut :

$$
P_B - P_A = \rho \times g \times h
$$

Conséquences :

- la pression **augmente linéairement** avec la profondeur ;
- deux points à la **même profondeur** d'un même liquide sont à la **même pression**, quelle que soit la forme du récipient (principe des vases communicants) ;
- dans l'eau ($\rho = 1\,000$ kg/m³), la pression augmente d'environ **1 bar tous les 10 m**.

À 20 m de profondeur, un plongeur subit $1 + 2 = 3$ bar en pression absolue : c'est pourquoi il équilibre ses oreilles et remonte lentement.

## 3. Applications

- **Barrage** : la pression au pied est la plus forte, d'où une base plus épaisse.
- **Vérin et presse hydrauliques** : une pression appliquée à un liquide se transmet intégralement. Une petite force sur un petit piston crée une grande force sur un grand piston : $\dfrac{F_1}{S_1} = \dfrac{F_2}{S_2}$.
- **Flottabilité** : la différence de pression entre le bas et le haut d'un objet immergé crée une force vers le haut, la **poussée d'Archimède**, égale au poids du fluide déplacé. Un sous-marin règle sa flottabilité en remplissant ou vidant des ballasts.
- **Altitude** : dans l'air, la pression diminue quand on monte ; un ballon-sonde mesure cette baisse.

## Exemple guidé

Un vérin hydraulique de garage a un petit piston de 2 cm² et un grand piston de 400 cm². On veut soulever une voiture de 1 200 kg. Quelle force exercer sur le petit piston ? Quelle pression dans l'huile ?

1. **Poids** : $1\,200 \times 9{,}81 \approx 11\,800$ N.
2. **Rapport des surfaces** : $\dfrac{400}{2} = 200$ ; force nécessaire $\dfrac{11\,800}{200} = 59$ N.
3. **Pression** : $\dfrac{11\,800}{400 \times 10^{-4}} \approx 2{,}95 \times 10^5$ Pa, soit environ 3 bar relatifs.

## Deuxième exemple guidé, commenté

Un plongeur descend à 20 m de profondeur en mer (on prend $\rho = 1\,000$ kg/m³). La pression atmosphérique vaut 1 013 hPa.

1. **Principe fondamental** : $p = p_{atm} + \rho\,g\,h = 101\,300 + 1\,000 \times 9{,}81 \times 20 \approx 297\,500$ Pa, soit environ 3 bar.
2. **Sur la vitre du masque** (environ 0,05 m²) : la différence de pression entre l'eau et l'air du masque, s'il n'était pas équilibré, serait $\rho g h \approx 196\,000$ Pa. La force correspondante vaudrait $196\,000 \times 0{,}05 \approx 9\,800$ N, l'équivalent d'une tonne.

*Commentaire* : la pression augmente d'environ 1 bar tous les 10 m d'eau, quelle que soit la forme du récipient ou de l'océan. C'est pourquoi les plongeurs soufflent dans leur masque et se « compensent » les oreilles en descendant : ils équilibrent la pression de l'air intérieur avec celle de l'eau. Sans cela, la différence de pression ferait mal, voire blesserait.

*Ce qui compte, c'est la hauteur* : un tuyau d'arrosage vertical de 20 m rempli d'eau exerce la même pression à sa base que l'océan à 20 m, alors qu'il contient incomparablement moins d'eau.

## Les pièges

- Oublier de convertir les cm² en m² ($1 \text{ cm}^2 = 10^{-4}$ m²).
- Confondre pression absolue et relative.
- Croire que la pression au fond dépend de la quantité totale de liquide.
