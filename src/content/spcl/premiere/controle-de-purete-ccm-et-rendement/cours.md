---
titre: "Comment savoir si on a bien obtenu le bon produit, et combien ?"
court: "Contrôle de pureté et rendement"
description: "Sciences physiques et chimiques en laboratoire, première STL : chromatographie sur couche mince (CCM), phase fixe, éluant, dépôts, front de l'éluant, rapport frontal Rf, révélation sous UV ou au diiode, interprétation d'un chromatogramme et pureté d'un produit, température de fusion et banc Kofler, réactif limitant, tableau d'avancement, masse théorique, rendement d'une synthèse en produit purifié. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 4
publie: 2026-11-28T19:04:00
video:
  youtube: ""
piege: "**Une seule tache en CCM ne prouve pas que le produit est pur.** Deux espèces de même Rf dans cet éluant restent confondues. On confirme avec une deuxième technique : température de fusion, autre éluant ou spectre."
pdf:
  cours: /pdf/spcl/premiere/controle-de-purete-ccm-et-rendement-cours.pdf
  fiche: /pdf/spcl/premiere/controle-de-purete-ccm-et-rendement-fiche.pdf
  exercices: /pdf/spcl/premiere/controle-de-purete-ccm-et-rendement-exercices.pdf
suivant: types-de-reactions-et-mecanismes
---

## Ce que tu vas comprendre

Après une synthèse, deux questions restent : **ai-je obtenu la bonne espèce, et est-elle pure ?** puis **quelle part de ce que j'espérais ai-je récupéré ?** Ce chapitre présente deux contrôles de pureté utilisés partout au laboratoire, la **chromatographie sur couche mince** et la **température de fusion**, puis le calcul du **rendement** à partir du réactif limitant.

## L'idée : la course dans le sable

Des coureurs partent ensemble sur une plage. Ceux qui adhèrent beaucoup au sable avancent lentement, ceux qui glissent dessus vont loin. Au signal d'arrêt, chacun s'est arrêté à une distance qui le caractérise. En CCM, les espèces sont les coureurs, la plaque est le sable, et l'éluant est le vent qui les pousse.

## Les mots du sujet

<div class="encadre">

- **Phase fixe** : la couche mince de silice déposée sur la plaque.
- **Éluant** (phase mobile) : le solvant qui monte par capillarité et entraîne les espèces.
- **Ligne de dépôt** : trait au crayon à 1 cm du bas, où l'on dépose les échantillons.
- **Front de l'éluant** : la hauteur atteinte par l'éluant quand on arrête la migration.
- **Rapport frontal** : $R_f = \dfrac{h}{H}$, avec $h$ la distance parcourue par la tache et $H$ celle parcourue par l'éluant, toutes deux depuis la ligne de dépôt.

</div>

## 1. Le principe de la CCM

Chaque espèce est partagée entre la phase fixe, à laquelle elle s'accroche, et l'éluant, qui l'entraîne. Une espèce très attirée par la silice (souvent une espèce polaire) migre peu ; une espèce très soluble dans l'éluant migre loin. Dans des conditions données (même plaque, même éluant), une espèce a **toujours le même Rf**.

## 2. Réaliser une CCM

1. Tracer au crayon la ligne de dépôt.
2. Déposer avec un capillaire une petite goutte de chaque échantillon : le produit synthétisé, le réactif, et une **référence** (l'espèce pure attendue, achetée dans le commerce).
3. Placer la plaque dans une cuve contenant un fond d'éluant, **sous la ligne de dépôt**, couvercle fermé.
4. Sortir la plaque quand l'éluant est à 1 cm du haut, marquer le front au crayon.
5. **Révéler** les taches incolores : sous lampe UV (la plaque contient un indicateur fluorescent, les taches apparaissent sombres) ou dans une cuve à diiode (taches brunes).

## 3. Interpréter un chromatogramme

- Le produit présente **une tache au même Rf que la référence** : il contient bien l'espèce attendue.
- Le produit présente **une seule tache** : il est probablement pur.
- Le produit présente **une tache au niveau du réactif** : il reste du réactif, la purification est incomplète.
- Une tache **inconnue** : présence d'un sous-produit.

## 4. La température de fusion

Un solide pur fond à une **température précise**, caractéristique de l'espèce, tabulée dans les données. Un solide **impur** fond à une température **plus basse** et sur un **intervalle** de quelques degrés.

On la mesure avec un **banc Kofler** : une plaque métallique chauffée avec un gradient de température. On étalonne d'abord le banc avec une espèce de température de fusion connue, puis on dépose quelques cristaux du produit et on repère l'endroit où ils fondent.

Comparer la valeur mesurée à la valeur tabulée permet de conclure sur l'identité et la pureté du produit, en tenant compte de l'incertitude de lecture.

## 5. Le réactif limitant

On écrit l'équation, puis on calcule les quantités de matière initiales des réactifs :

$$
n = \frac{m}{M} \quad \text{ou} \quad n = \frac{\rho \times V}{M}
$$

Pour une équation $a\,A + b\,B \rightarrow c\,C + \dots$, on compare $\dfrac{n_A}{a}$ et $\dfrac{n_B}{b}$ : le plus petit des deux désigne le **réactif limitant**. Un tableau d'avancement donne le même résultat : l'avancement maximal $x_{\max}$ est la plus petite des valeurs qui annulent un réactif.

## 6. Le rendement

La **quantité théorique** de produit est celle que l'on obtiendrait si la transformation était totale et sans perte : $n_{\text{théo}} = c \times x_{\max}$. On en déduit la masse théorique $m_{\text{théo}} = n_{\text{théo}} \times M$.

Le **rendement** compare ce que l'on a réellement récupéré, **après purification**, à ce maximum :

$$
\eta = \frac{m_{\text{exp}}}{m_{\text{théo}}} = \frac{n_{\text{exp}}}{n_{\text{théo}}}
$$

Il est toujours inférieur à 1. Les pertes viennent de la transformation elle-même (équilibre, réactions parasites) et surtout des manipulations : transferts, extraction, filtrations, recristallisation.

## Exemple guidé

Synthèse de l'aspirine : 5,0 g d'acide salicylique (M = 138 g/mol) avec 7,0 mL d'anhydride acétique (M = 102 g/mol, ρ = 1,08 g/mL). Équation : acide salicylique + anhydride → aspirine + acide éthanoïque. On récupère 4,9 g d'aspirine purifiée (M = 180 g/mol).

1. **Quantités** : $n_1 = 5{,}0/138 \approx 0{,}036$ mol ; $n_2 = 1{,}08 \times 7{,}0/102 \approx 0{,}074$ mol.
2. **Limitant** : coefficients 1 et 1, donc l'acide salicylique.
3. **Masse théorique** : $0{,}036 \times 180 \approx 6{,}5$ g.
4. **Rendement** : $4{,}9/6{,}5 \approx 0{,}75$, soit 75 %.
5. **Contrôle** : la CCM montre une tache au Rf de l'aspirine de référence, aucune au Rf de l'acide salicylique ; la température de fusion mesurée, 135 °C, est proche de la valeur tabulée (136 °C).

## Les pièges

- Tracer la ligne de dépôt au stylo : l'encre migre.
- Immerger la ligne de dépôt dans l'éluant.
- Calculer le rendement avec la masse du produit **brut** humide.
- Choisir le réactif limitant sans tenir compte des coefficients stœchiométriques.
