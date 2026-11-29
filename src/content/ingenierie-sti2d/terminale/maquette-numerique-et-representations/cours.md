---
titre: "Comment représenter un produit avant qu'il existe ?"
court: "Maquette numérique et schémas"
description: "Ingénierie, innovation et développement durable, terminale STI2D : maquette numérique d'une pièce et d'un assemblage, modeleur volumique paramétrique, esquisse, contraintes et fonctions, arbre de construction, robustesse du modèle, exploitation (rendu photoréaliste, vue éclatée, réalité virtuelle et augmentée, nuage de points, visite virtuelle), démarches BIM et PLM, schéma architectural, schéma électrique, schéma fluidique, lecture de plans. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 1
publie: 2026-11-28T18:01:00
video:
  youtube: ""
piege: "**Un modèle 3D joli n'est pas forcément un bon modèle.** Si les cotes sont tapées au hasard et les esquisses mal contraintes, la moindre modification (changer une épaisseur, un diamètre) fait tout casser. Un modèle robuste est piloté par quelques paramètres bien choisis et un arbre de construction logique."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/maquette-numerique-et-representations-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/maquette-numerique-et-representations-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/maquette-numerique-et-representations-exercices.pdf
suivant: choix-des-materiaux-et-des-constituants
---

## Ce que tu vas comprendre

Aujourd'hui, un produit existe d'abord dans l'ordinateur. La **maquette numérique** sert à concevoir les pièces, à vérifier qu'elles s'assemblent, à simuler leur comportement, à présenter le projet et à préparer la fabrication. Les **schémas** complètent cette maquette en montrant l'organisation des réseaux électriques, fluidiques ou informationnels. Ce chapitre explique comment on construit un modèle **robuste** et comment on l'exploite.

## L'idée : la recette de cuisine

Une photo de gâteau ne permet pas de le refaire. La recette, si : les ingrédients, les quantités et l'ordre des étapes. Une maquette paramétrique, c'est une **recette** : des esquisses, des cotes et une suite d'opérations. Si tu veux un gâteau deux fois plus grand, tu changes une quantité et la recette s'adapte.

## Les mots du sujet

<div class="encadre">

- **Modeleur volumique paramétrique** : logiciel de CAO (conception assistée par ordinateur) où chaque forme dépend de cotes modifiables.
- **Esquisse** : dessin 2D contraint (cotes, parallélisme, tangence…) qui sert de base à une forme 3D.
- **Fonction** : opération qui crée ou enlève de la matière (extrusion, révolution, perçage, congé, chanfrein).
- **Arbre de construction** : liste ordonnée des esquisses et fonctions d'une pièce, ou des pièces et contraintes d'un assemblage.
- **BIM** (bâtiment) et **PLM** (industrie) : démarches où une maquette unique et renseignée est partagée par tous les acteurs pendant toute la vie du produit.

</div>

## 1. Construire une pièce

1. Choisir un **plan d'esquisse** et une origine logiques (souvent un plan de symétrie).
2. Tracer une esquisse **entièrement contrainte** : aucun point ne doit pouvoir bouger librement.
3. Appliquer une **fonction** : extrusion d'un profil, révolution autour d'un axe.
4. Ajouter les détails (perçages, congés, chanfreins) **à la fin**, car ils dépendent des formes principales.
5. Nommer les **paramètres** importants (longueur, épaisseur, diamètre) et, si besoin, les relier par des équations (par exemple : diamètre de perçage = diamètre de vis + 0,5 mm).

## 2. Construire un assemblage

On importe les pièces puis on les positionne par des **contraintes d'assemblage** (coïncidence de plans, coaxialité, distance). Ces contraintes reproduisent les **liaisons mécaniques** : une coaxialité seule laisse une rotation et une translation, comme une liaison pivot glissant. L'assemblage permet de vérifier :

- les **interférences** (deux pièces qui se chevauchent) ;
- les **jeux** de fonctionnement ;
- le **mouvement** du mécanisme ;
- la masse et le centre de gravité.

## 3. La robustesse du modèle

Un modèle est **robuste** s'il supporte des modifications sans erreurs. Pour cela :

- s'appuyer sur les plans d'origine plutôt que sur des arêtes qui peuvent disparaître ;
- éviter les cotes en double et les esquisses sous-contraintes ;
- garder un arbre court et lisible, avec des noms clairs ;
- adapter la méthode au besoin : un modèle pour une simulation de résistance peut être simplifié (sans petits congés, sans filetages), un modèle pour la fabrication doit être complet.

## 4. Exploiter la maquette

| Usage | Ce qu'on obtient |
|---|---|
| Rendu **photoréaliste** | image de présentation avec matériaux et lumières |
| **Vue éclatée** | pièces écartées le long de leur axe de montage, pour la notice ou la maintenance |
| **Réalité virtuelle** | immersion dans le produit ou le bâtiment à l'échelle 1 |
| **Réalité augmentée** | maquette superposée au réel sur une tablette |
| **Nuage de points** | relevé 3D d'un objet ou d'un bâtiment existant par scanner, base d'une rénovation |
| **Visite virtuelle** | parcours d'un ouvrage pour valider circulations, accès et sécurité |
| Mise en plan | dessin coté des seules dimensions utiles à la fonction |

En **BIM**, chaque objet de la maquette porte des informations (matériau, performance thermique, prix, fournisseur) : l'architecte, les bureaux d'études, l'entreprise et le gestionnaire du bâtiment travaillent sur la même base.

## 5. Les schémas

- **Schéma architectural** : non normalisé, il montre l'organisation d'un produit (blocs, cheminement des câbles, gaines, tuyaux).
- **Schéma électrique** : normalisé, avec symboles (source, interrupteur, moteur, protection) et repères.
- **Schéma fluidique** : pompes, vannes, vérins, distributeurs, échangeurs, sens d'écoulement.
- **Plans** d'un projet de construction : vue en plan, coupe, façade, profil en long, à une échelle donnée (1/50, 1/100).

## Exemple guidé

On doit modéliser une entretoise cylindrique percée, dont la longueur variera selon les versions.

1. **Esquisse** : un rectangle dans le plan qui contient l'axe, de hauteur égale au rayon extérieur et de largeur égale à la longueur $L$, avec l'axe de révolution sur un côté.
2. **Fonction** : révolution de 360° autour de l'axe.
3. **Perçage** : un trou coaxial de diamètre $d$ sur toute la longueur.
4. **Paramètres** : $L$, $D$ (diamètre extérieur) et $d$ sont nommés ; on pose $d = D - 2e$ avec $e$ l'épaisseur minimale.
5. **Contrôle** : on change $L$ de 30 à 50 mm : la pièce se met à jour sans erreur, le modèle est robuste.

## Les pièges

- Laisser des esquisses sous-contraintes qui se déforment au moindre changement.
- Créer les congés en premier.
- Prendre une vue éclatée pour un plan de fabrication.
- Confondre schéma architectural (organisation) et schéma électrique normalisé.
