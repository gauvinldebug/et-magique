---
titre: "Pourquoi certaines réactions sont-elles rapides et d'autres lentes ?"
court: "Cinétique chimique"
description: "Physique-chimie et mathématiques, première STL : transformations rapides et lentes, suivi temporel d'une concentration, vitesse de disparition d'un réactif et d'apparition d'un produit, lien avec le nombre dérivé et la tangente à la courbe, temps de demi-réaction, facteurs cinétiques (température, concentration des réactifs), catalyseur, catalyse homogène, hétérogène et enzymatique. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Un catalyseur accélère une réaction mais ne change pas son état final.** Il ne fabrique pas plus de produit et n'apparaît pas dans le bilan : il est consommé puis régénéré. Il permet seulement d'atteindre plus vite le même résultat."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/cinetique-d-une-reaction-chimique-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/cinetique-d-une-reaction-chimique-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/cinetique-d-une-reaction-chimique-exercices.pdf
suivant: mouvement-position-vitesse-et-acceleration
---

## Ce que tu vas comprendre

Une allumette s'enflamme en un instant, le fer rouille en des mois, le lait caille en quelques heures. La **cinétique** étudie la durée des transformations chimiques. Ce chapitre définit la **vitesse** d'apparition d'un produit ou de disparition d'un réactif, montre comment la lire sur une courbe, introduit le **temps de demi-réaction**, puis présente les **facteurs** qui accélèrent une réaction, dont les **catalyseurs** et les **enzymes**.

## L'idée : la file d'attente au cinéma

Au début, la file est longue et les gens entrent vite : beaucoup de « réactifs », vitesse élevée. Plus la file se vide, plus le rythme ralentit, jusqu'à ce qu'il ne reste presque personne. Ajouter une caisse supplémentaire (un catalyseur) accélère l'entrée sans changer le nombre total de spectateurs.

## Les mots du sujet

<div class="encadre">

- **Transformation rapide** : semble instantanée à l'œil (précipitation, réaction acide-base). **Lente** : dure de quelques secondes à plusieurs jours, et peut être suivie dans le temps.
- **Vitesse de disparition** d'un réactif R : $v_d = -\dfrac{d[\text{R}]}{dt}$ ; **vitesse d'apparition** d'un produit P : $v_a = \dfrac{d[\text{P}]}{dt}$, en mol·L⁻¹·s⁻¹.
- **Temps de demi-réaction** $t_{1/2}$ : durée au bout de laquelle la moitié du réactif limitant a été consommée.
- **Facteur cinétique** : paramètre qui modifie la vitesse.
- **Catalyseur** : espèce qui accélère une réaction sans être consommée globalement.

</div>

## 1. Suivre une réaction dans le temps

On mesure la concentration d'un réactif ou d'un produit à différents instants : par **spectrophotométrie** (pour une espèce colorée), par **conductimétrie**, par mesure de pression d'un gaz dégagé, ou par prélèvements et dosages. On trace ensuite la courbe de concentration en fonction du temps.

## 2. La vitesse, une dérivée

La vitesse d'apparition de P à l'instant $t$ est le **nombre dérivé** de $[\text{P}](t)$ en $t$ : c'est le **coefficient directeur de la tangente** à la courbe en ce point.

Méthode graphique :

1. tracer la tangente à la courbe à l'instant choisi ;
2. choisir deux points de la tangente, éloignés ;
3. calculer $\dfrac{\Delta [\text{P}]}{\Delta t}$.

Avec un tableur, on approche le nombre dérivé par le taux de variation entre deux mesures voisines : $\dfrac{[\text{P}]_{i+1} - [\text{P}]_{i-1}}{t_{i+1} - t_{i-1}}$.

En général, la vitesse est **maximale au début** puis **diminue**, car les réactifs s'épuisent. Elle s'annule quand la réaction est terminée.

## 3. Le temps de demi-réaction

