---
titre: Condensateur et circuit RC
court: Condensateur et circuit RC
description: Intensité et charge, capacité d'un condensateur, charge et décharge dans un circuit RC, équation différentielle et constante de temps, capteurs capacitifs, expliqués avec un réservoir rempli par un tuyau étroit. Exercices corrigés. Terminale spécialité physique-chimie.
ordre: 17
publie: 2026-11-24T01:16:00
video:
  youtube: ""
piege: "**Au bout d'une constante de temps $\\tau$, le condensateur n'est pas chargé : il l'est à 63 %.** On le considère chargé au bout d'environ $5\\tau$ (plus de 99 %)."
pdf:
  cours: /pdf/physique/terminale/circuit-rc-cours.pdf
  fiche: /pdf/physique/terminale/circuit-rc-fiche.pdf
  exercices: /pdf/physique/terminale/circuit-rc-exercices.pdf
---

## Le problème

Le flash d'un appareil photo a besoin d'une énergie libérée d'un coup ; l'écran tactile de ton téléphone sait où est ton doigt ; un défibrillateur délivre une décharge en quelques millisecondes. Dans les trois, un même composant : le **condensateur**, qui stocke des charges électriques et les rend.

## L'idée : le réservoir et le tuyau étroit

Un château d'eau (le générateur, de tension $E$) remplit un réservoir (le condensateur) à travers un tuyau étroit (la résistance $R$).

- Au début, le réservoir est vide, la différence de niveau est maximale : l'eau entre vite.
- Plus le réservoir se remplit, plus son niveau se rapproche de celui du château d'eau, plus le débit diminue.
- Le réservoir finit au niveau du château d'eau, et le débit s'annule.

Le niveau du réservoir, c'est la tension $u_C$ aux bornes du condensateur. Le débit, c'est l'intensité $i$. Un tuyau plus étroit (plus grand $R$) ou un réservoir plus large (plus grand $C$) rendent le remplissage plus lent.

## Intensité et capacité

<div class="encadre">

**Intensité** : débit de charges électriques, $\ i = \dfrac{\mathrm{d}q}{\mathrm{d}t}$ (A, avec $q$ en C).

**Condensateur** : deux armatures conductrices séparées par un isolant. Elles portent des charges opposées $+q$ et $-q$, proportionnelles à la tension :

$$
q = C \times u_C
$$

$C$ est la **capacité**, en farads (F). En convention récepteur : $\ i = \dfrac{\mathrm{d}q}{\mathrm{d}t} = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.

</div>

Les capacités usuelles vont du picofarad ($10^{-12}$ F) au millifarad, et jusqu'à plusieurs farads pour les supercondensateurs.

## La charge du condensateur

Un générateur de tension constante $E$ charge, à travers une résistance $R$, un condensateur initialement déchargé. Loi des mailles : $E = u_R + u_C = R\,i + u_C$, avec $i = C\,\frac{\mathrm{d}u_C}{\mathrm{d}t}$.

<div class="encadre">

$$
RC\,\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E \qquad\Longrightarrow\qquad \cbleu{u_C}(\corange{t}) = E\left(1 - \mathrm{e}^{-\corange{t}/\tau}\right)
$$

**Constante de temps** : $\tau = R\,C$, en secondes.

</div>

On vérifie : à $t = 0$, $u_C = 0$ (condensateur vide) ; quand $t \to +\infty$, $u_C \to E$. L'intensité, elle, vaut $i = \dfrac{E}{R}\mathrm{e}^{-t/\tau}$ : maximale au début, nulle à la fin. C'est le débit du tuyau.

**Lire $\tau$ sur une courbe** :

- à $t = \tau$, $u_C = E(1 - \mathrm{e}^{-1}) \approx 0{,}63\,E$ ;
- la tangente à l'origine coupe l'asymptote $u_C = E$ à la date $\tau$.

<mark>Le condensateur est considéré comme chargé au bout de $5\tau$</mark>, où $u_C \approx 0{,}99\,E$.

## D'où vient la solution, et l'énergie stockée

L'équation $RC\,\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E$ est une équation différentielle du type que tu as vu en maths, $y' = ay + b$. En divisant par $RC = \tau$, elle s'écrit :

$$
\frac{\mathrm{d}u_C}{\mathrm{d}t} = -\frac{1}{\tau}\,u_C + \frac{E}{\tau}
$$

Ses solutions sont de la forme $u_C(t) = K\,\mathrm{e}^{-t/\tau} + E$, où $K$ est une constante. Pour la trouver, on utilise la **condition initiale** : le condensateur est vide au départ, donc $u_C(0) = 0$, soit $K + E = 0$ et $K = -E$. On retrouve $u_C(t) = E\left(1 - \mathrm{e}^{-t/\tau}\right)$.

Au bac, on te demande souvent seulement de **vérifier** qu'une expression donnée est solution. On dérive : $\frac{\mathrm{d}u_C}{\mathrm{d}t} = \frac{E}{\tau}\,\mathrm{e}^{-t/\tau}$. On remplace dans le membre de gauche : $\tau \times \frac{E}{\tau}\,\mathrm{e}^{-t/\tau} + E - E\,\mathrm{e}^{-t/\tau} = E$. On trouve bien $E$ : l'expression est solution.

Un condensateur chargé sous la tension $u_C$ stocke une **énergie** :

<div class="encadre">

$$
\mathcal{E} = \frac{1}{2}\,C\,u_C^2
$$

