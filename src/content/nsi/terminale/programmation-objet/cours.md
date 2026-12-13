---
titre: "La programmation orientée objet"
court: "Programmation objet"
description: "Classes et objets, attributs et méthodes, constructeur __init__, self, encapsulation, exemple d'une classe Compte et d'une classe Point, interface et implémentation, expliqués avec un moule à gâteaux et ses gâteaux. Exercices corrigés. Spécialité NSI de terminale."
ordre: 2
publie: 2026-11-28T13:02:00
video:
  youtube: ""
piege: "**Oublier `self` en premier paramètre d'une méthode.** Python passe automatiquement l'objet lui-même : sans `self`, l'appel `objet.methode()` déclenche une erreur sur le nombre d'arguments."
pdf:
  cours: /pdf/nsi/terminale/programmation-objet-cours.pdf
  fiche: /pdf/nsi/terminale/programmation-objet-fiche.pdf
  exercices: /pdf/nsi/terminale/programmation-objet-exercices.pdf
suivant: listes-piles-files
---

## Le problème

Un jeu gère cent personnages. Chacun a un nom, des points de vie, une position. Avec des listes séparées (`noms`, `vies`, `positions`), on finit par mélanger les indices. Comment regrouper tout ce qui concerne un personnage ?

## L'idée : le moule et les gâteaux

Une **classe** est un moule : elle décrit la forme une fois pour toutes. Chaque **objet** est un gâteau sorti du moule : il a la même forme, mais sa propre garniture. On fabrique autant de gâteaux qu'on veut avec un seul moule.

## Classe, objet, attributs, méthodes

<div class="encadre">

- Une **classe** définit un nouveau type.
- Un **objet** (ou **instance**) est une valeur de ce type.
- Les **attributs** sont les données de l'objet.
- Les **méthodes** sont les fonctions qui agissent sur l'objet.

</div>

```python
class Compte:
    def __init__(self, titulaire, solde=0):
        self.titulaire = titulaire
        self.solde = solde

    def deposer(self, montant):
        self.solde = self.solde + montant

    def retirer(self, montant):
        if montant > self.solde:
            return False
        self.solde = self.solde - montant
        return True

c = Compte("Léa", 50)
c.deposer(20)
print(c.solde)   # 70
```

## Le constructeur et self

`__init__` est le **constructeur** : il est appelé à la création de l'objet (`Compte("Léa", 50)`) et initialise les attributs.

<mark>`self` désigne l'objet sur lequel la méthode travaille.</mark> Écrire `c.deposer(20)` revient à appeler `Compte.deposer(c, 20)`.

## Interface et encapsulation

L'**interface** d'une classe, c'est ce qu'on a le droit d'utiliser : ici `deposer` et `retirer`. L'**implémentation**, c'est la façon dont c'est codé à l'intérieur. En passant par les méthodes plutôt qu'en modifiant `c.solde` directement, on garde les règles (pas de retrait supérieur au solde) : c'est l'**encapsulation**.

## Une méthode spéciale : l'affichage

Python appelle automatiquement certaines méthodes au nom entouré de doubles tirets bas. `__str__` définit ce qu'affiche `print` :

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __str__(self):
        return f"({self.x}, {self.y})"
    def distance(self, autre):
        return ((self.x - autre.x) ** 2 + (self.y - autre.y) ** 2) ** 0.5

a = Point(0, 0)
b = Point(3, 4)
print(b)             # (3, 4)
a.distance(b)        # 5.0
```

Une méthode peut prendre **un autre objet** en paramètre : ici `distance` compare le point `self` au point `autre`.

## Des objets qui contiennent des objets

Un attribut peut être un autre objet ou une liste d'objets :

```python
class Classe:
    def __init__(self, nom):
        self.nom = nom
        self.eleves = []
    def ajouter(self, eleve):
        self.eleves.append(eleve)
    def effectif(self):
        return len(self.eleves)
