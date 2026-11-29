---
titre: "Comment voir à l'intérieur du corps avec du son ?"
court: "Échographie et ultrasons"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : ultrasons, émetteur et récepteur piézoélectriques, réflexion, transmission et absorption d'une onde acoustique, impédance acoustique, coefficients énergétiques de réflexion et de transmission en incidence normale, gel de contact, coefficient d'absorption et atténuation, principe de l'échographie, relation entre durée d'aller-retour, distance et célérité, échographie unidimensionnelle, résolution liée à la longueur d'onde, compromis fréquence-profondeur, diagramme de directivité, intérêt et innocuité des ultrasons. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 16
publie: 2026-11-28T19:16:00
video:
  youtube: ""
piege: "**En échographie, la distance est la moitié du trajet parcouru pendant la durée mesurée.** L'onde fait l'aller et le retour : d = v × Δt / 2. Oublier ce facteur 2 place les organes deux fois trop profond."
pdf:
  cours: /pdf/spcl/terminale/echographie-et-ondes-ultrasonores-cours.pdf
  fiche: /pdf/spcl/terminale/echographie-et-ondes-ultrasonores-fiche.pdf
  exercices: /pdf/spcl/terminale/echographie-et-ondes-ultrasonores-exercices.pdf
suivant: loupe-et-microscope
---

## Ce que tu vas comprendre

L'échographie forme une image de l'intérieur du corps sans rayonnement ionisant, simplement avec des **ultrasons**. Ce chapitre explique ce qui se passe quand une onde acoustique rencontre une frontière entre deux milieux (**réflexion**, **transmission**), comment elle s'**atténue** en traversant un tissu, comment la **durée d'un écho** donne une profondeur, et pourquoi la **fréquence** des ultrasons fixe à la fois la finesse de l'image et la profondeur explorée.

## L'idée : l'écho dans la montagne

Quand on crie face à une falaise, le son revient après un certain temps : plus la falaise est loin, plus l'écho tarde. Une chauve-souris se dirige ainsi dans le noir. L'échographe fait pareil à l'échelle du corps : il crie très aigu, très bref, et écoute les échos renvoyés par chaque frontière entre organes.

## Les mots du sujet

<div class="encadre">

- **Ultrasons** : ondes acoustiques de fréquence supérieure à 20 kHz, inaudibles ; en échographie médicale, de 2 à 15 MHz.
- **Transducteur piézoélectrique** : cristal qui vibre quand on lui applique une tension (émetteur) et produit une tension quand il vibre (récepteur).
- **Impédance acoustique** $Z = \rho \times v$ (kg·m⁻²·s⁻¹) : caractéristique d'un milieu ; elle détermine la part d'onde réfléchie à une interface.
- **Coefficient de réflexion** $R$ : fraction de la puissance incidente réfléchie ; **coefficient de transmission** $T = 1 - R$.
- **Écho** : onde réfléchie revenant vers la sonde.

</div>

## 1. Réflexion et transmission

En incidence normale, à l'interface entre deux milieux d'impédances $Z_1$ et $Z_2$ :

$$
R = \left(\frac{Z_2 - Z_1}{Z_2 + Z_1}\right)^2 \qquad T = 1 - R
$$

Plus les impédances sont **différentes**, plus la réflexion est forte. Entre deux tissus mous (impédances voisines), l'essentiel de l'onde passe et un faible écho revient : on voit les contours successifs. Entre un tissu et l'**os** ou l'**air**, la réflexion est presque totale : derrière, rien n'est visible. C'est pourquoi on applique un **gel** entre la sonde et la peau : il chasse l'air, dont l'impédance est très différente de celle de la peau.

## 2. Absorption et atténuation

En traversant un milieu, l'onde perd de l'énergie, absorbée et convertie en chaleur. L'intensité décroît exponentiellement avec la distance parcourue. On exprime souvent l'atténuation par un **coefficient d'absorption** en dB/cm, qui **augmente avec la fréquence** (environ 1 dB/(cm·MHz) dans les tissus mous) :

$$
\text{atténuation (dB)} = \alpha \times \text{distance}
$$

Une atténuation de 10 dB divise l'intensité par 10, 20 dB par 100.

## 3. Le principe de l'échographie

La sonde émet une salve d'ultrasons très brève, puis écoute. Chaque interface renvoie un écho qui revient après une durée $\Delta t$. La profondeur de l'interface vaut :

$$
d = \frac{v \times \Delta t}{2}
$$

avec $v \approx 1\,540$ m/s dans les tissus mous. En **mode A** (unidimensionnel), on affiche l'amplitude des échos en fonction du temps : chaque pic est une interface. En **mode B**, la sonde balaie de nombreuses directions, et l'appareil reconstitue une image en niveaux de gris où la brillance traduit l'intensité de l'écho.

On illustre le principe au laboratoire avec un émetteur-récepteur d'ultrasons et des plaques de matériaux dans l'eau.

## 4. La résolution

Deux détails ne peuvent être distingués s'ils sont plus proches qu'environ une **longueur d'onde**. Or $\lambda = v/f$ :

- à 3 MHz dans les tissus, $\lambda \approx 0{,}5$ mm ;
- à 10 MHz, $\lambda \approx 0{,}15$ mm.

Une **fréquence élevée** donne une image **plus fine**, mais l'onde est **plus atténuée** : elle ne va pas loin. On utilise donc des fréquences basses (2 à 5 MHz) pour explorer l'abdomen en profondeur, et des fréquences élevées (7 à 15 MHz) pour les tendons, la thyroïde ou la peau.

## 5. Directivité

Une sonde n'émet pas un rayon infiniment fin : à cause de la diffraction par sa face émettrice, le faisceau s'élargit. Le **diagramme de directivité** (amplitude reçue en fonction de l'angle) se trace en déplaçant un récepteur autour de l'émetteur. Une sonde large par rapport à la longueur d'onde est plus directive.

## 6. Intérêt de l'échographie

Ultrasons non ionisants, appareil portable et peu coûteux, image en temps réel (mouvement du cœur, du fœtus), mesure des flux sanguins par effet Doppler. Limites : os et gaz opaques, qualité dépendant de l'opérateur, résolution inférieure à celle de l'IRM ou du scanner pour certains organes.

## Exemple guidé

Interface muscle ($Z_1 = 1{,}70 \times 10^6$) / os ($Z_2 = 7{,}80 \times 10^6$), en kg·m⁻²·s⁻¹.

1. **Réflexion** : $R = \left(\dfrac{6{,}10}{9{,}50}\right)^2 \approx 0{,}41$.
2. **Transmission** : $T \approx 0{,}59$.
3. **Écho** à 52 µs : $d = 1\,540 \times 52 \times 10^{-6}/2 \approx 4{,}0$ cm.

## Les pièges

- Oublier de diviser par 2 pour l'aller-retour.
- Croire qu'une fréquence plus élevée explore plus profond.
- Oublier le gel : l'air entre sonde et peau réfléchit presque tout.
- Confondre impédance acoustique et célérité.
