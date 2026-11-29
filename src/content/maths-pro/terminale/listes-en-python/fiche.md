---
titre: "Algorithmique : les listes en Python"
---

<div class="encadre">

**L'image.** Une rangée de casiers numérotés à partir de 0.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| En extension | [12, 8, 15] |
| Par ajouts | liste = [] puis liste.append(x) |
| En compréhension | [k**2 for k in range(1, 6) if condition] |
| Indice | de 0 à len(liste) − 1 ; liste[-1] = dernier |
| Modifier | liste[i] = valeur |
| Supprimer | remove(valeur) ou del liste[i] |
| Extraire | liste[a:b], b exclu |
| Parcourir | for x in liste: ou for i in range(len(liste)): |

<div class="etape o">

Une liste Python range des valeurs dans un ordre, entre crochets. On la crée en extension, par ajouts successifs avec append, ou en compréhension avec une règle et une condition. Les indices commencent à 0. On ajoute, supprime, extrait des éléments, et on la parcourt avec une boucle for pour calculer une somme, une moyenne, un maximum ou compter.

</div>

## Les pièges

- <span class="p">Premier indice : 0.</span>
- liste[a:b] exclut b.
