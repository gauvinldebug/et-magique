---
titre: "Décrire un comportement : algorithmes et diagramme états-transitions"
court: "États-transitions"
description: "Traduire le comportement d'un objet en SI première : comportement séquentiel, algorithme et structures (variables, fonctions, séquence, condition, boucles), diagramme d'états-transitions du langage SysML (états, transitions, événements, conditions de garde, actions), passage du diagramme au programme Python sur carte microcontrôleur. Exercices corrigés. Sciences de l'ingénieur première."
ordre: 7
publie: 2026-11-28T22:03:00
video:
  youtube: ""
piege: "**Une transition sans événement ni condition se déclenche tout de suite.** Si tu oublies d'écrire ce qui la provoque, le système traverse l'état sans s'y arrêter. Chaque flèche doit dire quand on la franchit."
pdf:
  cours: /pdf/si/premiere/algorithmes-et-etats-transitions-cours.pdf
  fiche: /pdf/si/premiere/algorithmes-et-etats-transitions-fiche.pdf
  exercices: /pdf/si/premiere/algorithmes-et-etats-transitions-exercices.pdf
suivant: reseaux-protocoles-et-trames
---

## Ce que tu vas comprendre

Un portail automatique s'ouvre quand on appuie sur la télécommande, s'arrête s'il détecte un obstacle, se referme seul au bout d'une minute. Ce comportement ne dépend pas seulement de ce qui arrive maintenant, mais aussi de **ce que le système est en train de faire**. Pour le décrire sans ambiguïté avant de le programmer, l'ingénieur utilise deux outils : l'**algorithme** et le **diagramme d'états-transitions**.

## L'idée : le jeu de société

Sur un plateau de jeu, ton pion est toujours sur **une case** (un état). Il ne change de case que quand **quelque chose arrive** : tu lances le dé, tu tires une carte (un événement). Et parfois une **règle** s'ajoute : « tu ne passes que si tu as fait un 6 » (une condition de garde). Un diagramme d'états-transitions, c'est le plateau de jeu du système.

## Comportement combinatoire ou séquentiel

- Un comportement est **combinatoire** quand la sortie ne dépend que des entrées du moment : une lampe allumée tant qu'on appuie sur le bouton.
- Il est **séquentiel** quand la sortie dépend aussi de l'**histoire** : un bouton poussoir qui allume au premier appui et éteint au second. Le système doit **mémoriser** son état.

La plupart des produits sont séquentiels : c'est pour eux qu'on utilise les états-transitions.

## Les structures d'un algorithme

Un **algorithme** est une suite finie d'instructions qui résout un problème. On le construit avec quelques briques :

<div class="encadre">

| Structure | Rôle | En Python |
|---|---|---|
| **variable** | mémoriser une valeur | `vitesse = 0` |
| **séquence** | instructions l'une après l'autre | une ligne puis la suivante |
| **condition** | choisir selon un test | `if ... :` / `else:` |
| **boucle bornée** | répéter un nombre connu de fois | `for i in range(10):` |
| **boucle non bornée** | répéter tant qu'un test est vrai | `while ... :` |
| **fonction** | regrouper et nommer un traitement | `def ouvrir():` |

</div>

Sur une carte microcontrôleur, le programme principal est presque toujours une **boucle infinie** : lire les capteurs, décider, commander les actionneurs, recommencer.

## Le diagramme d'états-transitions

C'est un diagramme du langage **SysML**, qui décrit le comportement d'un bloc. On y trouve :

- des **états**, dessinés en rectangles aux coins arrondis : « Fermé », « Ouverture », « Ouvert », « Fermeture ». Le système est toujours dans **un seul état** à la fois ;
- un **état initial**, le disque noir, d'où part la flèche vers le premier état ;
- des **transitions**, les flèches entre états, étiquetées sous la forme :

$$\text{événement}\ [\text{condition}]\ /\ \text{action}$$

- l'**événement** est ce qui déclenche (appui sur un bouton, fin de course atteinte, temporisation écoulée, écrite `after(60 s)`) ;
- la **condition de garde**, entre crochets, doit être vraie pour franchir ;
- l'**action**, après la barre oblique, s'exécute pendant le franchissement.

Dans un état, on peut aussi préciser des activités : `entry /` (à l'entrée), `do /` (pendant), `exit /` (à la sortie). Par exemple, dans l'état « Ouverture » : `do / moteur sens 1`.

## Lire et vérifier un diagramme

Pour valider un diagramme, on se pose trois questions :

1. Depuis chaque état, **tous les événements possibles** sont-ils prévus ? (Que se passe-t-il si on appuie sur la télécommande pendant la fermeture ?)
2. Deux transitions sortant du même état peuvent-elles être vraies **en même temps** ? Il faut alors des conditions qui s'excluent.
3. Les situations **dangereuses** mènent-elles à un état sûr ? (Un obstacle doit toujours arrêter le moteur.)

## Du diagramme au programme

On code l'état courant dans une **variable**, puis la boucle principale teste l'état et les événements :

```python
etat = "ferme"
while True:
    if etat == "ferme" and appui():
        etat = "ouverture"
    elif etat == "ouverture":
        moteur(1)
        if obstacle():
            moteur(0)
            etat = "arret"
        elif fin_course_ouvert():
            moteur(0)
            etat = "ouvert"
```

Cette structure, qu'on appelle une **machine à états**, est utilisée dans les ascenseurs, les distributeurs, les feux de circulation et les robots.

## Exemple guidé

Décris par un diagramme d'états-transitions une lampe de bureau à un bouton poussoir : un appui allume, un nouvel appui éteint, et la lampe s'éteint seule au bout de 2 heures.

1. **États** : « Éteinte » et « Allumée ». L'état initial pointe vers « Éteinte ».
2. **Éteinte vers Allumée** : événement `appui`, action `/ lampe = 1`.
3. **Allumée vers Éteinte** : événement `appui`, action `/ lampe = 0`.
4. **Deuxième transition de sortie** : événement `after(2 h)`, action `/ lampe = 0`.
5. **Vérification** : depuis chaque état, l'appui est prévu ; aucune transition n'est ambiguë.
6. **Conclusion** : <mark>deux états, trois transitions ; la temporisation se compte à partir de l'entrée dans l'état « Allumée »</mark>.

## Les pièges

- **Confondre état et action** : « allumer » est une action, « Allumée » est un état.
- **Oublier l'état initial** : sans lui, on ne sait pas comment démarre le système.
- **Laisser deux transitions vraies en même temps** depuis un même état : le comportement devient imprévisible.
- **Écrire une boucle sans fin de sortie** dans un programme qui devait s'arrêter.
- **Oublier un cas** : que fait le système si l'événement arrive dans un état où il n'est pas prévu ?
