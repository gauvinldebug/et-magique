---
titre: "Doser une molécule avec des anticorps"
court: "Dosages immunologiques"
description: "Biochimie-biologie-biotechnologies, terminale STL : dosage d'une molécule par une réaction antigène-anticorps, diffusion dans un gel, gradient de concentration, influence de la concentration du gel, réseau antigène-anticorps, zone d'équivalence, excès d'antigène et d'anticorps, précipitation, immunodiffusion radiale, ELISA quantitative, ELISA par compétition, courbe d'étalonnage, dosage des aflatoxines, contrôle de l'adultération. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 34
publie: 2026-11-28T21:34:00
video:
  youtube: ""
piege: "**En ELISA par compétition, plus il y a de molécule à doser, plus la couleur est faible.** La molécule de l'échantillon et une molécule marquée se disputent un nombre limité d'anticorps : si l'échantillon en contient beaucoup, peu de molécules marquées se fixent, donc peu de couleur. La courbe d'étalonnage est décroissante. La lire comme une ELISA sandwich inverse complètement le résultat."
pdf:
  cours: /pdf/biotechnologies/terminale/dosage-immunologique-diffusion-zone-d-equivalence-et-elisa-cours.pdf
  fiche: /pdf/biotechnologies/terminale/dosage-immunologique-diffusion-zone-d-equivalence-et-elisa-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/dosage-immunologique-diffusion-zone-d-equivalence-et-elisa-exercices.pdf
suivant: extraire-et-controler-la-purete-de-l-adn
---

## Ce que tu vas comprendre

Au chapitre sur les réactions antigène-anticorps, on répondait par oui ou par non. Ici, on **mesure une quantité** : la teneur en albumine d'un sérum, en aflatoxine d'une farine, en protéine de vache dans un fromage de chèvre. Ce chapitre explique comment se forme le précipité antigène-anticorps, ce qu'est la **zone d'équivalence**, puis comment on dose une molécule par diffusion en gel ou par **ELISA quantitative**.

## L'idée : le filet bien proportionné

Pour fabriquer un grand filet, il faut des nœuds (les antigènes, qui ont plusieurs épitopes) et des ficelles (les anticorps, qui ont deux bras). Avec trop de ficelles, chaque nœud est entouré de bouts libres et rien ne se relie ; avec trop de nœuds, chaque ficelle ne tient qu'un nœud. Le filet géant, insoluble et visible, ne se forme que dans les bonnes proportions : la **zone d'équivalence**.

## Les mots du sujet

<div class="encadre">

- **Diffusion** : déplacement spontané de molécules d'une zone concentrée vers une zone moins concentrée.
- **Gradient de concentration** : variation progressive de la concentration dans l'espace.
- **Zone d'équivalence** : proportions d'antigène et d'anticorps qui donnent un réseau maximal, insoluble.
- **Précipitation** : formation de ce réseau insoluble.
- **Immunodiffusion radiale** : dosage d'un antigène par le diamètre d'un anneau de précipitation dans une gélose contenant l'anticorps.
- **ELISA par compétition** : ELISA où la molécule de l'échantillon entre en compétition avec une molécule marquée pour l'anticorps.

</div>

## 1. La diffusion dans un gel

Une molécule déposée dans un puits creusé dans une gélose diffuse dans toutes les directions. Sa concentration est maximale au bord du puits et diminue en s'éloignant : il se forme un **gradient de concentration**. On le visualise avec une molécule colorée : plus la solution déposée est concentrée, plus la tache colorée s'étend loin.

La **concentration du gel** compte : un gel très concentré a des mailles serrées, les grosses molécules (anticorps, protéines) y diffusent lentement et mal ; un gel trop dilué est fragile. On choisit souvent une gélose à environ 1 %.

## 2. Le réseau antigène-anticorps

Un antigène protéique porte plusieurs épitopes, et chaque anticorps IgG a deux paratopes. Ils peuvent donc former un réseau.

| Proportions | Complexes formés | Précipité |
|---|---|---|
| Excès d'anticorps | chaque antigène est couvert d'anticorps, peu de ponts | faible, complexes solubles |
| **Zone d'équivalence** | réseau étendu, chaque anticorps relie deux antigènes | **maximal, visible** |
| Excès d'antigène | chaque anticorps ne fixe qu'un ou deux antigènes isolés | faible, complexes solubles |

En gel, la diffusion crée automatiquement toutes les proportions possibles : l'arc ou l'anneau de précipitation apparaît exactement là où antigène et anticorps sont à l'équivalence.

## 3. L'immunodiffusion radiale

1. On coule une gélose contenant l'**anticorps** à concentration constante.
2. On creuse des puits et on y dépose des solutions d'antigène : des **étalons** de concentrations connues et les **échantillons**.
3. L'antigène diffuse ; un **anneau de précipitation** se forme à l'endroit de l'équivalence.
4. Plus l'antigène est concentré, plus il doit diffuser loin pour atteindre l'équivalence : le **diamètre** de l'anneau augmente.

À la fin de la diffusion, le **carré du diamètre** est proportionnel à la concentration d'antigène. On trace la courbe d'étalonnage $d^2 = f(C)$ avec les étalons et on lit la concentration des échantillons.

Cette méthode sert à détecter des **adultérations** : par exemple, des anticorps anti-protéines de lait de vache révèlent et mesurent du lait de vache ajouté frauduleusement dans un fromage vendu « pur chèvre ».

## 4. L'ELISA quantitative

### ELISA sandwich

On réalise l'ELISA sandwich du chapitre sur les tests qualitatifs, avec une **gamme d'étalons** traités comme les échantillons. On trace $A = f(C)$ : l'absorbance **augmente** avec la concentration d'antigène. On lit la concentration des échantillons sur la courbe, dans son domaine de validité.

### ELISA par compétition : le cas des petites molécules

Les petites molécules (aflatoxines, hormones, médicaments) n'ont qu'un seul épitope : impossible de fixer deux anticorps en sandwich. On utilise la **compétition** :

1. Les anticorps anti-aflatoxine sont fixés au fond des puits, en quantité **limitée**.
2. On ajoute en même temps l'échantillon et une quantité fixe d'aflatoxine **couplée à une enzyme**.
3. Aflatoxine de l'échantillon et aflatoxine marquée se disputent les anticorps.
4. Lavage, puis substrat : la couleur vient de l'aflatoxine marquée fixée.

Plus l'échantillon contient d'aflatoxine, moins l'aflatoxine marquée trouve de place, **moins la couleur est intense**. La courbe d'étalonnage est **décroissante**.

Les **aflatoxines** sont des toxines cancérigènes produites par des moisissures du genre Aspergillus sur les céréales, les arachides, les fruits secs. La réglementation fixe des teneurs maximales de quelques microgrammes par kilogramme : leur dosage est un contrôle obligatoire.

## Exemple guidé

ELISA par compétition des aflatoxines. Étalons : 0 µg·kg⁻¹ : $A$ = 1,60 ; 2 : 1,10 ; 5 : 0,70 ; 10 : 0,40. Échantillon de farine : $A$ = 0,70.

1. **Sens de la courbe** : l'absorbance diminue quand la concentration augmente : c'est bien une compétition.
2. **Lecture** : $A$ = 0,70 correspond à **5 µg·kg⁻¹**.
3. **Interprétation** : si la limite réglementaire pour ce produit est de 2 µg·kg⁻¹, le lot n'est pas conforme.

## Les pièges

- Lire une ELISA par compétition comme une ELISA sandwich.
- Penser qu'un excès d'anticorps donne plus de précipité.
- Utiliser le diamètre et non son carré en immunodiffusion radiale.
