---
titre: "Isoler une bactérie et suivre sa croissance"
court: "Croissance bactérienne"
description: "Biochimie-biologie-biotechnologies, terminale STL : recherche d'un micro-organisme d'intérêt dans un produit polymicrobien, pré-enrichissement, enrichissement, milieu d'isolement sélectif, croissance en milieu non renouvelé, courbe de croissance, biomasse, atténuance, phases de croissance, temps de génération, vitesse spécifique de croissance en phase exponentielle, influence du pH et de la température, bioréacteur et étapes d'une bioproduction industrielle. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 22
publie: 2026-11-28T21:22:00
video:
  youtube: ""
piege: "**Le temps de génération se calcule uniquement en phase exponentielle.** C'est la seule phase où la population double à intervalle régulier. Si l'on prend des points dans la phase de latence ou de ralentissement, on trouve un temps de génération trop long. Il faut donc d'abord repérer la partie droite de la courbe ln(atténuance) = f(t), puis calculer sur cette partie seulement."
pdf:
  cours: /pdf/biotechnologies/terminale/rechercher-un-micro-organisme-et-modeliser-sa-croissance-cours.pdf
  fiche: /pdf/biotechnologies/terminale/rechercher-un-micro-organisme-et-modeliser-sa-croissance-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/rechercher-un-micro-organisme-et-modeliser-sa-croissance-exercices.pdf
suivant: antimicrobiens-antibiogramme-et-resistances
---

## Ce que tu vas comprendre

Un aliment, une eau ou un prélèvement contient souvent des dizaines d'espèces. Comment retrouver la seule qui t'intéresse, une Salmonella ou une bactérie dépolluante ? Une fois isolée, comment décrire et mesurer sa croissance ? Ce chapitre traite ces deux questions et montre comment l'industrie cultive des micro-organismes en grand volume dans un **bioréacteur**.

## L'idée : la population qui double

Une bactérie se divise en deux, puis chacune en deux, et ainsi de suite : 1, 2, 4, 8, 16… Une population qui double à intervalle régulier croît de façon **exponentielle**. Mais dans un bocal fermé, la nourriture finit par manquer et les déchets s'accumulent : la croissance s'arrête. C'est la croissance en **milieu non renouvelé**.

## Les mots du sujet

<div class="encadre">

- **Produit polymicrobien** : échantillon contenant plusieurs espèces de micro-organismes.
- **Enrichissement** : culture en milieu liquide qui favorise le micro-organisme recherché et freine les autres.
- **Biomasse** : masse de cellules produites.
- **Atténuance** : diminution de l'intensité lumineuse traversant une suspension, due surtout à la diffusion de la lumière par les cellules ; mesurée au spectrophotomètre (souvent à 600 nm).
- **Temps de génération** $G$ : durée nécessaire au doublement de la population.
- **Vitesse spécifique de croissance** $\mu$ : vitesse de croissance rapportée à la biomasse, en h⁻¹.
- **Bioréacteur** : cuve où l'on cultive des micro-organismes en contrôlant les conditions.

</div>

## 1. Rechercher un micro-organisme dans un produit polymicrobien

Le micro-organisme recherché a un **caractère d'intérêt** : pathogène (Salmonella dans un aliment), témoin de contamination (E. coli dans une eau), métabolisme dépolluant. Il est souvent peu nombreux et noyé parmi d'autres. La procédure suit plusieurs étapes, par exemple pour Salmonella :

1. **Pré-enrichissement** en milieu non sélectif (eau peptonée tamponnée) : il permet aux bactéries stressées par le traitement de l'aliment de se revivifier.
2. **Enrichissement** en milieu liquide **sélectif** (bouillon de Rappaport-Vassiliadis) : il contient des inhibiteurs qui freinent les autres bactéries, Salmonella devient majoritaire.
3. **Isolement** sur un **milieu sélectif et différentiel** (gélose XLD) : des colonies caractéristiques apparaissent.
4. **Confirmation** par des tests d'identification (biochimiques, sérologiques).