On lit $t_{1/2}$ sur la courbe : c'est l'instant où la concentration du réactif limitant vaut la moitié de sa valeur initiale (ou celle du produit la moitié de sa valeur finale). Il donne un **ordre de grandeur** de la durée : on considère souvent la réaction terminée au bout de quelques $t_{1/2}$.

## 4. Les facteurs cinétiques

- **Température** : plus elle est élevée, plus la réaction est rapide (les entités se rencontrent plus souvent et plus violemment). C'est pourquoi on conserve les aliments au froid et qu'on cuit à haute température. On **trempe** une réaction (refroidissement brutal) pour la stopper avant un dosage.
- **Concentration des réactifs** : plus elle est élevée, plus la réaction est rapide.
- **Surface de contact** pour un solide : une poudre réagit plus vite qu'un bloc.

## 5. La catalyse

- **Homogène** : catalyseur et réactifs dans la même phase (ions fer dissous qui accélèrent la décomposition de l'eau oxygénée).
- **Hétérogène** : catalyseur dans une autre phase, souvent un solide (platine du pot catalytique, au contact des gaz).
- **Enzymatique** : le catalyseur est une **enzyme**, protéine du vivant, très efficace et très **spécifique** (elle ne catalyse qu'une réaction). La catalase de nos cellules décompose l'eau oxygénée ; l'amylase de la salive découpe l'amidon. Une enzyme a une température et un pH optimaux.

## Exemple guidé

On suit la décomposition de l'eau oxygénée : $[\text{H}_2\text{O}_2]$ vaut 0,80 mol/L à $t = 0$, 0,57 à 5 min, 0,40 à 10 min, 0,28 à 15 min, 0,20 à 20 min.

1. **Temps de demi-réaction** : la moitié de 0,80 est 0,40, atteinte à $t_{1/2} = 10$ min.
2. **Vitesse moyenne vers 10 min** : $-\dfrac{0{,}28 - 0{,}57}{15 - 5} = 0{,}029$ mol·L⁻¹·min⁻¹.
3. **Vitesse moyenne vers 0 min** (entre 0 et 5 min) : $\dfrac{0{,}80 - 0{,}57}{5} = 0{,}046$ mol·L⁻¹·min⁻¹ : la vitesse diminue au cours du temps.
4. **Durée** : au bout de quelques $t_{1/2}$ (30 à 40 min), il reste très peu d'eau oxygénée.

## Deuxième exemple guidé, commenté

On reprend la décomposition de l'eau oxygénée de l'exemple précédent ($t_{1/2} = 10$ min à 20 °C), et on modifie une seule condition à la fois.

1. **On ajoute quelques gouttes d'ions fer(III)**, un catalyseur : on mesure $t_{1/2} \approx 2$ min. La réaction est environ cinq fois plus rapide, et les ions fer(III) se retrouvent intacts à la fin.
2. **On chauffe à 40 °C sans catalyseur** : le temps de demi-réaction diminue lui aussi nettement.
3. **On part d'une solution deux fois plus diluée** : la vitesse initiale est plus faible, car les molécules se rencontrent moins souvent.

*Commentaire* : la méthode expérimentale consiste à ne changer **qu'un facteur à la fois**. Si l'on chauffait et ajoutait le catalyseur en même temps, on ne saurait pas lequel a agi. Le temps de demi-réaction est une mesure commode pour comparer les essais, parce qu'il se lit directement sur la courbe.

*Dans la vie courante* : l'eau oxygénée mousse sur une plaie parce qu'une enzyme du sang, la catalase, catalyse cette même décomposition. Au réfrigérateur, au contraire, les réactions de dégradation des aliments ralentissent.

## Les pièges

- Oublier le signe moins pour la vitesse de disparition.
- Tracer une sécante au lieu de la tangente.
- Croire que le temps de demi-réaction est la moitié de la durée totale.
- Écrire le catalyseur comme un réactif consommé.
