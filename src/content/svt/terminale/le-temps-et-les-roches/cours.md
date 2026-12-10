---
titre: Le temps et les roches
court: Le temps et les roches
description: Datation relative (superposition, recoupement, inclusion, fossiles stratigraphiques) et datation absolue par radiochronologie (demi-vie, couples potassium-argon et rubidium-strontium, isochrone), expliquées avec une pile de journaux et un sablier. Exercices corrigés. Terminale spécialité SVT.
ordre: 5
publie: 2026-11-28T11:05:00
video:
  youtube: ""
piege: "**Une datation relative ne donne pas d'âge en années.** Elle dit seulement ce qui est plus vieux ou plus jeune. Seule la radiochronologie donne un âge chiffré."
pdf:
  cours: /pdf/svt/terminale/le-temps-et-les-roches-cours.pdf
  fiche: /pdf/svt/terminale/le-temps-et-les-roches-fiche.pdf
  exercices: /pdf/svt/terminale/le-temps-et-les-roches-exercices.pdf
suivant: passe-mouvemente-de-la-terre
---

## Le problème

Une falaise montre des couches de roches empilées, traversées par un filon, avec des fossiles. Dans quel ordre tout cela s'est-il formé ? Et quel âge a chaque roche, en millions d'années ?

## L'idée : la pile de journaux et le sablier

Deux façons de dater, comme pour une pile de vieux journaux.

- **La pile** : sans lire les dates, tu sais que le journal du dessous a été posé avant celui du dessus. C'est la **datation relative** : un ordre, pas un âge.
- **Le sablier** : un sablier retourné au moment où la roche se forme. Le sable qui tombe à vitesse connue indique le temps écoulé. C'est la **datation absolue** : les éléments radioactifs sont le sable.

## La datation relative

<div class="encadre">

- **Superposition** : une couche est plus récente que celle qu'elle recouvre (sauf si la série a été retournée).
- **Recoupement** : une structure qui en recoupe une autre (faille, filon) est plus récente qu'elle.
- **Inclusion** : un morceau de roche inclus dans une autre est plus ancien que la roche qui l'englobe.
- **Continuité** : une même couche a le même âge sur toute son étendue.
- **Identité paléontologique** : deux couches qui contiennent les mêmes fossiles stratigraphiques ont le même âge.

</div>

Un **fossile stratigraphique** a vécu peu de temps, en grand nombre et sur une large zone : les ammonites, par exemple. Les grandes coupures de l'échelle des temps géologiques correspondent à des **crises biologiques** (comme la disparition des dinosaures non aviens il y a 66 Ma).

## La datation absolue

Un élément radioactif **père** $P$ se désintègre en élément **fils** $F$ à un rythme fixe. La **demi-vie** $t_{1/2}$ est la durée au bout de laquelle la moitié des atomes pères a disparu.

<div class="encadre">

$$
P = P_0\,\mathrm{e}^{-\lambda t} \qquad\text{et}\qquad t = \frac{1}{\lambda}\ln\left(1 + \frac{F}{P}\right) \quad\text{si } F_0 = 0
$$

avec $\lambda = \dfrac{\ln 2}{t_{1/2}}$.

</div>

Le chronomètre démarre quand la roche se **ferme** : quand le minéral cristallise et piège les atomes. <mark>On date donc la formation de la roche, pas l'âge des atomes.</mark>

| Méthode | Demi-vie | Usage |
|---|---|---|
| Carbone 14 | 5 730 ans | restes organiques, jusqu'à 50 000 ans environ |
| Potassium-argon | 1,3 milliard d'années | roches volcaniques ($^{40}$Ar absent au départ) |
| Rubidium-strontium | 49 milliards d'années | roches magmatiques anciennes, méthode de l'isochrone |

<div class="labo" data-labo="datation"></div>

## La méthode de l'isochrone (Rb-Sr)

Dans une roche, il y a déjà du strontium au départ : on ne peut pas utiliser la formule simple. On mesure plusieurs minéraux d'une même roche et on trace $\dfrac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}$ en fonction de $\dfrac{^{87}\mathrm{Rb}}{^{86}\mathrm{Sr}}$. Les points s'alignent sur une droite, l'**isochrone**, dont le coefficient directeur $a$ donne l'âge :

