---
titre: "Mélanger des lumières ou des encres, ce n'est pas pareil"
court: "Synthèse des couleurs"
description: "Physique-chimie, première STD2A : synthèse additive (rouge, vert, bleu) et synthèse soustractive (cyan, magenta, jaune), couleurs complémentaires, couleur d'un objet selon la lumière reçue, impression en quadrichromie, œil humain et cônes, observateur standard, diagramme de chromaticité, longueur d'onde dominante et facteur de pureté, gamut d'un écran ou d'une imprimante. Exercices corrigés. Physique-chimie, première STD2A."
ordre: 12
publie: 2026-11-28T21:12:00
video:
  youtube: ""
piege: "**Rouge et vert donnent du jaune en lumière, et du brun sombre en peinture.** En synthèse additive, on ajoute des lumières : chaque projecteur apporte sa part, et le mélange s'éclaircit. En synthèse soustractive, chaque pigment ou filtre retire une part de la lumière, et le mélange s'assombrit. Avant de prévoir une couleur, demande-toi si tu ajoutes de la lumière ou si tu en retires."
pdf:
  cours: /pdf/physique-chimie-std2a/premiere/synthese-des-couleurs-et-diagramme-de-chromaticite-cours.pdf
  fiche: /pdf/physique-chimie-std2a/premiere/synthese-des-couleurs-et-diagramme-de-chromaticite-fiche.pdf
  exercices: /pdf/physique-chimie-std2a/premiere/synthese-des-couleurs-et-diagramme-de-chromaticite-exercices.pdf
suivant: la-peinture-pigments-liants-et-sechage
---

## Ce que tu vas comprendre

Un graphiste travaille sur un écran, qui mélange des lumières, puis imprime sur papier, qui mélange des encres. Les deux mondes obéissent à des règles différentes. Ce chapitre explique les **synthèses additive et soustractive**, la couleur des objets, puis un outil précis pour décrire une couleur : le **diagramme de chromaticité**, qui permet aussi de comparer les possibilités des écrans et des imprimantes (leur **gamut**).

## L'idée : les projecteurs et les lunettes de soleil

En synthèse additive, on allume des projecteurs colorés sur un mur blanc : plus on en allume, plus c'est clair. En synthèse soustractive, on empile des lunettes de soleil colorées devant ses yeux : chacune retire une partie de la lumière, et plus on en empile, plus c'est sombre.

## Les mots du sujet

<div class="encadre">

- **Synthèse additive** : obtention de couleurs par superposition de lumières colorées.
- **Synthèse soustractive** : obtention de couleurs par absorption d'une partie de la lumière blanche par des filtres, des encres ou des pigments.
- **Couleurs complémentaires** : deux couleurs dont la superposition des lumières donne du blanc.
- **Chromaticité** : caractéristique d'une couleur indépendamment de sa luminosité, décrite par sa teinte et sa saturation.
- **Gamut** : ensemble des couleurs qu'un appareil peut capter ou reproduire.

</div>

## 1. L'œil et les couleurs

La rétine contient trois types de **cônes**, sensibles surtout au bleu, au vert et au rouge. Le cerveau compare leurs réponses pour construire la couleur. C'est pourquoi trois lumières bien choisies suffisent à reproduire la plupart des couleurs. La **commission internationale de l'éclairage** (CIE) a défini un **observateur standard**, qui représente la sensibilité moyenne de l'œil humain, sur lequel reposent les mesures de couleur.

## 2. La synthèse additive

Les trois couleurs primaires sont le **rouge**, le **vert** et le **bleu** (RVB).

| Lumières superposées | Couleur obtenue |
|---|---|
| rouge + vert | jaune |
| rouge + bleu | magenta |
| vert + bleu | cyan |
| rouge + vert + bleu | blanc |

En faisant varier l'intensité de chaque lumière, on obtient toutes les autres couleurs. Usages : écrans (chaque pixel a trois sous-pixels rouge, vert, bleu), vidéoprojecteurs, éclairage de scène.

