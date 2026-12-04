---
titre: L'évolution des génomes au sein des populations
court: Évolution des populations
description: Fréquences alléliques, modèle de Hardy-Weinberg, dérive génétique, sélection naturelle, migrations et spéciation, expliqués avec un sac de billes qu'on retire à chaque génération. Exercices corrigés. Terminale spécialité SVT.
ordre: 3
publie: 2026-11-28T11:03:00
video:
  youtube: ""
piege: "**Le modèle de Hardy-Weinberg ne décrit pas ce qui se passe dans la nature : il décrit ce qui se passerait si rien ne se passait.** Un écart à ses prévisions est justement le signe qu'une force évolutive agit (sélection, dérive, migration, mutation, choix du partenaire)."
pdf:
  cours: /pdf/svt/terminale/evolution-des-populations-cours.pdf
  fiche: /pdf/svt/terminale/evolution-des-populations-fiche.pdf
  exercices: /pdf/svt/terminale/evolution-des-populations-exercices.pdf
suivant: autres-mecanismes-de-diversite
---

## Le problème

Dans une population, les allèles d'un gène n'ont pas tous la même fréquence, et ces fréquences changent au fil des générations. Pourquoi ? Et que se passerait-il si rien ne les faisait changer ?

## L'idée : le sac de billes

Une population, c'est un grand sac de billes de couleurs : chaque bille est un allèle. À chaque génération, on **tire des billes au hasard** pour remplir le sac suivant.

- Si le sac est **immense** et qu'on tire vraiment au hasard, les proportions de couleurs restent les mêmes : c'est l'**équilibre de Hardy-Weinberg**.
- Si le sac est **petit**, le hasard du tirage fait varier les proportions, et une couleur peut même disparaître : c'est la **dérive génétique**.
- Si une main **choisit** de préférence certaines couleurs, les proportions changent dans une direction : c'est la **sélection naturelle**.

## Fréquences et modèle de Hardy-Weinberg

Pour un gène à deux allèles $A$ et $a$, de fréquences $p$ et $q$ avec $p + q = 1$ :

<div class="encadre">

Dans une population **théorique** (très grande, panmictique, sans sélection, mutation ni migration), les fréquences alléliques restent **constantes** de génération en génération, et les génotypes ont pour fréquences

$$
f(AA) = p^2 \qquad f(Aa) = 2pq \qquad f(aa) = q^2
$$

</div>

On calcule $p$ à partir des génotypes observés : $p = f(AA) + \dfrac{f(Aa)}{2}$. Si les fréquences observées s'éloignent nettement de $p^2$, $2pq$, $q^2$, la population n'est pas à l'équilibre : une force évolutive agit.

## La dérive génétique

<div class="encadre">

La **dérive génétique** est la variation **aléatoire** des fréquences alléliques d'une génération à l'autre, due au hasard de la transmission des allèles.

</div>

<mark>Elle est d'autant plus forte que la population est petite.</mark> Elle peut conduire à la **fixation** d'un allèle (fréquence 1) ou à sa **disparition**, même s'il ne présente ni avantage ni désavantage. Un **effet fondateur** (quelques individus colonisent une île) ou un **goulot d'étranglement** (une catastrophe réduit la population) l'accentuent.

<div class="labo" data-labo="derive"></div>

## La sélection naturelle

Si un allèle augmente la **survie** ou la **reproduction** de ses porteurs dans un milieu donné, ses porteurs laissent plus de descendants : sa fréquence augmente. La sélection est **orientée** par le milieu, contrairement à la dérive.

Exemple : la phalène du bouleau. Pendant la révolution industrielle, les troncs noircis par la suie favorisaient les papillons sombres, moins visibles par les oiseaux : la forme sombre est devenue majoritaire, puis a reculé quand l'air s'est assaini.

## Les autres forces

- **Mutations** : elles créent de nouveaux allèles, mais modifient très lentement les fréquences.
- **Migrations** : l'arrivée d'individus d'une autre population apporte ses fréquences alléliques.
- **Choix du partenaire** (population non panmictique) : il modifie les fréquences des génotypes.

## La spéciation

Quand deux populations d'une même espèce sont **isolées** (barrière géographique, comportement, période de reproduction différente), elles accumulent des différences génétiques par dérive et sélection. Si elles ne peuvent plus produire de descendants fertiles ensemble, elles forment **deux espèces**.

Une espèce est donc une population d'individus qui peuvent se reproduire entre eux et dont les descendants sont fertiles. Cette définition a ses limites (bactéries, espèces fossiles, hybrides).

## Document : la phalène du bouleau

