---
titre: "Pourquoi un objet change-t-il de vitesse ?"
court: "Forces et lois de Newton"
description: "Physique-chimie et mathématiques, première STL : actions mécaniques et forces, bilan de forces, somme vectorielle, projection sur des axes, référentiel galiléen, principe d'inertie (première loi), relation approchée entre variation du vecteur vitesse et somme des forces, seconde loi de Newton en mouvement rectiligne, troisième loi, poids, interaction gravitationnelle, force exercée par un support, ordres de grandeur. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 12
publie: 2026-11-28T18:12:00
video:
  youtube: ""
piege: "**Un objet en mouvement n'a pas besoin d'une force pour continuer à avancer.** Sans frottement, un palet glisserait indéfiniment à vitesse constante. Une force sert à **changer** la vitesse (la valeur ou la direction), pas à l'entretenir. Si un objet ralentit, c'est qu'une force (souvent un frottement) s'oppose au mouvement."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/forces-et-lois-de-newton-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/forces-et-lois-de-newton-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/forces-et-lois-de-newton-exercices.pdf
suivant: chute-verticale-frottements-et-poussee-d-archimede
---

## Ce que tu vas comprendre

Pourquoi une balle lancée finit-elle par retomber ? Pourquoi un passager est-il projeté vers l'avant quand le bus freine ? Les trois **lois de Newton** répondent à ces questions en reliant les **forces** au **mouvement**. Ce chapitre apprend à faire un **bilan de forces**, à utiliser le **principe d'inertie** et la **seconde loi**, et présente les forces les plus courantes.

## L'idée : le chariot de supermarché

Un chariot vide et un chariot plein, poussés avec la même force, n'accélèrent pas pareil : le plein, plus massif, démarre plus lentement. Une fois lancé sur un sol très lisse, le chariot continue tout seul. Et pour le faire tourner, il faut pousser de côté. Tout Newton est là : la force change la vitesse, d'autant moins que la masse est grande.

## Les mots du sujet

<div class="encadre">

- **Action mécanique** : action capable de modifier le mouvement ou de déformer un objet. On la modélise par une **force** $\vec F$ : point d'application, direction, sens, valeur en newtons (N).
- **Système** : objet étudié. **Bilan de forces** : liste de toutes les forces exercées **sur** le système par l'extérieur.
- **Référentiel galiléen** : référentiel dans lequel les lois de Newton s'appliquent ; le référentiel terrestre l'est avec une bonne approximation pour des expériences courtes.
- **Somme des forces** (ou résultante) $\sum \vec F$ : somme vectorielle de toutes les forces.

</div>

## 1. Les forces courantes

- **Poids** $\vec P = m\,\vec g$ : vertical, vers le bas, $g \approx 9{,}8$ N/kg à la surface de la Terre.
- **Interaction gravitationnelle** entre deux masses $m_A$ et $m_B$ distantes de $d$ : $F = G\,\dfrac{m_A\,m_B}{d^2}$, avec $G = 6{,}67 \times 10^{-11}$ N·m²·kg⁻². Le poids en est une conséquence.
- **Réaction d'un support** $\vec R$ : perpendiculaire au support s'il n'y a pas de frottement.
- **Tension d'un fil**, **frottements** (solides ou fluides), **poussée d'Archimède** (chapitre suivant).

## 2. Additionner et projeter

On additionne les forces **vectoriellement**. En pratique, on choisit des axes et on **projette** chaque force : une force de valeur $F$ qui fait un angle $\alpha$ avec l'axe $x$ a pour coordonnées $F_x = F\cos\alpha$ et $F_y = F\sin\alpha$. On additionne ensuite les coordonnées sur chaque axe.

## 3. Première loi : le principe d'inertie

Dans un référentiel galiléen, si la somme des forces est **nulle**, le système est **immobile** ou en **mouvement rectiligne uniforme**, et réciproquement.

Le passager du bus qui freine continue sur sa lancée : c'est son inertie.

## 4. Seconde loi : force et variation de vitesse

Sur un petit intervalle $\Delta t$ :

$$
m\,\frac{\Delta \vec v}{\Delta t} \approx \sum \vec F
$$

La variation du vecteur vitesse a **la même direction et le même sens** que la somme des forces. Si on connaît les forces, on prévoit la variation de vitesse ; si on connaît le mouvement, on en déduit les forces.

Pour un **mouvement rectiligne** selon un axe :

$$
\sum F_x = m\,a_x
$$

## 5. Troisième loi : actions réciproques

Si A exerce une force sur B, alors B exerce sur A une force de **même valeur**, de même direction et de **sens opposé**. Le nageur pousse l'eau vers l'arrière, l'eau le pousse vers l'avant.

## Exemple guidé

Un chariot de laboratoire de 2,0 kg roule sur un rail horizontal. Une ficelle le tire horizontalement avec 3,0 N ; les frottements valent 0,6 N.

1. **Bilan** : poids (vertical, 19,6 N vers le bas), réaction du rail (verticale, 19,6 N vers le haut), traction 3,0 N vers l'avant, frottement 0,6 N vers l'arrière.
2. **Vertical** : poids et réaction se compensent.
3. **Horizontal** : $\sum F_x = 3{,}0 - 0{,}6 = 2{,}4$ N.
4. **Accélération** : $a = \dfrac{2{,}4}{2{,}0} = 1{,}2$ m/s² ; au bout de 2,0 s, le chariot parti du repos roule à 2,4 m/s.

## Deuxième exemple guidé, commenté

Deux patineurs immobiles sur la glace, de 60 kg et 40 kg, se poussent mutuellement avec leurs mains. Chacun exerce sur l'autre une force de 120 N pendant le contact. On néglige les frottements.

1. **Troisième loi** : la force du premier sur le second et celle du second sur le premier ont la même valeur (120 N), la même direction, et des sens opposés.
2. **Seconde loi pour chacun** : $a_1 = \dfrac{120}{60} = 2{,}0$ m/s² et $a_2 = \dfrac{120}{40} = 3{,}0$ m/s².
3. **Conclusion** : ils partent en sens opposés, et le plus léger s'éloigne plus vite.

*Commentaire* : les deux forces sont égales, mais elles s'appliquent à **deux objets différents**, c'est pourquoi elles ne s'annulent pas. Une erreur courante est de les additionner dans le bilan d'un seul patineur. Dans un bilan, on ne garde que les forces exercées **sur** le système étudié.

*Ailleurs* : c'est la troisième loi qui fait avancer une fusée (elle pousse les gaz vers l'arrière, les gaz la poussent vers l'avant) et un nageur (il pousse l'eau vers l'arrière).

## Les pièges

- Inclure dans le bilan une force exercée **par** le système.
- Additionner les valeurs des forces au lieu des vecteurs.
- Croire qu'une vitesse constante demande une force motrice non compensée.
- Confondre masse (kg) et poids (N).
