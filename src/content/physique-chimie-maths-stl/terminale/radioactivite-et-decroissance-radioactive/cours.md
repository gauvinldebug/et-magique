---
titre: "Pourquoi un noyau radioactif se désintègre-t-il et à quel rythme ?"
court: "Radioactivité"
description: "Physique-chimie et mathématiques, terminale STL : noyau, nucléons, isotopes, radioactivité α, β⁻, β⁺ et émission γ, équation d'une réaction nucléaire et lois de conservation (charge électrique, nombre de nucléons), caractère aléatoire de la désintégration, relation dN = −λN dt, loi de décroissance N(t) = N₀e^(−λt), analogie avec une cinétique d'ordre 1, constante radioactive λ, demi-vie t½ = ln2/λ, activité A = λN en becquerels, applications médicales et industrielles (scintigraphie, radiothérapie, datation), radioprotection. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**La demi-vie ne signifie pas que tout a disparu au bout de deux demi-vies.** Après une demi-vie, il reste la moitié des noyaux ; après deux, le quart ; après trois, le huitième. La décroissance est exponentielle : il reste toujours une fraction, qui devient seulement négligeable après une dizaine de demi-vies (environ un millième)."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/radioactivite-et-decroissance-radioactive-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/radioactivite-et-decroissance-radioactive-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/radioactivite-et-decroissance-radioactive-exercices.pdf
suivant: acceleration-champ-electrostatique-et-mouvement-plan
---

## Ce que tu vas comprendre

Les noyaux de certains atomes sont instables : ils se transforment spontanément en émettant un rayonnement. Ce phénomène, la **radioactivité**, sert à soigner des cancers, à diagnostiquer des maladies, à dater des fossiles et à produire de l'électricité. Ce chapitre décrit les types de radioactivité, apprend à écrire une **équation nucléaire**, établit la **loi de décroissance** et définit la **demi-vie** et l'**activité**.

## L'idée : le pop-corn

Dans une casserole, chaque grain éclate à un moment imprévisible. Impossible de dire quand un grain précis va sauter. Mais on peut prévoir qu'au bout d'une minute, la moitié aura éclaté. Les noyaux radioactifs font pareil : chacun se désintègre au hasard, mais une **grande population** suit une loi très régulière.

## Les mots du sujet

<div class="encadre">

- **Noyau** $^A_Z\text{X}$ : $Z$ protons (numéro atomique), $A$ nucléons (nombre de masse), $A - Z$ neutrons.
- **Isotopes** : même $Z$, $A$ différent. Certains sont stables, d'autres radioactifs.
- **Désintégration** : transformation spontanée d'un noyau instable (noyau père) en un autre (noyau fils), avec émission d'une particule.
- **Activité** $A$ : nombre de désintégrations par seconde, en **becquerels** (Bq).
- **Demi-vie** $t_{1/2}$ : durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés.

</div>

## 1. Les types de radioactivité

| Type | Particule émise | Exemple |
|---|---|---|
| **α** | noyau d'hélium $^4_2\text{He}$ | $^{226}_{88}\text{Ra} \longrightarrow {}^{222}_{86}\text{Rn} + {}^4_2\text{He}$ |
| **β⁻** | électron $^{\ 0}_{-1}e$ | $^{14}_{6}\text{C} \longrightarrow {}^{14}_{7}\text{N} + {}^{\ 0}_{-1}e$ |
| **β⁺** | positon $^0_{+1}e$ | $^{18}_{9}\text{F} \longrightarrow {}^{18}_{8}\text{O} + {}^{0}_{+1}e$ |
| **γ** | photon très énergétique | accompagne souvent α ou β, le noyau fils passant d'un état excité à son état fondamental |

**Lois de conservation** (lois de Soddy) : au cours d'une réaction nucléaire, la **charge électrique** (somme des $Z$) et le **nombre de nucléons** (somme des $A$) se conservent.

## 2. La loi de décroissance

Pendant une courte durée $dt$, le nombre de noyaux qui se désintègrent est proportionnel au nombre $N$ de noyaux présents et à $dt$ :

$$
dN = -\lambda\,N\,dt
$$

où $\lambda$ (en s⁻¹) est la **constante radioactive**, propre au noyau. C'est la même équation qu'une réaction d'ordre 1 : $\dfrac{dN}{dt} = -\lambda N$, d'où

$$
N(t) = N_0\,e^{-\lambda t}
$$

## 3. La demi-vie

$N(t_{1/2}) = \dfrac{N_0}{2}$ donne :

$$
t_{1/2} = \frac{\ln 2}{\lambda}
$$

Quelques valeurs : fluor 18 : 110 min ; iode 131 : 8 jours ; technétium 99m : 6 h ; carbone 14 : 5 730 ans ; uranium 238 : 4,5 milliards d'années.

## 4. L'activité

$$
A = -\frac{dN}{dt} = \lambda\,N
$$

Elle décroît avec la **même loi** : $A(t) = A_0\,e^{-\lambda t}$. Ordres de grandeur : un corps humain a une activité d'environ 8 000 Bq (potassium 40 et carbone 14) ; une injection pour une scintigraphie, quelques centaines de millions de Bq. Un compteur Geiger mesure un nombre de coups par unité de temps, proportionnel à l'activité.

## 5. Applications et protection

- **Médecine** : scintigraphie (technétium 99m, qui émet des γ détectés par une caméra), TEP (fluor 18, β⁺), radiothérapie (cobalt 60, iode 131 pour la thyroïde).
- **Datation** : le carbone 14 date des restes organiques jusqu'à environ 50 000 ans.
- **Industrie** : stérilisation des aliments et du matériel médical, contrôle des soudures.

**Radioprotection** : les rayonnements ionisants abîment les cellules. On se protège par la **distance**, la **durée** d'exposition la plus courte possible et des **écrans** adaptés : une feuille de papier arrête les α, quelques millimètres d'aluminium les β, il faut du plomb ou du béton épais pour les γ.

## Exemple guidé

Un patient reçoit une injection de technétium 99m d'activité $A_0 = 6{,}0 \times 10^8$ Bq ($t_{1/2} = 6{,}0$ h).

1. **Constante** : $\lambda = \dfrac{\ln 2}{6{,}0 \times 3\,600} \approx 3{,}2 \times 10^{-5}$ s⁻¹.
2. **Nombre de noyaux injectés** : $N_0 = \dfrac{A_0}{\lambda} \approx 1{,}9 \times 10^{13}$.
3. **Activité après 24 h** : 4 demi-vies, $A = \dfrac{6{,}0 \times 10^8}{2^4} \approx 3{,}8 \times 10^7$ Bq.
4. **Intérêt** : une demi-vie courte permet l'examen dans la journée tout en limitant l'exposition du patient.

## Les pièges

- Oublier de convertir la demi-vie en secondes pour calculer λ en s⁻¹.
- Croire qu'il ne reste rien après deux demi-vies.
- Oublier que la charge du positon est +1 et celle de l'électron −1.
- Penser qu'on peut prévoir l'instant de désintégration d'un noyau précis.
