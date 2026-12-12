---
titre: "Comment prévoir l'évolution d'une concentration au cours du temps ?"
court: "Loi de vitesse et ordre de réaction"
description: "Physique-chimie et mathématiques, terminale STL : vitesse volumique de disparition, loi de vitesse, constante de vitesse k, réaction d'ordre 0 (v = k, concentration affine du temps) et d'ordre 1 (v = k[A], équation différentielle d[A]/dt = −k[A], décroissance exponentielle), temps de demi-réaction t½ = ln2/k pour l'ordre 1, détermination de l'ordre par linéarisation (tracé de [A] ou de ln[A] en fonction du temps), suivi cinétique. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 5
publie: 2026-11-28T18:05:00
video:
  youtube: ""
piege: "**Pour une réaction d'ordre 1, le temps de demi-réaction ne dépend pas de la concentration initiale.** Que l'on parte de 1 mol/L ou de 0,01 mol/L, il faut le même temps pour en consommer la moitié. Pour une réaction d'ordre 0, au contraire, t½ est proportionnel à la concentration initiale : c'est un moyen rapide de distinguer les deux."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/loi-de-vitesse-et-ordre-de-reaction-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/loi-de-vitesse-et-ordre-de-reaction-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/loi-de-vitesse-et-ordre-de-reaction-exercices.pdf
suivant: radioactivite-et-decroissance-radioactive
---

## Ce que tu vas comprendre

En première, tu as mesuré une vitesse de réaction sur une courbe. En terminale, on cherche une **loi** : une relation qui relie la vitesse aux concentrations, et qui permet de **prévoir** la concentration à tout instant. Ce chapitre présente les réactions d'**ordre 0** et d'**ordre 1**, leurs équations, leur temps de demi-réaction, et la façon de déterminer l'ordre à partir d'un **suivi cinétique**.

## L'idée : deux façons de vider une baignoire

Une baignoire qu'on vide avec un seau de 10 L par minute perd la même quantité chaque minute, qu'elle soit pleine ou presque vide : c'est l'**ordre 0**. Une baignoire qui se vide par la bonde perd beaucoup quand elle est pleine (pression forte) et de moins en moins ensuite : la vitesse est **proportionnelle** à la quantité restante, c'est l'**ordre 1**.

## Les mots du sujet

<div class="encadre">

- **Vitesse volumique de disparition** du réactif A : $v = -\dfrac{d[\text{A}]}{dt}$ (mol·L⁻¹·s⁻¹).
- **Loi de vitesse** : expression de $v$ en fonction des concentrations.
- **Ordre 0** : $v = k$. **Ordre 1** : $v = k\,[\text{A}]$.
- **Constante de vitesse** $k$ : dépend de la réaction et de la **température** ; son unité dépend de l'ordre (mol·L⁻¹·s⁻¹ pour l'ordre 0, s⁻¹ pour l'ordre 1).
- **Temps de demi-réaction** $t_{1/2}$ : durée pour que $[\text{A}]$ soit divisée par 2.

</div>

## 1. Ordre 0

$-\dfrac{d[\text{A}]}{dt} = k$, donc, en cherchant une primitive :

$$
[\text{A}](t) = [\text{A}]_0 - k\,t
$$

La concentration diminue **linéairement**. Le temps de demi-réaction vaut $t_{1/2} = \dfrac{[\text{A}]_0}{2k}$ : il dépend de la concentration initiale. Exemple : l'élimination de l'alcool par le foie, à vitesse à peu près constante tant que l'enzyme est saturée.

## 2. Ordre 1

$\dfrac{d[\text{A}]}{dt} = -k\,[\text{A}]$ est une équation différentielle de la forme $y' = a\,y$, dont la solution est une exponentielle :

$$
[\text{A}](t) = [\text{A}]_0\,e^{-k t}
$$

En résolvant $[\text{A}]_0\,e^{-k t_{1/2}} = \dfrac{[\text{A}]_0}{2}$ :

$$
t_{1/2} = \frac{\ln 2}{k}
$$

