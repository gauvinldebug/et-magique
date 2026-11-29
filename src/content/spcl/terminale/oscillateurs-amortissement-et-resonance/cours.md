---
titre: "Pourquoi un pont peut-il se mettre à vibrer dangereusement ?"
court: "Oscillateurs et résonance"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : grandeurs vibratoires, capteurs de vibration, systèmes oscillants mécaniques (pendule, masse-ressort) et électriques (circuit LC, RLC), oscillations libres harmoniques, période propre, amplitude, oscillations amorties, régimes pseudo-périodique, critique et apériodique, pseudo-période et temps caractéristique d'amortissement, échanges d'énergie, analogies électromécaniques, oscillations entretenues, oscillations forcées, résonance, fréquence de résonance, bande passante et facteur de qualité. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 10
publie: 2026-11-28T19:10:00
video:
  youtube: ""
piege: "**À la résonance, ce n'est pas l'excitateur qui impose sa fréquence propre, c'est l'oscillateur qui répond fortement quand on l'excite à sa propre fréquence.** En régime forcé, l'oscillateur vibre toujours à la fréquence de l'excitateur ; l'amplitude est maximale quand cette fréquence est proche de la fréquence propre."
pdf:
  cours: /pdf/spcl/terminale/oscillateurs-amortissement-et-resonance-cours.pdf
  fiche: /pdf/spcl/terminale/oscillateurs-amortissement-et-resonance-fiche.pdf
  exercices: /pdf/spcl/terminale/oscillateurs-amortissement-et-resonance-exercices.pdf
suivant: ondes-progressives-sinusoidales-et-diffraction
---

## Ce que tu vas comprendre

Un pendule, une corde de guitare, un circuit électrique, un bâtiment soumis à un séisme : tous peuvent **osciller**. Ce chapitre décrit les oscillations **libres**, d'abord sans frottement (harmoniques) puis **amorties**, identifie les **échanges d'énergie** et les **analogies** entre mécanique et électricité, puis étudie les oscillations **forcées** et la **résonance**, caractérisée par sa fréquence et son **facteur de qualité**.

## L'idée : la balançoire

Une balançoire lâchée oscille seule à son propre rythme, de moins en moins haut à cause des frottements : ce sont les oscillations libres amorties. Si on la pousse régulièrement, elle suit le rythme de nos poussées : oscillations forcées. Et si on pousse exactement à son rythme naturel, elle monte de plus en plus haut : c'est la résonance.

## Les mots du sujet

<div class="encadre">

- **Oscillateur** : système qui évolue de part et d'autre d'une position d'équilibre.
- **Période propre** $T_0$ : durée d'une oscillation en l'absence d'amortissement ; **fréquence propre** $f_0 = 1/T_0$.
- **Amplitude** : écart maximal à la position d'équilibre.
- **Amortissement** : diminution de l'amplitude due aux pertes d'énergie (frottements, effet Joule).
- **Excitateur** : dispositif qui impose une vibration à l'oscillateur en régime forcé.

</div>

## 1. Les grandeurs vibratoires et leur capteur

Selon le système, la grandeur qui oscille est une position, un angle, une vitesse, une tension ou une intensité. On la capte avec un capteur adapté : accéléromètre de téléphone, capteur de position à ultrasons, potentiomètre angulaire pour un pendule, simple voie d'oscilloscope pour une tension.

## 2. Les oscillations harmoniques

Sans amortissement, la grandeur oscillante est **sinusoïdale** :

$$
x(t) = X_m \cos\left(\frac{2\pi}{T_0}\,t + \varphi\right)
$$

caractérisée par son amplitude $X_m$, sa période propre $T_0$ et sa phase à l'origine $\varphi$. Pour un pendule simple de longueur $\ell$, $T_0 = 2\pi\sqrt{\ell/g}$ ; pour un ressort de raideur $k$ et une masse $m$, $T_0 = 2\pi\sqrt{m/k}$ ; pour un circuit LC, $T_0 = 2\pi\sqrt{LC}$ (expressions fournies dans les sujets). Un logiciel ajuste ces paramètres à un enregistrement.

