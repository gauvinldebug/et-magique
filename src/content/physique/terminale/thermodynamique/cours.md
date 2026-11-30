---
titre: Thermodynamique et transferts thermiques
court: Thermodynamique
description: Gaz parfait, énergie interne, premier principe, capacité thermique, conduction, convection, rayonnement, flux et résistance thermiques, loi de Newton du refroidissement, expliqués avec un compte en banque. Exercices corrigés. Terminale spécialité physique-chimie.
ordre: 13
publie: 2026-11-24T01:12:00
video:
  youtube: ""
piege: "**Dans $PV = nRT$, la température est en kelvins et le volume en mètres cubes.** $T(\\mathrm{K}) = \\theta(^\\circ\\mathrm{C}) + 273{,}15$ et $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$. Avec des degrés Celsius, une température de 0 °C donnerait un volume nul."
pdf:
  cours: /pdf/physique/terminale/thermodynamique-cours.pdf
  fiche: /pdf/physique/terminale/thermodynamique-fiche.pdf
  exercices: /pdf/physique/terminale/thermodynamique-exercices.pdf
suivant: ondes-et-sons
---

## Le problème

Un café chaud refroidit, vite au début puis de plus en plus lentement. Une pompe à vélo chauffe quand on gonfle un pneu. Une maison mal isolée coûte cher en chauffage. Toutes ces situations parlent d'**énergie qui entre ou sort** d'un système, sous forme de travail ou de chaleur.

## L'idée : le compte en banque

Un système possède une réserve d'énergie cachée dans l'agitation et les interactions de ses molécules : c'est son **énergie interne** $U$. Vois-la comme le **solde d'un compte en banque**.

- Le **travail** $W$ (une force qui déplace, comme le piston de la pompe) est un premier type de virement.
- Le **transfert thermique** $Q$ (la « chaleur », qui passe toute seule du chaud vers le froid) en est un second.

Le relevé de compte est simple : la variation du solde est la somme des virements reçus. Un virement reçu est compté positif, un virement versé négatif. C'est le premier principe.

## Le gaz parfait

À l'échelle microscopique, un gaz est fait de molécules en mouvement désordonné. Leurs chocs sur les parois créent la **pression** ; leur agitation est reliée à la **température**.

<div class="encadre">

**Équation d'état du gaz parfait** :

$$
P \, V = n \, R \, T
$$

$P$ en Pa, $V$ en $\mathrm{m^3}$, $n$ en mol, $T$ en K, $R = 8{,}314\ \mathrm{J \cdot mol^{-1} \cdot K^{-1}}$.

</div>

Le modèle est valable pour les gaz à **faible pression** (molécules éloignées, interactions négligeables). À haute pression, il s'écarte du comportement réel.

## Énergie interne et premier principe

<div class="encadre">

**Premier principe** pour un système fermé, au repos macroscopique, entre un état initial et un état final :

$$
\Delta U = W + Q
$$

$W$ et $Q$ sont **comptés positivement quand le système les reçoit**.

**Système incompressible** (liquide, solide) : son énergie interne ne varie qu'avec sa température,

$$
\Delta U = C\,\Delta T = m\,c\,\Delta T
$$

$C$ capacité thermique ($\mathrm{J \cdot K^{-1}}$), $c$ capacité thermique massique ($\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$). Pour l'eau liquide, $c \approx 4{,}18 \times 10^3\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$.

</div>

Une variation de température a la même valeur en kelvins et en degrés Celsius : $\Delta T$ en K $= \Delta\theta$ en °C.

## Les trois modes de transfert thermique

- **Conduction** : de proche en proche, sans déplacement de matière. La cuillère dans le thé chaud.
- **Convection** : avec déplacement de matière dans un fluide. L'air chaud qui monte au-dessus d'un radiateur.
- **Rayonnement** : par ondes électromagnétiques, même dans le vide. Le Soleil qui chauffe la Terre.

Le transfert thermique se fait **spontanément du corps chaud vers le corps froid**, jamais l'inverse.

## Flux et résistance thermiques

<div class="encadre">

**Flux thermique** : énergie transférée par unité de temps, $\Phi = \dfrac{Q}{\Delta t}$ en watts.

**Résistance thermique** d'une paroi (conduction) :

$$
R_{th} = \frac{T_1 - T_2}{\Phi} \qquad (\mathrm{K \cdot W^{-1}})
$$

</div>

Plus la résistance thermique est grande, mieux la paroi isole. Pour une paroi plane, $R_{th} = \dfrac{e}{\lambda S}$, avec $e$ l'épaisseur, $S$ la surface et $\lambda$ la conductivité thermique du matériau. Des parois traversées l'une après l'autre (un mur puis un isolant) ont des résistances qui **s'additionnent**.

