---
titre: "Booléens et encodage du texte"
court: "Booléens et texte"
description: "Valeurs booléennes, opérateurs et, ou, non, tables de vérité, ou exclusif, expressions booléennes et évaluation paresseuse en Python, encodage des caractères en ASCII, ISO-8859-1 et UTF-8 (Unicode), problèmes d'accents mal affichés, expliqués avec un interrupteur et un dictionnaire de codes. Exercices corrigés. Spécialité NSI de première."
ordre: 3
publie: 2026-11-28T14:03:00
video:
  youtube: ""
piege: "**Un texte mal décodé affiche des caractères bizarres (« Ã© » au lieu de « é »).** Le fichier a été écrit en UTF-8 et lu comme du Latin-1, ou l'inverse : il faut le même encodage des deux côtés."
pdf:
  cours: /pdf/nsi/premiere/booleens-et-texte-cours.pdf
  fiche: /pdf/nsi/premiere/booleens-et-texte-fiche.pdf
  exercices: /pdf/nsi/premiere/booleens-et-texte-exercices.pdf
suivant: tableaux-et-tuples
---

## Le problème

Un ordinateur doit prendre des décisions (« si le mot de passe est bon et que le compte n'est pas bloqué ») et stocker du texte avec des accents, des emojis et des alphabets du monde entier, alors qu'il ne connaît que des 0 et des 1.

## L'idée : l'interrupteur et le dictionnaire de codes

Un booléen, c'est un interrupteur : allumé ou éteint, vrai ou faux. Du texte, c'est un message chiffré avec un dictionnaire de codes : chaque caractère a un numéro. Si l'expéditeur et le lecteur n'utilisent pas le même dictionnaire, le message est déformé.

## Les booléens

<div class="encadre">

Un **booléen** vaut `True` ou `False`. Trois opérateurs de base :

| a | b | a and b | a or b | not a |
|---|---|---|---|---|
| F | F | F | F | V |
| F | V | F | V | V |
| V | F | F | V | F |
| V | V | V | V | F |

</div>

Le **ou exclusif** (XOR) est vrai quand exactement un des deux est vrai.

En Python, `and` et `or` sont **paresseux** : dans `a and b`, si `a` est faux, `b` n'est même pas évalué. C'est utile pour écrire `i < len(t) and t[i] > 0` sans risquer de sortir du tableau.

## Document : George Boole

<figure class="document">
<a href="/documents/nsi/premiere/booleens-et-texte-1.webp"><img src="/documents/nsi/premiere/booleens-et-texte-1.webp" width="745" height="1000" alt="Gravure : portrait d&#x27;un homme aux cheveux bruns, en veste sombre et nœud de cravate." loading="lazy" decoding="async"></a>
<figcaption><strong>George Boole (1815-1864), mathématicien anglais.</strong> <span class="credit">Gravure anonyme. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:Portrait_of_George_Boole.png" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

En 1854, George Boole publie *Les Lois de la pensée*. Il y traite les raisonnements comme des calculs, avec des valeurs qui ne peuvent être que vraies ou fausses, et des opérations comme ET, OU, NON.

**Ce que montre ce document** : le type `bool` porte son nom. Boole travaille sur la logique, pas sur les machines. Il faudra attendre 1937 pour que Claude Shannon montre que cette algèbre décrit exactement les circuits électriques à interrupteurs, et donc les futurs processeurs.

## Encoder le texte

- **ASCII** (1963) : 128 caractères codés sur 7 bits, lettres anglaises sans accents. `A` = 65, `a` = 97, `0` = 48.
- **ISO-8859-1** (Latin-1) : 256 caractères sur 8 bits, avec les accents d'Europe de l'Ouest.
- **Unicode** attribue un numéro à chaque caractère de toutes les écritures (plus de 150 000). **UTF-8** les encode sur 1 à 4 octets ; les caractères ASCII gardent leur code sur 1 octet.

<mark>UTF-8 est aujourd'hui l'encodage de presque tout le web.</mark>

En Python : `ord("A")` donne 65, `chr(233)` donne `"é"`, et `"é".encode("utf-8")` donne deux octets.


## Les tables de vérité

<div class="encadre">

| `a` | `b` | `a and b` | `a or b` | `not a` |
|---|---|---|---|---|
| False | False | False | False | True |
| False | True | False | True | True |
| True | False | False | True | False |
| True | True | True | True | False |

</div>

Le **ou exclusif** (`xor`, écrit `a != b` sur des booléens) vaut vrai quand **un seul** des deux est vrai.

Deux lois utiles, dites **lois de De Morgan** :

- `not (a and b)` équivaut à `(not a) or (not b)` ;
- `not (a or b)` équivaut à `(not a) and (not b)`.

## Une évaluation paresseuse

Python évalue `and` et `or` **de gauche à droite** et s'arrête dès que le résultat est connu :

```python
if i < len(t) and t[i] > 0:
```

Si `i` dépasse la taille du tableau, la première condition est fausse : Python n'évalue pas `t[i]`, et il n'y a pas d'erreur. Dans l'ordre inverse, le programme planterait.

## Trois encodages du texte

- **ASCII** code 128 caractères sur 7 bits : lettres sans accent, chiffres, ponctuation. Le « A » vaut 65.
- **ISO-8859-1** (Latin-1) utilise 8 bits pour ajouter 128 caractères, dont les lettres accentuées d'Europe de l'Ouest.
- **Unicode** attribue un numéro à chaque caractère de toutes les écritures du monde, émojis compris. **UTF-8** l'encode sur 1 à 4 octets : les caractères ASCII gardent un seul octet, les accents en prennent deux.

Quand un texte encodé en UTF-8 est lu comme du Latin-1, « é » devient « Ã© » : c'est le signe d'un mauvais encodage.

```python
ord("é")       # 233, son numéro Unicode
"é".encode()   # b'\xc3\xa9' : 2 octets en UTF-8
```

## Exemple guidé

Un site accepte la connexion si `mdp_ok and not bloque`. Puis il enregistre le prénom « Léa ».

| mdp_ok | bloque | Connexion |
|---|---|---|
| True | False | True |
| True | True | False |
| False | False | False |
| False | True | False |

1. Un seul cas sur quatre ouvre le compte : bon mot de passe **et** compte non bloqué.
2. En UTF-8, « L » et « a » prennent un octet chacun (codes 76 et 97, comme en ASCII). Le « é » (point de code U+00E9) en prend deux.

```python
"Léa".encode("utf-8")   # b'L\xc3\xa9a'
len("Léa".encode("utf-8"))   # 4 octets pour 3 caractères
```

## Retour au problème

<mark>Les décisions se ramènent à des opérations sur True et False, et chaque caractère à un nombre codé en binaire.</mark> UTF-8 garde un octet pour les lettres simples et en utilise jusqu'à quatre pour les accents, les autres alphabets et les emojis.

## Les pièges

- `a or b and c` : `and` est prioritaire sur `or`. Mettre des parenthèses.
- Lire un fichier UTF-8 en Latin-1 : « é » devient « Ã© ».
- Un caractère n'occupe pas toujours un octet en UTF-8.
