---
titre: "Comment améliorer un protocole de mesure ?"
court: "Sources d'erreurs et incertitude finale"
description: "Physique-chimie et mathématiques, terminale STL : rappels sur les incertitudes-types de type A et B, identification des sources d'erreurs d'un protocole, comparaison du poids des différentes sources avec une méthode fournie, choix du matériel adapté à la précision attendue, propositions d'amélioration, incertitude-type finale d'une mesure obtenue par calcul (composition des incertitudes relatives), comparaison de protocoles par justesse et fidélité, validation par rapport à une valeur de référence. Exercices corrigés. Physique-chimie et mathématiques, terminale STL."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Améliorer l'instrument le plus précis ne sert à rien si une autre source domine.** Quand une incertitude relative vaut 2 % et l'autre 0,1 %, c'est la première qui fixe la qualité du résultat. On cherche toujours la source dominante avant de changer de matériel."
pdf:
  cours: /pdf/physique-chimie-maths-stl/terminale/sources-d-erreurs-et-incertitude-d-un-protocole-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/terminale/sources-d-erreurs-et-incertitude-d-un-protocole-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/terminale/sources-d-erreurs-et-incertitude-d-un-protocole-exercices.pdf
suivant: stereoisomerie-configurations-r-s-et-z-e
---

## Ce que tu vas comprendre

En première, tu as appris à évaluer une incertitude-type. En terminale, on va plus loin : un résultat est souvent **calculé** à partir de plusieurs mesures (une masse, un volume, une absorbance), chacune avec son incertitude. Ce chapitre montre comment **identifier** les sources d'erreurs d'un protocole, **comparer leur poids**, **combiner** les incertitudes pour obtenir l'incertitude finale et **améliorer** le protocole là où cela compte.

## L'idée : le maillon faible

Une chaîne n'est pas plus solide que son maillon le plus faible. Renforcer les maillons déjà solides ne change rien. Dans un protocole, l'incertitude finale est surtout fixée par la source d'erreur la plus importante : c'est elle qu'il faut repérer et réduire.

## Les mots du sujet

<div class="encadre">

- **Incertitude-type** $u(x)$ : évaluée par une série de mesures (**type A**, $u = s/\sqrt n$) ou à partir de l'instrument (**type B**).
- **Incertitude relative** $\dfrac{u(x)}{x}$ : incertitude rapportée à la valeur, sans unité, souvent en %.
- **Source d'erreur** : tout ce qui écarte la mesure de la valeur vraie (verrerie, lecture, pesée, température, pureté d'un réactif).
- **Incertitude-type composée** : incertitude finale d'une grandeur calculée à partir de plusieurs mesures.

</div>

## 1. Repérer les sources d'erreurs

Pour chaque étape du protocole, on se demande ce qui peut fausser la valeur :

- **pesée** : résolution de la balance, courants d'air, produit hygroscopique ;
- **volumes** : tolérance de la pipette, de la fiole, de la burette ; lecture du ménisque ;
- **repérage d'une équivalence** : virage d'un indicateur, saut de pH ;
- **appareils** : étalonnage du pH-mètre, du spectrophotomètre ;
- **conditions** : température, pureté du réactif.

## 2. Combiner les incertitudes

Si le résultat est un **produit ou un quotient** de grandeurs indépendantes, par exemple $c = \dfrac{m}{M\,V}$, les **incertitudes relatives** se combinent ainsi (relation fournie en général) :

$$
\frac{u(c)}{c} = \sqrt{\left(\frac{u(m)}{m}\right)^2 + \left(\frac{u(V)}{V}\right)^2}
$$

(la masse molaire est supposée connue sans incertitude). Les carrés font que la plus grande incertitude relative **domine** largement.

Si le résultat est une **somme ou une différence**, ce sont les incertitudes absolues qui se combinent : $u(a + b) = \sqrt{u(a)^2 + u(b)^2}$.

## 3. Comparer le poids des sources

On calcule l'incertitude relative de chaque source et on les compare. On peut aussi utiliser un tableur qui calcule la contribution de chacune. La source qui a la plus grande incertitude relative est le **maillon faible**.

## 4. Améliorer le protocole

- remplacer une **éprouvette graduée** par une **pipette jaugée** ou une fiole jaugée ;
- peser une **masse plus grande** (l'incertitude relative de la balance diminue) ;
- utiliser une **burette** de volume adapté, lire le ménisque à hauteur des yeux ;
- **répéter** la mesure et faire la moyenne (type A) ;
- étalonner les appareils, contrôler la température.

On choisit un matériel dont la précision est **adaptée** à ce qu'on attend : inutile d'utiliser une balance au dixième de milligramme pour peser 50 g de sable.

## 5. Valider le résultat

On écrit le résultat avec son incertitude-type et le bon nombre de chiffres significatifs, puis on le compare à une valeur de référence avec $z = \dfrac{|x - x_{\text{réf}}|}{u(x)}$. Pour comparer **deux protocoles**, on compare leur **fidélité** (dispersion des résultats) et leur **justesse** (écart de la moyenne à la référence).

## Exemple guidé

On prépare une solution de sulfate de cuivre : $m = 1{,}250$ g pesée avec $u(m) = 0{,}001$ g, dissoute dans une fiole de 100,0 mL avec $u(V) = 0{,}08$ mL. $M = 249{,}7$ g/mol.

1. **Concentration** : $c = \dfrac{1{,}250}{249{,}7 \times 0{,}1000} \approx 5{,}006 \times 10^{-2}$ mol/L.
2. **Incertitudes relatives** : masse $\dfrac{0{,}001}{1{,}250} = 0{,}08$ % ; volume $\dfrac{0{,}08}{100{,}0} = 0{,}08$ %.
3. **Combinaison** : $\sqrt{0{,}08^2 + 0{,}08^2} \approx 0{,}11$ %, soit $u(c) \approx 6 \times 10^{-5}$ mol/L.
4. **Résultat** : $c = 5{,}006 \times 10^{-2}$ mol/L avec $u(c) = 0{,}006 \times 10^{-2}$ mol/L. Les deux sources pèsent autant : pour améliorer, il faudrait réduire les deux.

## Les pièges

- Additionner directement des incertitudes relatives au lieu de leurs carrés.
- Améliorer une source qui ne domine pas.
- Garder trop de chiffres significatifs.
- Oublier une source d'erreur systématique (réactif impur, appareil mal étalonné) que la répétition ne corrige pas.
