---
titre: "La résolution de tous les problèmes de gestion est-elle automatisable ?"
court: "Programmation et IA"
description: "Systèmes d'information de gestion terminale STMG, thème 3.2 : traduction des règles de gestion en traitements, constantes, variables, paramètres, types (entier, flottant, booléen, caractère, chaîne), tableaux et listes, algorithme, langage, programme, affectation, opérateurs arithmétiques et logiques, instructions conditionnelles, boucles, fonctions, bibliothèques et API, tests et mise au point, intelligence artificielle et éthique. Exercices corrigés. Systèmes d'information de gestion terminale STMG."
ordre: 6
publie: 2026-11-28T14:06:00
video:
  youtube: ""
piege: "**Un programme fait exactement ce qu'on lui demande, pas ce qu'on voulait lui demander.** Si la règle de gestion est « remise de 5 % au-delà de 1 000 € », écrire `if montant > 1000` exclut une commande de 1 000 € pile, alors que `if montant >= 1000` l'inclut. Il faut donc relire la règle mot à mot et **tester les valeurs limites**."
pdf:
  cours: /pdf/systemes-information-gestion/terminale/programmer-des-regles-de-gestion-cours.pdf
  fiche: /pdf/systemes-information-gestion/terminale/programmer-des-regles-de-gestion-fiche.pdf
  exercices: /pdf/systemes-information-gestion/terminale/programmer-des-regles-de-gestion-exercices.pdf
suivant: documents-et-balisage
---

## Ce que tu vas comprendre

Beaucoup de décisions de gestion obéissent à des **règles** : appliquer une remise, calculer une prime, relancer un client en retard. Ces règles peuvent être traduites en **programmes** qui s'exécutent automatiquement. Ce chapitre présente les briques de la programmation (variables, types, conditions, boucles, fonctions), la démarche d'écriture et de **test** d'un programme, l'usage de **bibliothèques** et d'**API**, et les apports et limites de l'**intelligence artificielle**.

## L'idée : la recette de cuisine

Une recette est un algorithme : des ingrédients (les données), des étapes dans un ordre précis, des conditions (« si la pâte colle, ajouter de la farine ») et des répétitions (« mélanger jusqu'à obtenir une pâte lisse »). Un cuisinier humain improvise quand la recette est floue ; un ordinateur, jamais.

## Les mots du sujet

<div class="encadre">

- **Règle de gestion** : règle de fonctionnement de l'organisation (« les clients fidèles depuis plus de 3 ans ont 10 % de remise »).
- **Algorithme** : suite finie d'instructions qui résout un problème.
- **Programme** : algorithme écrit dans un **langage** compréhensible par la machine (Python, par exemple).
- **Variable** : espace nommé qui contient une valeur pouvant changer. **Constante** : valeur fixe (un taux de TVA). **Paramètre** : valeur transmise à une fonction.
- **Types** : entier (`int`), flottant (`float`), booléen (`True`/`False`), chaîne de caractères (`str`), liste.

</div>

## 1. De la règle de gestion au traitement

<div class="etape o">

- **Analyser** la règle : quels résultats obtenir, quelles données utiliser, quelles opérations faire.
- **Écrire l'algorithme** en langage naturel.
- **Traduire** en programme.
- **Tester** avec des cas normaux et des **cas limites**, puis corriger (mise au point).

</div>

## 2. Les briques d'un programme

**Affectation et opérateurs.** On affecte une valeur à une variable avec `=`. Opérateurs arithmétiques : `+ - * /`, `//` (division entière), `%` (reste). Opérateurs de comparaison : `== != < > <= >=`. Opérateurs logiques : `and`, `or`, `not`.

**Instruction conditionnelle.**

```python
TAUX_REMISE = 0.05
montant = 1250.0
if montant >= 1000:
    remise = montant * TAUX_REMISE
else:
    remise = 0
net = montant - remise
print(net)
```

**Boucle.** La boucle `for` répète un traitement pour chaque élément d'une liste ; la boucle `while` répète tant qu'une condition est vraie.

```python
ventes = [120, 340, 80, 560]
total = 0
for v in ventes:
    total = total + v
print(total)   # affiche 1100
```

**Fonction.** Une fonction regroupe un traitement réutilisable, avec des paramètres et une valeur retournée.

```python
def prime(ca, objectif):
    if ca >= objectif:
        return 0.02 * ca
    return 0

print(prime(60000, 50000))   # affiche 1200.0
```

## 3. Lire et comprendre un programme

On doit savoir **expliquer** ce que fait un code : suivre les valeurs des variables ligne par ligne, repérer les conditions et les boucles, prévoir le résultat. Un **tableau de suivi** (une colonne par variable, une ligne par étape) aide à ne pas se perdre.

## 4. Bibliothèques et API

Une **bibliothèque** est un ensemble de fonctions déjà écrites qu'on importe (`import math`, `import csv`, ou une bibliothèque pour lire un fichier de données). Une **API** (interface de programmation applicative) permet à un programme de dialoguer avec un autre logiciel ou service : récupérer la météo, un taux de change, vérifier une adresse, interroger des données ouvertes. On gagne du temps et on s'appuie sur des outils fiables.

## 5. L'intelligence artificielle

Les programmes classiques suivent des **règles écrites** par des humains (moteurs de règles). L'**intelligence artificielle** par apprentissage automatique fonctionne autrement : à partir de milliers d'exemples, le système **apprend** lui-même à reconnaître des régularités (détecter une fraude, prévoir des ventes, reconnaître une image, répondre en langage naturel).

<div class="etape o">

- **Apports** : traitement de volumes énormes, tâches répétitives automatisées, aide à la décision, assistants conversationnels. Couplée à la robotisation, elle profite à la sécurité, au transport, à la santé.
- **Limites et enjeux éthiques** : erreurs difficiles à expliquer, **biais** reproduits à partir des données d'apprentissage (un outil de tri de CV qui défavorise certains profils), respect de la vie privée, **transparence des algorithmes**, responsabilité en cas d'erreur, effets sur l'emploi. L'Union européenne encadre ces usages par un règlement sur l'IA.

</div>

Tout problème de gestion n'est donc pas automatisable : certaines décisions demandent du jugement, de l'éthique ou de l'empathie, et l'humain doit garder le **contrôle**.

## Exemple guidé

Règle de gestion : « un client est relancé si sa facture a plus de 30 jours de retard ; au-delà de 60 jours, le dossier passe au contentieux ».

1. **Données** : nombre de jours de retard. **Résultat** : action à mener.
2. **Programme** :

```python
def action(retard):
    if retard > 60:
        return "contentieux"
    elif retard > 30:
        return "relance"
    return "rien"
```

3. **Tests** : `action(10)` donne « rien » ; `action(31)` « relance » ; `action(60)` « relance » ; `action(61)` « contentieux ».
4. **Contrôle** : la règle dit « au-delà de 60 jours » : 60 jours pile reste en relance, conforme.

## Les pièges

- Confondre `=` (affectation) et `==` (comparaison).
- Ne pas tester les valeurs limites d'une condition.
- Croire que l'IA est neutre : elle reproduit les biais de ses données.
