---
titre: "Pourquoi un écran et une imprimante n'utilisent-ils pas les mêmes couleurs ?"
court: "Synthèses additive et soustractive"
description: "Sciences physiques et chimiques en laboratoire, première STL : synthèse additive des couleurs, couleurs primaires rouge, vert, bleu, couleurs secondaires cyan, magenta, jaune, modèle colorimétrique RVB des écrans et composantes (R, V, B), synthèse soustractive, encres cyan, magenta et jaune de l'imprimante, quadrichromie CMJN, procédés picturaux, couleur perçue d'un objet éclairé en lumière blanche ou colorée, filtres colorés, superposition de filtres, procédés d'images additifs et soustractifs. Exercices corrigés. Sciences physiques et chimiques en laboratoire, première STL."
ordre: 11
publie: 2026-11-28T19:11:00
video:
  youtube: ""
piege: "**Un filtre n'ajoute pas de couleur, il en retire.** Un filtre rouge placé devant une lumière verte ne donne pas du jaune : il bloque le vert et ne laisse rien passer. On obtient du noir."
pdf:
  cours: /pdf/spcl/premiere/synthese-additive-soustractive-et-filtres-cours.pdf
  fiche: /pdf/spcl/premiere/synthese-additive-soustractive-et-filtres-fiche.pdf
  exercices: /pdf/spcl/premiere/synthese-additive-soustractive-et-filtres-exercices.pdf
suivant: lentilles-minces-conjugaison-et-grandissement
---

## Ce que tu vas comprendre

Un écran fabrique ses couleurs avec de la **lumière émise**, une imprimante avec de l'**encre qui absorbe**. Ce sont deux mécanismes opposés : la **synthèse additive** et la **synthèse soustractive**. Ce chapitre explique les deux, le modèle **RVB** utilisé par tous les écrans, le principe des **filtres**, et comment prévoir la couleur d'un objet selon la lumière qui l'éclaire.

## L'idée : les projecteurs et les lunettes de soleil

Sur une scène de théâtre, chaque projecteur coloré **ajoute** sa lumière : plus on en allume, plus la scène est claire. Avec des lunettes de soleil, c'est l'inverse : chaque verre **retire** une partie de la lumière ; en superposer plusieurs assombrit tout. Additive comme les projecteurs, soustractive comme les lunettes.

## Les mots du sujet

<div class="encadre">

- **Couleurs primaires de la synthèse additive** : rouge (R), vert (V), bleu (B).
- **Couleurs secondaires** : cyan (vert + bleu), magenta (rouge + bleu), jaune (rouge + vert). Ce sont les primaires de la synthèse soustractive.
- **Couleurs complémentaires** : deux couleurs dont la superposition des lumières donne du blanc. Rouge et cyan, vert et magenta, bleu et jaune.
- **Filtre coloré** : objet transparent qui transmet certaines radiations et absorbe les autres.

</div>

## 1. La synthèse additive

On superpose des **lumières** sur un écran blanc. Avec trois projecteurs rouge, vert et bleu :

- R + V = jaune ; R + B = magenta ; V + B = cyan ;
- R + V + B = **blanc** ;
- aucune lumière = noir.

En faisant varier l'intensité de chaque projecteur, on obtient toutes les couleurs. Cela fonctionne parce que l'œil possède **trois types de cônes** : trois lumières bien choisies suffisent à reproduire n'importe quelle combinaison de réponses.

## 2. Le modèle RVB des écrans

Chaque pixel d'un écran est formé de trois **sous-pixels** rouge, vert et bleu, trop petits pour être distingués à distance normale. Leurs lumières se mélangent dans l'œil. Une couleur est décrite par trois nombres, ses **composantes** (R, V, B), le plus souvent de 0 à 255 :

- (255, 0, 0) rouge ; (255, 255, 0) jaune ; (255, 255, 255) blanc ; (0, 0, 0) noir ;
- (128, 128, 128) gris moyen : trois composantes égales donnent toujours un gris.

Un logiciel de dessin ou une pipette de couleur affiche directement ces composantes.

## 3. La synthèse soustractive

On superpose des **filtres** ou des **encres** devant une lumière blanche. Chacun **retire** une partie du spectre :

- un filtre (ou une encre) **cyan** absorbe le rouge, transmet vert et bleu ;
- **magenta** absorbe le vert, transmet rouge et bleu ;
- **jaune** absorbe le bleu, transmet rouge et vert.

En superposant : cyan + jaune = vert ; cyan + magenta = bleu ; magenta + jaune = rouge ; les trois = **noir**.

## 4. Imprimantes et peintres

Une imprimante dépose de minuscules points d'encre **cyan, magenta et jaune** sur du papier blanc. Le papier diffuse la lumière blanche, les encres en absorbent une partie. On ajoute souvent une encre **noire** (le K de CMJN) pour obtenir un noir profond et économiser les encres de couleur : c'est la **quadrichromie**.

Un peintre qui mélange des pigments fait aussi de la synthèse soustractive. Les **pointillistes** comme Seurat juxtaposaient de petites touches pures que l'œil mélange à distance : c'est une forme de synthèse additive, comme les pixels.

## 5. Couleur d'un objet

Un objet opaque **diffuse** certaines radiations et **absorbe** les autres. Sa couleur perçue dépend donc de la lumière qui l'éclaire.

- En **lumière blanche**, une tomate diffuse le rouge et absorbe vert et bleu : elle paraît rouge. Dans le modèle RVB, elle « renvoie » R.
- En **lumière verte**, la même tomate n'a rien à diffuser : elle paraît **noire**.
- Un objet blanc diffuse tout : il prend la couleur de la lumière qui l'éclaire.

Méthode : on décompose la lumière incidente en R, V, B ; on garde les composantes que l'objet diffuse ; on recompose.

## 6. Les filtres

Pour prévoir la lumière transmise, même méthode : on garde les composantes que le filtre transmet.

- Lumière blanche (R+V+B) à travers un filtre jaune (transmet R et V) : lumière **jaune**.
- Puis à travers un filtre cyan (transmet V et B) : il ne reste que V, lumière **verte**.
- Lumière rouge à travers un filtre cyan : rien ne passe, **noir**.

## 7. Procédés d'images

- **Additifs** : écrans LCD et OLED, vidéoprojecteurs, pointillisme, autochromes des frères Lumière.
- **Soustractifs** : imprimantes, peinture, photographie argentique couleur sur papier, diapositives.

## Exemple guidé

Un drapeau bleu, blanc, rouge est éclairé en lumière magenta (R + B).

1. **Bande bleue** : diffuse B ; reçoit R et B ; renvoie B : **bleue**.
2. **Bande blanche** : diffuse tout ; renvoie R et B : **magenta**.
3. **Bande rouge** : diffuse R ; renvoie R : **rouge**.

## Les pièges

- Croire que le mélange de peintures suit la synthèse additive.
- Penser qu'un filtre colore la lumière au lieu de la filtrer.
- Oublier qu'un objet éclairé par une lumière qu'il absorbe paraît noir.
- Confondre jaune additif (R + V) et jaune soustractif (absorbe le bleu) : c'est la même couleur vue de deux côtés.
