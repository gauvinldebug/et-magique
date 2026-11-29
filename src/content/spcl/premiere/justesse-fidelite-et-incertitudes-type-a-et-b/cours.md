---
titre: "Deux méthodes donnent deux résultats : laquelle croire ?"
court: "Justesse, fidélité et incertitudes"
description: "Sciences physiques et chimiques en laboratoire, première STL : sources d'erreurs, variabilité de la mesure, histogramme, moyenne et écart-type, justesse et fidélité, répétabilité, évaluation de type A de l'incertitude-type sur une série, incertitude-type sur une mesure unique, évaluation de type B à partir d'une notice constructeur, écriture du résultat avec les chiffres significatifs, comparaison à une valeur de référence par le nombre d'incertitudes-types. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 1
publie: 2026-11-28T19:01:00
video:
  youtube: ""
piege: "**Une méthode fidèle n'est pas forcément juste.** Dix mesures très resserrées autour de 9,62 m/s² sont fidèles, mais si la valeur de référence est 9,81 m/s², elles sont toutes décalées de la même façon : il y a une erreur systématique. La dispersion ne la révèle pas, seule la comparaison avec une référence la fait apparaître."
pdf:
  cours: /pdf/spcl/premiere/justesse-fidelite-et-incertitudes-type-a-et-b-cours.pdf
  fiche: /pdf/spcl/premiere/justesse-fidelite-et-incertitudes-type-a-et-b-fiche.pdf
  exercices: /pdf/spcl/premiere/justesse-fidelite-et-incertitudes-type-a-et-b-exercices.pdf
suivant: securite-au-laboratoire-et-chimie-verte
---

## Ce que tu vas comprendre

Au laboratoire, on mesure sans cesse : un volume, une masse, une température, une distance focale. Une mesure seule ne suffit pas, il faut savoir **de combien elle peut se tromper**. Ce chapitre t'apprend à repérer les **sources d'erreurs**, à distinguer **justesse** et **fidélité**, à calculer une **incertitude-type** de deux façons (type A et type B), à écrire correctement un résultat et à juger s'il est compatible avec une valeur de référence.

## L'idée : les fléchettes

Quatre joueurs lancent dix fléchettes chacun. Le premier groupe tous ses tirs au centre : il est **juste et fidèle**. Le deuxième regroupe ses tirs mais en haut à gauche : il est **fidèle mais pas juste**. Le troisième éparpille ses tirs tout autour du centre : il est **juste en moyenne mais peu fidèle**. Le dernier éparpille ses tirs loin du centre : ni l'un ni l'autre. Une méthode de mesure se juge de la même façon.

## Les mots du sujet

<div class="encadre">

- **Mesurande** : la grandeur que l'on veut mesurer (la masse d'un échantillon, une concentration…).
- **Fidélité** : capacité d'une méthode à donner des valeurs **proches les unes des autres** quand on répète la mesure. Elle se lit sur la dispersion.
- **Justesse** : capacité d'une méthode à donner une moyenne **proche de la valeur de référence**.
- **Répétabilité** : mesures répétées par le même opérateur, avec le même matériel, dans les mêmes conditions et sur une courte durée.
- **Incertitude-type** $u(x)$ : estimation de la dispersion des valeurs que l'on peut raisonnablement attribuer au mesurande. Elle a la même unité que $x$.

</div>

## 1. Les sources d'erreurs

Une mesure est toujours entachée d'erreurs. On les classe en deux familles.

- Les **erreurs aléatoires** changent d'une mesure à l'autre : lecture d'un ménisque, réaction humaine au chronomètre, fluctuation de température. Elles **dispersent** les résultats et se réduisent en répétant la mesure.
- Les **erreurs systématiques** décalent toutes les mesures dans le même sens : balance mal tarée, pipette mal étalonnée, parallaxe toujours du même côté. Elles **faussent la moyenne** et ne se voient pas en répétant.

Identifier les sources d'erreurs, c'est lister ce qui peut perturber la mesure : l'instrument (résolution, étalonnage), l'opérateur (lecture, geste), la méthode (modèle trop simple), l'environnement (température, vibrations).

## 2. Une série de mesures : histogramme, moyenne, écart-type

Quand on répète $n$ fois une mesure indépendante, on obtient des valeurs $x_1, x_2, \dots, x_n$. On les représente par un **histogramme** : en abscisse des classes de valeurs, en ordonnée le nombre de mesures dans chaque classe. Un histogramme étroit traduit une méthode fidèle.

La **moyenne** est la meilleure estimation du mesurande :

$$
\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}
$$

L'**écart-type expérimental** $s$ mesure la dispersion de chaque valeur autour de la moyenne :

$$
s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n-1}}
$$

