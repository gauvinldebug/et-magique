---
titre: "Comment maintenir un liquide à température constante ?"
---

<div class="encadre">

**L'image.** Le thermostat du four : allumé ou éteint, la température oscille autour de la consigne.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Tout ou rien | sortie à 2 états |
| Chaîne | capteur, conditionneur, microcontrôleur, actionneur |
| Seuil | valeur de basculement, en valeur numérique N = U/q |
| Caractéristique | marche sans hystérésis, cycle avec |
| Régulation | maintenir une consigne |
| Hystérésis | seuil bas allume, seuil haut éteint |
| Seuils larges | moins de commutations, oscillations plus grandes |
| Puissance | forte : dépassement ; faible : remontée lente |

<div class="etape o">

Une chaîne tout ou rien compare la mesure à un seuil ; avec deux seuils (hystérésis), elle régule une température sans commutations incessantes.

</div>

## Les pièges

- <span class="p">Seuil en valeur numérique.</span>
- Hystérésis : compromis stabilité / usure.
