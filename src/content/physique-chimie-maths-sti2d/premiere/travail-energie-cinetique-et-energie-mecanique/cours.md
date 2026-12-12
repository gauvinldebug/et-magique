---
titre: "Comment une force change-t-elle l'énergie d'un objet en mouvement ?"
court: "Travail, énergie cinétique et énergie mécanique"
description: "Physique-chimie et mathématiques première STI2D, énergie mécanique : travail d'une force constante et produit scalaire, énergie cinétique, variation d'énergie cinétique et travail, puissance moyenne, énergie potentielle de pesanteur et élastique, énergie mécanique, conservation et dissipation, frottements, puissance pour maintenir une vitesse. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 7
publie: 2026-11-28T18:07:00
video:
  youtube: ""
piege: "**L'énergie cinétique dépend du carré de la vitesse.** Rouler deux fois plus vite, c'est quatre fois plus d'énergie cinétique, donc quatre fois plus d'énergie à dissiper pour freiner. C'est pour cela qu'un choc à 100 km/h est bien plus grave qu'à 50 km/h."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/travail-energie-cinetique-et-energie-mecanique-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/travail-energie-cinetique-et-energie-mecanique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/travail-energie-cinetique-et-energie-mecanique-exercices.pdf
suivant: energie-transportee-par-la-lumiere
---

## Ce que tu vas comprendre

Pour monter un skieur en haut d'une piste, freiner un tramway ou faire avancer un vélo, il faut **transférer** de l'énergie par des forces. Ce chapitre définit le **travail** d'une force, l'**énergie cinétique**, l'**énergie potentielle** et l'**énergie mécanique**, et montre quand cette dernière se **conserve** ou se **dissipe**.

## L'idée : le compte en banque du mouvement

Un objet en mouvement possède une réserve d'énergie liée à sa vitesse (cinétique) et une liée à sa hauteur (potentielle). Les forces sont les virements : une force qui aide le mouvement **dépose** de l'énergie, une force qui le freine en **retire**. Les frottements sont des frais qui partent en chaleur.

## Les mots du sujet

<div class="encadre">

- **Travail** $W$ d'une force en joules : énergie transférée par une force lors d'un déplacement.
- **Énergie cinétique** $E_c = \dfrac{1}{2} m v^2$ ($m$ en kg, $v$ en m/s).
- **Énergie potentielle de pesanteur** $E_{pp} = m g z$, $z$ altitude.
- **Énergie potentielle élastique** d'un ressort : $E_{pe} = \dfrac{1}{2} k\, \Delta\ell^2$.
- **Énergie mécanique** $E_m = E_c + E_p$.

</div>

## 1. Le travail d'une force constante

Pour une force constante $\vec{F}$ dont le point d'application se déplace de $A$ à $B$ :

$$
W_{AB}(\vec{F}) = \vec{F} \cdot \overrightarrow{AB} = F \times AB \times \cos\alpha
$$

où $\alpha$ est l'angle entre la force et le déplacement. C'est un **produit scalaire** (chapitre de maths).

- $\alpha < 90°$ : $W > 0$, travail **moteur** (la force aide) ;
- $\alpha = 90°$ : $W = 0$ (une force perpendiculaire au déplacement ne travaille pas, comme la réaction d'un sol horizontal) ;
- $\alpha > 90°$ : $W < 0$, travail **résistant** (frottements).

Le poids d'un objet qui descend d'une hauteur $h$ effectue un travail $W = m g h$, quel que soit le chemin suivi.

## 2. Énergie cinétique et travail

La variation d'énergie cinétique d'un solide en translation est égale à la somme des travaux des forces qu'il subit :

$$
\Delta E_c = E_c(B) - E_c(A) = \sum W_{AB}(\vec{F})
$$

Si la somme des travaux est positive, l'objet accélère ; négative, il ralentit.

**Puissance moyenne** d'une force : $P = \dfrac{W}{\Delta t}$. Pour faire passer un véhicule de 0 à $v$ en $\Delta t$, il faut au moins la puissance $P = \dfrac{\frac{1}{2} m v^2}{\Delta t}$.

## 3. Énergie mécanique : conservation ou dissipation

- **Sans frottement**, les seules forces qui travaillent sont **conservatives** (poids, force élastique) : $E_m$ **se conserve**. L'énergie passe de cinétique à potentielle et inversement (montagnes russes, pendule).
- **Avec frottements**, $E_m$ **diminue** : l'énergie perdue est convertie en énergie thermique. $\Delta E_m = W(\text{frottements}) < 0$.
- Un **moteur** peut au contraire apporter de l'énergie mécanique.

Pour maintenir une vitesse constante malgré une force de frottement $f$, le moteur doit fournir une puissance $P = f \times v$.

## Exemple guidé

Un skieur de 80 kg est tiré par un remonte-pente sur une piste de 400 m qui monte de 100 m, à vitesse constante 2 m/s.

1. **Énergie potentielle gagnée** : $E_{pp} = 80 \times 9{,}81 \times 100 \approx 78\,500$ J.
2. **Durée** : $400 \div 2 = 200$ s.
3. **Puissance moyenne minimale** (sans frottement) : $78\,500 \div 200 \approx 392$ W. Avec les frottements de la neige, il en faut davantage.

## Deuxième exemple guidé, commenté

**a) Freiner un tramway.** Un tramway de 40 tonnes roule à 54 km/h et s'arrête sur 75 m. Quelle force de freinage moyenne faut-il ?

1. **Conversion** : $54 \text{ km/h} = \dfrac{54}{3{,}6} = 15$ m/s, et $40 \text{ t} = 40\,000$ kg.
2. **Énergie cinétique** : $E_c = \dfrac{1}{2} \times 40\,000 \times 15^2 = 4\,500\,000$ J, soit 4,5 MJ.
3. **Théorème** : à l'arrêt, $E_c = 0$. La variation vaut $-4{,}5$ MJ et elle est égale au travail de la force de freinage, résistant : $-F \times 75$. Donc $F = \dfrac{4\,500\,000}{75} = 60\,000$ N.

*Commentaire* : ces 4,5 MJ ne disparaissent pas. Avec des freins à friction, ils chauffent les disques. Les tramways modernes font fonctionner leurs moteurs en générateurs pendant le freinage et renvoient une partie de cette énergie sur la ligne : c'est le **freinage récupératif**.

**b) Le bas de la descente.** Un wagonnet de montagnes russes part sans vitesse d'un sommet à 20 m. Sans frottement, quelle est sa vitesse en bas ?

L'énergie mécanique se conserve : toute l'énergie potentielle $mgh$ devient cinétique $\dfrac{1}{2}mv^2$. La masse se simplifie : $v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 20} \approx 19{,}8$ m/s, environ 71 km/h.

*Commentaire* : la masse n'intervient pas, un wagon vide et un wagon plein arrivent à la même vitesse. En réalité, les frottements dissipent une partie de l'énergie : la vitesse mesurée est un peu plus faible, et c'est l'écart qui permet d'évaluer l'énergie perdue.

## Les pièges

- Oublier le carré dans $\dfrac{1}{2} m v^2$, ou laisser la vitesse en km/h.
- Croire que toute force travaille : une force perpendiculaire au déplacement ne travaille pas.
- Affirmer que l'énergie mécanique se conserve en présence de frottements.
