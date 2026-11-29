---
titre: "D'où vient l'énergie nucléaire et comment décroît la radioactivité ?"
court: "Radioactivité, fission et fusion"
description: "Physique-chimie et mathématiques terminale STI2D, matière et matériaux : noyau, nucléons, isotopes, radioactivité naturelle et artificielle, rayonnements alpha, bêta et gamma, activité en becquerels, loi de décroissance N(t) = N(0) e^(−λt), demi-vie, comparaison de deux espèces, datation, fission et fusion, défaut de masse, énergie libérée E = Δm c², centrale nucléaire, ITER. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**Après deux demi-vies, il ne reste pas zéro noyau, mais un quart.** La décroissance radioactive est exponentielle : à chaque demi-vie, il reste la moitié de ce qu'il y avait juste avant. Après 10 demi-vies, il reste encore environ un millième des noyaux de départ."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/radioactivite-fission-et-fusion-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/radioactivite-fission-et-fusion-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/radioactivite-fission-et-fusion-exercices.pdf
suivant: piles-accumulateurs-et-piles-a-combustible
---

## Ce que tu vas comprendre

Les centrales nucléaires produisent environ 70 % de l'électricité française. La radioactivité sert aussi à soigner (radiothérapie, scintigraphie) et à dater (carbone 14). Ce chapitre décrit les **rayonnements radioactifs**, la **loi de décroissance** et la **demi-vie**, puis explique d'où vient l'énergie de la **fission** et de la **fusion** grâce au **défaut de masse**.

## L'idée : le pop-corn

Dans une casserole de pop-corn, chaque grain éclate au hasard : impossible de savoir lequel sautera le prochain. Mais sur un grand nombre de grains, on peut prévoir combien il en restera au bout d'un certain temps. Les noyaux radioactifs se comportent pareil : chacun se désintègre au hasard, mais une grande population décroît selon une loi très régulière.

## Les mots du sujet

<div class="encadre">

- **Noyau** $^A_Z\text{X}$ : $Z$ protons et $A - Z$ neutrons ($A$ nombre de nucléons). **Isotopes** : même $Z$, $A$ différent.
- **Radioactivité** : désintégration spontanée d'un noyau instable, qui émet un rayonnement.
- **Activité** $A$ en becquerels (Bq) : nombre de désintégrations par seconde.
- **Demi-vie** $t_{1/2}$ : durée au bout de laquelle la moitié des noyaux présents s'est désintégrée.
- **Défaut de masse** $\Delta m$ : perte de masse lors d'une réaction nucléaire.

</div>

## 1. Rayonnements radioactifs

- **Alpha** ($\alpha$) : émission d'un noyau d'hélium $^4_2\text{He}$ ; arrêté par une feuille de papier, très dangereux s'il est inhalé.
- **Bêta moins** ($\beta^-$) : émission d'un électron ; arrêté par quelques millimètres d'aluminium.
- **Bêta plus** ($\beta^+$) : émission d'un positon (utilisé en imagerie TEP).
- **Gamma** ($\gamma$) : rayonnement électromagnétique très énergétique accompagnant souvent les autres ; il faut du plomb ou du béton épais pour l'atténuer.

La radioactivité **naturelle** existe dans les roches (uranium, radon), le corps humain (potassium 40, carbone 14). La radioactivité **artificielle** concerne des noyaux produits par l'homme (dans les réacteurs, les accélérateurs), par exemple pour la médecine.

## 2. Loi de décroissance

Le nombre de noyaux radioactifs restants décroît **exponentiellement** :

$$
N(t) = N(0) \times e^{-\lambda t}
$$

$\lambda$ est la **constante radioactive** (en s⁻¹), propre à chaque espèce. Elle est liée à la demi-vie :

$$
t_{1/2} = \frac{\ln 2}{\lambda}
$$

Après $n$ demi-vies, il reste $\dfrac{N(0)}{2^n}$. L'activité décroît de la même façon : $A(t) = \lambda N(t)$.

**Comparer deux espèces** : celle qui a la plus courte demi-vie décroît plus vite et est plus active au départ, à nombre de noyaux égal. L'iode 131 (8 jours) disparaît en quelques mois ; le plutonium 239 (24 000 ans) reste dangereux des millénaires, d'où le problème des déchets.

**Datation** : le carbone 14 (5 730 ans) date les restes organiques jusqu'à environ 50 000 ans.

## 3. Fission et fusion

- **Fission** : un noyau lourd (uranium 235) frappé par un neutron se **casse** en deux noyaux plus légers et libère 2 ou 3 neutrons, qui peuvent provoquer d'autres fissions (réaction en chaîne, contrôlée dans un réacteur). Exemple : $^{235}_{92}\text{U} + ^1_0\text{n} \rightarrow ^{94}_{38}\text{Sr} + ^{140}_{54}\text{Xe} + 2\,^1_0\text{n}$.
- **Fusion** : deux noyaux légers (isotopes de l'hydrogène) s'**unissent** en un noyau plus lourd : $^2_1\text{H} + ^3_1\text{H} \rightarrow ^4_2\text{He} + ^1_0\text{n}$. C'est la source d'énergie du Soleil ; le projet **ITER** cherche à la maîtriser sur Terre.

Dans une équation nucléaire, le nombre de nucléons $A$ et le nombre de charges $Z$ se **conservent**.

## 4. Défaut de masse et énergie

La masse des produits est légèrement **inférieure** à celle des réactifs. Cette masse disparue $\Delta m$ est convertie en énergie selon la relation d'Einstein :

$$
E = \Delta m \times c^2
$$

avec $\Delta m$ en kg, $c = 3{,}00 \times 10^8$ m/s, $E$ en joules. Le facteur $c^2$ est énorme : une fission d'uranium libère environ 200 MeV, des millions de fois plus qu'une réaction chimique.

## Exemple guidé

Un échantillon contient $8{,}0 \times 10^{12}$ noyaux d'iode 131 ($t_{1/2} = 8$ jours). Combien en reste-t-il après 24 jours ? La fission d'un noyau d'uranium a un défaut de masse de $3{,}6 \times 10^{-28}$ kg : quelle énergie libère-t-elle ?

1. **Nombre de demi-vies** : $24 \div 8 = 3$.
2. **Noyaux restants** : $\dfrac{8{,}0 \times 10^{12}}{2^3} = 1{,}0 \times 10^{12}$.
3. **Énergie** : $3{,}6 \times 10^{-28} \times (3{,}00 \times 10^8)^2 \approx 3{,}2 \times 10^{-11}$ J, soit environ 200 MeV.

## Les pièges

- Croire qu'il ne reste rien après deux demi-vies.
- Oublier de conserver $A$ et $Z$ dans une équation nucléaire.
- Confondre fission (on casse) et fusion (on unit).