## Refroidir comme un café

Pour un objet de capacité thermique $C$ placé dans un milieu de température constante $T_{\text{ext}}$, la **loi de Newton** (phénoménologique) modélise le flux échangé à sa surface : $\Phi = h\,S\,(T_{\text{ext}} - T)$. Avec le premier principe, $C\,\frac{\mathrm{d}T}{\mathrm{d}t} = h\,S\,(T_{\text{ext}} - T)$, d'où

$$
T(\corange{t}) = T_{\text{ext}} + (T_0 - T_{\text{ext}})\,\mathrm{e}^{-\corange{t}/\tau} \qquad \tau = \frac{C}{hS}
$$

Le café refroidit vite au début, puis de plus en plus lentement, et sa température tend vers celle de la pièce. On retrouve l'exponentielle de la [cinétique](/physique/terminale/cinetique-chimique/cours/) et de la [radioactivité](/physique/terminale/decroissance-radioactive/cours/).

## Document : la machine à vapeur

<figure class="document">
<a href="/documents/physique/terminale/thermodynamique-1.webp"><img src="/documents/physique/terminale/thermodynamique-1.webp" width="960" height="712" alt="Grande machine à vapeur peinte en vert, avec un lourd volant, un balancier et des cylindres, exposée dans le hall d&#x27;une école" loading="lazy" decoding="async"></a>
<figcaption><strong>Une machine à vapeur du type de James Watt.</strong> Exposée à l'École d'ingénieurs industriels de Madrid. <span class="credit">Photographie : Nicolás Pérez. <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="license noopener">CC BY-SA 3.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Maquina_vapor_Watt_ETSIIM.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : dans une machine à vapeur, on chauffe de l'eau en brûlant du charbon. La vapeur pousse un piston dans un cylindre. Le mouvement du piston est transmis à un balancier, puis au grand volant, qui fait tourner des machines. À la fin du XVIIIe siècle, James Watt améliore beaucoup ces machines en refroidissant la vapeur dans un récipient séparé, le condenseur.

**Ce qu'il faut comprendre** : la machine reçoit de l'énergie sous forme de **transfert thermique** et en restitue une partie sous forme de **travail**. Le premier principe de la thermodynamique fait le bilan : ΔU = W + Q. Mais une grande partie de la chaleur repart vers l'extérieur sans être convertie : le rendement des premières machines ne dépassait pas quelques pour cent. C'est en cherchant à comprendre cette limite que la thermodynamique est née, au XIXe siècle.

## Exemple guidé

Un mur de $10\ \mathrm{m^2}$ sépare une pièce à 20 °C de l'extérieur à 0 °C. Compare le flux thermique à travers 20 cm de béton ($\lambda = 1{,}75\ \mathrm{W \cdot m^{-1} \cdot K^{-1}}$) et à travers 10 cm de polystyrène ($\lambda = 0{,}040$).

1. **La résistance thermique** d'une paroi plane : $R_{th} = \dfrac{e}{\lambda S}$.
2. **Le béton** : $R_{th} = \dfrac{0{,}20}{1{,}75 \times 10} \approx 0{,}011\ \mathrm{K/W}$.
3. **Le polystyrène** : $R_{th} = \dfrac{0{,}10}{0{,}040 \times 10} = 0{,}25\ \mathrm{K/W}$.
4. **Les flux** : $\Phi = \dfrac{\Delta T}{R_{th}}$. Béton seul : $\dfrac{20}{0{,}011} \approx 1\,750\ \mathrm{W}$. Polystyrène : $\dfrac{20}{0{,}25} = 80\ \mathrm{W}$.

En plaçant les deux couches l'une derrière l'autre, les résistances s'additionnent, et c'est l'isolant qui fait presque tout le travail.

## Retour au problème

Le café refroidit vite au début parce que <mark>le flux de chaleur est proportionnel à l'écart de température</mark>, qui diminue ensuite. La pompe chauffe parce qu'on fournit un travail au gaz, qui augmente son énergie interne. La maison mal isolée a une faible résistance thermique : elle laisse fuir des kilowatts.

## Les pièges

- Températures en **kelvins** dans $PV = nRT$ ; volumes en $\mathrm{m^3}$.
- Signes : énergie **reçue** par le système = positive.
- « Chaleur » et « température » ne sont pas la même chose : $Q$ est un transfert d'énergie, $T$ une grandeur d'état.
- Résistances thermiques en série : elles **s'ajoutent**.
