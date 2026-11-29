---
titre: "Comment forcer une réaction chimique avec de l'électricité ?"
court: "Électrolyse"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : principe d'une électrolyse, réaction forcée, électrolyseur et générateur, anode et cathode, polarité, sens de déplacement des électrons, du courant et des ions, réactions aux électrodes, électrolyse de l'eau, électrolyse à anode soluble, quantité d'électricité Q = I·Δt, constante de Faraday, quantité de matière formée, rendement faradique, applications (électrosynthèse, dihydrogène, affinage du cuivre, galvanoplastie, recyclage des métaux). Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 5
publie: 2026-11-28T19:05:00
video:
  youtube: ""
piege: "**Dans un électrolyseur, l'anode est reliée à la borne + du générateur.** C'est l'inverse de la pile, où l'anode est la borne −. La règle qui ne change jamais : l'oxydation a lieu à l'anode, la réduction à la cathode."
pdf:
  cours: /pdf/spcl/terminale/electrolyse-electrosynthese-et-rendement-faradique-cours.pdf
  fiche: /pdf/spcl/terminale/electrolyse-electrosynthese-et-rendement-faradique-fiche.pdf
  exercices: /pdf/spcl/terminale/electrolyse-electrosynthese-et-rendement-faradique-exercices.pdf
suivant: optimiser-une-synthese-rendement-vitesse-et-chimie-verte
---

## Ce que tu vas comprendre

Une pile utilise une réaction chimique spontanée pour produire du courant. L'**électrolyse** fait l'inverse : elle utilise un courant pour **forcer** une réaction qui ne se ferait pas toute seule. C'est ainsi qu'on produit l'aluminium, le dichlore, le dihydrogène « vert », qu'on purifie le cuivre ou qu'on dépose une couche de chrome. Ce chapitre décrit un **électrolyseur**, les réactions aux **électrodes**, les sens des électrons, du courant et des ions, puis le calcul de la **quantité de matière formée** et du **rendement faradique**.

## L'idée : la pompe à eau

L'eau descend toute seule une pente : c'est la pile, réaction spontanée. Pour la remonter, il faut une pompe qui fournit de l'énergie : c'est le générateur de l'électrolyseur. La pompe oblige les électrons à aller là où ils n'iraient pas spontanément.

## Les mots du sujet

<div class="encadre">

- **Électrolyse** : transformation chimique forcée, provoquée par un générateur de tension continue.
- **Électrolyseur** : cuve contenant un électrolyte (solution ionique) et deux électrodes reliées au générateur.
- **Anode** : électrode où se produit une **oxydation** ; dans un électrolyseur, elle est reliée à la borne **+**.
- **Cathode** : électrode où se produit une **réduction** ; reliée à la borne **−**.
- **Constante de Faraday** $F = N_A \times e \approx 96\,500$ C/mol : charge d'une mole d'électrons.

</div>

## 1. Le schéma d'un électrolyseur

On représente le générateur, les deux électrodes plongées dans l'électrolyte, et on indique :

- le **courant** $I$, qui sort par la borne + du générateur et entre dans l'électrolyseur par l'anode ;
- les **électrons**, qui circulent dans les fils en sens inverse du courant : ils quittent l'anode, traversent le générateur et arrivent à la cathode ;
- dans la solution, les **cations** se dirigent vers la cathode et les **anions** vers l'anode.

## 2. Les réactions aux électrodes

À la **cathode**, les électrons apportés par le générateur sont captés par un oxydant présent : réduction. À l'**anode**, un réducteur présent cède des électrons : oxydation. Les couples en jeu sont donnés par l'énoncé ; on écrit les deux demi-équations, puis le bilan.

## 3. L'électrolyse de l'eau

Dans une solution de sulfate de sodium (pour rendre l'eau conductrice) :

- cathode : $2\,\text{H}_2\text{O} + 2\,e^- \rightarrow \text{H}_2 + 2\,\text{HO}^-$ ;
- anode : $2\,\text{H}_2\text{O} \rightarrow \text{O}_2 + 4\,\text{H}^+ + 4\,e^-$ ;
- bilan : $2\,\text{H}_2\text{O} \rightarrow 2\,\text{H}_2 + \text{O}_2$.

On recueille deux fois plus de dihydrogène que de dioxygène. Un indicateur coloré montre que le milieu devient basique près de la cathode et acide près de l'anode.

## 4. L'électrolyse à anode soluble

Si l'anode est elle-même un métal oxydable, c'est **elle** qui s'oxyde. Exemple de l'affinage du cuivre : une anode de cuivre impur et une cathode de cuivre pur plongent dans une solution de sulfate de cuivre.

- anode : $\text{Cu} \rightarrow \text{Cu}^{2+} + 2\,e^-$ ;
- cathode : $\text{Cu}^{2+} + 2\,e^- \rightarrow \text{Cu}$.

Le cuivre passe de l'anode à la cathode ; les impuretés tombent au fond. La concentration en ions Cu²⁺ reste constante.

## 5. Quantité d'électricité et quantité de matière

Un courant d'intensité $I$ constante pendant une durée $\Delta t$ transporte la charge :

$$
Q = I \times \Delta t
$$

La quantité d'électrons correspondante est $n(e^-) = \dfrac{Q}{F}$. Avec la demi-équation, on en déduit la quantité de produit formé. Pour $\text{Cu}^{2+} + 2\,e^- \rightarrow \text{Cu}$ : $n(\text{Cu}) = \dfrac{n(e^-)}{2}$.

## 6. Le rendement faradique

Une partie des électrons sert parfois à des réactions parasites (dégagement de dihydrogène, par exemple). Le **rendement faradique** compare la quantité de produit réellement obtenue à celle prévue si tous les électrons avaient servi :

$$
\rho_F = \frac{n_{\text{exp}}}{n_{\text{théo}}} = \frac{m_{\text{exp}}}{m_{\text{théo}}}
$$

Pour mesurer $m_{\text{exp}}$, on pèse la cathode avant et après l'électrolyse, après l'avoir rincée et séchée.

## 7. Applications

- **Électrosynthèse** : production industrielle du dichlore et de la soude, de l'aluminium à partir de l'alumine, du dihydrogène par électrolyse de l'eau.
- **Affinage** : obtention de cuivre à 99,99 % pour les câbles électriques.
- **Galvanoplastie** : dépôt d'une fine couche de métal (chromage, argenture, dorure) pour protéger ou décorer.
- **Recyclage** : récupération par électrolyse des métaux contenus dans des bains usés ou des déchets électroniques.
- **Recharge** des accumulateurs : la recharge d'une batterie est une électrolyse.

## Exemple guidé

On dépose du cuivre sur une cathode avec $I = 0{,}50$ A pendant 30 min. La cathode a gagné 0,28 g. $M(\text{Cu}) = 63{,}5$ g/mol.

1. **Charge** : $Q = 0{,}50 \times 1\,800 = 900$ C.
2. **Électrons** : $n(e^-) = 900/96\,500 \approx 9{,}3 \times 10^{-3}$ mol.
3. **Cuivre attendu** : $n = 4{,}66 \times 10^{-3}$ mol, soit $m = 0{,}296$ g.
4. **Rendement** : $0{,}28/0{,}296 \approx 0{,}95$, soit 95 %.

## Les pièges

- Associer l'anode à la borne − comme pour une pile.
- Oublier de convertir la durée en secondes.
- Oublier le nombre d'électrons de la demi-équation.
- Peser la cathode encore mouillée.