<figure class="document">
<a href="/documents/svt/terminale/evolution-des-populations-1.webp"><img src="/documents/svt/terminale/evolution-des-populations-1.webp" width="500" height="374" alt="Deux papillons posés sur un tronc de bouleau clair : l&#x27;un gris pâle tacheté, presque invisible, l&#x27;autre noir, bien visible" loading="lazy" decoding="async"></a>
<figcaption><strong>Les deux formes de la phalène du bouleau, Biston betularia, sur un tronc de bouleau.</strong> La forme claire (à droite) et la forme sombre (à gauche). <span class="credit">Photographie : Maarten Sanne. <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="license noopener">CC BY-SA 3.0</a>, <a href="https://commons.wikimedia.org/wiki/File:Lichte_en_zwarte_versie_berkenspanner.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : sur un tronc clair couvert de lichens, la forme pâle se confond avec l'écorce, alors que la forme sombre se voit de loin. Les deux formes appartiennent à la même espèce : elles diffèrent par un allèle d'un seul gène.

**Ce qu'il faut comprendre** : dans l'Angleterre industrielle du XIXe siècle, la suie noircit les troncs. Les papillons clairs deviennent visibles et sont davantage mangés par les oiseaux : la fréquence de l'allèle sombre augmente, jusqu'à dépasser 90 % près de Manchester. Quand l'air redevient propre, au XXe siècle, la tendance s'inverse. C'est un exemple de **sélection naturelle** observée en quelques dizaines d'années : le milieu ne crée pas l'allèle, il trie ceux qui existent déjà.

## Dans la vraie vie : la mucoviscidose et les porteurs sains

La mucoviscidose est une maladie génétique due à un allèle **récessif** : il faut en avoir deux copies pour être malade. En France, elle touche environ un nouveau-né sur 4 500. Combien de personnes portent l'allèle sans le savoir ? Le modèle de Hardy-Weinberg permet de l'estimer.

1. **La fréquence des malades** : les malades sont homozygotes récessifs, donc $q^2 = \dfrac{1}{4\,500}$.
2. **La fréquence de l'allèle** : $q = \sqrt{\dfrac{1}{4\,500}} \approx 0{,}015$, puis $p = 1 - q \approx 0{,}985$.
3. **Les porteurs sains** (hétérozygotes) : $2pq \approx 2 \times 0{,}985 \times 0{,}015 \approx 0{,}029$, soit environ **une personne sur 34**.

Le résultat surprend : la maladie est rare, mais l'allèle ne l'est pas. Environ 3 % de la population le porte, sans aucun symptôme. Un allèle récessif « se cache » chez les hétérozygotes, et la sélection naturelle a beaucoup de mal à l'éliminer. C'est pourquoi on propose un dépistage aux couples dont la famille compte un malade : deux porteurs sains ont, à chaque grossesse, un risque sur quatre d'avoir un enfant atteint.

## Exemple guidé

Dans une population de 1 000 individus, on compte 360 $AA$, 480 $Aa$ et 160 $aa$. La population est-elle à l'équilibre de Hardy-Weinberg ?

1. **Les fréquences des génotypes** : $f(AA) = 0{,}36$, $f(Aa) = 0{,}48$, $f(aa) = 0{,}16$.
2. **La fréquence de l'allèle $A$** : $p = f(AA) + \dfrac{f(Aa)}{2} = 0{,}36 + 0{,}24 = 0{,}60$. Donc $q = 0{,}40$.
3. **Les fréquences attendues** : $p^2 = 0{,}36$, $2pq = 0{,}48$, $q^2 = 0{,}16$.
4. **La comparaison** : les valeurs observées et attendues sont identiques. <mark>La population est à l'équilibre</mark> : rien ne semble modifier les fréquences.

Si l'on avait trouvé 0,50 de $AA$, 0,20 de $Aa$ et 0,30 de $aa$, avec la même valeur de $p$, l'écart aux attentes aurait signalé une force évolutive, par exemple une sélection contre les hétérozygotes ou des unions entre apparentés.

## Retour au problème

<mark>Sans force évolutive, les fréquences ne changeraient pas</mark> : c'est ce que dit le modèle de Hardy-Weinberg. Dans la réalité, la sélection naturelle, la dérive génétique, les mutations et les migrations les font varier de génération en génération.

## Les pièges

- $p + q = 1$ pour les allèles, $p^2 + 2pq + q^2 = 1$ pour les génotypes.
- La dérive est **aléatoire**, la sélection est **orientée** par le milieu.
- La dérive est forte dans les **petites** populations.
- Hardy-Weinberg est un modèle de référence, pas une description du réel.