## 2. La courbe de croissance

On ensemence un milieu liquide et on suit la biomasse au cours du temps, en mesurant l'**atténuance** : dans un certain domaine, elle est **proportionnelle** à la concentration en cellules. Au-delà, la suspension trop dense doit être diluée avant la mesure.

On trace $\ln(\text{atténuance}) = f(t)$ et l'on obtient six phases :

| Phase | Ce qui se passe |
|---|---|
| Latence | adaptation au milieu, synthèse d'enzymes, pas de multiplication |
| Accélération | début des divisions |
| **Exponentielle** | divisions à vitesse maximale et constante : droite en coordonnées logarithmiques |
| Ralentissement | épuisement des nutriments, accumulation de déchets |
| Stationnaire | autant de cellules naissent que meurent : biomasse maximale |
| Déclin | les morts l'emportent |

### Points critiques du suivi

Ensemencer avec une **préculture** en phase exponentielle (latence courte), travailler en conditions stériles, faire le **blanc** du spectrophotomètre avec du milieu non ensemencé, prélever à intervalles réguliers, diluer si l'atténuance dépasse le domaine de linéarité.

## 3. Les paramètres de la phase exponentielle

Pendant la phase exponentielle, après $n$ générations :

$$
N = N_0 \times 2^n \qquad n = \frac{t}{G}
$$

En prenant le logarithme népérien :

$$
\ln N = \ln N_0 + \mu\, t \qquad \text{avec} \qquad \mu = \frac{\ln 2}{G}
$$

La **pente** de la droite $\ln N = f(t)$ (ou $\ln A = f(t)$, puisque l'atténuance est proportionnelle à $N$) est la vitesse spécifique $\mu$. On en déduit $G = \ln 2 / \mu$.

Méthode rapide : on lit sur la partie exponentielle le temps nécessaire pour que l'atténuance double. C'est $G$.

## 4. L'influence des conditions de culture

Chaque espèce a des conditions optimales. En comparant des croissances à différentes températures ou à différents pH, on constate que $\mu$ est maximale à l'optimum et diminue de part et d'autre. E. coli croît de façon optimale vers 37 °C et pH 7 ; une levure préfère 30 °C et pH 5 ; un psychrotrophe comme Listeria peut encore croître à 4 °C, ce qui la rend dangereuse dans les réfrigérateurs.

## 5. La culture en bioréacteur

Pour produire de la biomasse (levure), un produit de fermentation (éthanol, lactate) ou un métabolite (antibiotique), l'industrie procède par étapes :

1. **Préparation de l'inoculum** : préculture en volumes croissants, du tube au fermenteur de quelques litres.
2. **Préparation et stérilisation** du milieu et de la cuve.
3. **Inoculation** du bioréacteur.
4. **Culture contrôlée** : des capteurs mesurent et régulent la température, le pH, le dioxygène dissous, l'agitation, la mousse.
5. **Récolte**, puis **extraction et purification** du produit.

On passe en général par une échelle **pilote** (quelques centaines de litres) avant l'échelle industrielle (plusieurs mètres cubes).

## Exemple guidé

Une culture de levures a une atténuance de 0,10 à 2 h, 0,20 à 3,5 h, 0,40 à 5 h et 0,80 à 6,5 h.

1. **Phase exponentielle** : l'atténuance double toutes les 1,5 h, régulièrement : la culture est en phase exponentielle entre 2 et 6,5 h.
2. **Temps de génération** : $G$ = 1,5 h.
3. **Vitesse spécifique** : $\mu = \ln 2 / 1{,}5 = 0{,}693 / 1{,}5 \approx 0{,}46$ h⁻¹.

## Les pièges

- Calculer G sur des points hors de la phase exponentielle.
- Oublier de diluer une suspension trop dense pour la mesure d'atténuance.
- Confondre phase de latence (pas de division) et phase stationnaire (divisions compensées par les morts).
