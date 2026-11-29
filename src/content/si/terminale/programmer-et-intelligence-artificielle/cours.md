---
titre: "Programmer un produit et utiliser l'intelligence artificielle"
court: "Programmes et IA"
description: "Analyser et écrire le traitement de l'information en SI terminale : de l'algorithme au programme Python, fonctions et documentation (commentaires), programmation événementielle et interface graphique, lecture de capteurs sur carte microcontrôleur, notions d'intelligence artificielle en approche entrées-sorties (apprentissage automatique, données d'entraînement, moteur d'inférence), limites et biais. Exercices corrigés. Sciences de l'ingénieur terminale."
ordre: 8
publie: 2026-11-28T23:01:00
video:
  youtube: ""
piege: "**Une IA ne connaît que ce qu'on lui a montré.** Un modèle entraîné à reconnaître des pommes rouges sur fond blanc peut se tromper sur une pomme verte dans un panier. La qualité et la variété des données d'entraînement comptent autant que l'algorithme."
pdf:
  cours: /pdf/si/terminale/programmer-et-intelligence-artificielle-cours.pdf
  fiche: /pdf/si/terminale/programmer-et-intelligence-artificielle-fiche.pdf
  exercices: /pdf/si/terminale/programmer-et-intelligence-artificielle-exercices.pdf
suivant: modeles-et-simulation-numerique
---

## Ce que tu vas comprendre

Un robot aspirateur évite les obstacles, une caméra de tri reconnaît les déchets recyclables, une application pilote un éclairage depuis un écran tactile. Derrière chacun, un **programme**. Certains suivent des règles écrites à la main ; d'autres ont **appris** à partir d'exemples : c'est l'intelligence artificielle. En SI, il faut savoir lire et écrire un programme simple, et comprendre ce qu'une IA fait, et ne fait pas.

## L'idée : la recette et l'apprenti

Un **programme classique**, c'est une **recette** : le cuisinier a écrit chaque étape, la machine l'exécute à la lettre. Une **IA par apprentissage**, c'est un **apprenti** à qui on montre des centaines de plats réussis et ratés : il finit par reconnaître un bon plat sans qu'on lui ait donné la règle exacte.

## De l'algorithme au programme

L'algorithme décrit la méthode ; le **programme** la traduit dans un langage exécutable. En SI, on utilise **Python**. Un programme de carte microcontrôleur suit presque toujours le même schéma :

```python
def lire_distance():
    """Renvoie la distance mesurée en cm."""
    return capteur.distance()

while True:                 # boucle principale
    d = lire_distance()     # acquérir
    if d < 20:              # traiter
        moteur.stop()       # commander
    else:
        moteur.avance(50)
```

- Une **fonction** (`def`) regroupe un traitement réutilisable et lui donne un nom.
- La **chaîne de documentation** entre triples guillemets et les **commentaires** après `#` expliquent ce que fait le code. Ils ne changent pas l'exécution, mais rendent le programme lisible par un autre membre de l'équipe.
- On choisit des **noms de variables** parlants : `distance` plutôt que `x`.

D'autres langages existent : C et C++ pour les microcontrôleurs, JavaScript pour le web, des langages graphiques par blocs. Les structures (variables, conditions, boucles, fonctions) sont les mêmes.

## La programmation événementielle

Dans une **interface graphique** (application de téléphone, écran tactile d'une machine), le programme n'avance pas ligne après ligne : il **attend des événements** (clic sur un bouton, glissement d'un curseur, message reçu) et exécute la fonction associée.

```python
def clic_allumer():
    lampe.on()

bouton.quand_clic(clic_allumer)
```

On associe une **fonction de rappel** à chaque événement ; la boucle d'attente est gérée par la bibliothèque. C'est le principe de toutes les applications à écran.

## L'intelligence artificielle : une boîte entrées-sorties

En SI, on aborde l'IA de façon **applicative** : comme une boîte qui reçoit des **entrées** (une image, des mesures, un son) et produit une **sortie** (une catégorie, une décision, une prédiction).

- **L'apprentissage automatique** (machine learning) : on fournit au modèle de nombreux **exemples étiquetés** (des photos de déchets avec leur catégorie). Pendant l'**entraînement**, il ajuste ses paramètres pour que ses sorties ressemblent aux étiquettes. Ensuite, il **classe** des exemples qu'il n'a jamais vus.
- On garde une partie des exemples pour le **test** : on mesure le **taux de réussite** sur des données que le modèle n'a pas vues pendant l'entraînement.
- **Le moteur d'inférence** : une autre approche, où un expert écrit des **règles** (« si la température dépasse 30 °C et que le sol est sec, alors arroser »). Le moteur combine ces règles pour déduire une décision.

## Les limites de l'IA

- Elle dépend des **données** : si les exemples sont peu variés ou déséquilibrés, elle reproduit ces **biais**.
- Elle peut se tromper **avec assurance** : une sortie n'est pas une vérité.
- Elle demande souvent beaucoup de **calcul** et d'énergie pour l'entraînement.
- Dans un produit de sécurité, on garde une **commande prioritaire** classique (arrêt d'urgence, capteur de fin de course) qui ne dépend pas de l'IA.

## Exemple guidé

Une poubelle intelligente doit trier les déchets en trois bacs : plastique, papier, verre. On entraîne un modèle sur 3 000 photos étiquetées, puis on le teste sur 300 photos nouvelles : 270 sont bien classées. Analyse.

1. **Entrées** : la photo du déchet prise par une caméra. **Sortie** : une des trois catégories.
2. **Taux de réussite** : $\dfrac{270}{300} = 0{,}9$, soit 90 %.
3. **Analyse des erreurs** : on regarde les 30 erreurs. Si la plupart sont des bouteilles en plastique transparent classées « verre », les données d'entraînement manquaient sans doute de plastiques transparents.
4. **Amélioration** : ajouter des photos variées de ces cas, puis réentraîner.
5. **Programme** : une boucle qui attend la détection d'un objet (événement), prend la photo, appelle le modèle, et commande la trappe du bon bac.
6. **Conclusion** : <mark>le modèle réussit 90 % des tests ; ses erreurs révèlent un manque dans les données, qu'on corrige en enrichissant l'entraînement</mark>.

## Les pièges

- **Tester l'IA sur les données d'entraînement** : elle les connaît déjà, le score est trompeur.
- **Croire qu'une IA comprend** : elle repère des régularités statistiques dans les données.
- **Oublier les commentaires** : un programme sans explication est difficile à reprendre en équipe.
- **Confondre programme séquentiel et événementiel** : dans une interface, c'est l'utilisateur qui déclenche les actions.
- **Confier la sécurité à l'IA seule** : un arrêt d'urgence doit rester indépendant.