On le calcule avec la calculatrice (mode statistiques, $\sigma_{n-1}$ ou $s_x$) ou avec la fonction `ECARTYPE` d'un tableur.

## 3. L'évaluation de type A

On parle d'évaluation de **type A** quand l'incertitude-type est obtenue **par une analyse statistique** de mesures répétées.

- Pour **une mesure unique** prise dans la série, l'incertitude-type vaut $u(x) = s$.
- Pour la **moyenne** de $n$ mesures, elle est plus petite :

$$
u(\bar{x}) = \frac{s}{\sqrt{n}}
$$

Multiplier le nombre de mesures par 4 divise l'incertitude-type sur la moyenne par 2. Cela réduit l'effet des erreurs aléatoires, pas celui des erreurs systématiques.

## 4. L'évaluation de type B

On parle de **type B** quand on ne répète pas la mesure et qu'on évalue l'incertitude à partir **d'informations connues** : notice du constructeur, classe d'une verrerie, résolution d'un affichage.

- **Verrerie jaugée** : la notice donne une tolérance $\pm t$. On prend $u = \dfrac{t}{\sqrt{3}}$. Pour une fiole de 100,0 mL à $\pm 0{,}10$ mL : $u = 0{,}10/\sqrt{3} \approx 0{,}058$ mL.
- **Graduation** lue par l'opérateur : avec une graduation de valeur $g$, on prend souvent $u = \dfrac{g}{2\sqrt{3}}$ si l'on estime lire à la demi-graduation près.
- **Appareil numérique** : la notice donne une précision du type $\pm(p\,\% \text{ de la lecture} + k \text{ digits})$. On calcule cette demi-étendue, puis on divise par $\sqrt{3}$.

Ces relations sont toujours **fournies** dans un énoncé : il faut savoir les appliquer, pas les retenir toutes.

## 5. Écrire le résultat

On écrit $x = \bar{x}$ avec son unité et l'incertitude-type associée, par exemple :

$$
V = 10{,}02 \text{ mL} \quad ; \quad u(V) = 0{,}03 \text{ mL}
$$

On arrondit l'incertitude-type à **un ou deux chiffres significatifs**, puis on écrit la valeur avec **le même dernier rang décimal**. Écrire $V = 10{,}0247$ mL avec $u = 0{,}03$ mL n'a pas de sens : les derniers chiffres sont inconnus.

## 6. Comparer à une valeur de référence

Quand une valeur de référence $x_{\text{réf}}$ existe (donnée tabulée, étiquette), on calcule l'écart en **nombre d'incertitudes-types** :

$$
z = \frac{|\bar{x} - x_{\text{réf}}|}{u(\bar{x})}
$$

- Si $z \le 2$, le résultat est jugé **compatible** avec la référence.
- Si $z$ est nettement plus grand que 2, il y a probablement une **erreur systématique** ou une source d'erreur oubliée : on revoit le protocole.

## 7. Comparer deux méthodes

Pour choisir entre deux méthodes de mesure d'une même grandeur, on compare :

- leur **fidélité**, par les écarts-types : la plus fidèle a le plus petit $s$ ;
- leur **justesse**, par l'écart entre leur moyenne et la référence, exprimé en incertitudes-types.

Une méthode un peu moins fidèle mais juste est souvent préférable à une méthode très fidèle mais biaisée.

## Exemple guidé

Deux groupes mesurent l'intensité de la pesanteur avec un pendule. Référence : $g = 9{,}81$ m/s².

- Groupe 1, 10 mesures : $\bar{g}_1 = 9{,}78$ m/s², $s_1 = 0{,}12$ m/s².
- Groupe 2, 10 mesures : $\bar{g}_2 = 9{,}62$ m/s², $s_2 = 0{,}03$ m/s².

1. **Incertitudes sur les moyennes** : $u_1 = 0{,}12/\sqrt{10} \approx 0{,}038$ m/s² ; $u_2 = 0{,}03/\sqrt{10} \approx 0{,}0095$ m/s².
2. **Fidélité** : le groupe 2 est plus fidèle ($s_2 < s_1$).
3. **Justesse** : $z_1 = 0{,}03/0{,}038 \approx 0{,}8$, compatible ; $z_2 = 0{,}19/0{,}0095 \approx 20$, incompatible.
4. **Conclusion** : le groupe 2 a une erreur systématique (longueur du fil mal mesurée, par exemple). La méthode du groupe 1 est juste, moins fidèle.

## Les pièges

- Confondre $s$ (incertitude sur une mesure) et $s/\sqrt{n}$ (incertitude sur la moyenne).
- Croire que répéter les mesures corrige une erreur systématique.
- Garder trop de chiffres significatifs.
- Conclure « faux » dès que le résultat diffère de la référence, sans le rapporter à l'incertitude-type.