avec $\mathcal{E}$ en joules, $C$ en farads et $u_C$ en volts.

</div>

Comme la tension est au carré, doubler la tension multiplie l'énergie par 4. C'est pour cela que les appareils qui doivent libérer beaucoup d'énergie, comme un flash ou un défibrillateur, chargent leur condensateur sous une tension élevée.

## La décharge

Le condensateur chargé sous la tension $E$ se décharge dans la résistance (le générateur est retiré du circuit). La loi des mailles donne $RC\,\frac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = 0$, d'où

$$
u_C(\corange{t}) = E\,\mathrm{e}^{-\corange{t}/\tau}
$$

À $t = \tau$, il ne reste que 37 % de la tension initiale. Le réservoir se vide par le même tuyau étroit.

<div class="labo" data-labo="rc"></div>

## Les capteurs capacitifs

La capacité d'un condensateur dépend de la surface des armatures, de leur distance et de l'isolant entre elles. Si l'un de ces paramètres varie, $C$ varie, donc aussi la constante de temps $\tau = RC$ : en mesurant $\tau$, on détecte la variation. C'est le principe des **écrans tactiles** (ton doigt modifie la capacité locale), des capteurs d'humidité, de niveau de liquide ou d'accélération.

## Exemple guidé

Un condensateur de $C = 100\ \mu\mathrm{F}$, initialement déchargé, se charge à travers $R = 10\ \mathrm{k\Omega}$ sous $E = 5{,}0\ \mathrm{V}$. Calcule la constante de temps, la tension au bout de $\tau$, et l'énergie stockée en fin de charge.

1. **La constante de temps** : $\tau = RC = 10 \times 10^3 \times 100 \times 10^{-6} = 1{,}0\ \mathrm{s}$.
2. **Au bout de $\tau$** : $u_C = E(1 - \mathrm{e}^{-1}) \approx 5{,}0 \times 0{,}63 \approx 3{,}2\ \mathrm{V}$.
3. **En fin de charge** (après environ $5\tau$, soit 5 s) : $u_C \approx E = 5{,}0\ \mathrm{V}$.
4. **L'énergie stockée** : $\mathcal{E} = \frac{1}{2}CE^2 = \frac{1}{2} \times 100 \times 10^{-6} \times 5{,}0^2 = 1{,}25 \times 10^{-3}\ \mathrm{J}$.

Pour charger plus vite, on diminue $R$ ou $C$ : le réservoir est plus petit, ou le tuyau plus large.

## Deuxième exemple guidé, commenté

Un défibrillateur charge un condensateur de $C = 150\ \mu\mathrm{F}$ sous $U = 1\,600\ \mathrm{V}$, puis le décharge dans le thorax du patient, assimilé à une résistance $R = 50\ \Omega$. Ces valeurs donnent un ordre de grandeur réaliste. Calcule l'énergie stockée, la constante de temps de la décharge, l'intensité au début, et la part de l'énergie délivrée au bout de $\tau$.

1. **L'énergie stockée** : $\mathcal{E} = \frac{1}{2}CU^2 = \frac{1}{2} \times 150 \times 10^{-6} \times 1\,600^2 = 192\ \mathrm{J}$.
   *Commentaire : on convertit les microfarads en farads avant tout calcul. Le carré porte sur la tension seulement.*
2. **La constante de temps** : $\tau = RC = 50 \times 150 \times 10^{-6} = 7{,}5 \times 10^{-3}\ \mathrm{s}$, soit 7,5 ms. La décharge est pratiquement finie au bout de $5\tau \approx 38\ \mathrm{ms}$.
   *Commentaire : c'est la faible résistance qui rend la décharge si brève. Avec le même condensateur et $R = 10\ \mathrm{k\Omega}$, il faudrait 1,5 s.*
3. **L'intensité au début** : la tension du condensateur ne saute pas, elle vaut encore $1\,600\ \mathrm{V}$, donc $i(0) = \frac{U}{R} = \frac{1\,600}{50} = 32\ \mathrm{A}$.
   *Commentaire : l'intensité, elle, peut sauter brusquement. Avant la décharge, elle était nulle.*
4. **L'énergie délivrée au bout de $\tau$** : la tension est tombée à $U\,\mathrm{e}^{-1} \approx 0{,}37\,U$. L'énergie restante est proportionnelle au carré de la tension : $0{,}37^2 \approx 0{,}14$, soit 14 % de l'énergie de départ. Le condensateur a donc déjà délivré environ **86 %** de son énergie.
   *Commentaire : à $\tau$, il reste 37 % de la tension mais seulement 14 % de l'énergie. Ne confonds pas les deux.*

## Retour au problème

Le flash charge lentement son condensateur, puis <mark>le vide d'un coup dans un circuit de très faible résistance</mark> : $\tau$ devient minuscule et toute l'énergie sort en un éclair. Sur l'écran tactile, le doigt modifie la capacité locale, et le téléphone détecte où.

## Les pièges

- $\tau = RC$ est une **durée** : avec $R$ en ohms et $C$ en farads, on obtient des secondes.
- À $\tau$, chargé à **63 %**, pas à 100 %. À $5\tau$, à 99 %.
- La tension aux bornes d'un condensateur ne peut pas varier brusquement (elle est continue), l'intensité si.
- Convention récepteur pour écrire $i = C\,\frac{\mathrm{d}u_C}{\mathrm{d}t}$ ; sinon, un signe moins apparaît.
