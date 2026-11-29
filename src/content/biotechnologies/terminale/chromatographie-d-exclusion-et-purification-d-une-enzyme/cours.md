---
titre: "Purifier une enzyme étape par étape"
court: "Purifier une enzyme"
description: "Biochimie-biologie-biotechnologies, terminale STL : chromatographie analytique et préparative, phase fixe et phase mobile, chromatographie d'exclusion moléculaire (gel filtration), ordre d'élution, domaine de fractionnement, dessalage, détection des biomolécules dans les fractions, chromatogramme, extraction selon la localisation de l'enzyme, critère de séparation, tableau de purification, activité totale, activité spécifique, rendement, enrichissement, contrôle de la purification par électrophorèse. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 31
publie: 2026-11-28T21:31:00
video:
  youtube: ""
piege: "**En chromatographie d'exclusion, les grosses molécules sortent en premier.** C'est l'inverse de l'intuition « les gros sont freinés ». Les billes de gel sont percées de pores : les petites molécules y entrent, font des détours et sont retardées ; les grosses, trop grandes pour entrer, passent entre les billes et sortent directement. Le gel ne filtre pas, il retarde les petites."
pdf:
  cours: /pdf/biotechnologies/terminale/chromatographie-d-exclusion-et-purification-d-une-enzyme-cours.pdf
  fiche: /pdf/biotechnologies/terminale/chromatographie-d-exclusion-et-purification-d-une-enzyme-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/chromatographie-d-exclusion-et-purification-d-une-enzyme-exercices.pdf
suivant: dosage-d-un-substrat-par-methode-enzymatique-en-point-final
---

## Ce que tu vas comprendre

Pour étudier une enzyme ou l'utiliser dans un kit de dosage, il faut la séparer des milliers d'autres protéines de la cellule. Ce chapitre présente la **chromatographie d'exclusion moléculaire**, qui sépare les molécules selon leur taille, puis la démarche complète de **purification** d'une enzyme, avec le tableau qui permet de juger si chaque étape a été utile.

## L'idée : la forêt de terriers

Imagine des enfants et des adultes qui traversent une forêt pleine de terriers. Les enfants, petits, explorent chaque terrier et perdent du temps. Les adultes, trop grands pour y entrer, marchent tout droit et arrivent les premiers. Le gel d'exclusion est cette forêt : les billes sont percées de pores dans lesquels seules les petites molécules s'aventurent.

## Les mots du sujet

<div class="encadre">

- **Chromatographie analytique** : sert à identifier ou à mesurer, sur de petites quantités.
- **Chromatographie préparative** : sert à récupérer une molécule purifiée en quantité.
- **Exclusion moléculaire** (ou gel filtration) : chromatographie dont la phase fixe est un gel de billes poreuses.
- **Domaine de fractionnement** : gamme de tailles (ou de masses) que le gel sépare.
- **Activité totale** : quantité d'enzyme active dans une fraction, en unités (U).
- **Activité spécifique** : activité rapportée à la masse de protéines, en U·mg⁻¹. Elle augmente quand l'enzyme est plus pure.
- **Rendement** : pourcentage de l'activité initiale récupéré.

</div>

## 1. Le principe de l'exclusion moléculaire

La colonne est remplie de billes de gel poreux (phase fixe) baignant dans un tampon (phase mobile).

- Les molécules **plus grosses que les plus gros pores** n'entrent pas dans les billes : elles sont **exclues** et sortent les premières, avec le volume de liquide situé entre les billes.
- Les molécules **plus petites que les plus petits pores** entrent dans tous les pores : elles sortent les dernières, toutes ensemble.
- Entre les deux, dans le **domaine de fractionnement**, les molécules sortent dans l'ordre des tailles **décroissantes**.

Les molécules ne se fixent pas sur le gel : la séparation ne dépend que de leur taille (et de leur forme).

### Un usage : le dessalage