Deux couleurs sont **complémentaires** si leur superposition donne du blanc : le jaune et le bleu, le cyan et le rouge, le magenta et le vert.

## 3. La synthèse soustractive

Les trois primaires sont le **cyan**, le **magenta** et le **jaune**. Chacune absorbe une primaire additive et diffuse les deux autres :

- le cyan absorbe le rouge ;
- le magenta absorbe le vert ;
- le jaune absorbe le bleu.

| Encres ou filtres superposés | Couleur obtenue |
|---|---|
| jaune + cyan | vert |
| jaune + magenta | rouge |
| cyan + magenta | bleu |
| cyan + magenta + jaune | noir |

En imprimerie, la **quadrichromie** (CMJN) ajoute une encre noire, car le mélange des trois encres donne en pratique un brun foncé et coûte plus cher.

## 4. La couleur d'un objet

Un objet éclairé absorbe une partie de la lumière qu'il reçoit et **diffuse** le reste : c'est la lumière diffusée qui entre dans l'œil.

- Une pomme rouge en lumière blanche absorbe le vert et le bleu et diffuse le rouge.
- La même pomme en lumière verte ne reçoit que du vert, qu'elle absorbe : elle paraît **noire**.
- Un objet blanc diffuse toutes les couleurs qu'il reçoit : il prend la couleur de la lumière.

La couleur d'un objet dépend donc de la lumière qui l'éclaire : un vêtement choisi en magasin sous des LED peut paraître différent à la lumière du jour.

## 5. Le diagramme de chromaticité

Le diagramme de chromaticité de la CIE représente toutes les couleurs perçues par l'observateur standard sur un plan repéré par deux coordonnées $x$ et $y$. Il a une forme de fer à cheval :

- le **bord courbe** porte les couleurs du spectre, les plus saturées, graduées en longueurs d'onde de 380 à 700 nm environ ;
- le **segment** qui ferme le bas relie le violet au rouge : ce sont les pourpres, qui ne sont pas dans l'arc-en-ciel ;
- le **point blanc** W est au centre, vers $x = y = 0{,}33$.

Pour une couleur représentée par un point M :

1. **Longueur d'onde dominante** : on trace la demi-droite issue de W passant par M ; elle coupe le bord courbe en un point S, dont la graduation donne la longueur d'onde dominante, c'est-à-dire la **teinte**.
2. **Facteur de pureté** (saturation) : c'est le rapport des distances
$$
p = \frac{WM}{WS}
$$
compris entre 0 (blanc, couleur délavée) et 1 (couleur spectrale pure).

## 6. Le gamut

Un écran produit ses couleurs à partir de trois primaires rouge, verte et bleue, représentées par trois points du diagramme. Il ne peut afficher que les couleurs situées **à l'intérieur du triangle** formé par ces trois points : c'est son **gamut**. Plus le triangle est grand, plus l'écran affiche de couleurs saturées. Une imprimante a un gamut de forme irrégulière, souvent plus petit que celui d'un écran, surtout dans les bleus et les verts vifs.

Conséquence pour le graphiste : une couleur vive choisie à l'écran peut être **hors gamut** pour l'imprimante et sortir ternie. Les logiciels proposent une épreuve à l'écran qui simule le rendu imprimé.

## Exemple guidé

Sur un diagramme de chromaticité, le point M d'une couleur est à 3,0 cm du point blanc W. La demi-droite [WM) coupe le bord du spectre en un point S gradué 580 nm, situé à 6,0 cm de W.

1. **Longueur d'onde dominante** : 580 nm, soit une teinte jaune.
2. **Facteur de pureté** : $p = 3{,}0 / 6{,}0 = 0{,}50$.
3. **Interprétation** : un jaune moyennement saturé, comme un jaune pâle.

## Les pièges

- Appliquer les règles additives à la peinture, ou l'inverse.
- Oublier que la couleur d'un objet dépend de la lumière qui l'éclaire.
- Lire la longueur d'onde dominante sans passer par le point blanc.
- Croire qu'une imprimante peut reproduire toutes les couleurs d'un écran.
