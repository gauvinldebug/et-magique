---
titre: "La photographie numérique"
court: "Photo numérique"
description: "Capteur et pixels, définition et résolution, couleurs RVB, codage sur 8 bits, poids d'une image, compression, traitement par algorithmes et métadonnées EXIF, expliqués avec une mosaïque de carreaux colorés. Exercices corrigés. SNT de seconde."
ordre: 7
publie: 2026-11-28T14:51:00
video:
  youtube: ""
piege: "**Plus de pixels ne veut pas dire une meilleure photo.** La qualité dépend aussi de la taille du capteur, de l'objectif et de la lumière. Un capteur minuscule avec beaucoup de pixels donne souvent une image bruitée."
pdf:
  cours: /pdf/nsi/seconde/photographie-numerique-cours.pdf
  fiche: /pdf/nsi/seconde/photographie-numerique-fiche.pdf
  exercices: /pdf/nsi/seconde/photographie-numerique-exercices.pdf
---

## Le problème

Ton téléphone prend une photo, et une fraction de seconde plus tard elle est nette, lumineuse, et pèse quelques mégaoctets. Que s'est-il passé entre la lumière qui entre et l'image qui s'affiche ?

## L'idée : la mosaïque

Approche-toi très près d'une mosaïque : tu ne vois que des petits carreaux colorés. Recule : une image apparaît. Une photo numérique est une mosaïque dont chaque carreau est un **pixel**.

## Le capteur

<div class="encadre">

Le **capteur** d'un appareil photo est couvert de millions de cellules sensibles à la lumière, les **photosites**. Chacun est recouvert d'un filtre rouge, vert ou bleu. Le processeur combine ces mesures pour donner une couleur à chaque pixel.

</div>

## Définition et résolution

- La **définition** est le nombre de pixels : par exemple $4000 \times 3000 = 12$ millions de pixels, soit 12 mégapixels.
- La **résolution** est le nombre de pixels par unité de longueur (pixels par pouce, ppp) : elle dit si l'image sera nette à l'impression.

## Les couleurs : RVB

<div class="encadre">

Chaque pixel est codé par trois nombres : l'intensité de **rouge**, de **vert** et de **bleu**, chacune entre 0 et 255 (codée sur 8 bits, donc un octet). Cela fait 3 octets par pixel et $256^3$, soit environ 16,7 millions de couleurs possibles.

</div>

- (255, 0, 0) : rouge ; (0, 0, 0) : noir ; (255, 255, 255) : blanc ; (255, 255, 0) : jaune.

## Le poids d'une image

Une image de 12 mégapixels non compressée pèse $12\,000\,000 \times 3 = 36$ millions d'octets, soit 36 Mo. Pour la rendre plus légère, on la **compresse** : le format JPEG supprime des détails peu visibles et divise souvent le poids par 10.

## Des algorithmes partout

Le téléphone ne se contente pas d'enregistrer : des algorithmes corrigent la lumière, réduisent le bruit, combinent plusieurs prises (HDR), floutent l'arrière-plan. La photo est en partie **calculée**.

## Les métadonnées EXIF

Chaque photo contient des **métadonnées EXIF** : date, heure, modèle d'appareil, réglages, et souvent les coordonnées GPS.


## Document : la première image numérisée

<figure class="document">
<a href="/documents/nsi/seconde/photographie-numerique-1.webp"><img src="/documents/nsi/seconde/photographie-numerique-1.webp" width="821" height="1000" alt="Image en noir et blanc très pixellisée du visage d&#x27;un bébé" loading="lazy" decoding="async"></a>
<figcaption><strong>La première image numérisée, 1957.</strong> Scan réalisé par Russell Kirsch au National Bureau of Standards, aux États-Unis. <span class="credit">Russell A. Kirsch, National Bureau of Standards. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:NBSFirstScanImage.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

**Ce que montre ce document** : en 1957, l'ingénieur Russell Kirsch passe une photo de son fils Walden, âgé de trois mois, dans le premier scanner, relié à l'ordinateur SEAC. L'image fait 176 pixels de côté, et chaque pixel est soit noir, soit blanc. On reconnaît pourtant un visage.

**Ce qu'il faut comprendre** : c'est le principe de la **mosaïque** : une image numérique est un tableau de pixels, et chaque pixel est codé par des nombres. Ici, un seul bit par pixel (noir ou blanc). Un smartphone actuel prend des photos de plusieurs millions de pixels, chacun codé sur 3 octets (rouge, vert, bleu). Plus il y a de pixels et de nuances, plus l'image est fidèle, et plus elle est lourde.

## Exemple guidé

Une photo fait $4\,000 \times 3\,000$ pixels. Combien pèse-t-elle sans compression ? En JPEG, elle pèse 3 Mo : quel est le taux de compression ? Quelle taille aura-t-elle imprimée à 300 ppp ?

1. **Pixels** : $4\,000 \times 3\,000 = 12\,000\,000$, soit 12 mégapixels.
2. **Poids brut** : 3 octets par pixel, donc $36\,000\,000$ octets, soit 36 Mo.
3. **Compression** : $36 \div 3 = 12$. Le fichier JPEG est 12 fois plus léger.
4. **Impression** : $4\,000 \div 300 \approx 13{,}3$ pouces, et un pouce vaut $2{,}54$ cm, donc environ 34 cm de large ; $3\,000 \div 300 = 10$ pouces, soit $25{,}4$ cm de haut.
5. **Conclusion** : <mark>36 Mo bruts, 12 fois moins en JPEG, et un tirage net d'environ 34 cm sur 25 cm</mark>.

## Les pièges

- Définition (nombre de pixels) et résolution (pixels par pouce) sont différentes.
- Un pixel, c'est 3 octets en RVB, pas 1.
- Une photo peut révéler l'endroit où elle a été prise.