$$
a = \mathrm{e}^{\lambda t} - 1 \qquad\Longrightarrow\qquad t = \frac{\ln(a + 1)}{\lambda}
$$

## Document : la discordance de Siccar Point

En 1788, le géologue écossais James Hutton emmène deux amis en bateau jusqu'à Siccar Point, une falaise de la côte est de l'Écosse. On y voit des couches de grès presque verticales, tranchées net, et recouvertes de couches de grès rouge presque horizontales.

<figure class="document">
<a href="/documents/svt/terminale/le-temps-et-les-roches-1.webp"><img src="/documents/svt/terminale/le-temps-et-les-roches-1.webp" width="960" height="720" alt="Photographie d&#x27;une falaise au bord de la mer : en bas, des couches de roche grise redressées presque à la verticale ; au-dessus, des couches de grès rouge presque horizontales." loading="lazy" decoding="async"></a>
<figcaption><strong>La discordance de Siccar Point (Écosse), décrite par James Hutton en 1788.</strong> <span class="credit">Photographie : Lysippos. <a href="https://creativecommons.org/licenses/by/3.0" target="_blank" rel="license noopener">CC BY 3.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Hutton%27s_unconformity_siccar_point.JPG" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : les couches du bas se sont déposées à plat, puis ont été basculées par une formation de montagne, puis érodées jusqu'à former une surface plane. Ensuite seulement, de nouvelles couches se sont déposées dessus. Cela demande un temps immense. L'un des compagnons de Hutton écrira que « l'esprit semblait pris de vertige à regarder si loin dans l'abîme du temps ».

## Exemple guidé : dater un granite par l'isochrone

On analyse quatre minéraux d'un même granite. Les points $\left(\dfrac{^{87}\mathrm{Rb}}{^{86}\mathrm{Sr}}\,;\dfrac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)$ sont alignés sur une droite de coefficient directeur $a = 0{,}0142$. La demi-vie du rubidium 87 est de 49 milliards d'années. Quel est l'âge du granite ?

1. **Vérifier l'alignement** : les points sont alignés, donc les minéraux se sont formés en même temps et le système est resté fermé. On peut dater.
2. **Calculer $\lambda$** : $\lambda = \dfrac{\ln 2}{49 \times 10^{9}} \approx 1{,}41 \times 10^{-11}$ par an.
3. **Appliquer la formule** : $t = \dfrac{\ln(1 + 0{,}0142)}{1{,}41 \times 10^{-11}} \approx 1{,}0 \times 10^{9}$ ans.
4. **Conclure** : <mark>le granite a cristallisé il y a environ un milliard d'années</mark>. L'ordonnée à l'origine de la droite donne le rapport isotopique du strontium au moment de la cristallisation, qu'on n'a pas besoin de connaître à l'avance : c'est tout l'intérêt de la méthode.

**Choisir le bon chronomètre.** Le carbone 14, avec sa demi-vie de 5 730 ans, serait inutilisable ici : au bout d'un milliard d'années, il n'en resterait plus un atome mesurable. On choisit un élément dont la demi-vie est du même ordre de grandeur que l'âge recherché, ou plus grande.

**Combiner les deux datations.** Si ce granite recoupe une série de couches sédimentaires, le principe de recoupement dit que ces couches sont plus anciennes que lui : elles ont plus d'un milliard d'années. La datation absolue d'une roche magmatique donne ainsi un âge à toute une partie de la coupe.

## Retour au problème

<mark>Les principes de datation relative donnent l'ordre des événements</mark> : une couche est plus jeune que celle qu'elle recouvre, un filon est plus jeune que les roches qu'il traverse, et les fossiles permettent de comparer des affleurements éloignés. Les âges en millions d'années viennent de la radioactivité, par exemple avec la méthode rubidium-strontium.

## Les pièges

- Relatif : un **ordre**. Absolu : un **âge**.
- Le chronomètre démarre à la **fermeture** du système (cristallisation).
- Choisir une méthode dont la demi-vie est adaptée à l'âge cherché : le carbone 14 ne date pas un granite.
- Superposition : valable seulement si les couches n'ont pas été renversées.
