---
titre: "Pourquoi un pendule finit-il par s'arrêter ?"
court: "Énergie potentielle et mécanique"
description: "Physique-chimie et mathématiques, terminale STL : travail élémentaire d'une force, forces qui ne travaillent pas, travail d'une force constante, travail du poids W = mg(zA − zB), énergie potentielle de pesanteur Epp = mgz, énergie mécanique Em = Ec + Epp, conservation de l'énergie mécanique en l'absence de frottements, variation d'énergie mécanique égale au travail des frottements, échanges entre énergie cinétique et potentielle (chute, pendule, montagnes russes), énergie stockée dans un réservoir (retenue d'eau) et puissance disponible. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Le travail du poids ne dépend pas du chemin suivi, seulement de la différence d'altitude.** Qu'un skieur descende tout droit ou en zigzag de 300 m de dénivelé, le poids fournit le même travail. En revanche, le travail des frottements dépend du chemin : plus le trajet est long, plus il est grand."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/energie-potentielle-et-energie-mecanique-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/energie-potentielle-et-energie-mecanique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/energie-potentielle-et-energie-mecanique-exercices.pdf
suivant: energie-chimique-enthalpie-et-pouvoir-calorifique
---

## Ce que tu vas comprendre

Lâche une balle : elle accélère en tombant. Lance-la vers le haut : elle ralentit en montant. Un pendule oscille longtemps, puis s'arrête. Ce chapitre introduit l'**énergie potentielle de pesanteur** et l'**énergie mécanique**, montre quand elle se **conserve** et comment les **frottements** la font diminuer, puis s'en sert pour estimer l'énergie stockée dans un **barrage**.

## L'idée : les montagnes russes

Le wagon est tiré tout en haut de la première bosse, puis lâché. En descendant, il gagne de la vitesse ; en remontant, il en perd. Il ne pourra jamais remonter plus haut que son point de départ, et à chaque bosse il en atteint un peu moins à cause des frottements. L'énergie passe sans cesse de la hauteur à la vitesse et inversement.

## Les mots du sujet

<div class="encadre">

- **Travail élémentaire** d'une force sur un petit déplacement $\overrightarrow{d\ell}$ : $\delta W = \vec F \cdot \overrightarrow{d\ell}$.
- **Énergie potentielle de pesanteur** : $E_{pp} = m\,g\,z$, avec $z$ l'altitude (axe vertical vers le haut) et une origine choisie.
- **Énergie mécanique** : $E_m = E_c + E_{pp} = \dfrac{1}{2}m v^2 + m g z$.
- **Force conservative** : force dont le travail ne dépend pas du chemin (le poids). **Force non conservative** : frottements.

</div>

## 1. Le travail du poids

Le poids est constant : son travail entre A et B vaut $\vec P \cdot \overrightarrow{AB}$. Avec un axe $z$ vertical vers le haut, seule la composante verticale du déplacement compte :

$$
W_{A \to B}(\vec P) = m\,g\,(z_A - z_B)
$$

- Si l'objet **descend** ($z_A > z_B$), le travail est **moteur** (positif).
- S'il **monte**, il est **résistant**.
- Sur un trajet horizontal, il est **nul**.

Les forces **perpendiculaires** au déplacement ne travaillent pas : réaction d'un support sans frottement, tension d'un fil de pendule.

## 2. Énergie potentielle et énergie mécanique

On constate que $W_{A \to B}(\vec P) = E_{pp}(A) - E_{pp}(B)$ : le travail du poids correspond à une **diminution** d'énergie potentielle. Combiné au théorème de l'énergie cinétique, cela donne :

$$
\Delta E_m = W(\text{forces non conservatives})
$$

## 3. Conservation de l'énergie mécanique

**Sans frottements**, l'énergie mécanique se **conserve** : $E_m(A) = E_m(B)$. L'énergie potentielle se convertit en énergie cinétique et inversement.

Exemple : un objet lâché sans vitesse d'une hauteur $h$ arrive au sol avec $\dfrac{1}{2}m v^2 = m g h$, donc $v = \sqrt{2 g h}$, indépendamment de sa masse.

**Avec frottements**, l'énergie mécanique **diminue** : $\Delta E_m = W(\vec f) < 0$. L'énergie perdue est dissipée en transfert thermique. C'est pourquoi le pendule s'arrête et pourquoi les freins chauffent.

## 4. Analyser un enregistrement

À partir d'une vidéo, on calcule pour chaque image $E_c$, $E_{pp}$ et $E_m$ avec un tableur, puis on trace les trois courbes :

- si $E_m$ est constante, les frottements sont négligeables ;
- si $E_m$ diminue, on mesure l'énergie dissipée et on peut en déduire une force de frottement moyenne.

## 5. Réservoirs d'énergie mécanique

L'eau d'un barrage stocke de l'énergie potentielle : $E = m\,g\,h$, avec $m = \rho\,V$. La **puissance disponible** d'une chute d'eau de débit volumique $D_v$ (m³/s) vaut $P = \rho\,D_v\,g\,h$. Les **stations de transfert d'énergie par pompage** (STEP) remontent de l'eau quand l'électricité est abondante et la turbinent aux heures de pointe : c'est le plus grand moyen de stockage d'électricité du monde.

## Exemple guidé

Un wagon de montagnes russes de 500 kg part sans vitesse d'une bosse à 30 m de haut ($g = 9{,}8$ m/s²).

1. **Énergie mécanique initiale** (origine au sol) : $E_m = 500 \times 9{,}8 \times 30 = 1{,}47 \times 10^5$ J.
2. **Vitesse au point le plus bas** (sans frottements) : $v = \sqrt{2 \times 9{,}8 \times 30} \approx 24$ m/s, soit 87 km/h.
3. **Au sommet de la bosse suivante**, à 20 m : $E_c = 1{,}47 \times 10^5 - 500 \times 9{,}8 \times 20 = 4{,}9 \times 10^4$ J, d'où $v = 14$ m/s.
4. **Avec frottements** : si on mesure seulement 12 m/s à ce sommet, l'énergie dissipée vaut $4{,}9 \times 10^4 - \dfrac{1}{2} \times 500 \times 144 = 1{,}3 \times 10^4$ J.

## Les pièges

- Oublier de préciser l'origine des altitudes.
- Écrire $m g (z_B - z_A)$ pour le travail du poids : c'est $z_A - z_B$.
- Croire que la masse intervient dans $v = \sqrt{2gh}$.
- Appliquer la conservation de $E_m$ en présence de frottements importants.
