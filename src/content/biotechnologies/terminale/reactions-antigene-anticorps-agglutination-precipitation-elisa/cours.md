---
titre: "Détecter un microbe avec des anticorps"
court: "Réactions antigène-anticorps"
description: "Biochimie-biologie-biotechnologies, terminale STL : test qualitatif, identification de l'antigène et de l'anticorps dans une procédure, spécificité, agglutination (sérogroupage de bactéries, groupage sanguin), précipitation et méthode d'Ouchterlony, réaction immunoenzymatique ELISA, conjugué, rôle des étapes, lavages, témoins d'efficacité et de spécificité, édifice moléculaire, immunomarquage. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 28
publie: 2026-11-28T21:28:00
video:
  youtube: ""
piege: "**En ELISA, un lavage oublié donne un faux positif.** Le conjugué (anticorps couplé à une enzyme) non fixé reste dans le puits ; quand on ajoute le substrat, il le transforme et le puits se colore, même sans antigène. Les lavages ne sont donc pas un détail : ce sont eux qui garantissent que la couleur finale ne vient que des molécules spécifiquement fixées."
pdf:
  cours: /pdf/biotechnologies/terminale/reactions-antigene-anticorps-agglutination-precipitation-elisa-cours.pdf
  fiche: /pdf/biotechnologies/terminale/reactions-antigene-anticorps-agglutination-precipitation-elisa-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/reactions-antigene-anticorps-agglutination-precipitation-elisa-exercices.pdf
suivant: filtration-et-centrifugation
---

## Ce que tu vas comprendre

Les anticorps reconnaissent un antigène avec une très grande spécificité. Le laboratoire en a fait des outils : on les utilise pour savoir si un échantillon contient une bactérie, un virus, une toxine ou un allergène, ou si un patient a des anticorps contre un microbe. Ce chapitre présente les trois grandes méthodes qualitatives (agglutination, précipitation, ELISA), l'analyse de leurs étapes et le rôle des **témoins**.

## L'idée : le filet et la sonnette

Un anticorps a deux bras : s'il attrape deux grosses particules à la fois, il les relie, et beaucoup d'anticorps forment un **filet** visible à l'œil nu (agglutination). Pour des molécules invisibles, on accroche à l'anticorps une **sonnette** : une enzyme qui fabrique une couleur. Si la sonnette retentit, c'est que l'anticorps a trouvé sa cible.

## Les mots du sujet

<div class="encadre">

- **Test qualitatif** : test qui répond par oui ou par non (présence ou absence).
- **Agglutination** : formation d'amas visibles entre des anticorps et un antigène **particulaire** (bactéries, globules rouges, billes de latex).
- **Précipitation** : formation d'un réseau insoluble entre des anticorps et un antigène **soluble**.
- **ELISA** (enzyme-linked immunosorbent assay) : méthode immunoenzymatique sur support solide.
- **Conjugué** : anticorps couplé à une enzyme (ou à un fluorochrome).
- **Témoin d'efficacité** (témoin positif) : essai qui doit être positif ; il prouve que la technique fonctionne.
- **Témoin de spécificité** (témoin négatif) : essai qui doit être négatif ; il prouve que le signal n'apparaît pas sans la cible.

</div>

## 1. Identifier antigène et anticorps

Dans toute procédure, on se demande : qu'est-ce qui est **connu** (le réactif) et qu'est-ce qu'on **cherche** ?

- Pour identifier une bactérie, on utilise des **anticorps connus** (antisérum) et on cherche l'antigène.
- Pour un sérodiagnostic, on utilise un **antigène connu** et on cherche les anticorps du patient.

## 2. L'agglutination

### Le sérogroupage de bactéries

Sur une lame, on mélange une goutte d'antisérum spécifique (anti-O de Salmonella du groupe B, par exemple) à une colonie de la souche. Si des **amas** apparaissent en une minute, la souche porte l'antigène reconnu. On fait toujours un témoin avec de l'eau physiologique à la place de l'antisérum : la souche ne doit pas s'agglutiner seule (souche « auto-agglutinable »).

### Le groupage sanguin ABO

On mélange le sang à un sérum anti-A, un sérum anti-B et un sérum anti-A,B.

