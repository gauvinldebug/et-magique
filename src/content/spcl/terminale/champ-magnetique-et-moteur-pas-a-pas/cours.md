---
titre: "Comment faire tourner un moteur d'un angle précis ?"
court: "Champ magnétique et moteur pas à pas"
description: "Sciences physiques et chimiques en laboratoire, terminale STL : intérêt du contrôle d'un système ou d'un procédé, contrôle d'une position, sources de champ magnétique (aimants, courants, Terre), vecteur champ magnétique (valeur, direction, sens), teslamètre, ordres de grandeur, lignes de champ d'un aimant et d'une bobine, champ créé par une bobine parcourue par un courant, principe du moteur pas à pas (rotor aimanté, bobines alimentées successivement), pas angulaire, nombre de pas par tour, vitesse de rotation, pilotage par microcontrôleur, exemple de l'autofocus. Exercices corrigés. Sciences physiques et chimiques en laboratoire, terminale STL."
ordre: 22
publie: 2026-11-28T19:22:00
video:
  youtube: ""
piege: "**Un moteur pas à pas ne sait pas où il est.** Il exécute le nombre de pas qu'on lui commande, sans mesurer sa position. S'il est trop chargé ou trop rapide, il « saute » des pas et le décalage n'est pas détecté : le contrôle est en boucle ouverte."
pdf:
  cours: /pdf/spcl/terminale/champ-magnetique-et-moteur-pas-a-pas-cours.pdf
  fiche: /pdf/spcl/terminale/champ-magnetique-et-moteur-pas-a-pas-fiche.pdf
  exercices: /pdf/spcl/terminale/champ-magnetique-et-moteur-pas-a-pas-exercices.pdf
suivant: boucle-de-regulation-correcteurs-p-et-pi
---

## Ce que tu vas comprendre

Imprimantes 3D, platines de microscope motorisées, objectifs d'appareils photo, vannes de dosage : tous ces systèmes doivent **positionner** un élément avec précision. Le **moteur pas à pas** est la solution la plus simple pour cela. Pour comprendre son fonctionnement, ce chapitre commence par le **champ magnétique** : ses sources, ses caractéristiques, sa mesure et ses ordres de grandeur.

## L'idée : la boussole qu'on promène

Approche un aimant d'une boussole : l'aiguille s'oriente vers lui. Déplace l'aimant tout autour, et l'aiguille tourne en le suivant. Un moteur pas à pas fait exactement cela, sauf que l'aimant qu'on déplace est remplacé par des bobines qu'on allume l'une après l'autre, et que l'aiguille est le rotor du moteur.

## Les mots du sujet

<div class="encadre">

- **Champ magnétique** $\vec{B}$ : grandeur vectorielle qui décrit l'action magnétique en un point ; sa valeur s'exprime en **tesla** (T).
- **Ligne de champ** : courbe tangente en chaque point au vecteur champ ; elle sort par le pôle nord d'un aimant et rentre par le pôle sud.
- **Teslamètre** : appareil à sonde (souvent à effet Hall) qui mesure la valeur du champ selon une direction.
- **Moteur pas à pas** : moteur dont le rotor tourne d'un angle fixe, le **pas**, à chaque impulsion de commande.
- **Boucle ouverte** : commande sans mesure de l'effet produit.

</div>

## 1. Pourquoi contrôler un système

Contrôler un système, c'est s'assurer qu'une grandeur (position, température, débit) atteint et garde la valeur voulue. C'est nécessaire pour la **qualité** d'un produit (dosage précis), la **sécurité** (pression d'une cuve), les **économies** d'énergie et de matière, et l'**automatisation** de tâches répétitives.

## 2. Les sources de champ magnétique

- les **aimants** permanents ;
- les **courants électriques** : un fil, une bobine, un électroaimant ;
- la **Terre**, dont le champ oriente les boussoles.

## 3. Caractéristiques et mesure

En un point, le champ magnétique a une **valeur**, une **direction** et un **sens**. Une petite aiguille aimantée s'oriente selon sa direction, son pôle nord indiquant le sens. Le teslamètre donne la valeur ; en tournant la sonde, on cherche la direction qui donne la valeur maximale.

Ordres de grandeur :

| Source | Valeur |
|---|---|
| champ terrestre (composante horizontale en France) | $2 \times 10^{-5}$ T |
| aimant de réfrigérateur | $5 \times 10^{-3}$ T |
| aimant néodyme au contact | 0,5 à 1 T |
| IRM médicale | 1,5 à 3 T |

## 4. Le champ d'une bobine

Une bobine parcourue par un courant crée un champ semblable à celui d'un aimant droit : elle a une face nord et une face sud. À l'intérieur d'une bobine longue, le champ est **uniforme**, parallèle à l'axe, et proportionnel à l'**intensité** et au **nombre de spires par mètre**. Inverser le courant **inverse** le sens du champ. Couper le courant le supprime : c'est l'intérêt de l'électroaimant.

## 5. Le principe du moteur pas à pas

Un moteur pas à pas comprend :

- un **rotor** aimanté (ou en fer doux denté) qui peut tourner ;
- un **stator** portant plusieurs bobines disposées autour du rotor.

On alimente les bobines **successivement**, dans un ordre précis. À chaque étape, le champ créé par la bobine alimentée attire le rotor, qui s'aligne dessus et tourne d'un **pas**. En répétant la séquence, le rotor tourne pas par pas. Inverser l'ordre inverse le sens de rotation.

- **Pas angulaire** : souvent 1,8°, soit 200 pas par tour.
- **Vitesse** : elle est fixée par la **fréquence** des impulsions. À 400 pas/s avec 200 pas/tour, le moteur fait 2 tours/s.
- **Couple de maintien** : bobine alimentée, le rotor reste bloqué à sa position.

## 6. Le pilotage par microcontrôleur

Un microcontrôleur envoie les impulsions à une **carte de puissance** (driver) qui alimente les bobines. Le programme fixe le **nombre de pas** (donc l'angle) et le **délai** entre deux pas (donc la vitesse). Modifier ces deux valeurs dans le code suffit pour changer la position finale ou la vitesse.

## 7. Un exemple : l'autofocus par détection de contraste

Dans un appareil photo, un moteur pas à pas déplace la lentille par petits pas. À chaque position, le processeur calcule le **contraste** de l'image (écarts entre pixels voisins). Le contraste est maximal quand l'image est nette : le programme cherche la position qui le maximise, puis s'y arrête. On peut reproduire ce principe au laboratoire avec une lentille, un capteur d'image et un moteur pas à pas.

## Exemple guidé

Un moteur de 200 pas/tour entraîne une vis de pas 2,0 mm (une rotation complète fait avancer le chariot de 2,0 mm).

1. **Avance par pas** : $2{,}0/200 = 0{,}010$ mm, soit 10 µm.
2. **Pour avancer de 5,0 mm** : $5{,}0/0{,}010 = 500$ pas.
3. **Avec 1 ms entre deux pas** : durée 0,50 s, vitesse 10 mm/s.

## Les pièges

- Croire qu'un moteur pas à pas mesure sa propre position.
- Confondre la direction du champ et son sens.
- Oublier qu'inverser le courant inverse le champ d'une bobine.
- Demander une vitesse trop élevée : le moteur décroche.
