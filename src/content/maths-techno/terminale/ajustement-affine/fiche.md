---
titre: "Comment résumer un nuage de points par une droite pour prévoir ?"
---

<div class="encadre">

**L'image.** Une ficelle tendue au plus près de clous dispersés : elle ne touche aucun clou, elle donne la direction.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Nuage | points (xᵢ ; yᵢ) ; forme allongée → ajustement affine |
| Point moyen | G(x̄ ; ȳ), la droite passe par G |
| Moindres carrés | minimiser Σ (yᵢ − (axᵢ + b))² |
| Coefficients | calculatrice ou tableur, arrondis demandés |
| Prévoir | calculer ax + b ou résoudre ax + b = y |
| Interpolation | dans la plage : fiable |
| Extrapolation | hors plage : la tendance doit continuer |
| Changement de variable | log y, x², 1/t puis retour |

<div class="etape o">

Un nuage presque aligné se résume par la droite des moindres carrés, qui passe par le point moyen et sert à estimer avec prudence.

</div>

## Les pièges

- <span class="p">Toujours vérifier que la droite passe par G.</span>
- Une extrapolation se dit avec réserve.