| Anti-A | Anti-B | Groupe |
|---|---|---|
| + | − | A |
| − | + | B |
| + | + | AB |
| − | − | O |

Une agglutination avec l'anti-A signifie que les globules rouges portent l'antigène A.

## 3. La précipitation : la méthode d'Ouchterlony

Dans une gélose, on creuse des puits : un puits central reçoit l'anticorps, les puits périphériques des antigènes. Chacun **diffuse** dans la gélose. Là où antigène et anticorps se rencontrent en proportions convenables, ils forment un réseau insoluble : un **arc de précipitation** blanchâtre.

| Aspect entre deux puits voisins | Interprétation |
|---|---|
| Arcs qui se rejoignent en courbe continue | **identité** : même antigène |
| Arcs qui se croisent | **non-identité** : antigènes différents |
| Arcs qui se rejoignent avec un éperon | **identité partielle** : épitopes en commun |

Aucun arc en face d'un puits : l'antigène n'est pas reconnu par l'anticorps du puits central.

## 4. L'ELISA

### ELISA indirecte : rechercher des anticorps

1. **Fixation de l'antigène** connu au fond des puits d'une microplaque, puis **saturation** des sites libres du plastique par une protéine neutre (albumine) pour éviter les fixations non spécifiques.
2. Ajout du **sérum du patient** : ses anticorps spécifiques se fixent sur l'antigène. **Lavage**.
3. Ajout du **conjugué** : un anticorps anti-immunoglobuline humaine couplé à une enzyme (peroxydase). Il se fixe sur les anticorps du patient. **Lavage**.
4. Ajout du **substrat chromogène** : l'enzyme le transforme en produit coloré.
5. Arrêt de la réaction, lecture de l'absorbance, comparaison à une **valeur seuil**.

Édifice obtenu dans un puits positif : support – antigène – anticorps du patient – conjugué – produit coloré.

### ELISA sandwich : rechercher un antigène

1. Un **anticorps de capture** est fixé au fond du puits.
2. L'échantillon est ajouté : l'antigène (virus, toxine, allergène) se fixe. Lavage.
3. Un **anticorps de détection** couplé à une enzyme se fixe sur un autre épitope de l'antigène. Lavage.
4. Substrat, couleur.

Édifice : support – anticorps de capture – antigène – anticorps de détection-enzyme.

### Les points critiques

- les **lavages**, qui éliminent ce qui n'est pas fixé spécifiquement ;
- les **concentrations** des réactifs et les temps d'incubation ;
- la **saturation**, qui empêche le conjugué de se coller directement au plastique ;
- le système de détection (substrat frais, temps de révélation identique pour tous les puits).

## 5. Le rôle des témoins

Un résultat n'est interprétable qu'après **validation des témoins** :

| Témoin | Contenu | Résultat attendu | Ce qu'il valide |
|---|---|---|---|
| Positif (efficacité) | échantillon connu contenant la cible | positif | réactifs actifs, technique correctement réalisée |
| Négatif (spécificité) | échantillon connu sans la cible | négatif | pas de réaction croisée ni de fixation non spécifique |
| Blanc réactif | tout sauf l'échantillon | négatif | absence de coloration due aux réactifs seuls |

Si le témoin positif est négatif, un résultat négatif ne veut rien dire. Si le témoin négatif est positif, un résultat positif ne veut rien dire.

Les anticorps marqués servent aussi à repérer des structures dans les cellules : c'est l'**immunomarquage** (en fluorescence ou avec une enzyme), qui fait le lien avec la microscopie.

## Exemple guidé

ELISA indirecte de recherche d'anticorps anti-VIH. Témoin positif : A = 1,85 ; témoin négatif : A = 0,08 ; seuil : 0,30 ; patient : A = 0,12.

1. **Validation** : témoin positif au-dessus du seuil, témoin négatif en dessous : technique valide.
2. **Patient** : 0,12 < 0,30, résultat **négatif**.
3. **Limite** : un test négatif peut correspondre à une infection trop récente (fenêtre sérologique).

## Les pièges

- Interpréter un résultat sans avoir vérifié les témoins.
- Confondre agglutination (antigène particulaire) et précipitation (antigène soluble).
- Oublier qu'en ELISA indirecte le conjugué reconnaît les anticorps du patient, pas l'antigène.
