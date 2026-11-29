---
titre: "Comment vérifier qu'un prototype tient ses promesses ?"
court: "Prototypage, essais et validation"
description: "Ingénierie, innovation et développement durable, terminale STI2D : moyens de prototypage rapide (impression 3D, découpe laser, fraisage numérique, carte électronique de prototypage), chaîne numérique continue, coulage de pièces en résine ou en alliage, virtualisation logicielle, protocole d'essai, sécurité de mise en œuvre, essais sur éprouvettes et maquettes, expérimentations sur les constituants de puissance et d'information, mesures et incertitudes, écart entre simulation et réel, intégration, vérification et validation des performances. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 10
publie: 2026-11-28T18:10:00
video:
  youtube: ""
piege: "**Un seul essai ne prouve pas grand-chose.** Une mesure peut être faussée par un mauvais branchement, une température inhabituelle, une pièce défectueuse. On répète l'essai, on note les conditions et on évalue l'incertitude avant de dire qu'un prototype est conforme."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/prototypage-essais-et-validation-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/prototypage-essais-et-validation-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/prototypage-essais-et-validation-exercices.pdf
suivant: fondations-porteurs-et-conception-des-ouvrages
---

## Ce que tu vas comprendre

Entre la maquette numérique et le produit de série, il y a le **prototype**. On le fabrique vite et à moindre coût pour **tester** ce que la simulation a prévu. Ce chapitre présente les moyens de **prototypage rapide**, la manière d'écrire un **protocole d'essai** sûr et rigoureux, et la démarche de **validation** : comparer les mesures au cahier des charges et à la simulation.

## L'idée : la répétition générale

Avant la première d'une pièce de théâtre, la troupe fait une répétition générale, en costumes, dans la vraie salle. On découvre ce qu'on n'avait pas vu sur le papier : un décor trop lourd, une sortie trop lente. On corrige avant le public. Le prototype est la répétition générale du produit.

## Les mots du sujet

<div class="encadre">

- **Prototype** : premier exemplaire, souvent partiel, destiné à tester une fonction ou une forme.
- **Prototypage rapide** : fabrication directe depuis le fichier numérique (imprimante 3D, découpe laser, fraiseuse à commande numérique).
- **Protocole d'essai** : description précise de ce qu'on mesure, avec quel matériel, dans quelles conditions, en quelle sécurité.
- **Vérification** : le prototype respecte-t-il les spécifications ? **Validation** : répond-il au besoin de l'utilisateur ?
- **Incertitude** : intervalle dans lequel se trouve probablement la vraie valeur.

</div>

## 1. Les moyens de prototypage

| Moyen | Principe | Usage |
|---|---|---|
| **Impression 3D** (dépôt de fil) | ajout de matière couche par couche | boîtiers, supports, pièces de forme complexe |
| **Impression résine** | photopolymérisation | petites pièces précises, moules |
| **Découpe laser** | enlèvement par faisceau sur plaque | panneaux, boîtes, gabarits en bois ou acrylique |
| **Fraisage numérique** | enlèvement par outil rotatif | pièces en aluminium, bois, mousse |
| **Coulage** | résine ou alliage coulé dans un moule obtenu par prototypage | pièce en « bonne matière » |
| **Carte de prototypage** et platine d'essai | montage électronique sans soudure | tester la chaîne d'information |
| **Machine virtuelle** | logiciel qui simule un ordinateur complet | tester un serveur ou une application sans matériel |

La **chaîne numérique** est continue : maquette CAO, fichier d'export (STL pour l'impression, DXF pour la découpe), logiciel de préparation (tranchage, parcours d'outil), machine. C'est le quotidien d'un **fablab**.

## 2. Écrire un protocole d'essai

1. **Objectif** : quelle performance vérifie-t-on, et quel est le critère du cahier des charges ?
2. **Grandeurs** mesurées et **appareils** (multimètre, wattmètre, dynamomètre, chronomètre, thermomètre) avec leur calibre.
3. **Schéma** du montage et position des appareils.
4. **Conditions** : température ambiante, tension d'alimentation, charge appliquée.
5. **Étapes** numérotées, reproductibles par quelqu'un d'autre.
6. **Sécurité** : coupure d'alimentation avant branchement, protections des pièces tournantes, lunettes, limitation des charges, consignation.
7. **Exploitation** : tableau de mesures, calculs, graphique.

On fait **varier un seul paramètre à la fois** pour connaître son influence.

## 3. Les essais typiques

- **Matériaux et structures** : traction, compression, flexion sur éprouvettes ; essais sur maquette à échelle réduite pour comparer deux formes.
- **Chaîne de puissance** : mesurer puissances absorbée et utile, rendement, échauffement, sur des constituants du commerce.
- **Chaîne d'information** : vérifier qu'un capteur renvoie la bonne valeur, qu'une trame est bien reçue, qu'un temps de réponse est respecté.

## 4. Mesure et incertitude

Toute mesure est entachée d'erreurs (appareil, lecture, conditions). On répète la mesure $n$ fois, on calcule la **moyenne** $\bar{x}$ et on estime une **incertitude** $u$. On écrit le résultat :

$$
x = \bar{x} \pm u
$$

Un résultat est **conforme** si tout l'intervalle respecte le critère. Si l'intervalle chevauche la limite, on ne peut pas conclure : il faut des mesures plus précises.

## 5. Comparer et valider

On confronte trois choses :

- le **cahier des charges** (ce qu'on veut) ;
- la **simulation** (ce qu'on a prévu) ;
- la **mesure** sur le prototype (ce qu'on obtient).

L'**écart** relatif entre simulation et mesure vaut $\dfrac{|x_{\text{mes}} - x_{\text{sim}}|}{x_{\text{mes}}}$. Un écart important signale un modèle incomplet (frottement oublié, masse sous-estimée) : on **recale** le modèle, ce qui améliore les simulations suivantes. Les éléments prototypés sont **intégrés** un à un, en vérifiant chaque interface avant l'assemblage complet.

## Exemple guidé

Le cahier des charges d'un support imprimé en 3D impose une flèche inférieure à 2,0 mm sous 50 N. La simulation prévoit 1,5 mm. Cinq essais donnent 1,7 ; 1,8 ; 1,9 ; 1,7 ; 1,9 mm, avec une incertitude estimée à ± 0,1 mm.

1. **Moyenne** : $\dfrac{1{,}7 + 1{,}8 + 1{,}9 + 1{,}7 + 1{,}9}{5} = 1{,}8$ mm.
2. **Résultat** : $1{,}8 \pm 0{,}1$ mm, soit entre 1,7 et 1,9 mm : **conforme** (inférieur à 2,0).
3. **Écart avec la simulation** : $\dfrac{1{,}8 - 1{,}5}{1{,}8} \approx 17$ %. Le modèle surestime la rigidité, sans doute parce que la pièce imprimée n'est pas pleine (remplissage partiel) : on corrige le matériau du modèle.

## Les pièges

- Changer plusieurs paramètres à la fois.
- Conclure sur une seule mesure.
- Brancher un appareil sous tension ou au mauvais calibre.
- Croire que la simulation a forcément raison quand elle diffère de la mesure.
