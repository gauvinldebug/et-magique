---
titre: "Pourquoi la cellule a besoin d'ATP"
court: "Métabolisme et ATP"
description: "Biochimie-biologie-biotechnologies, terminale STL : voie métabolique, anabolisme et catabolisme, enthalpie libre de réaction ΔrG et enthalpie libre standard apparente ΔrG'°, conditions standard, réactions exergoniques et endergoniques, couplage énergétique chimio-chimique, somme algébrique des enthalpies libres, ATP et ADP, liaisons à haut potentiel énergétique, exemples de la glycolyse et du cycle de Calvin. Exercices corrigés. Biochimie-biologie-biotechnologies, terminale STL."
ordre: 1
publie: 2026-11-28T21:01:00
video:
  youtube: ""
piege: "**Une réaction endergonique ne se produit pas seule, mais elle n'est pas impossible.** Elle devient possible quand on la couple à une réaction assez exergonique pour que la somme des ΔrG soit négative. C'est toujours le signe de la somme qui décide, jamais celui d'une seule des deux réactions. Et le signe de ΔrG'° ne suffit pas toujours : dans la cellule, c'est ΔrG, qui dépend des concentrations réelles, qui compte."
pdf:
  cours: /pdf/biotechnologies/terminale/metabolisme-enthalpie-libre-et-role-de-l-atp-cours.pdf
  fiche: /pdf/biotechnologies/terminale/metabolisme-enthalpie-libre-et-role-de-l-atp-fiche.pdf
  exercices: /pdf/biotechnologies/terminale/metabolisme-enthalpie-libre-et-role-de-l-atp-exercices.pdf
suivant: oxydoreduction-biologique-et-coenzymes
---

## Ce que tu vas comprendre

Une cellule passe son temps à fabriquer des molécules (protéines, glycogène, ADN) et à en détruire d'autres (glucose, lipides). Ces milliers de réactions forment son **métabolisme**. Certaines se font toutes seules, d'autres non. Ce chapitre t'explique comment on prévoit le sens d'une réaction grâce à l'**enthalpie libre**, comment la cellule force des réactions qui ne se feraient pas spontanément, et pourquoi l'**ATP** est au centre de tout cela.

## L'idée : la monnaie de la cellule

Pense à une ville où certains travaux rapportent de l'argent (vendre du bois) et d'autres en coûtent (construire une maison). Personne ne paie un maçon avec des bûches : on passe par une **monnaie** commune. Dans la cellule, les réactions qui libèrent de l'énergie « gagnent » de l'ATP, et les réactions qui en demandent « dépensent » de l'ATP. L'ATP est la monnaie énergétique de la cellule.

## Les mots du sujet

<div class="encadre">