Après une précipitation de protéines par un sel (sulfate d'ammonium), on passe l'échantillon sur un gel aux pores très petits : les protéines sortent en premier, exclues, les ions du sel sortent bien après. On récupère des protéines débarrassées du sel.

## 2. La procédure et ses points critiques

1. **Équilibrer** la colonne avec le tampon d'élution ; ne jamais la laisser sécher (des bulles d'air ruinent la séparation).
2. **Déposer** l'échantillon en petit volume, sans perturber la surface du gel.
3. **Éluer** avec le tampon à débit constant.
4. **Collecter des fractions** de volume égal, numérotées.
5. **Détecter** les molécules dans chaque fraction : absorbance à **280 nm** pour les protéines, mesure de l'**activité enzymatique** pour l'enzyme recherchée, absorbance dans le visible pour des molécules colorées (hémoglobine, colorants).

Le **chromatogramme** représente l'absorbance (ou l'activité) en fonction du numéro de fraction. Chaque pic correspond à une molécule ou un groupe de molécules de même taille.

## 3. La démarche de purification d'une enzyme

### Extraire selon la localisation

| Localisation de l'enzyme | Extraction |
|---|---|
| Sécrétée dans le milieu (amylase de Bacillus) | centrifuger la culture et garder le **surnageant** |
| Intracellulaire soluble (invertase de levure) | lyser les cellules (broyage, ultrasons), centrifuger, garder le surnageant |
| Dans un liquide biologique (lysozyme du blanc d'œuf) | dilution, filtration |
| Dans un tissu (phosphatase alcaline du foie, peroxydase du radis) | broyage dans un tampon froid, filtration, centrifugation |

On travaille **au froid** pour limiter l'action des protéases et la dénaturation.

### Séparer selon un critère

Chaque étape exploite un **critère de séparation** différent : solubilité (précipitation par un sel), taille (exclusion), charge (échange d'ions), affinité. On les enchaîne pour éliminer progressivement les protéines contaminantes.

### Le tableau de purification

À chaque étape, on mesure le volume, la concentration en protéines totales et l'activité enzymatique.

$$
\text{activité spécifique} = \frac{\text{activité totale (U)}}{\text{protéines totales (mg)}}
$$

$$
\text{rendement} = \frac{\text{activité totale de l'étape}}{\text{activité totale de l'extrait brut}} \times 100
$$

$$
\text{enrichissement} = \frac{\text{activité spécifique de l'étape}}{\text{activité spécifique de l'extrait brut}}
$$

Une bonne étape **augmente beaucoup l'activité spécifique** (on élimine des protéines contaminantes) en **perdant peu d'activité** (bon rendement). Le rendement diminue toujours d'une étape à l'autre : on perd de l'enzyme à chaque manipulation.

### Contrôler par électrophorèse

En électrophorèse dénaturante, l'extrait brut donne des dizaines de bandes ; l'enzyme pure n'en donne plus qu'une, à la masse attendue.

## Exemple guidé

| Étape | Protéines (mg) | Activité (U) |
|---|---|---|
| Extrait brut | 2 000 | 4 000 |
| Précipitation au sulfate d'ammonium | 400 | 3 200 |
| Exclusion moléculaire | 40 | 2 400 |

1. **Activités spécifiques** : 4 000 / 2 000 = 2 U·mg⁻¹ ; 3 200 / 400 = 8 U·mg⁻¹ ; 2 400 / 40 = 60 U·mg⁻¹.
2. **Rendements** : 100 % ; 80 % ; 60 %.
3. **Enrichissements** : 1 ; 4 ; 30.
4. **Conclusion** : l'exclusion est l'étape la plus efficace (enrichissement de 8 à 60 U·mg⁻¹) ; au total, l'enzyme est 30 fois plus pure, avec 60 % de l'activité conservée.

## Les pièges

- Croire que les petites molécules sortent les premières en exclusion.
- Confondre activité totale et activité spécifique.
- Penser qu'un rendement élevé suffit : une étape qui ne fait pas monter l'activité spécifique n'a rien purifié.
