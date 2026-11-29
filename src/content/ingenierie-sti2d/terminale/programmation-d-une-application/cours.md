---
titre: "Comment écrire le programme qui fait vivre un produit ?"
court: "Programmation d'une application"
description: "Ingénierie, innovation et développement durable, terminale STI2D : bilan des entrées et sorties (logiques, analogiques, numériques), structure d'un programme embarqué (initialisation et boucle principale), types de variables (booléen, entier, flottant, chaîne, tableau), structures de contrôle (séquence, condition, boucles), fonctions, bibliothèques, méthodes et propriétés, langages Python et C++, pages web en HTML, CSS et PHP, règles d'écriture (organisation, commentaires, documentation), mise au point (débogage pas à pas, point d'arrêt, affichage de variables), intégration de programmes. Exercices corrigés. Ingénierie, innovation et développement durable, terminale STI2D."
ordre: 8
publie: 2026-11-28T18:08:00
video:
  youtube: ""
piege: "**Une comparaison s'écrit avec deux signes égal.** En Python comme en C++, `if temperature = 25` est une erreur (ou pire, en C++, une affectation qui est toujours vraie). On écrit `if temperature == 25`, et pour un capteur on préfère tester un seuil (`>=`) plutôt qu'une égalité exacte, rarement atteinte."
pdf:
  cours: /pdf/ingenierie-sti2d/terminale/programmation-d-une-application-cours.pdf
  fiche: /pdf/ingenierie-sti2d/terminale/programmation-d-une-application-fiche.pdf
  exercices: /pdf/ingenierie-sti2d/terminale/programmation-d-une-application-exercices.pdf
suivant: constituants-de-puissance-et-stockage
---

## Ce que tu vas comprendre

Un produit connecté ne fait rien sans son **programme**. Ce chapitre explique comment passer du cahier des charges au code : faire le **bilan des entrées-sorties**, structurer le programme, choisir les **types de variables**, utiliser les **bibliothèques**, écrire un code lisible et le **mettre au point**. Les exemples sont en Python, avec l'équivalent en C++ quand il diffère.

## L'idée : la fiche de poste

Un nouvel employé reçoit une fiche : ce qu'il doit préparer en arrivant le matin (initialisation), puis ce qu'il doit surveiller et faire en boucle toute la journée (boucle principale), et les procédures précises pour les cas particuliers (fonctions). Un programme embarqué est écrit exactement comme ça.

## Les mots du sujet

<div class="encadre">

- **Entrée** : information reçue (bouton, capteur). **Sortie** : action commandée (LED, moteur, écran).
- **Variable** : case mémoire nommée qui contient une valeur d'un certain **type**.
- **Fonction** : bloc de code nommé, réutilisable, qui reçoit des paramètres et peut renvoyer un résultat.
- **Bibliothèque** : ensemble de fonctions déjà écrites pour piloter un composant (écran, capteur, module Wi-Fi). Elle propose des **méthodes** (actions) et des **propriétés** (caractéristiques).
- **Débogage** : recherche et correction des erreurs.

</div>

## 1. Faire le bilan des entrées-sorties

Avant de coder, on liste chaque entrée et sortie avec sa **nature** et la broche utilisée :

| Constituant | Sens | Nature | Broche |
|---|---|---|---|
| Bouton poussoir | entrée | logique | D2 |
| Sonde de température | entrée | analogique | A0 |
| Capteur I2C d'humidité | entrée | numérique | SDA, SCL |
| Ventilateur | sortie | MLI | D9 |

Ce tableau évite les conflits de broches et prépare le choix des bibliothèques.

## 2. La structure d'un programme embarqué

1. **Importation** des bibliothèques.
2. **Déclaration** des constantes (seuils, numéros de broches) et des variables.
3. **Initialisation** : configuration des broches, démarrage des communications. Exécutée une fois.
4. **Boucle principale** : lire les entrées, calculer, commander les sorties, recommencer indéfiniment.

En C++ pour carte Arduino, ce sont les fonctions `setup()` et `loop()`. En Python sur microcontrôleur, une boucle `while True:` après l'initialisation.

## 3. Les types de variables

| Type | Contenu | Exemple |
|---|---|---|
| booléen | vrai ou faux | `porte_ouverte = True` |
| entier | nombre sans virgule | `compteur = 0` |
| flottant | nombre à virgule | `temperature = 21.5` |
| chaîne | texte | `message = "Alerte"` |
| tableau ou liste | plusieurs valeurs | `mesures = [20.1, 20.4, 20.3]` |

En C++, on déclare le type (`int`, `float`, `bool`) ; un entier sur 8 bits ne dépasse pas 255, ce qui crée des débordements si on l'oublie.

## 4. Les structures de contrôle

- **Séquence** : les instructions s'exécutent dans l'ordre.
- **Condition** : `if … elif … else` pour choisir selon un test.
- **Boucle bornée** : `for i in range(10):` répète un nombre connu de fois.
- **Boucle non bornée** : `while condition:` répète tant que la condition est vraie.

Exemple : commande d'un ventilateur selon la température.

```python
SEUIL = 28.0
while True:
    t = capteur.lire_temperature()
    if t >= SEUIL:
        ventilateur.allumer()
    else:
        ventilateur.eteindre()
    attendre(1)
```

## 5. Écrire un code lisible

- **Noms explicites** : `temperature_salle` plutôt que `x`.
- **Constantes** en majuscules regroupées en haut.
- **Fonctions** courtes, une tâche chacune.
- **Commentaires** qui expliquent le *pourquoi*, pas ce que dit déjà le code.
- **Documentation** : en-tête du fichier (rôle, auteur, version, broches utilisées).

## 6. Le web embarqué

Un objet peut afficher une page de réglage. **HTML** structure la page (titres, boutons, formulaires), **CSS** gère la présentation, **PHP** (côté serveur) traite les données envoyées et génère la page, par exemple en lisant les dernières mesures dans une base de données.

## 7. Mettre au point

1. **Afficher** les variables dans la console série (`print`) pour suivre leur évolution.
2. **Pas à pas** : exécuter une instruction à la fois dans l'environnement de développement (IDE).
3. **Point d'arrêt** : stopper le programme à une ligne pour inspecter les variables.
4. **Tester** chaque fonction seule avant de les **intégrer** dans le programme unique.
5. Vérifier les **cas limites** : capteur débranché, valeur hors plage.

## Exemple guidé

On veut allumer une alarme si la porte d'un congélateur reste ouverte plus de 30 s.

1. **Entrées-sorties** : contact de porte (entrée logique), buzzer (sortie logique).
2. **Variables** : `debut_ouverture` (flottant, instant où la porte s'ouvre), `DELAI = 30` (constante).
3. **Algorithme** : si la porte vient de s'ouvrir, mémoriser l'heure ; si elle est ouverte et que l'heure actuelle moins `debut_ouverture` dépasse `DELAI`, sonner ; si elle est fermée, couper le buzzer.
4. **Test** : ouvrir 10 s (pas d'alarme), puis 40 s (alarme vers 30 s), puis refermer (arrêt).

## Les pièges

- Écrire `=` au lieu de `==` dans un test.
- Tester l'égalité exacte d'un flottant issu d'un capteur.
- Bloquer la boucle principale par une longue attente : le programme ne lit plus les autres entrées.
- Oublier d'initialiser une variable avant de l'utiliser.
