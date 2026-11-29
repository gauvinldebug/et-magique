---
titre: "Comment les pièces d'un mécanisme bougent-elles les unes par rapport aux autres ?"
court: "Liaisons mécaniques et schéma cinématique"
description: "Innovation technologique et ingénierie et développement durable, première STI2D : représentation plane et spatiale d'un mécanisme, classes d'équivalence cinématique, degrés de liberté, liaisons élémentaires (encastrement, pivot, glissière, pivot glissant, hélicoïdale, rotule, appui plan, linéaire), symboles normalisés, schéma cinématique, graphe des liaisons, assemblages fixes et mobiles, transmission et transformation de mouvement. Exercices corrigés. Innovation technologique et ingénierie et développement durable, première STI2D."
ordre: 6
publie: 2026-11-28T18:06:00
video:
  youtube: ""
piege: "**On regroupe en une seule classe d'équivalence toutes les pièces qui ne bougent pas entre elles.** Une roue, sa jante, ses rayons et ses vis forment une seule classe : elles sont assemblées et se déplacent ensemble. Compter chaque pièce séparément rend le schéma cinématique faux et illisible."
pdf:
  cours: /pdf/ingenierie-sti2d/premiere/liaisons-mecaniques-et-schema-cinematique-cours.pdf
  fiche: /pdf/ingenierie-sti2d/premiere/liaisons-mecaniques-et-schema-cinematique-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/premiere/liaisons-mecaniques-et-schema-cinematique-exercices.pdf
suivant: chaine-d-information-capteurs-et-conversion
---

## Ce que tu vas comprendre

Ouvre un vélo, une pince, un essuie-glace : des dizaines de pièces, mais quelques mouvements seulement. Pour comprendre et concevoir un mécanisme, on le simplifie en regroupant les pièces qui bougent ensemble, puis en décrivant comment ces groupes sont **liés**. Ce chapitre présente les **classes d'équivalence**, les **degrés de liberté**, les **liaisons** mécaniques normalisées et le **schéma cinématique**.

## L'idée : les articulations du corps

Ton bras est fait de nombreux os, muscles et tendons, mais pour décrire ses mouvements, on parle d'épaule (tourne dans tous les sens), de coude (tourne dans un seul sens) et de poignet. Un schéma cinématique fait pareil pour une machine : il oublie la forme exacte des pièces et ne garde que leurs articulations.

## Les mots du sujet

<div class="encadre">

- **Classe d'équivalence cinématique** : ensemble de pièces sans mouvement relatif entre elles.
- **Degré de liberté** : mouvement indépendant possible entre deux pièces. Dans l'espace, il y en a 6 au maximum : 3 translations ($T_x$, $T_y$, $T_z$) et 3 rotations ($R_x$, $R_y$, $R_z$).
- **Liaison** : manière dont deux classes sont en contact, qui supprime certains degrés de liberté.
- **Schéma cinématique** : représentation simplifiée d'un mécanisme avec les symboles normalisés des liaisons.
- **Graphe des liaisons** : schéma où chaque classe est un cercle et chaque liaison un trait.

</div>

## 1. Les classes d'équivalence

Méthode : on colorie le plan d'ensemble en donnant la **même couleur** à toutes les pièces fixées ensemble (vissées, soudées, collées, emmanchées). Les roulements, joints et ressorts ne sont en général pas rangés dans une classe : ils réalisent une liaison. On obtient quelques classes : le bâti (fixe), puis les sous-ensembles mobiles.

## 2. Les liaisons élémentaires

| Liaison | Mouvements possibles | Exemple |
|---|---|---|
| **Encastrement** | aucun (0 degré) | pièces vissées |
| **Pivot** | 1 rotation | roue sur son axe, charnière |
| **Glissière** | 1 translation | tiroir, chariot sur rail |
| **Pivot glissant** | 1 rotation + 1 translation de même axe | tige de vérin dans son cylindre |
| **Hélicoïdale** | rotation et translation liées | vis-écrou |
| **Rotule** | 3 rotations | boule d'attelage, épaule |
| **Appui plan** | 2 translations + 1 rotation | objet posé sur une table |
| **Linéaire rectiligne, annulaire, ponctuelle** | 4 ou 5 degrés | contacts sur une ligne ou un point |

Chaque liaison a un **symbole normalisé** (cercle et traits pour la pivot, rectangle pour la glissière…), dessiné en vue plane ou en perspective.

## 3. Construire un schéma cinématique

1. Identifier les classes d'équivalence.
2. Identifier les **surfaces de contact** entre classes et en déduire la liaison.
3. Tracer le **graphe des liaisons**.
4. Placer les symboles aux bons endroits, dans la bonne orientation, et relier par des traits les symboles d'une même classe (même couleur).

Le schéma sert à comprendre le mouvement, à calculer des **lois entrée-sortie** (relation entre le mouvement du moteur et celui de l'effecteur) et à préparer une simulation.

## 4. Assemblages fixes et mobiles

- **Fixes démontables** : vis, boulons, goupilles, clips. **Fixes non démontables** : soudure, collage, rivetage, sertissage.
- **Mobiles** : guidage en rotation (coussinets, roulements), guidage en translation (rails, glissières à billes).

Le choix dépend de la maintenance, du recyclage et du coût.

## 5. Transmettre et transformer le mouvement

- **Transmission** de rotation : engrenages, poulies-courroie, chaîne, accouplements.
- **Transformation** rotation-translation : vis-écrou, pignon-crémaillère, bielle-manivelle (moteur thermique), came.

## Exemple guidé

Un vérin électrique est formé d'un corps fixé au bâti, d'une tige qui sort, et d'une vis entraînée par le moteur.

1. **Classes** : bâti + corps (classe 1) ; vis + rotor du moteur (classe 2) ; tige + écrou (classe 3).
2. **Liaisons** : 2/1 pivot (la vis tourne dans le corps) ; 3/2 hélicoïdale (écrou sur la vis) ; 3/1 glissière (la tige ne tourne pas, elle coulisse).
3. **Loi entrée-sortie** : pour un pas de vis de 5 mm, chaque tour de vis fait avancer la tige de 5 mm.

## Les pièges

- Faire une classe par pièce au lieu de regrouper.
- Confondre pivot (rotation seule) et pivot glissant (rotation et translation).
- Oublier qu'un roulement réalise une liaison, il n'est pas une classe.