```

Chaque objet `Classe` gère sa propre liste. C'est ce qui rend la programmation objet pratique pour modéliser un jeu, une bibliothèque ou un réseau : chaque élément du monde réel devient un objet avec ses données et ses actions.

## Attention au partage

`b = a` ne copie pas l'objet : `a` et `b` désignent **le même objet**. Modifier `b.x` modifie aussi `a.x`. Pour avoir deux objets distincts, il faut en créer un nouveau avec le constructeur.

## Exemple guidé

Écrire une classe `Personnage` qui peut subir des dégâts et dire s'il est encore en vie.

```python
class Personnage:
    def __init__(self, nom, vie):
        self.nom = nom
        self.vie = vie

    def subir(self, degats):
        self.vie = max(0, self.vie - degats)

    def est_vivant(self):
        return self.vie > 0

hero = Personnage("Ana", 30)
hero.subir(12)
hero.vie           # 18
hero.est_vivant()  # True
```

1. `__init__` crée les attributs de **chaque** objet : Ana a sa propre vie, distincte de celle des autres.
2. `subir` modifie l'objet sur lequel on l'appelle, grâce à `self`. Le `max` empêche la vie de passer sous zéro.
3. Le reste du jeu appelle `subir` et `est_vivant` sans toucher directement à `vie` : c'est l'interface.

## Deuxième exemple guidé, commenté : une horloge

On veut une classe `Horloge` qui garde une heure et des minutes, sait avancer d'un certain nombre de minutes, s'affiche joliment et se compare à une autre horloge.

```python
class Horloge:
    def __init__(self, h, m):
        self.h = h
        self.m = m

    def __str__(self):
        return f"{self.h:02d}:{self.m:02d}"

    def avancer(self, minutes):
        total = self.h * 60 + self.m + minutes
        self.h = (total // 60) % 24
        self.m = total % 60

    def avant(self, autre):
        return (self.h, self.m) < (autre.h, autre.m)

depart = Horloge(22, 50)
arrivee = Horloge(22, 50)
arrivee.avancer(95)
print(arrivee)              # 00:25
arrivee.avant(depart)       # True
```

1. **Le constructeur** range les deux nombres dans l'objet. `depart` et `arrivee` sont deux objets distincts, créés chacun par un appel à `Horloge(...)`, même s'ils ont la même heure au départ.
   *Commentaire : si on avait écrit `arrivee = depart`, avancer `arrivee` aurait aussi avancé `depart`, car ce serait le même objet.*
2. **`avancer`** convertit tout en minutes, ajoute, puis revient en heures et minutes avec `//` et `%`. Le `% 24` fait repasser l'heure à 0 après minuit : 22 h 50 plus 95 minutes donne 00 h 25.
   *Commentaire : convertir dans une seule unité, calculer, puis reconvertir est une méthode qui évite tous les cas particuliers (59 minutes, 23 heures…).*
3. **`__str__`** renvoie une chaîne ; c'est `print` qui l'affiche. Le format `02d` ajoute un zéro devant les nombres à un chiffre : `00:25` et pas `0:25`.
4. **`avant`** prend un autre objet en paramètre et compare les couples `(h, m)` : Python compare d'abord les heures, puis les minutes en cas d'égalité.
   *Commentaire : le résultat `True` est logique pour l'objet, mais trompeur pour un humain, puisque 00 h 25 arrive après 22 h 50 le soir même. Une classe ne modélise que ce qu'on y a mis : pour gérer les jours, il faudrait un attribut de plus. C'est le genre de remarque qu'on attend dans une question « critique ce modèle ».*

## Retour au problème

<mark>Chaque personnage devient un objet qui porte son nom, sa vie et sa position.</mark> Cent personnages, c'est une liste de cent objets, et plus aucun risque de décaler les indices.

## Les pièges

- Oublier `self` dans la définition d'une méthode, ou oublier `self.` devant un attribut (on crée alors une simple variable locale).
- Confondre la classe `Compte` et l'objet `c`.
- `__init__` s'écrit avec deux tirets bas de chaque côté.
