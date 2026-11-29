---
titre: "Comment transformer une température en tension mesurable ?"
---

<div class="encadre">

**L'image.** L'interprète : le conditionneur traduit la résistance en tension, et parle plus fort si besoin.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Capteur | entrée physique → sortie électrique |
| CTN / Pt100 | R diminue / augmente avec θ |
| Sensibilité | s = Δsortie / Δentrée |
| Pont diviseur | Us = R/(R + Rc) × E |
| ALI non inverseur | A = 1 + R₂/R₁ |
| Saturation | sortie bloquée aux limites d'alimentation |
| Lecture | θ = (U − U₀)/s |
| Incertitude | u(θ) = u(U)/s |

<div class="etape o">

Le conditionneur transforme la sortie du capteur en tension adaptée ; la sensibilité relie tension et grandeur mesurée, et leurs incertitudes.

</div>

## Les pièges

- <span class="p">Capteur résistif : alimenter.</span>
- Trop d'amplification : saturation.
