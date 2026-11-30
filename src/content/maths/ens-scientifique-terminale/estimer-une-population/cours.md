---
titre: Estimer une population, capture-recapture et intervalle de confiance
court: Estimer une population
description: Échantillon et population, méthode de capture-marquage-recapture, fréquence observée et proportion inconnue, intervalle de confiance au niveau 95 %, précision et taille de l'échantillon, expliqués avec les poissons marqués d'un étang, avec des exercices corrigés pas à pas. Enseignement scientifique de Terminale, partie maths.
ordre: 5
publie: 2026-11-23T09:11:00
video:
  youtube: ""
piege: >-
  **Pour deux fois plus de précision, il faut quatre fois plus d'individus.** L'intervalle de confiance a une demi-largeur $\frac{1}{\sqrt{n}}$ : pour la diviser par 2, il faut multiplier $n$ par 4. Et un intervalle de confiance à 95 % peut, dans 5 % des cas, ne pas contenir la vraie valeur.
pdf:
  cours: /pdf/maths/ens-scientifique-terminale/estimer-une-population-cours.pdf
  fiche: /pdf/maths/ens-scientifique-terminale/estimer-une-population-fiche.pdf
  exercices: /pdf/maths/ens-scientifique-terminale/estimer-une-population-exercices.pdf
suivant: intelligence-artificielle
---

## Le problème

Des biologistes veulent connaître le nombre de truites d'un lac, sans pouvoir toutes les compter. Ils en pêchent 200, les marquent et les relâchent. Une semaine plus tard, ils en pêchent 400, dont 100 sont marquées. Combien de truites vivent dans le lac ?

## L'idée : les poissons marqués de l'étang

Les poissons marqués se mélangent aux autres. Si tu repêches au hasard, la proportion de poissons marqués dans ton filet devrait être à peu près la même que dans tout l'étang.

Le filet est un **échantillon**, l'étang est la **population**. <mark>On estime une proportion inconnue de la population à partir de la fréquence observée dans un échantillon</mark>, en acceptant une marge d'erreur.

## Capture-marquage-recapture

<div class="encadre">

On marque $\corange{M}$ individus. Lors de la recapture de $\corange{n}$ individus, $\corange{m}$ sont marqués. Si les marqués se sont bien mélangés :

$$
\frac{m}{n} \approx \frac{M}{N} \qquad \text{donc} \qquad \cbleu{N} \approx \frac{M \times n}{m}
$$

</div>

## Intervalle de confiance

<div class="encadre">

Dans un échantillon de taille $n$ (assez grand), on observe une fréquence $f$. La proportion inconnue $p$ dans la population appartient, avec un **niveau de confiance de 95 %**, à l'intervalle

$$
\left[\, f - \frac{1}{\sqrt{n}} \,;\, f + \frac{1}{\sqrt{n}} \,\right]
$$

Sa largeur vaut $\frac{2}{\sqrt{n}}$ : plus l'échantillon est grand, plus l'estimation est **précise**. Cela signifie que, sur un grand nombre d'échantillons, environ 95 % des intervalles ainsi construits contiennent $p$.

</div>


## Choisir la taille de l'échantillon

La demi-largeur de l'intervalle est $\frac{1}{\sqrt{n}}$. Pour une précision de $\pm 1$ point ($0{,}01$), il faut $\frac{1}{\sqrt{n}} \le 0{,}01$, soit $\sqrt{n} \ge 100$ et $n \ge 10\,000$. **Diviser la marge par 2 demande 4 fois plus d'individus.**

L'échantillon doit aussi être **tiré au hasard** : un grand échantillon mal choisi (seulement des volontaires, seulement une région) reste biaisé.


## Simuler pour comprendre l'intervalle

Que veut dire « au niveau de confiance de 95 % » ? On peut le voir par **simulation**, avec un tableur ou un petit programme.

<div class="etape o">

1. On fixe une proportion connue, par exemple $p = 0{,}3$.
2. On simule un échantillon de taille $n = 100$ : on tire 100 nombres au hasard entre 0 et 1, et on compte ceux qui sont inférieurs à $0{,}3$. On obtient une fréquence $f$.
3. On calcule l'intervalle $\left[f - \frac{1}{10}\,;\,f + \frac{1}{10}\right]$ et on regarde s'il contient $0{,}3$.
4. On recommence 1 000 fois.

</div>

On constate qu'environ 95 % des intervalles, et souvent un peu plus, contiennent la vraie proportion $0{,}3$. Les autres la manquent, sans qu'on puisse savoir à l'avance lesquels.

C'est le sens exact du niveau de confiance : ce n'est pas « $p$ a 95 % de chances d'être dans cet intervalle-là », c'est « la méthode réussit dans environ 95 % des cas ».

## Exemple guidé

Dans un sondage sur 1 000 personnes tirées au hasard, 52 % disent vouloir voter pour A. Peut-on annoncer qu'A sera majoritaire ?

1. **Données** : $n = 1\,000$ et $f = 0{,}52$.
2. **Marge** : $\frac{1}{\sqrt{1\,000}} \approx 0{,}032$.
3. **Intervalle de confiance à 95 %** : $[0{,}52 - 0{,}032\,;0{,}52 + 0{,}032] = [0{,}488\,;0{,}552]$.
4. **Lecture** : l'intervalle contient des valeurs inférieures à $0{,}5$.
5. **Conclusion** : <mark>on ne peut pas annoncer qu'A sera majoritaire, le résultat est dans la marge d'erreur</mark>.

## Retour au problème

Estimation ponctuelle : $N \approx \frac{200 \times 400}{100} = 800$ truites.

Avec la marge d'erreur : $f = \frac{100}{400} = 0{,}25$ et $\frac{1}{\sqrt{400}} = 0{,}05$. La proportion de truites marquées est dans $[0{,}20 \,;\, 0{,}30]$ au niveau 95 %. Comme $N = \frac{200}{p}$ :

$$
\frac{200}{0{,}30} \approx 667 \leq N \leq \frac{200}{0{,}20} = 1\,000
$$

<mark>Le lac contient environ 800 truites, entre 667 et 1 000 au niveau de confiance 95 %</mark>.

Pour t'entraîner : [les exercices corrigés](/maths/ens-scientifique-terminale/estimer-une-population/exercices/). La suite : [intelligence artificielle](/maths/ens-scientifique-terminale/intelligence-artificielle/cours/). Pour revoir l'échantillonnage : [probabilités et échantillonnage](/maths/seconde/probabilites/cours/).

## Les pièges

- **Inverser la formule de capture-recapture** : $N \approx \frac{M \times n}{m}$, avec $m$ (marqués recapturés) au dénominateur.
- **Croire qu'un échantillon deux fois plus grand donne une marge deux fois plus petite** : il en faut 4 fois plus.
- **Oublier le hasard** : la formule ne vaut que pour un échantillon tiré au hasard.
- **Dire que $p$ est sûrement dans l'intervalle** : environ 5 % des intervalles construits ainsi ne le contiennent pas.
- **Donner une fréquence de l'échantillon comme valeur exacte de la population.**
