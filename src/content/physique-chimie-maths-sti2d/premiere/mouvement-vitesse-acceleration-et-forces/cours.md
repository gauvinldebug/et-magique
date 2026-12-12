---
titre: "Comment décrire un mouvement et les forces qui le provoquent ?"
court: "Mouvement, vitesse, accélération et forces"
description: "Physique-chimie et mathématiques première STI2D, énergie mécanique : référentiel et trajectoire, solide et centre de masse, mouvement de translation, vitesse moyenne, vitesse comme dérivée de la position, accélération comme dérivée de la vitesse, actions de contact et à distance, vecteur force, poids, réaction d'un support, force élastique, frottement fluide, bilan des forces et équilibre. Exercices corrigés. Physique-chimie et mathématiques première STI2D."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**Un objet peut bouger sans qu'aucune force ne le pousse dans le sens du mouvement.** En translation rectiligne uniforme, la somme des forces est nulle : les forces se compensent. Une force non compensée ne crée pas une vitesse, elle crée une variation de vitesse."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/premiere/mouvement-vitesse-acceleration-et-forces-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/premiere/mouvement-vitesse-acceleration-et-forces-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/premiere/mouvement-vitesse-acceleration-et-forces-exercices.pdf
suivant: travail-energie-cinetique-et-energie-mecanique
---

## Ce que tu vas comprendre

Pour concevoir un ascenseur, un tapis roulant ou un vélo électrique, il faut savoir décrire précisément un **mouvement** et les **forces** qui agissent. Ce chapitre définit le **référentiel**, la **vitesse** et l'**accélération** (comme des dérivées, en lien avec les maths), puis apprend à modéliser les actions mécaniques par des **forces** et à faire un **bilan**.

## L'idée : le passager du train

Assis dans un train, tu es immobile par rapport à ton siège, mais tu files à 300 km/h par rapport aux vaches dans le pré. Un mouvement n'a de sens que par rapport à un **observateur de référence**. Et si le train freine, tu es projeté vers l'avant : c'est la variation de vitesse qui se ressent, pas la vitesse elle-même.

## Les mots du sujet

<div class="encadre">

- **Référentiel** : objet de référence muni d'un repère et d'une horloge (référentiel terrestre, lié au sol).
- **Trajectoire** : ensemble des positions successives d'un point.
- **Translation** : mouvement où tout segment du solide garde la même direction ; tous les points ont la même trajectoire, décalée. On étudie alors le seul **centre de masse**.
- **Vitesse** $v$ en m/s ; **accélération** $a$ en m/s².
- **Force** : modélisation d'une action mécanique par un **vecteur** (direction, sens, norme en newtons N).

</div>

## 1. Translations

- **Rectiligne** : la trajectoire est une droite (ascenseur).
- **Circulaire** : chaque point décrit un cercle, mais le solide garde son orientation (nacelle de grande roue).
- **Curviligne** : trajectoire quelconque sans rotation du solide.

## 2. Vitesse et accélération en mouvement rectiligne

Le point se repère par sa position $x(t)$ sur un axe.

**Vitesse moyenne** entre $t_1$ et $t_2$ :

$$
v_{moy} = \frac{x(t_2) - x(t_1)}{t_2 - t_1} = \frac{\Delta x}{\Delta t}
$$

**Vitesse instantanée** : limite de la vitesse moyenne quand $\Delta t$ devient infiniment petit, c'est-à-dire la **dérivée** de la position :

$$
v(t) = \frac{dx}{dt} = x'(t) \qquad a(t) = \frac{dv}{dt} = v'(t)
$$

- $a = 0$ : mouvement **uniforme** (vitesse constante) ;
- $a$ de même signe que $v$ : mouvement **accéléré** ;
- $a$ de signe opposé : mouvement **décéléré** (freinage).

On mesure vitesses et accélérations avec des capteurs ou par pointage vidéo.

## 3. Les forces

Une action **de contact** (main qui pousse, sol qui porte) ou **à distance** (attraction de la Terre, aimant) se modélise par une force, flèche dessinée à partir du point d'application.

- **Poids** $\vec{P}$ : vertical, vers le bas, de norme $P = m \times g$ avec $g \approx 9{,}81$ N/kg.
- **Réaction d'un support** $\vec{R}$ : perpendiculaire au support en l'absence de frottements.
- **Force élastique** d'un ressort : $F = k \times |\Delta \ell|$, proportionnelle à l'allongement, $k$ raideur en N/m.
- **Frottement fluide** : opposé au mouvement, augmente avec la vitesse (air, eau).

## 4. Bilan des forces

Pour un solide **immobile** ou en **translation rectiligne uniforme**, les forces se compensent :

$$
\sum \vec{F} = \vec{0}
$$

On fait l'inventaire des forces, on les représente, puis on écrit la somme vectorielle nulle en projetant sur des axes. Inversement, si la somme n'est pas nulle, la vitesse change.

## Exemple guidé

Une cabine d'ascenseur de 600 kg monte à vitesse constante. Quelle est la force exercée par le câble ? Sa position est $x(t) = 1{,}5t$ (en m) : quelle est sa vitesse ?

1. **Vitesse** : $v = x'(t) = 1{,}5$ m/s, constante ; accélération nulle.
2. **Bilan** : poids $P = 600 \times 9{,}81 \approx 5\,890$ N vers le bas, tension du câble $T$ vers le haut.
3. **Uniforme** : $\vec{T} + \vec{P} = \vec{0}$, donc $T \approx 5\,890$ N.

## Deuxième exemple guidé, commenté

**a) L'ascenseur qui démarre.** Pendant les 3 premières secondes, la position de la cabine est $x(t) = 0{,}5t^2$.

1. **Vitesse** : $v(t) = x'(t) = t$. À $t = 3$ s, $v = 3$ m/s.
2. **Accélération** : $a(t) = v'(t) = 1$ m/s², constante et du même signe que $v$ : le mouvement est accéléré.
3. **Forces** : la vitesse change, donc les forces ne se compensent plus. La cabine accélère vers le haut : la tension du câble est **plus grande** que le poids. Le calcul exact ($T = m(g + a)$) se fait avec la deuxième loi de Newton, en terminale.

*Commentaire* : c'est ce que tu ressens dans un ascenseur qui démarre vers le haut, l'impression d'être plus lourd. Une fois la vitesse constante atteinte, la tension redevient égale au poids et la sensation disparaît.

**b) Un ressort à l'équilibre.** On suspend une masse de 0,50 kg à un ressort de raideur 200 N/m. De combien s'allonge-t-il ?

1. **Bilan** : le poids ($P = 0{,}50 \times 9{,}81 \approx 4{,}9$ N, vers le bas) et la force du ressort (vers le haut).
2. **Équilibre** : les forces se compensent, donc $k \times \Delta\ell = P$.
3. **Allongement** : $\Delta\ell = \dfrac{4{,}9}{200} \approx 0{,}025$ m, soit 2,5 cm.

*Commentaire* : c'est le principe du dynamomètre et du pèse-bagage. L'allongement est proportionnel au poids, donc on peut graduer le ressort directement en newtons ou en kilogrammes.

## Les pièges

- Oublier de préciser le référentiel.
- Croire qu'un mouvement uniforme nécessite une force motrice non compensée.
- Confondre masse (kg) et poids (N).
