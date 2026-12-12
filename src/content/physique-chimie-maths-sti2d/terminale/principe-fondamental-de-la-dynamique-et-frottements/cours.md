---
titre: "Comment prévoir l'accélération d'un véhicule à partir des forces ?"
court: "Dynamique et frottements"
description: "Physique-chimie et mathématiques terminale STI2D, énergie mécanique : principe fondamental de la dynamique en mouvement rectiligne, résultante des forces et accélération, chute libre, force de frottement fluide et résistance aérodynamique, frottement solide-solide, théorème de l'énergie cinétique pour déterminer une force de frottement, mesures et capteurs. Exercices corrigés. Physique-chimie et mathématiques terminale STI2D."
ordre: 4
publie: 2026-11-28T18:04:00
video:
  youtube: ""
piege: "**La résultante des forces donne l'accélération, pas la vitesse.** Un objet peut aller très vite avec une résultante nulle (vitesse constante) ou être immobile un instant avec une résultante non nulle (au sommet d'un lancer). On écrit toujours ΣF = m × a, jamais ΣF = m × v."
pdf:
  cours: /pdf/physique-chimie-maths-sti2d/terminale/principe-fondamental-de-la-dynamique-et-frottements-cours.pdf
  fiche: /pdf/physique-chimie-maths-sti2d/terminale/principe-fondamental-de-la-dynamique-et-frottements-fiche.pdf
  exercices: /pdf/physique-chimie-maths-sti2d/terminale/principe-fondamental-de-la-dynamique-et-frottements-exercices.pdf
suivant: rotation-moment-et-point-de-fonctionnement-d-un-moteur
---

## Ce que tu vas comprendre

En première, on a vu qu'un objet garde une vitesse constante quand les forces se compensent. En terminale, on va plus loin : quand elles **ne se compensent pas**, le **principe fondamental de la dynamique** dit exactement de combien la vitesse change. Ce chapitre l'applique aux mouvements rectilignes, à la **chute libre**, et à la modélisation des **frottements** de l'air et des surfaces.

## L'idée : pousser un caddie plein ou vide

Pousse un caddie vide : il démarre au quart de tour. Plein, avec la même poussée, il démarre lentement. L'accélération est proportionnelle à la force et inversement proportionnelle à la masse. C'est tout le principe fondamental de la dynamique.

## Les mots du sujet

<div class="encadre">

- **Résultante** des forces $\sum \vec{F}$ : somme vectorielle de toutes les forces extérieures appliquées au système.
- **Principe fondamental de la dynamique** (PFD, deuxième loi de Newton) : $\sum \vec{F} = m \vec{a}$.
- **Chute libre** : mouvement d'un objet soumis à son seul poids.
- **Frottement fluide** : force exercée par un fluide (air, eau) sur un solide en mouvement, opposée à la vitesse.
- **Frottement solide** : force exercée par une surface sur un objet qui glisse dessus.

</div>

## 1. Le principe fondamental de la dynamique

Dans un référentiel terrestre, pour un système de masse $m$ constante :

$$
\sum \vec{F}_{\text{ext}} = m \times \vec{a}
$$

Pour un mouvement **rectiligne** selon un axe $(Ox)$, on projette : $\sum F_x = m \times a_x$.

- Connaissant les forces, on calcule l'**accélération**, puis la vitesse et la position (par primitives).
- Connaissant l'accélération (mesurée par un capteur ou un pointage vidéo), on calcule la **résultante** des forces.

## 2. La chute libre

Si le poids est la seule force : $m\vec{a} = m\vec{g}$, donc $\vec{a} = \vec{g}$, **indépendamment de la masse**. Selon un axe vertical orienté vers le bas, partant du repos :

$$
a = g \qquad v(t) = g\,t \qquad z(t) = \frac{1}{2} g\,t^2
$$

On valide ce modèle en comparant des mesures de position aux valeurs calculées : pour une bille dense lâchée de quelques mètres, l'accord est excellent ; pour une feuille de papier, le modèle échoue, car les frottements de l'air ne sont plus négligeables.

## 3. Les frottements fluides

La résistance de l'air sur un véhicule augmente avec la vitesse. On la modélise souvent par :

$$
F = \frac{1}{2} \rho \, S \, C_x \, v^2
$$

avec $\rho$ masse volumique de l'air (environ 1,2 kg/m³), $S$ surface frontale, $C_x$ coefficient de traînée (0,25 à 0,35 pour une voiture). On détermine le modèle par des mesures : à vitesse constante, la force motrice compense exactement le frottement, donc mesurer la force motrice à différentes vitesses donne $F(v)$.

**Vitesse limite** : un parachutiste accélère jusqu'à ce que le frottement égale son poids ; la résultante est alors nulle et la vitesse reste constante.

## 4. Les frottements solides

Une caisse qui glisse sur le sol subit une force de frottement que l'on suppose **constante**. Pour la déterminer, on utilise le **théorème de l'énergie cinétique** : la variation d'énergie cinétique est égale à la somme des travaux des forces.

Si une caisse lancée à la vitesse $v_0$ s'arrête après une distance $d$ sur un sol horizontal, seul le frottement travaille (le poids et la réaction normale sont perpendiculaires au déplacement) :

$$
0 - \frac{1}{2} m v_0^2 = -f \times d \quad \Longrightarrow \quad f = \frac{m v_0^2}{2d}
$$

## Exemple guidé

Un tramway de 40 t accélère de 0 à 50 km/h en 20 s, en ligne droite horizontale. Les frottements valent 4 kN.

1. **Accélération** : $v = 13{,}9$ m/s ; $a = \dfrac{13{,}9}{20} \approx 0{,}69$ m/s².
2. **PFD** : $F_{\text{moteur}} - f = m a$, donc $F_{\text{moteur}} = 40\,000 \times 0{,}69 + 4\,000 \approx 31\,600$ N.
3. **Interprétation** : environ 32 kN de force motrice, dont 4 kN servent seulement à compenser les frottements.

## Deuxième exemple guidé, commenté

**a) Chute libre.** Une pierre est lâchée sans vitesse du haut d'une falaise de 45 m. On néglige les frottements de l'air.

Le PFD donne $a = g$, donc $v = gt$ et $z = \dfrac{1}{2}gt^2$ (axe vers le bas). La pierre touche l'eau quand $\dfrac{1}{2} \times 9{,}81 \times t^2 = 45$, soit $t = \sqrt{\dfrac{90}{9{,}81}} \approx 3{,}0$ s, à la vitesse $v \approx 9{,}81 \times 3{,}0 \approx 30$ m/s.

*Commentaire* : la masse ne figure nulle part. Sans frottements, une pierre et un caillou tombent ensemble. Avec l'air, une feuille tombe beaucoup plus lentement : la différence vient des frottements, pas de la masse.

**b) Pousser une caisse.** On pousse une caisse de 50 kg avec une force horizontale de 200 N ; le frottement du sol vaut 150 N.

Selon l'axe du mouvement : $F - f = ma$, donc $a = \dfrac{200 - 150}{50} = 1{,}0$ m/s². *Commentaire* : seule la **différence** entre la poussée et le frottement accélère la caisse. Si l'on poussait avec 150 N exactement, la caisse avancerait à vitesse constante (si elle était déjà lancée), ce qui est cohérent avec le principe d'inertie.

## Les pièges

- Écrire $\sum F = m v$.
- Oublier une force dans le bilan, souvent les frottements.
- Croire qu'un objet lourd tombe plus vite en chute libre.
