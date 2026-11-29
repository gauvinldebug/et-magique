---
titre: "Comment un disque Blu-ray stocke-t-il plus qu'un CD ?"
court: "Supports optiques et écrans LCD"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : supports optiques numériques (CD, DVD, Blu-ray), creux et plats, codage des données, lecture par un laser, diffraction et diamètre de focalisation proportionnel à λ/ON, capacité de stockage, lecture par interférences, retard de propagation et condition d'interférences destructives (profondeur λ/4), mesure du pas d'un support optique par diffraction, polarisation, polariseur et lumière polarisée, afficheur à cristaux liquides, rôle des polariseurs croisés et des cristaux liquides, pixels colorés. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 20
publie: 2026-11-28T19:20:00
video:
  youtube: ""
piege: "**Un creux de disque optique n'est pas lu parce qu'il absorbe la lumière.** Sa profondeur vaut un quart de longueur d'onde : la lumière réfléchie au fond parcourt une demi-longueur d'onde de plus que celle réfléchie sur le plat voisin. Les deux s'annulent par interférences destructives, et le détecteur voit une baisse d'intensité."
pdf:
  cours: /pdf/spcl/terminale/stocker-lire-et-afficher-l-information-cours.pdf
  fiche: /pdf/spcl/terminale/stocker-lire-et-afficher-l-information-fiche.pdf
  exercices: /pdf/spcl/terminale/stocker-lire-et-afficher-l-information-exercices.pdf
suivant: chaine-d-information-filtres-et-numerisation
---

## Ce que tu vas comprendre

Les disques optiques et les écrans à cristaux liquides utilisent les propriétés ondulatoires de la lumière vues dans les chapitres précédents. Ce chapitre explique comment un disque **code** des bits, pourquoi la **longueur d'onde** du laser fixe la **capacité**, comment la lecture repose sur des **interférences**, puis comment un écran LCD utilise la **polarisation** pour allumer ou éteindre chaque pixel.

## L'idée : le chemin de cailloux

Sur un disque, l'information est écrite comme un chemin de cailloux en spirale : des creux et des plats. Plus la lampe de poche qui éclaire le chemin a un faisceau fin, plus on peut serrer les cailloux, et plus le chemin contient d'information sur la même surface.

## Les mots du sujet

<div class="encadre">

- **Piste** : spirale gravée sur le disque, faite d'une alternance de **creux** (pits) et de **plats** (lands).
- **Pas** : distance entre deux spires voisines de la piste.
- **Diamètre de focalisation** : taille de la tache laser sur la piste ; il est limité par la diffraction.
- **Cristal liquide** : substance dont les molécules allongées s'orientent ensemble et peuvent faire tourner la polarisation de la lumière ; leur orientation change sous l'effet d'une tension.

</div>

## 1. Le codage des données

La piste porte des creux et des plats de longueurs variables. Ce n'est pas un creux ou un plat qui code un bit, mais le **passage** de l'un à l'autre : chaque transition correspond à un « 1 », chaque absence de transition sur une longueur élémentaire à un « 0 ». Le laser lit la piste en tournant, et un photodétecteur enregistre les variations d'intensité réfléchie.

## 2. La capacité et la diffraction

On ne peut pas focaliser un faisceau laser en un point : à cause de la diffraction par la lentille, la tache a un diamètre minimal :

$$
d \approx 1{,}22\,\frac{\lambda}{ON}
$$

où $ON$ est l'ouverture numérique de la lentille de focalisation. Les creux et le pas doivent être de l'ordre de cette tache. La capacité est inversement proportionnelle à la surface d'un bit, donc à **$d^2$** :

| Support | λ (nm) | ON | Capacité |
|---|---|---|---|
| CD | 780 | 0,45 | 700 Mo |
| DVD | 650 | 0,60 | 4,7 Go |
| Blu-ray | 405 | 0,85 | 25 Go |

Le laser **bleu-violet** et la lentille plus ouverte du Blu-ray donnent une tache environ 2 fois plus petite que celle du DVD, et 4 à 5 fois plus de bits par surface.

## 3. Lire par interférences

Le creux a une profondeur $h$ choisie pour que, lorsque la tache laser chevauche un bord de creux, la lumière réfléchie au fond du creux et celle réfléchie sur le plat **interfèrent de façon destructive**. Le retard de propagation correspond à une différence de marche $\delta = 2h$ (aller et retour) dans le plastique d'indice $n$ :

$$
2h = \frac{\lambda_{\text{plastique}}}{2} \quad \Rightarrow \quad h = \frac{\lambda}{4\,n}
$$

Sur un plat ou au fond d'un creux, l'intensité réfléchie est forte ; à une transition, elle chute. Le détecteur repère ces chutes.

## 4. Mesurer le pas d'un disque

La piste d'un disque se comporte comme un **réseau par réflexion**. En éclairant le disque avec un laser de longueur d'onde connue et en mesurant l'angle des taches de diffraction, la formule des réseaux $\sin\theta = k\,\lambda/a$ donne le pas $a$ : environ 1,6 µm pour un CD, 0,74 µm pour un DVD. C'est aussi pourquoi un CD irise la lumière blanche.

## 5. L'afficheur à cristaux liquides

Chaque pixel d'un écran LCD est une petite cellule comprenant :

1. un **rétroéclairage** blanc (LED) ;
2. un **polariseur** d'entrée ;
3. une couche de **cristaux liquides** entre deux électrodes transparentes ;
4. un **analyseur** croisé avec le polariseur ;
5. un **filtre coloré** rouge, vert ou bleu (trois sous-pixels par pixel).

**Sans tension**, les cristaux liquides sont disposés en hélice et font tourner la polarisation de 90° : la lumière, tournée, passe l'analyseur. Le sous-pixel est **lumineux**.

**Sous tension**, les molécules s'alignent sur le champ électrique et ne font plus tourner la polarisation : les polariseurs étant croisés, la lumière est **bloquée**. Le sous-pixel est **sombre**.

Une tension intermédiaire donne une rotation partielle et un niveau de gris. Combinés aux filtres colorés, les trois sous-pixels reproduisent la couleur par synthèse additive.

## Exemple guidé

Comparons les taches de focalisation d'un DVD et d'un Blu-ray.

1. **DVD** : $d = 1{,}22 \times 650/0{,}60 \approx 1\,320$ nm.
2. **Blu-ray** : $d = 1{,}22 \times 405/0{,}85 \approx 580$ nm.
3. **Rapport des surfaces** : $(1\,320/580)^2 \approx 5{,}2$.
4. **Capacité attendue** : $4{,}7 \times 5{,}2 \approx 24$ Go, proche des 25 Go réels.

## Les pièges

- Croire que les creux codent les « 1 » et les plats les « 0 ».
- Oublier l'aller-retour dans la profondeur du creux.
- Penser que la capacité est proportionnelle à $1/\lambda$ et non à $1/\lambda^2$.
- Croire qu'un écran LCD produit sa lumière dans chaque cristal : elle vient du rétroéclairage.
