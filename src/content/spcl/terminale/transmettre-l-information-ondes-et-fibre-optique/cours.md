---
titre: "Comment une vidéo traverse-t-elle l'océan en une fraction de seconde ?"
court: "Transmettre l'information"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : chaîne de transmission, débit binaire, propagation libre des ondes électromagnétiques, exemples (radio, Wi-Fi, satellite), onde porteuse et multiplexage en fréquence, filtre passe-bande, puissance surfacique en champ libre et loi en 1/d², atténuation par divergence et par absorption, ligne bifilaire et câble coaxial, atténuation en dB/km, fibre optique à saut d'indice, guidage par réflexion totale, angle limite et ouverture numérique, dispersion modale et élargissement des impulsions, débit maximal, comparaison des supports. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 19
publie: 2026-11-28T19:19:00
video:
  youtube: ""
piege: "**En champ libre, la puissance reçue diminue même sans absorption.** L'énergie émise se répartit sur une sphère de plus en plus grande : à distance double, la puissance surfacique est divisée par 4. C'est la divergence, pas une perte dans le milieu."
pdf:
  cours: /pdf/spcl/terminale/transmettre-l-information-ondes-et-fibre-optique-cours.pdf
  fiche: /pdf/spcl/terminale/transmettre-l-information-ondes-et-fibre-optique-fiche.pdf
  exercices: /pdf/spcl/terminale/transmettre-l-information-ondes-et-fibre-optique-exercices.pdf
suivant: stocker-lire-et-afficher-l-information
---

## Ce que tu vas comprendre

Un message numérique peut voyager dans l'air (ondes radio), dans un câble électrique ou dans une fibre de verre. Ce chapitre compare ces **modes de transmission** : comment une **onde porteuse** permet d'envoyer plusieurs informations en même temps, pourquoi le signal **s'affaiblit** avec la distance, et pourquoi la **fibre optique** offre les plus grands débits sur les plus longues distances.

## L'idée : l'autoroute et ses voies

Chaque station de radio occupe une voie sur une autoroute invisible : sa fréquence porteuse. Les voitures (les informations) circulent sur leur voie sans se mélanger aux autres, et le récepteur choisit la voie qu'il veut écouter. La fibre optique, elle, est un tunnel où la lumière reste enfermée par des rebonds sur les parois.

## Les mots du sujet

<div class="encadre">

- **Chaîne de transmission** : source, encodeur, émetteur, canal, récepteur, décodeur, destinataire.
- **Débit binaire** (bit/s) : nombre de bits transmis par seconde.
- **Onde porteuse** : onde de haute fréquence dont on modifie une caractéristique (amplitude, fréquence, phase) pour transporter l'information.
- **Atténuation** $A = 10 \log\dfrac{P_e}{P_s}$ (dB), avec $P_e$ la puissance en entrée et $P_s$ en sortie ; souvent donnée en dB/km.
- **Ouverture numérique** $ON = \sin\theta_{\max}$ : sinus du demi-angle maximal d'entrée de la lumière dans une fibre.

</div>

## 1. Propagation libre et ondes porteuses

Radio FM (88 à 108 MHz), télévision, téléphonie mobile, Wi-Fi (2,4 et 5 GHz), GPS, liaisons satellites : toutes ces transmissions utilisent des ondes électromagnétiques en **champ libre**, sans support matériel.

Si plusieurs émetteurs envoyaient leurs signaux tels quels, ils se mélangeraient. Chacun utilise donc une **porteuse** de fréquence propre, modulée par son signal. Le récepteur sélectionne une porteuse avec un **filtre passe-bande** centré sur sa fréquence : c'est le principe du réglage d'une radio.

## 2. La puissance en champ libre

Une antenne qui émet une puissance $P$ dans toutes les directions la répartit sur une sphère de rayon $d$. La **puissance surfacique** reçue est :

$$
\frac{P}{4\pi d^2}
$$

Elle décroît comme **$1/d^2$** : c'est l'atténuation par **divergence**. Il s'y ajoute l'**absorption** par le milieu (pluie, murs, feuillage), qui convertit une partie de l'énergie en chaleur.

## 3. La ligne bifilaire et le câble coaxial

Une **ligne bifilaire** (deux fils, comme la paire torsadée du téléphone ou de l'Ethernet) ou un **câble coaxial** (télévision) guide le signal électrique. L'atténuation est due à l'**absorption** (effet Joule, pertes dans l'isolant) et croît avec la fréquence. Avec un coefficient $\alpha$ en dB/km, sur une longueur $L$ :

$$
10 \log\frac{P_e}{P_s} = \alpha \times L
$$

Une paire torsadée atténue de l'ordre de 20 dB/km à quelques MHz, un câble coaxial quelques dB/100 m à haute fréquence : on répète le signal tous les quelques kilomètres.

## 4. La fibre optique à saut d'indice

Une fibre est formée d'un **cœur** de verre d'indice $n_1$ entouré d'une **gaine** d'indice $n_2$ légèrement plus faible. La lumière se propage dans le cœur par **réflexions totales** successives à l'interface cœur-gaine, à condition d'arriver sous un angle supérieur à l'angle limite, $\sin i_\ell = n_2/n_1$.

En appliquant les lois de Snell-Descartes à l'entrée de la fibre, on trouve le demi-angle maximal d'acceptance :

$$
ON = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2}
$$

Seuls les rayons entrant dans ce cône sont guidés. On mesure l'ON en repérant l'angle d'ouverture du faisceau qui sort de la fibre.

L'atténuation d'une fibre de silice est très faible : environ **0,2 dB/km** à 1 550 nm. Un signal peut parcourir 100 km avant d'être amplifié.

## 5. Dispersion et débit

Dans une fibre à saut d'indice, des rayons entrant sous des angles différents parcourent des **chemins de longueurs différentes** : le rayon axial arrive avant le rayon qui zigzague. Une impulsion lumineuse brève **s'élargit** au cours de la propagation (dispersion modale). Si deux impulsions consécutives se chevauchent, on ne les distingue plus : cela limite le **débit maximal**, d'autant plus que la fibre est longue. Les fibres à gradient d'indice et surtout monomodes réduisent cet effet et atteignent des débits de plusieurs Tbit/s.

## 6. Comparer les supports

| Support | Débit typique | Atténuation | Atouts et limites |
|---|---|---|---|
| Ondes radio | Mbit/s à Gbit/s | divergence + absorption | mobilité, sensible aux obstacles et interférences |
| Paire torsadée | 100 Mbit/s à 10 Gbit/s sur 100 m | élevée | bon marché, courte distance |
| Câble coaxial | Gbit/s | moyenne | robuste, distances moyennes |
| Fibre optique | Gbit/s à Tbit/s | très faible | longue distance, insensible aux perturbations électriques, plus délicate à poser |

## Exemple guidé

Une fibre de 80 km atténue de 0,20 dB/km. On injecte 2,0 mW.

1. **Atténuation totale** : $0{,}20 \times 80 = 16$ dB.
2. **Rapport** : $P_e/P_s = 10^{1{,}6} \approx 40$.
3. **Puissance de sortie** : $2{,}0/40 = 0{,}050$ mW.

## Les pièges

- Oublier la divergence en champ libre et attribuer toute la perte à l'absorption.
- Confondre bits et octets pour un débit.
- Inverser les indices de cœur et de gaine : le cœur a l'indice le plus grand.
- Additionner des puissances au lieu des atténuations en dB sur des tronçons successifs.