- **Voie métabolique** : suite ordonnée de réactions, chacune catalysée par une enzyme, où le produit de l'une est le substrat de la suivante.
- **Catabolisme** : voies de **dégradation** de molécules complexes en molécules simples (glycolyse, lipolyse, glycogénolyse). Elles libèrent de l'énergie.
- **Anabolisme** : voies de **synthèse** de molécules complexes à partir de molécules simples (glycogénogenèse, biosynthèse d'acides aminés, cycle de Calvin). Elles consomment de l'énergie.
- **Enthalpie libre de réaction** $\Delta_r G$ : grandeur, en kJ·mol⁻¹, dont le signe indique le sens d'évolution spontanée d'une réaction.
- **Réaction exergonique** : $\Delta_r G < 0$, elle évolue spontanément dans le sens direct.
- **Réaction endergonique** : $\Delta_r G > 0$, elle n'évolue pas spontanément dans le sens direct.
- **Couplage énergétique** : association de deux réactions pour que l'énergie libérée par l'une permette l'autre.

</div>

## 1. Les voies métaboliques

Une voie métabolique se lit comme une chaîne : A → B → C → D. Chaque flèche est une réaction catalysée par une **enzyme** précise. On la caractérise en repérant :

- la molécule de départ et le produit final ;
- le sens : **dégradation** (catabolisme, la molécule de départ est plus grosse que le produit) ou **synthèse** (anabolisme) ;
- les molécules qui entrent ou sortent en cours de route : ATP, ADP, coenzymes, CO₂, eau.

Par exemple, la **glycolyse** transforme une molécule de glucose (6 carbones) en deux molécules de pyruvate (3 carbones) : c'est un catabolisme. Le **cycle de Calvin** fabrique des sucres à partir de CO₂ : c'est un anabolisme. Les deux types de voies sont reliés par l'énergie : le catabolisme fournit l'énergie que l'anabolisme consomme.

En microbiologie, ces voies servent aussi à **identifier** les bactéries : savoir si une souche dégrade le lactose, le mannitol ou le citrate, c'est savoir si elle possède les enzymes de la voie correspondante.

## 2. Prévoir le sens d'une réaction

Pour une réaction $A + B \rightarrow C + D$, le signe de $\Delta_r G$ donne le sens d'évolution spontanée :

| Signe de $\Delta_r G$ | Conclusion |
|---|---|
| $\Delta_r G < 0$ | évolution spontanée dans le sens direct (exergonique) |
| $\Delta_r G > 0$ | pas d'évolution spontanée dans le sens direct ; c'est le sens inverse qui est spontané |
| $\Delta_r G = 0$ | équilibre, pas d'évolution |

« Spontané » ne veut pas dire « rapide » : une réaction peut être très exergonique et extrêmement lente sans enzyme. Le $\Delta_r G$ dit si la réaction **peut** se faire, pas à quelle vitesse.

### Les conditions standard

Les tables donnent l'**enthalpie libre standard apparente** $\Delta_r G'^\circ$. Elle correspond aux conditions standard des biochimistes : toutes les concentrations à 1 mol·L⁻¹, pression de 1 bar, **pH 7** (d'où le prime ′), à une température fixée (souvent 25 °C).

Dans la cellule, les concentrations ne sont jamais de 1 mol·L⁻¹. L'enthalpie libre réelle est :

$$
\Delta_r G = \Delta_r G'^\circ + RT \ln Q
$$

où $Q$ est le quotient de réaction (produit des concentrations des produits divisé par produit des concentrations des réactifs). Quand les produits sont peu abondants, $\ln Q$ est négatif et $\Delta_r G$ est plus négatif que $\Delta_r G'^\circ$. Retiens l'idée : **$\Delta_r G'^\circ$ sert à comparer des réactions dans les mêmes conditions, $\Delta_r G$ dit ce qui se passe vraiment dans la cellule.**

## 3. Le couplage énergétique

Prenons la première réaction de la glycolyse, la phosphorylation du glucose :

$$
\text{glucose} + P_i \rightarrow \text{glucose-6-phosphate} + H_2O \qquad \Delta_r G'^\circ = +13{,}8 \text{ kJ·mol}^{-1}
$$

Elle est endergonique : seule, elle ne se fait pas. La cellule la **couple** à l'hydrolyse de l'ATP :

$$
ATP + H_2O \rightarrow ADP + P_i \qquad \Delta_r G'^\circ = -30{,}5 \text{ kJ·mol}^{-1}
$$

L'enzyme (l'hexokinase) réalise les deux en une seule réaction, dont l'équation est la **somme** des deux :

$$
\text{glucose} + ATP \rightarrow \text{glucose-6-phosphate} + ADP
$$

Et les enthalpies libres s'additionnent, c'est une **somme algébrique** (avec leurs signes) :

$$
\Delta_r G'^\circ = +13{,}8 + (-30{,}5) = -16{,}7 \text{ kJ·mol}^{-1}
$$

La somme est négative : la réaction couplée est spontanée. C'est un **couplage chimio-chimique** : l'énergie d'une réaction chimique est utilisée par une autre réaction chimique.

La méthode est toujours la même :

1. écrire les deux équations ;
2. vérifier qu'en les additionnant on retrouve l'équation globale (les molécules communes se simplifient) ;
3. additionner les $\Delta_r G'^\circ$ avec leurs signes ;
4. conclure sur le signe de la somme.

## 4. L'ATP, molécule énergétique intermédiaire

L'**ATP** (adénosine triphosphate) est formé d'une base, l'**adénine**, d'un sucre, le **ribose**, et de **trois groupements phosphate** à la suite. Les deux liaisons entre phosphates (liaisons anhydride phosphorique) sont dites **à haut potentiel énergétique** : leur hydrolyse libère beaucoup d'énergie, parce que les produits (ADP et phosphate) sont plus stables que l'ATP.

- Hydrolyse en conditions standard : $\Delta_r G'^\circ = -30{,}5$ kJ·mol⁻¹.
- Dans une cellule, où l'ATP est bien plus abondant que l'ADP, $\Delta_r G$ atteint environ $-50$ kJ·mol⁻¹.

L'ATP n'est pas une réserve : une cellule en contient très peu et le **recycle** sans cesse. Le catabolisme rephosphoryle l'ADP en ATP, l'anabolisme et le travail cellulaire (contraction, transport actif) hydrolysent l'ATP en ADP. Un être humain recycle chaque jour une masse d'ATP proche de sa propre masse.

| | Produit de l'ATP | Consomme de l'ATP |
|---|---|---|
| Exemple | glycolyse (étapes finales), cycle de Krebs, chaîne respiratoire | cycle de Calvin, biosynthèse d'acides aminés, glycogénogenèse, contraction musculaire |
| Type de voie | catabolisme | anabolisme, travail |

## Exemple guidé

La troisième réaction de la glycolyse transforme le fructose-6-phosphate (F6P) en fructose-1,6-bisphosphate (F1,6BP), en consommant un ATP. On donne :

- F6P + Pᵢ → F1,6BP + H₂O : $\Delta_r G'^\circ = +16{,}3$ kJ·mol⁻¹ ;
- ATP + H₂O → ADP + Pᵢ : $\Delta_r G'^\circ = -30{,}5$ kJ·mol⁻¹.

1. **Somme des équations** : F6P + ATP → F1,6BP + ADP (Pᵢ et H₂O se simplifient).
2. **Somme algébrique** : $+16{,}3 - 30{,}5 = -14{,}2$ kJ·mol⁻¹.
3. **Conclusion** : la réaction couplée est exergonique, elle évolue spontanément dans le sens direct. La première réaction seule ne se serait pas faite.

## Les pièges

- Additionner les valeurs absolues au lieu de faire une somme algébrique.
- Oublier de vérifier que les deux équations additionnées donnent bien l'équation globale.
- Confondre spontané et rapide.
- Dire que l'ATP « stocke » l'énergie à long terme : ce rôle revient au glycogène et aux lipides.
