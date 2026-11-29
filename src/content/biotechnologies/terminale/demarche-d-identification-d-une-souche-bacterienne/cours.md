---
titre: "Identifier une bactérie jusqu'à l'espèce"
court: "Identifier une souche"
description: "Biochimie-biologie-biotechnologies, terminale STL : souche pure et vérification de la pureté, examen macroscopique et microscopique, tests enzymatiques oxydase et catalase, orientation vers une famille ou un genre, taxon, méthode dichotomique, tableaux d'identification, caractères phénotypiques et discriminants, galerie miniaturisée d'identification, profil numérique, base de données taxonomique, méthode probabiliste et pourcentage d'identification. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 25
publie: 2026-11-28T21:25:00
video:
  youtube: ""
piege: "**Une galerie d'identification sur une culture impure donne un résultat faux, même avec un excellent pourcentage.** Si deux espèces sont mélangées, les tests positifs de l'une s'ajoutent à ceux de l'autre, et le logiciel trouve parfois une troisième espèce qui « colle » à ce profil. C'est pourquoi on vérifie toujours la pureté (isolement, colonies homogènes, Gram homogène) avant tout test."
pdf:
  cours: /pdf/biotechnologies/terminale/demarche-d-identification-d-une-souche-bacterienne-cours.pdf
  fiche: /pdf/biotechnologies/terminale/demarche-d-identification-d-une-souche-bacterienne-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/demarche-d-identification-d-une-souche-bacterienne-exercices.pdf
suivant: denombrement-viabilite-et-filtration-sur-membrane
---

## Ce que tu vas comprendre

Identifier une bactérie, c'est un travail de détective : on part d'indices simples pour s'orienter vers une famille, puis on affine jusqu'au genre et à l'espèce. Ce chapitre présente la démarche complète, les deux tests enzymatiques d'orientation incontournables, la méthode **dichotomique** et la méthode **probabiliste** des galeries d'identification.

## L'idée : le jeu du « Qui est-ce ? »

Dans ce jeu, on pose des questions à réponse oui ou non pour éliminer des personnages : « A-t-il des lunettes ? ». La bonne stratégie choisit des questions qui coupent la liste en deux. Pour une bactérie, les questions sont : Gram positif ou négatif ? Coque ou bacille ? Catalase ? Oxydase ? Chaque réponse élimine des familles entières.

## Les mots du sujet

<div class="encadre">

- **Souche pure** : culture issue d'une seule cellule, ne contenant qu'une espèce.
- **Taxon** : groupe de classification (famille, genre, espèce).
- **Caractère phénotypique** : caractère observable (forme, colonies, métabolisme).
- **Caractère discriminant** : caractère qui permet de séparer deux taxons proches.
- **Oxydase** : test qui recherche l'enzyme cytochrome c oxydase de la chaîne respiratoire.
- **Catalase** : enzyme qui décompose l'eau oxygénée en eau et dioxygène.
- **Galerie d'identification** : ensemble miniaturisé de tests biochimiques (galerie API, par exemple).

</div>

## 1. S'assurer d'une souche pure

On isole la souche sur gélose (stries d'épuisement) et on vérifie :

- que les **colonies** sont toutes semblables (taille, forme, couleur, aspect) ;
- que la **coloration de Gram** d'une colonie montre des cellules homogènes (même forme, même Gram).

Seule une colonie bien isolée d'une culture pure sert aux tests.

## 2. Les examens d'orientation

1. **Examen macroscopique** : aspect des colonies (taille, contour, relief, couleur, odeur), caractère sur milieux différentiels (lactose, hémolyse).
2. **Examen microscopique** : état frais (mobilité), Gram (forme, groupement, coloration).
3. **Tests enzymatiques rapides** :
   - **catalase** : on dépose une colonie dans une goutte d'eau oxygénée ; des **bulles** de dioxygène signent une catalase positive ;
   - **oxydase** : on écrase une colonie sur un disque imprégné de réactif ; une coloration **violette** en quelques secondes signe une oxydase positive. On n'utilise pas d'anse métallique, qui peut donner un faux positif.

## 3. La méthode dichotomique

On suit une clé où chaque étape propose deux branches.

**Cocci à Gram positif :**
- catalase + : Staphylococcus (en amas) ;
- catalase − : Streptococcus ou Enterococcus (en chaînettes).

**Bacilles à Gram négatif :**
- oxydase − et aéro-anaérobies, fermentant le glucose : **entérobactéries** (Escherichia, Salmonella, Klebsiella…) ;
- oxydase + et aérobies stricts : Pseudomonas, par exemple.

La méthode dichotomique est rapide pour s'orienter vers une **famille** ou un **genre**. Mais elle a une limite : une seule réponse atypique (une souche d'E. coli lactose négative, par exemple) fait prendre la mauvaise branche.

## 4. La méthode probabiliste

Pour aller jusqu'à l'**espèce**, on réalise une **galerie** d'une vingtaine de tests biochimiques (fermentation de sucres, décarboxylases, uréase, production d'indole, citrate…), choisie selon la famille trouvée à l'orientation (galerie pour entérobactéries, pour staphylocoques…).

### La lecture

1. On lit chaque test, positif ou négatif, selon le tableau de lecture du fabricant.
2. On regroupe les tests par trois, et on attribue la valeur 1, 2 ou 4 à chaque test positif du groupe (0 s'il est négatif). La somme de chaque groupe donne un chiffre de 0 à 7.
3. On obtient un **profil numérique** de 7 chiffres environ.
4. On cherche ce profil dans la **base de données** (logiciel), qui le compare aux profils connus de chaque espèce.

### Pourquoi « probabiliste »

Les souches d'une même espèce n'ont pas toutes le même profil : pour chaque espèce, la base connaît le **pourcentage** de souches positives à chaque test. Le logiciel calcule la probabilité que le profil observé appartienne à chaque espèce, et donne un **pourcentage d'identification** (% id) et une appréciation (excellente, très bonne, bonne, acceptable). Il signale aussi les tests qui s'opposent au résultat et propose des tests complémentaires pour séparer deux espèces proches : ce sont des **caractères discriminants**.

| Méthode | Principe | Atout | Limite |
|---|---|---|---|
| Dichotomique | suite de questions oui/non | rapide, oriente vers une famille | sensible aux souches atypiques |
| Probabiliste | comparaison d'un profil à une base de données | jusqu'à l'espèce, tolère des réponses atypiques | nécessite une souche pure et la bonne galerie |

## Exemple guidé

Une colonie lactose positive sur gélose au BCP donne : bacilles à Gram négatif, mobiles ; oxydase − ; catalase + ; aéro-anaérobie. Galerie : profil 5 144 572, identifié à 99,9 % comme Escherichia coli.

1. **Orientation** : bacille Gram −, oxydase −, aéro-anaérobie : famille des entérobactéries.
2. **Galerie adaptée** : galerie pour entérobactéries.
3. **Conclusion** : Escherichia coli, identification excellente, cohérente avec l'orientation (lactose +, mobile).

## Les pièges

- Lancer une galerie sans vérifier la pureté.
- Faire l'oxydase avec une anse métallique.
- Choisir une galerie sans avoir orienté la souche (galerie entérobactéries pour un staphylocoque).
