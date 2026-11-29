---
titre: "Comment savoir si une molécule est présente, sans la doser ?"
court: "Détecter les biomolécules"
description: "Biotechnologies, première STL : tests qualitatifs, réactif chimique et spécificité, témoins positif et négatif, détection des protéines (biuret), des acides aminés (ninhydrine), du glucose (bandelette enzymatique, Fehling), de l'amidon (lugol), spectre d'absorption d'un chromophore, absorbance maximale et longueur d'onde optimale, zéro de l'appareil, choix de la cuve (verre, plastique, quartz), détection d'une enzyme par son activité (phosphatase alcaline et peroxydase du lait), substrat spécifique, pH et température optimaux. Exercices corrigés. Biotechnologies, première STL."
ordre: 12
publie: 2026-11-28T21:12:00
video:
  youtube: ""
piege: "**Faire le zéro avec le blanc, et non avec l'eau, quand le réactif est coloré.** Le zéro de l'appareil se fait avec une cuve qui contient tout sauf l'espèce étudiée (le « blanc »). Si le réactif absorbe un peu, faire le zéro sur l'eau attribuerait cette absorbance à l'échantillon et fausserait la mesure."
pdf:
  cours: /pdf/biotechnologies/premiere/detecter-et-caracteriser-les-biomolecules-cours.pdf
  fiche: /pdf/biotechnologies/premiere/detecter-et-caracteriser-les-biomolecules-fiche.pdf
  exercices: /pdf/biotechnologies/premiere/detecter-et-caracteriser-les-biomolecules-exercices.pdf
suivant: chromatographie-sur-couche-mince-des-biomolecules
---

## Ce que tu vas comprendre

Avant de doser une molécule, on veut souvent savoir simplement si elle est **présente** : y a-t-il des protéines dans cette urine, de l'amidon dans ce document ancien, une enzyme active dans ce lait ? Ce chapitre t'apprend à mener un **test qualitatif** avec ses **témoins**, à caractériser une molécule colorée par son **spectre d'absorption**, et à détecter une **enzyme** par son activité.

## L'idée : le détecteur de fumée

Un détecteur de fumée ne mesure pas la quantité de fumée : il sonne ou ne sonne pas. Pour savoir s'il fonctionne, on appuie sur le bouton de test (témoin positif) ; pour savoir qu'il ne sonne pas sans raison, on vérifie qu'il reste silencieux dans une pièce sans fumée (témoin négatif). Un test qualitatif de laboratoire se valide exactement de la même façon.

## Les mots du sujet

<div class="encadre">

- **Test qualitatif** : test qui indique la présence ou l'absence d'une espèce, sans la quantifier.
- **Réactif** : substance qui réagit avec l'espèce recherchée en donnant un signal visible (couleur, précipité).
- **Spécificité** : un réactif est spécifique s'il ne réagit qu'avec l'espèce recherchée.
- **Témoin positif** : contient l'espèce recherchée ; il doit réagir. **Témoin négatif** : ne la contient pas ; il ne doit pas réagir.
- **Chromophore** : molécule colorée, qui absorbe certaines longueurs d'onde de la lumière visible.
- **Absorbance** $A$ : grandeur sans unité qui mesure la quantité de lumière absorbée par une solution.

</div>

## 1. Les principaux réactifs

| Espèce recherchée | Réactif | Résultat positif |
|---|---|---|
| Protéines (liaisons peptidiques) | **biuret** (sulfate de cuivre en milieu basique) | violet |
| Acides aminés libres | **ninhydrine**, à chaud | violet-bleu |
| Glucose | **bandelette** à glucose oxydase | virage de couleur de la plage réactive |
| Sucres réducteurs | **liqueur de Fehling**, à chaud | précipité rouge brique |
| Amidon | **lugol** (eau iodée) | bleu-noir |

La bandelette au glucose oxydase est **spécifique** du glucose ; la liqueur de Fehling ne l'est pas : elle réagit avec tous les sucres réducteurs (glucose, maltose, lactose…).

Pour proposer une procédure, on prévoit l'échantillon, le réactif, les conditions (chauffage, durée), un **témoin positif** (solution connue de l'espèce) et un **témoin négatif** (eau distillée, ou le solvant de l'échantillon). Le résultat n'est interprétable que si les deux témoins donnent le résultat attendu.

## 2. Le spectre d'absorption

Une solution colorée absorbe une partie de la lumière blanche. Sa couleur perçue est la **couleur complémentaire** de celle qu'elle absorbe le plus : une solution qui absorbe le rouge-orangé paraît bleue.

Le **spectrophotomètre** envoie une lumière d'une seule longueur d'onde $\lambda$ à travers la cuve et mesure l'absorbance $A$. En faisant varier $\lambda$ dans le visible (400 à 800 nm), on trace le **spectre d'absorption** $A = f(\lambda)$. Le pic du spectre donne :

- l'**absorbance maximale** $A_{\max}$ ;
- la **longueur d'onde optimale** $\lambda_{\max}$, celle qu'on choisira pour un dosage, car l'appareil y est le plus sensible.

Le spectre est une **carte d'identité** du chromophore : deux colorants différents ont des spectres différents.

**Le zéro de l'appareil.** Avant chaque mesure (et à chaque changement de longueur d'onde), on fait le zéro avec une cuve contenant le **blanc** : le solvant et les réactifs, sans l'espèce étudiée. L'absorbance mesurée ensuite est due à cette seule espèce.

**Le choix de la cuve.** Le **plastique** et le **verre** conviennent dans le visible ; le **quartz** est nécessaire dans l'ultraviolet (en dessous d'environ 340 nm), par exemple pour mesurer l'absorbance de l'ADN à 260 nm. On tient la cuve par les faces dépolies, on essuie les faces lisses et on la place toujours dans le même sens.

## 3. Détecter une enzyme par son activité

On ne voit pas une enzyme, mais on peut voir ce qu'elle fait. On fournit à l'échantillon un **substrat spécifique** de l'enzyme, qui donne un produit coloré, à **pH** et **température** optimaux, et on observe la couleur.

Exemple du lait :

- la **phosphatase alcaline** (PAL) est une enzyme naturelle du lait, détruite par la **pasteurisation**. On fournit un substrat incolore (le paranitrophénylphosphate) que la PAL transforme en un produit jaune, à pH basique et 37 °C. **Lait cru** : jaune ; **lait pasteurisé** : incolore. Le test vérifie que la pasteurisation a été suffisante ;
- la **peroxydase** (POD), plus résistante à la chaleur, n'est détruite que par un chauffage plus fort. Sa détection (substrat + eau oxygénée → coloration) permet de distinguer un lait pasteurisé à basse température d'un lait chauffé plus fortement.

**Vérifier la spécificité de substrat** : si on remplace le substrat par une molécule très proche mais différente, l'enzyme ne réagit pas : elle reconnaît précisément la forme de son substrat.

Témoins : un lait cru (témoin positif) et un lait bouilli ou de l'eau (témoin négatif).

## Exemple guidé

On veut savoir si une boisson contient des protéines.

1. **Réactif** : biuret.
2. **Témoins** : solution d'albumine (positif), eau distillée (négatif).
3. **Résultats** : albumine violet, eau bleu clair (couleur du réactif), boisson violet.
4. **Interprétation** : les témoins sont conformes ; la boisson contient des protéines.

## Les pièges

- Conclure sans témoins.
- Croire que la liqueur de Fehling est spécifique du glucose.
- Faire le zéro sur l'eau alors que le réactif absorbe.
