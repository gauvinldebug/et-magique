---
titre: "Utiliser le numérique pour analyser le vivant"
court: "Outils numériques"
description: "Biochimie-biologie-biotechnologies, terminale STL : bases de données de séquences nucléiques et protéiques, visualisation de structures de protéines, recherche de sites de restriction, choix d'amorces de PCR, température de fusion Tm, PCR virtuelle, programmation simple en Python pour modéliser une PCR ou une croissance bactérienne, traitement de données expérimentales au tableur, fiabilité des sources, infox, plagiat et bibliographie, corrélation et causalité, données personnelles et données massives. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 43
publie: 2026-11-28T21:43:00
video:
  youtube: ""
piege: "**Une corrélation n'est pas une cause.** Les ventes de glaces et les noyades augmentent ensemble en été : ce n'est pas la glace qui noie, c'est la chaleur qui fait les deux. Avant de conclure qu'un facteur provoque un effet, il faut une expérience où seul ce facteur varie."
pdf:
  cours: /pdf/biotechnologies/terminale/bioinformatique-programmation-et-ethique-du-numerique-cours.pdf
  fiche: /pdf/biotechnologies/terminale/bioinformatique-programmation-et-ethique-du-numerique-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/bioinformatique-programmation-et-ethique-du-numerique-exercices.pdf
---

## Ce que tu vas comprendre

Les biotechnologies produisent une quantité énorme de données : séquences de génomes, structures de protéines, résultats de mesures. Ce chapitre t'apprend à interroger une **base de données** de séquences, à visualiser une protéine, à rechercher un site de restriction et à choisir des **amorces** de PCR, à écrire un petit **programme** qui modélise un phénomène, à traiter des données au tableur, et à utiliser le numérique de façon critique et respectueuse.

## L'idée : la bibliothèque du vivant

Les bases de données de séquences sont une immense bibliothèque où chaque gène et chaque protéine connus ont leur fiche. Savoir y chercher, c'est comme savoir utiliser le catalogue : on retrouve en quelques secondes ce qu'il faudrait des années pour redécouvrir. Mais une bibliothèque contient aussi des livres faux ou périmés : il faut savoir juger ses sources.

## Les mots du sujet

<div class="encadre">

- **Base de données** : ensemble organisé d'informations consultables, par exemple des séquences nucléotidiques ou protéiques avec leur origine.
- **Amorce** : court fragment d'ADN simple brin, complémentaire d'une extrémité de la séquence à amplifier, qui permet à l'ADN polymérase de démarrer.
- **Tm** (température de fusion) : température à laquelle la moitié des doubles brins formés par une amorce et sa cible sont séparés.
- **Algorithme** : suite d'instructions qui résout un problème ; un **programme** le traduit dans un langage informatique.
- **Corrélation** : deux grandeurs varient ensemble ; **causalité** : l'une provoque l'autre.
- **Données personnelles** : informations permettant d'identifier une personne.

</div>

## 1. Interroger une base de données

Les bases publiques internationales (comme celles du NCBI pour les séquences nucléiques ou UniProt pour les protéines) sont accessibles gratuitement. En suivant une procédure d'interrogation, on peut :

- retrouver la séquence d'un gène ou d'une protéine à partir de son nom et de l'espèce, et lire sa **taille** (en paires de bases ou en acides aminés) et son **origine** ;
- comparer une séquence inconnue aux séquences connues (outil de type BLAST) pour **identifier** l'organisme ou le gène dont elle provient : c'est ainsi qu'on identifie une bactérie par le séquençage de son ARN ribosomique 16S.

## 2. Visualiser une biomolécule

Les structures tridimensionnelles des protéines déterminées expérimentalement sont déposées dans une base dédiée (la Protein Data Bank). Un logiciel de visualisation permet de :

