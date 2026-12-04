---
titre: Le photon et l'effet photoélectrique
court: Effet photoélectrique
description: Modèle particulaire de la lumière, énergie du photon, effet photoélectrique, travail d'extraction, cellules photovoltaïques et rendement, expliqués avec un distributeur qui n'accepte qu'une seule pièce à la fois. Exercices corrigés. Terminale spécialité physique-chimie.
ordre: 16
publie: 2026-11-24T01:15:00
video:
  youtube: ""
piege: "**Une lumière plus intense n'arrache pas d'électrons si sa fréquence est trop basse.** L'intensité change le nombre de photons, pas l'énergie de chacun. Sous le seuil, même un projecteur géant ne fait rien."
pdf:
  cours: /pdf/physique/terminale/effet-photoelectrique-cours.pdf
  fiche: /pdf/physique/terminale/effet-photoelectrique-fiche.pdf
  exercices: /pdf/physique/terminale/effet-photoelectrique-exercices.pdf
suivant: circuit-rc
---

## Le problème

Éclairée par de la lumière ultraviolette, une plaque de zinc chargée négativement se décharge : elle perd des électrons. Éclairée par une lampe rouge, même très puissante, elle ne perd rien. Si la lumière était seulement une onde, plus d'intensité devrait suffire. Ce n'est pas le cas : il faut un autre modèle.

## L'idée : le distributeur à pièce unique

Imagine un distributeur qui ne libère une boisson que contre **une seule pièce** d'au moins 2 euros, et qui refuse d'additionner les petites pièces.

- Tu glisses une pièce de 2 euros : une boisson tombe.
- Tu glisses cent pièces de 10 centimes : rien. Elles ne s'additionnent pas.
- Tu glisses une pièce de 5 euros (si elle existait) : une boisson, et le distributeur te rend la monnaie.

Les électrons du métal sont ce distributeur. La lumière arrive en **paquets** d'énergie, les photons, et chaque électron ne peut absorber qu'**un seul photon à la fois**. Si un photon n'a pas assez d'énergie, il ne se passe rien, quel que soit le nombre de photons.

## Le photon

<div class="encadre">

La lumière est aussi constituée de **photons**, particules de masse nulle, se déplaçant à la vitesse $c$, transportant chacun l'énergie

$$
\cbleu{E} = h\,\nu = \frac{h\,c}{\lambda}
$$

$h = 6{,}63 \times 10^{-34}\ \mathrm{J \cdot s}$ (constante de Planck), $\nu$ fréquence en Hz, $\lambda$ longueur d'onde en m. On utilise souvent l'électronvolt : $1\ \mathrm{eV} = 1{,}60 \times 10^{-19}\ \mathrm{J}$.

</div>

Plus la longueur d'onde est courte, plus le photon est énergétique : un photon ultraviolet porte plus d'énergie qu'un photon rouge. L'**intensité** d'un faisceau, elle, est liée au **nombre** de photons par seconde.

La lumière a donc deux visages : ondulatoire (diffraction, interférences) et particulaire (effet photoélectrique). On parle de **dualité onde-particule**.

## L'effet photoélectrique

<div class="encadre">

Un électron lié au métal ne peut en être extrait que si le photon absorbé apporte au moins l'énergie $W$, le **travail d'extraction**, propre au métal. Il existe donc une **fréquence seuil** $\nu_s = \dfrac{W}{h}$.

Si $h\nu > W$, l'électron sort avec une énergie cinétique maximale

$$
E_{c,\max} = h\,\nu - W
$$

</div>

C'est la monnaie rendue par le distributeur. En dessous du seuil, aucun électron, quelle que soit l'intensité. Au-dessus, plus d'intensité veut dire plus d'électrons, mais pas des électrons plus rapides.

Pour le zinc, $W \approx 4{,}3$ eV, ce qui correspond à $\lambda_s = \dfrac{hc}{W} \approx 290$ nm : il faut de l'ultraviolet.

## Absorber et émettre : les applications

- **Cellule photovoltaïque** : un photon absorbé par un semi-conducteur libère un électron qui participe à un courant électrique. Elle ne fonctionne qu'avec des photons d'énergie suffisante.
- **Diode électroluminescente (DEL)** : le phénomène inverse. Un électron qui perd de l'énergie émet un photon, dont la couleur dépend du matériau.
- **Capteurs** d'appareils photo, détecteurs de présence, cellules des portes automatiques.

<div class="encadre">

**Rendement** d'une cellule photovoltaïque :

$$
\eta = \frac{P_{\text{électrique}}}{P_{\text{lumineuse}}} = \frac{U \times I}{E_{\text{éclairement}} \times S}
$$

avec l'éclairement énergétique $E$ en $\mathrm{W \cdot m^{-2}}$ et la surface $S$ en $\mathrm{m^2}$.

</div>

