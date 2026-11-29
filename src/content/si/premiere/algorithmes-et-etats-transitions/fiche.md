---
titre: "Décrire un comportement : algorithmes et diagramme états-transitions"
---

<div class="encadre">

**L'image.** Le plateau de jeu : une case à la fois, on change de case quand un événement arrive et que la règle le permet.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Séquentiel | la sortie dépend de l'histoire |
| Condition | `if` / `else` |
| Boucles | `for` (bornée), `while` (non bornée) |
| État | ce que fait le système, un seul à la fois |
| Transition | événement [condition] / action |
| Temporisation | `after(durée)` |
| Machine à états | variable `etat` testée dans la boucle |

<div class="etape o">

Pour décrire un comportement : lister les états, l'état initial, puis chaque transition avec son événement, sa garde et son action ; vérifier les cas oubliés.

</div>

## Les pièges

- <span class="p">Un état est un nom, une action un verbe.</span>
- Chaque transition doit dire quand on la franchit.
