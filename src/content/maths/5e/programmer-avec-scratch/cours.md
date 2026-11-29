---
titre: "Programmer avec Scratch : variables, boucles et conditions"
court: "Programmer avec Scratch"
description: "Programmer avec Scratch en 5e : événements, déplacements et repère du lutin, variables, boucles « répéter » et « répéter jusqu'à », conditions « si… alors… sinon », programmes de calcul et figures, expliqués avec un chef d'orchestre qui donne le signal. Exercices corrigés. 5e maths."
ordre: 14
publie: 2026-11-28T19:02:00
video:
  youtube: ""
piege: "**Une variable garde sa valeur d'une exécution à l'autre.** Si tu ne la remets pas à 0 au début du programme (« mettre score à 0 »), le score continue de grimper depuis la partie précédente. Un programme propre commence toujours par **initialiser** ses variables."
pdf:
  cours: /pdf/maths/5e/programmer-avec-scratch-cours.pdf
  fiche: /pdf/maths/5e/programmer-avec-scratch-fiche.pdf
  exercices: /pdf/maths/5e/programmer-avec-scratch-exercices.pdf
---

## Le problème

Dans un jeu, un chat doit attraper une souris. Chaque fois qu'il la touche, le joueur gagne 1 point, et la partie s'arrête à 10 points. Comment le programme sait-il qu'il faut compter, et quand il faut s'arrêter ?

Pour le construire, il faut trois outils : une **variable** pour retenir le score, une **condition** pour tester si le chat touche la souris, et une **boucle** pour recommencer jusqu'à 10. Ce sont les briques de tout programme.

## L'idée : le chef d'orchestre et ses musiciens

Dans Scratch, chaque **lutin** (le chat, la souris, le décor) a son propre programme, comme les musiciens d'un orchestre ont chacun leur partition. Les programmes démarrent quand un **événement** se produit, comme le chef qui lève sa baguette : clic sur le drapeau vert, appui sur une touche, message reçu.

## Événements et déplacements

Un programme Scratch commence toujours par un **bloc chapeau** : « quand le drapeau vert est cliqué », « quand la touche espace est pressée »…

La scène est un **repère** : le centre a pour coordonnées $(0\,;\,0)$. L'abscisse $x$ va de $-240$ (à gauche) à $240$ (à droite), l'ordonnée $y$ va de $-180$ (en bas) à $180$ (en haut).

- « aller à x : 0 y : 0 » place le lutin au centre.
- « avancer de 50 pas » le déplace dans la direction où il regarde.
- « s'orienter à 90 » le tourne vers la droite ; 0 vers le haut, 180 vers le bas, $-90$ vers la gauche.
- « ajouter 10 à x » le décale de 10 vers la droite.

## Les variables

<div class="encadre">

Une **variable** est une boîte qui porte un **nom** et contient une **valeur**. Le programme peut lire la valeur, la remplacer ou la modifier.

</div>

- « mettre score à 0 » : on range 0 dans la boîte « score ».
- « ajouter 1 à score » : la valeur augmente de 1.
- Le bloc rond « score » donne la valeur actuelle, qu'on peut utiliser dans un calcul ou un affichage.

On **initialise** toujours une variable au début du programme. Sinon elle garde la valeur qu'elle avait à la fin de la dernière exécution.

## Les boucles

On a déjà vu « répéter 4 fois » pour un carré. Scratch propose trois boucles :

| Bloc | Ce qu'il fait |
|---|---|
| répéter 10 fois | exécute le contenu un nombre **fixé** de fois |
| répéter jusqu'à ce que… | recommence **tant que** la condition est fausse, s'arrête dès qu'elle devient vraie |
| répéter indéfiniment | ne s'arrête jamais (jusqu'au clic sur le bouton stop) |

« répéter jusqu'à ce que score = 10 » est idéal pour le jeu : on ne sait pas à l'avance combien de tours il faudra.

## Les conditions

<div class="encadre">

« **si** condition **alors** … **sinon** … » : si la condition est vraie, on exécute le premier bloc ; sinon, le second.

</div>

Une condition est une question dont la réponse est **vrai** ou **faux** : « touche la souris ? », « score > 5 », « réponse = 12 ». Les blocs de condition ont une forme hexagonale dans Scratch.

```
si <touche Souris ?> alors
    ajouter 1 à score
    jouer le son Miaou
```

Sans « sinon », il ne se passe rien quand la condition est fausse.

## Programme de calcul et figures

Un programme de calcul se traduit avec une variable :

```
quand le drapeau vert est cliqué
demander Choisis un nombre et attendre
mettre n à réponse
mettre n à n * 3
mettre n à n + 4
dire n
```

Avec 5 : $n$ vaut 5, puis $15$, puis $19$. Le lutin dit 19.

Pour un **polygone régulier** à $k$ côtés, le lutin tourne à chaque sommet de $360 \div k$ degrés : 90° pour un carré, 120° pour un triangle équilatéral, 60° pour un hexagone. Il a fait un tour complet quand il revient à son point de départ.

## Exemple guidé

Écris un programme qui demande un nombre et dit « pair » ou « impair ».

1. **Événement** : quand le drapeau vert est cliqué.
2. **Entrée** : demander « Donne un nombre entier » et attendre.
3. **Test** : un nombre est pair si le reste de sa division par 2 est 0. Scratch a le bloc « réponse modulo 2 », qui donne ce reste.
4. **Condition** : si « réponse modulo 2 = 0 » alors dire « pair », sinon dire « impair ».
5. **Vérification** : avec 14, le reste est 0, le lutin dit pair. Avec 7, le reste est 1, il dit <mark>impair</mark>.

## Retour au problème

Le programme du chat s'écrit :

```
quand le drapeau vert est cliqué
mettre score à 0
répéter jusqu'à ce que <score = 10>
    s'orienter vers Souris
    avancer de 5 pas
    si <touche Souris ?> alors
        ajouter 1 à score
        envoyer à tous nouvelle position
stop tout
```

La **variable** retient le score, la **condition** détecte la touche, la **boucle** « répéter jusqu'à » tourne tant que le score n'a pas atteint 10. Côté souris, un programme « quand je reçois nouvelle position » la place ailleurs au hasard. <mark>Les trois briques suffisent à faire un vrai jeu.</mark>

## Les pièges

- **Oublier d'initialiser** une variable : le score repart de l'ancienne valeur.
- **Confondre « mettre à » et « ajouter à »** : « mettre score à 1 » remplace la valeur, « ajouter 1 à score » l'augmente.
- **Placer un bloc hors de la boucle** : il ne s'exécute qu'une seule fois.
- **Inverser la condition de « répéter jusqu'à »** : la boucle s'arrête quand la condition devient **vraie**.
- **Se tromper d'angle** dans un polygone : on tourne de $360 \div k$, pas de l'angle intérieur de la figure.

En 3e, tu retrouveras ces outils dans le chapitre [algorithmique et programmation](/maths/3e/algorithmique-et-programmation/cours/).