Le rendement des panneaux courants est de l'ordre de 15 à 22 %. Une cellule a une **caractéristique** $I = f(U)$ ; le point où le produit $U \times I$ est maximal est le **point de puissance maximale**.

## Dans la vraie vie : pourquoi on attrape des coups de soleil aux UV, pas devant un radiateur

Devant un radiateur ou un feu de cheminée, ta peau reçoit beaucoup d'énergie, sous forme d'infrarouge, pendant des heures. Elle chauffe, mais elle ne bronze pas et ne brûle pas comme au soleil. Au contraire, quelques dizaines de minutes d'ultraviolets suffisent à provoquer un coup de soleil. Le modèle du photon explique ce paradoxe.

1. **L'énergie d'un photon** : $E = \dfrac{hc}{\lambda}$. Pour un ultraviolet de 300 nm, $E \approx 4{,}1$ eV. Pour une lumière rouge de 650 nm, $E \approx 1{,}9$ eV. Pour un infrarouge de 1 000 nm, $E \approx 1{,}2$ eV.
2. **Le seuil** : pour abîmer une molécule de l'ADN, il faut une énergie de l'ordre de plusieurs électronvolts **apportée d'un coup**, par un seul photon. Comme pour la plaque de zinc, ce n'est pas la quantité totale de lumière qui compte, mais l'énergie de **chaque** photon.
3. **La conclusion** : des milliards de photons infrarouges ne font que chauffer la peau. Un seul photon ultraviolet peut casser une liaison dans l'ADN. C'est pour cela que les crèmes solaires filtrent les UV, et que les UV restent dangereux par temps frais ou nuageux, quand on ne sent pas la chaleur.

## Exemple guidé

On éclaire la plaque de zinc ($W = 4{,}3\ \mathrm{eV}$) avec un ultraviolet de 250 nm, puis avec une lumière rouge de 650 nm. Que se passe-t-il ?

1. **L'énergie d'un photon** : $E = \dfrac{hc}{\lambda}$. Pour 250 nm, $E = \dfrac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^8}{250 \times 10^{-9}} \approx 7{,}96 \times 10^{-19}\ \mathrm{J}$, soit environ 4,97 eV.
2. **Comparaison avec $W$** : $4{,}97 > 4{,}3$, l'électron peut sortir.
3. **Son énergie cinétique maximale** : $E_{c,\max} = 4{,}97 - 4{,}3 \approx 0{,}7\ \mathrm{eV}$.
4. **Pour 650 nm** : $E \approx 1{,}91\ \mathrm{eV} < 4{,}3\ \mathrm{eV}$. <mark>Aucun électron ne sort, quelle que soit l'intensité.</mark>

Augmenter l'intensité, c'est envoyer plus de photons, pas des photons plus énergétiques. Chaque photon agit seul.

## Retour au problème

Le photon est une pièce unique, glissée une par une dans le distributeur : <mark>s'il n'a pas la valeur suffisante, en envoyer mille ne change rien</mark>. C'est ce qu'Einstein a proposé en 1905, et c'est ce qui lui a valu le prix Nobel.

## Document : Albert Einstein en 1921

<figure class="document">
<a href="/documents/physique/terminale/effet-photoelectrique-1.webp"><img src="/documents/physique/terminale/effet-photoelectrique-1.webp" width="692" height="1000" alt="Photographie sépia d&#x27;Albert Einstein, la quarantaine, aux cheveux bouclés et à la moustache, en costume trois-pièces, accoudé devant un tableau noir." loading="lazy" decoding="async"></a>
<figcaption><strong>Albert Einstein en 1921, l'année de son prix Nobel, photographie de Ferdinand Schmutzer.</strong> <span class="credit">Ferdinand Schmutzer. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Einstein_1921_by_F_Schmutzer_-_restoration_(cropped).jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document.** Ce portrait date de 1921, année pour laquelle Einstein reçoit le **prix Nobel de physique**. Contrairement à une idée répandue, ce n'est pas pour la relativité, mais pour son explication de l'**effet photoélectrique**, publiée en 1905.

**Ce qu'il faut comprendre.** Einstein propose que la lumière transporte son énergie par paquets, les **photons**, d'énergie $E = h\nu$. Un photon ne peut arracher un électron au métal que si son énergie dépasse le **travail d'extraction** : c'est pour cela que la fréquence compte, et pas l'intensité. Cette idée, d'abord accueillie avec méfiance, est l'une des bases de la **physique quantique**.

## Les pièges

- L'intensité lumineuse joue sur le **nombre** d'électrons, la fréquence sur leur **énergie**.
- $E = hc/\lambda$ avec $\lambda$ en **mètres** : 500 nm $= 5{,}00 \times 10^{-7}$ m.
- Convertir les joules en électronvolts en **divisant** par $1{,}60 \times 10^{-19}$.
- Un électron absorbe **un** photon à la fois : les énergies de plusieurs photons ne s'additionnent pas.