- repérer les **hélices alpha** et les **feuillets bêta** de la structure secondaire ;
- observer la structure tertiaire (repliement d'une chaîne) et quaternaire (association de plusieurs chaînes) ;
- visualiser un **anticorps** : quatre chaînes (deux lourdes, deux légères) en forme de Y, avec les sites de fixation de l'antigène au bout des bras.

On relie ainsi la **structure à la fonction** : la forme du site actif d'une enzyme ou du paratope d'un anticorps explique sa spécificité.

## 3. Rechercher un motif dans une séquence

### Sites de restriction

Une enzyme de restriction reconnaît un motif précis : EcoRI coupe au niveau de GAATTC. Un logiciel (ou une simple fonction de recherche) repère tous les sites dans un gène ou un plasmide, ce qui permet de prévoir le nombre et la taille des fragments.

### Choisir des amorces de PCR

Une paire d'amorces encadre la séquence à amplifier :

- l'**amorce sens** a la séquence du brin codant au début de la zone ;
- l'**amorce antisens** est complémentaire et inverse de la fin de la zone.

Les amorces doivent respecter des critères :

- une **taille** de 18 à 25 nucléotides environ, pour être spécifiques ;
- une proportion de G et C voisine de 40 à 60 % ;
- des **Tm** proches pour les deux amorces ;
- pas de complémentarité entre elles ni sur elles-mêmes.

Pour une amorce courte, une formule approchée donne la Tm :

$$
T_m \approx 2 \times (n_A + n_T) + 4 \times (n_G + n_C) \quad \text{(en °C)}
$$

Une paire G-C est liée par trois liaisons hydrogène, une paire A-T par deux : plus une amorce est riche en G et C, plus sa Tm est élevée. La **température d'hybridation** de la PCR est choisie un peu en dessous de la Tm, d'environ 5 °C. Un logiciel de **PCR virtuelle** vérifie qu'un couple d'amorces amplifie bien un seul fragment de la taille attendue.

## 4. Modéliser par un programme

Un programme simple en Python permet de modéliser un phénomène exponentiel.

**Nombre de copies au cours d'une PCR.** Chaque cycle double, en théorie, le nombre de copies :

```python
copies = 1
for cycle in range(30):
    copies = copies * 2
print(copies)
```

Le programme affiche $2^{30} = 1\,073\,741\,824$, soit environ un milliard de copies à partir d'une seule molécule.

**Croissance bactérienne en phase exponentielle.** Avec un temps de génération $G$, le nombre de bactéries vaut $N = N_0 \times 2^{t/G}$ :

```python
N0 = 1000
G = 20
for t in range(0, 121, 20):
    print(t, N0 * 2 ** (t / G))
```

En deux heures, avec $G = 20$ minutes, il y a 6 générations : $N = 1\,000 \times 2^6 = 64\,000$ bactéries.

On peut aussi programmer le cycle de températures d'un thermocycleur (dénaturation, hybridation, élongation) ou la transformation progressive d'un substrat en produit.

## 5. Traiter des données expérimentales

Le tableur permet de construire des courbes à partir des **résultats bruts**. Pour une courbe de croissance, l'échelle choisie change la lecture :

- en ordonnées linéaires, la phase exponentielle apparaît comme une courbe qui s'envole ;
- en ordonnées logarithmiques (ou en traçant $\ln N$), elle devient une **droite**, dont la pente donne le taux de croissance.

Un logiciel d'analyse d'image permet aussi de **quantifier** une protéine dans une bande d'électrophorèse en comparant son intensité à celle de bandes de masse connue.

## 6. Éthique et numérique

- **Fiabilité des sources** : on vérifie l'auteur, la date, la présence de références, et on **croise** les informations. Les réseaux sociaux propagent des **infox** : une information partagée des milliers de fois n'en est pas plus vraie.
- **Propriété intellectuelle** : copier un texte ou une image sans citer l'auteur est du **plagiat**. On cite ses sources dans une **bibliographie** (auteur, titre, éditeur ou revue, année) et une **sitographie** (titre, adresse, date de consultation).
- **Corrélation et causalité** : un graphique peut montrer que deux grandeurs varient ensemble sans que l'une cause l'autre ; seule une expérience contrôlée démontre une cause.
- **Données personnelles** : les outils numériques du projet doivent respecter la confidentialité. On privilégie l'ENT du lycée et les outils académiques. Les **données massives** (big data) de santé ou génétiques sont précieuses pour la recherche mais sensibles : leur usage est encadré par le RGPD.

## Exemple guidé

On veut évaluer l'amorce 5'-AGCTTGCAGGCATCAAGT-3'.

1. **Taille** : 18 nucléotides.
2. **Composition** : A = 5, T = 4, G = 5, C = 4.
3. **Proportion de GC** : $(5 + 4)/18 = 50$ %, dans l'intervalle recommandé.
4. **Tm** : $2 \times (5 + 4) + 4 \times (5 + 4) = 18 + 36 = 54$ °C.
5. **Hybridation** : environ 49 °C, si l'autre amorce a une Tm voisine.

## Les pièges

- Confondre corrélation et causalité.
- Écrire l'amorce antisens avec la séquence du brin codant au lieu de sa séquence complémentaire et inverse.
- Oublier qu'une échelle logarithmique transforme une exponentielle en droite.
- Copier une figure sans citer sa source.
