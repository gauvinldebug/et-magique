---
titre: "Comment croiser deux caractères dans une population ?"
court: "Tableaux croisés et fréquences"
description: "Mathématiques première voie technologique, statistiques : variables catégorielles nominales et ordinales, tableau croisé d'effectifs, effectifs marginaux, fréquences marginales, fréquences conditionnelles, compléter un tableau, interpréter les formulations des médias, filtres et tableaux croisés en Python ou au tableur. Exercices corrigés. Mathématiques première technologique."
ordre: 9
publie: 2026-11-28T18:09:00
video:
  youtube: ""
piege: "**« Parmi les filles, 30 % sont en STMG » et « parmi les élèves de STMG, 30 % sont des filles » ne disent pas la même chose.** Dans la première, on divise par le nombre de filles ; dans la seconde, par le nombre d'élèves de STMG. Le mot « parmi » indique toujours la population de référence, celle qui va au dénominateur."
pdf:
  cours: /pdf/maths-techno/premiere/tableaux-croises-et-frequences-cours.pdf
  fiche: /pdf/maths-techno/premiere/tableaux-croises-et-frequences-fiche.pdf
  exercices: /pdf/maths-techno/premiere/tableaux-croises-et-frequences-exercices.pdf
suivant: probabilites-conditionnelles
---

## Ce que tu vas comprendre

Les enquêtes et les fichiers de données décrivent des individus selon plusieurs caractères : sexe, âge, série, résultat à un examen, moyen de transport… Pour savoir si deux caractères sont liés, on les **croise** dans un tableau. Ce chapitre apprend à construire et lire un tableau croisé, à calculer des **fréquences marginales** et des **fréquences conditionnelles**, et à comprendre les formulations des médias.

## L'idée : changer de salle

Un tableau croisé est un bâtiment découpé en salles. Une fréquence marginale compare une salle à **tout le bâtiment** ; une fréquence conditionnelle compare une partie d'une salle à **cette salle seulement**. Toute la difficulté est de savoir dans quelle salle on se place.

## Les mots du sujet

<div class="encadre">

- **Variable catégorielle** : caractère dont les valeurs sont des catégories ; **nominale** (profession, série) ou **ordinale** (niveau de satisfaction, tranche d'âge).
- **Tableau croisé d'effectifs** : tableau qui donne, pour chaque couple de catégories, le nombre d'individus.
- **Effectifs marginaux** : totaux des lignes et des colonnes.
- **Fréquence marginale** : effectif marginal divisé par l'effectif total.
- **Fréquence conditionnelle** de B parmi A : $\dfrac{\text{effectif de } A \text{ et } B}{\text{effectif de } A}$.

</div>

## 1. Construire un tableau croisé

On interroge 400 lycéens sur leur moyen de transport et leur lieu d'habitation :

| | Bus | Vélo, marche | Voiture | Total |
|---|---|---|---|---|
| En ville | 60 | 140 | 40 | **240** |
| Hors ville | 110 | 10 | 40 | **160** |
| Total | **170** | **150** | **80** | **400** |

La dernière ligne et la dernière colonne contiennent les **effectifs marginaux** ; la case en bas à droite est l'effectif total.

## 2. Fréquences marginales

On divise un total de ligne ou de colonne par l'**effectif total** :

- part des élèves qui habitent en ville : $\dfrac{240}{400} = 0{,}60$, soit **60 %** ;
- part des élèves qui prennent le bus : $\dfrac{170}{400} = 0{,}425$, soit **42,5 %**.

## 3. Fréquences conditionnelles

On se place **dans une ligne** ou **dans une colonne** et on divise par son total.

- Parmi les élèves qui habitent **hors ville**, part qui prend le bus : $\dfrac{110}{160} \approx 0{,}69$, soit **69 %**.
- Parmi les élèves qui prennent le **bus**, part qui habite hors ville : $\dfrac{110}{170} \approx 0{,}65$, soit **65 %**.

Ces deux nombres sont différents car la population de référence n'est pas la même.

**Comparer** : parmi les élèves de la ville, $\dfrac{60}{240} = 25\,\%$ prennent le bus, contre 69 % hors ville. Le lieu d'habitation et le moyen de transport sont **liés**.

## 4. Lire les formulations

| Formulation | Calcul |
|---|---|
| « 35 % des élèves sont… » | fréquence marginale (sur le total) |
| « parmi les A, 20 % sont B » | effectif (A et B) ÷ effectif A |
| « 20 % des B sont A » | effectif (A et B) ÷ effectif B |
| « 10 % des élèves sont A et B » | effectif (A et B) ÷ total |

## 5. Compléter un tableau

On utilise les totaux et les fréquences données. Exemple : sur 500 salariés, 40 % sont des femmes, et parmi les femmes, 30 % travaillent à temps partiel. On calcule d'abord 200 femmes, puis $0{,}30 \times 200 = 60$ femmes à temps partiel, puis on complète par soustraction.

## 6. Traiter un fichier de données

Avec Python, on peut **filtrer** les individus selon un critère, avec les opérateurs `and`, `or`, `not` :

```python
sexe = ['F', 'G', 'F', 'F', 'G']
serie = ['STMG', 'STI2D', 'ST2S', 'STMG', 'STMG']
n = 0
for i in range(len(sexe)):
    if sexe[i] == 'F' and serie[i] == 'STMG':
        n = n + 1
print(n)
```

Le programme compte les filles en STMG (ici 2). Au tableur, un **tableau croisé dynamique** fait le même travail sur des milliers de lignes.

## Exemple guidé

Avec le tableau des transports, quelle proportion des élèves qui viennent en voiture habitent en ville ?

1. **Population de référence** : les élèves qui viennent en voiture, 80.
2. **Effectif cherché** : en ville et en voiture, 40.
3. **Fréquence conditionnelle** : $\dfrac{40}{80} = 0{,}5$, soit **50 %**.

## Les pièges

- Diviser par le total général au lieu du total de la ligne ou de la colonne.
- Confondre « parmi les A, part de B » et « parmi les B, part de A ».
- Additionner des fréquences conditionnelles calculées sur des populations différentes.