## 3. Les échanges d'énergie

- Pendule ou ressort : l'énergie passe sans cesse de la forme **cinétique** ($\frac{1}{2}mv^2$) à la forme **potentielle** (de pesanteur ou élastique $\frac{1}{2}kx^2$).
- Circuit LC : elle passe de l'énergie stockée dans le **condensateur** ($\frac{1}{2}Cu^2$) à celle stockée dans la **bobine** ($\frac{1}{2}Li^2$).

Sans pertes, la somme reste constante.

## 4. Les analogies

| Mécanique | Électricité |
|---|---|
| position $x$ | charge $q$ ou tension $u$ |
| masse $m$ (inertie) | inductance $L$ |
| raideur $k$ | $1/C$ |
| frottement | résistance $R$ |
| énergie cinétique | énergie de la bobine |
| énergie potentielle | énergie du condensateur |

## 5. Les oscillations amorties

Les pertes font décroître l'énergie. Selon l'importance de l'amortissement :

- **pseudo-périodique** (faible amortissement) : oscillations dont l'amplitude décroît, de **pseudo-période** $T$ légèrement supérieure à $T_0$ ;
- **critique** : retour le plus rapide à l'équilibre sans oscillation ;
- **apériodique** (fort amortissement) : retour lent sans oscillation.

En régime pseudo-périodique, l'amplitude décroît souvent de façon exponentielle, avec un **temps caractéristique d'amortissement** $\tau$ : au bout de $\tau$, l'amplitude a été divisée par $e \approx 2{,}7$. On le lit sur l'enveloppe de la courbe.

## 6. Les oscillations entretenues

Pour obtenir des oscillations d'amplitude constante, un dispositif doit **compenser les pertes** à chaque période : le ressort d'une horloge, la pile d'une montre à quartz, un montage électronique qui réinjecte de l'énergie dans un circuit RLC. Ces oscillateurs servent de **sources de signal** (horloges, générateurs).

## 7. Les oscillations forcées et la résonance

Un excitateur impose une vibration sinusoïdale de fréquence $f$. Après un régime transitoire, l'oscillateur vibre **à la fréquence $f$ de l'excitateur**. Son amplitude dépend de $f$ : elle passe par un **maximum** pour une fréquence $f_r$ proche de $f_0$. C'est la **résonance**.

La **courbe de résonance** donne l'amplitude en fonction de $f$. On définit la **bande passante** $\Delta f$ : intervalle de fréquences pour lesquelles l'amplitude dépasse $A_{\max}/\sqrt{2}$. Le **facteur de qualité** vaut :

$$
Q = \frac{f_r}{\Delta f}
$$

- faible amortissement : résonance **aiguë**, $Q$ grand ;
- fort amortissement : résonance **floue**, $Q$ petit.

Un oscillateur qui oscille longtemps en régime libre (faible amortissement) a une résonance aiguë.

## 8. Utile ou dangereuse

La résonance est **utile** pour sélectionner une fréquence (circuit d'accord d'une radio, caisse de résonance d'un instrument, IRM) et **dangereuse** pour les structures (ponts, bâtiments, machines tournantes), qu'on protège par des amortisseurs.

## Exemple guidé

Un circuit RLC donne une courbe de résonance d'intensité avec un maximum à 1 590 Hz ; l'intensité dépasse $I_{\max}/\sqrt{2}$ entre 1 510 Hz et 1 670 Hz.

1. **Bande passante** : $\Delta f = 1\,670 - 1\,510 = 160$ Hz.
2. **Facteur de qualité** : $Q = 1\,590/160 \approx 9{,}9$.
3. **Effet d'une résistance plus grande** : amortissement plus fort, bande passante plus large, $Q$ plus petit.

## Les pièges

- Croire qu'en régime forcé l'oscillateur vibre à sa fréquence propre.
- Confondre pseudo-période et période propre (elles sont proches si l'amortissement est faible).
- Croire qu'un fort amortissement donne une résonance plus marquée.
- Oublier que la bande passante se mesure à $A_{\max}/\sqrt{2}$, pas à $A_{\max}/2$.
