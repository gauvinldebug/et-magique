---
titre: Climat, lire les données, variations et tendances
court: "Climat : variations et tendances"
description: Variation absolue et taux d'évolution, anomalie de température, moyenne et moyenne glissante, tendance linéaire et rythme moyen, concentration en CO2, expliqués avec les vagues et la marée, avec des exercices corrigés pas à pas. Enseignement scientifique de Terminale, partie maths.
ordre: 1
publie: 2026-11-23T09:07:00
video:
  youtube: ""
piege: >-
  **Une année froide ne contredit pas le réchauffement.** D'une année sur l'autre, la température monte et descend (les vagues) ; le réchauffement se lit sur la **tendance** de long terme (la marée), avec des moyennes sur plusieurs années. Et une hausse de 1 °C n'est pas une hausse de 1 % : variation absolue et taux d'évolution sont deux choses différentes.
pdf:
  cours: /pdf/maths/ens-scientifique-terminale/climat-et-donnees-cours.pdf
  fiche: /pdf/maths/ens-scientifique-terminale/climat-et-donnees-fiche.pdf
  exercices: /pdf/maths/ens-scientifique-terminale/climat-et-donnees-exercices.pdf
suivant: transport-de-l-electricite
---

## Le problème

La concentration de $\text{CO}_2$ dans l'atmosphère, mesurée au Mauna Loa, est passée de 317 ppm en 1960 à 414 ppm en 2020. Avant l'ère industrielle, elle valait environ 280 ppm. De combien de pourcents a-t-elle augmenté, et à quel rythme moyen par an depuis 1960 ?

## L'idée : les vagues et la marée

Au bord de la mer, les vagues vont et viennent sans cesse : regarder une seule vague ne dit pas si la mer monte. Pour voir la **marée**, il faut observer le niveau moyen sur un long moment.

Les données climatiques, c'est pareil. Une année peut être plus froide que la précédente (une vague), mais <mark>le climat se lit sur la tendance de long terme</mark> (la marée).

## Variation absolue et taux d'évolution

<div class="encadre">

Quand une grandeur passe de $V_D$ à $V_A$ :

- la **variation absolue** est $V_A - V_D$ (dans l'unité de la grandeur) ;
- le **taux d'évolution** est $\cbleu{t = \frac{V_A - V_D}{V_D}}$, souvent exprimé en pourcentage ;
- le **rythme moyen** sur $\corange{n}$ années est $\frac{V_A - V_D}{\corange{n}}$ unités par an.

</div>

## Anomalie et moyennes

<div class="encadre">

- L'**anomalie** de température d'une année est l'écart entre sa température moyenne et une moyenne de **référence** (par exemple 1850-1900). Une anomalie de $+1{,}2$ °C signifie 1,2 °C de plus que la référence.
- La **moyenne glissante** sur 3 ans associe à chaque année la moyenne de cette année, de la précédente et de la suivante. Elle lisse les vagues et fait apparaître la tendance.
- Une **tendance linéaire** se résume par une pente, par exemple $+0{,}2$ °C par décennie.

</div>


## Exemple guidé

Voici des anomalies de température annuelles (valeurs arrondies, à titre d'exemple) : 2015 : $0{,}90$ ; 2016 : $1{,}02$ ; 2017 : $0{,}95$ ; 2018 : $0{,}90$ ; 2019 : $1{,}04$ ; 2020 : $1{,}06$ (en °C). Le climat s'est-il refroidi entre 2016 et 2018 ?

1. **Lecture brute** : de 2016 à 2018, l'anomalie passe de $1{,}02$ à $0{,}90$ °C. On pourrait croire à un refroidissement.
2. **Moyenne glissante 2016** : $\frac{0{,}90 + 1{,}02 + 0{,}95}{3} \approx 0{,}96$.
3. **Moyenne glissante 2017** : $\frac{1{,}02 + 0{,}95 + 0{,}90}{3} \approx 0{,}96$.
4. **Moyenne glissante 2018** : $\frac{0{,}95 + 0{,}90 + 1{,}04}{3} \approx 0{,}96$ ; et 2019 : $\frac{0{,}90 + 1{,}04 + 1{,}06}{3} = 1{,}00$.
5. **Conclusion** : <mark>la moyenne glissante ne baisse pas, puis repart à la hausse : 2018 était une « vague », pas un changement de marée</mark>.

## Retour au problème

Depuis l'ère préindustrielle : $\frac{414 - 280}{280} \approx 0{,}48$, soit environ $+48\,\%$.

Depuis 1960 : $\frac{414 - 317}{60} \approx 1{,}6$ ppm par an en moyenne.

<mark>Le $\text{CO}_2$ a augmenté de près de 50 % depuis l'ère préindustrielle, et de 1,6 ppm par an en moyenne depuis 1960</mark>. Ce rythme moyen cache une accélération : environ 0,9 ppm par an dans les années 1960, plus de 2 ppm par an aujourd'hui.

Pour t'entraîner : [les exercices corrigés](/maths/ens-scientifique-terminale/climat-et-donnees/exercices/). La suite : [transport de l'électricité et graphes](/maths/ens-scientifique-terminale/transport-de-l-electricite/cours/). Pour revoir les taux d'évolution : [proportions et évolutions](/maths/premiere-tronc-commun/proportions-et-evolutions/cours/).

## Les pièges

- **Confondre rythme moyen et taux** : $+1{,}6$ ppm par an est une variation absolue, $+48\,\%$ un taux.
- **Prendre l'anomalie pour la température** : $+1{,}2$ °C est un **écart** à la référence, pas la température de l'air.
- **Conclure sur une seule année** : le climat se lit sur des moyennes de plusieurs décennies.
- **Oublier de préciser la période de référence** : une anomalie n'a de sens qu'avec elle.
- **Calculer une moyenne glissante pour la première année** : il manque l'année précédente, on ne peut pas.