Il est **indépendant** de $[\text{A}]_0$. Au bout de $n$ demi-réactions, il reste $\dfrac{[\text{A}]_0}{2^n}$. Exemples : décomposition de l'eau oxygénée, élimination de nombreux médicaments, décroissance radioactive.

## 3. Déterminer l'ordre expérimentalement

On mesure $[\text{A}]$ à différents instants (spectrophotométrie, conductimétrie, dosages), puis on **linéarise** :

- si $[\text{A}]$ en fonction de $t$ donne une **droite**, la réaction est d'**ordre 0**, de pente $-k$ ;
- si $\ln[\text{A}]$ en fonction de $t$ donne une **droite**, la réaction est d'**ordre 1**, de pente $-k$, puisque $\ln[\text{A}] = \ln[\text{A}]_0 - k\,t$.

Avec un tableur, on trace les deux graphiques et on regarde lequel est le mieux aligné (coefficient de détermination proche de 1). On peut aussi comparer des temps de demi-réaction successifs : s'ils sont égaux, l'ordre est 1.

## 4. Influence de la température

La constante $k$ **augmente** avec la température : à 37 °C, une réaction biologique est plus rapide qu'à 20 °C. C'est pourquoi on conserve médicaments et échantillons au froid, et pourquoi on précise toujours la température d'un suivi cinétique.

## Exemple guidé

La concentration d'un colorant qui se décolore est suivie par spectrophotométrie : $[\text{A}]$ vaut $4{,}0 \times 10^{-5}$ mol/L à $t = 0$, $2{,}0 \times 10^{-5}$ à 3,0 min, $1{,}0 \times 10^{-5}$ à 6,0 min, $0{,}5 \times 10^{-5}$ à 9,0 min.

1. **Demi-réactions** : la concentration est divisée par 2 toutes les 3,0 min, quelle que soit sa valeur : **ordre 1**, $t_{1/2} = 3{,}0$ min.
2. **Constante** : $k = \dfrac{\ln 2}{3{,}0} \approx 0{,}23$ min⁻¹.
3. **Prévision** à 15 min : $[\text{A}] = 4{,}0 \times 10^{-5} \times e^{-0{,}23 \times 15} \approx 1{,}3 \times 10^{-6}$ mol/L (5 demi-réactions : $4{,}0 \times 10^{-5}/32 = 1{,}25 \times 10^{-6}$).
4. **Contrôle** : le tracé de $\ln[\text{A}]$ en fonction de $t$ est une droite de pente −0,23 min⁻¹.

## Deuxième exemple guidé, commenté

Une réaction d'ordre 0 consomme un réactif de concentration initiale $[\text{A}]_0 = 0{,}050$ mol/L avec $k = 0{,}0020$ mol·L⁻¹·min⁻¹.

1. **Loi** : $[\text{A}] = [\text{A}]_0 - kt = 0{,}050 - 0{,}0020\,t$, une fonction affine décroissante.
2. **Disparition totale** : $[\text{A}] = 0$ pour $t = \dfrac{0{,}050}{0{,}0020} = 25$ min.
3. **Première demi-réaction** : $[\text{A}] = 0{,}025$ pour $t = 12{,}5$ min.
4. **Deuxième** : passer de 0,025 à 0,0125 mol/L ne prend que 6,25 min.

*Commentaire* : c'est le critère qui distingue les deux ordres. À l'ordre 1, chaque demi-réaction dure le même temps, quelle que soit la concentration de départ. À l'ordre 0, la vitesse est constante en mol/L par minute : il faut deux fois moins de temps pour consommer la moitié d'une quantité deux fois plus petite. Sur des mesures réelles, on teste les deux : si $[\text{A}]$ en fonction de $t$ donne une droite, c'est l'ordre 0 ; si c'est $\ln[\text{A}]$, c'est l'ordre 1.

## Les pièges

- Confondre la pente de $[\text{A}](t)$ (ordre 0) et celle de $\ln[\text{A}](t)$ (ordre 1).
- Oublier que $k$ dépend de la température.
- Écrire $t_{1/2} = \dfrac{1}{2k}$ pour l'ordre 1.
- Mélanger minutes et secondes dans $k$.
