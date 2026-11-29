---
titre: "Comment les constituants d'un produit dialoguent-ils entre eux ?"
---

<div class="encadre">

**L'image.** Talkie-walkie, téléphone, radio : chacun son tour, en même temps, ou dans un seul sens.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Duplex | simplex, half, full |
| Rôles | maître-esclave, client-serveur |
| Trame 8N1 | start + 8 données + stop = 10 bits |
| Parité | détecte une erreur simple |
| Bus | I2C, SPI, CAN, KNX, EnOcean |
| Réseau | switch (MAC), routeur (IP), DHCP |
| TCP / UDP | fiable et ordonné / rapide sans accusé |
| Temps réel | délai garanti, interruptions |

<div class="etape o">

Les constituants dialoguent par des trames sur des liaisons série, des bus ou des réseaux, selon des protocoles adaptés au débit, à la fiabilité et à la distance.

</div>

## Les pièges

- <span class="p">Débit utile < débit brut.</span>
- Parité : détecter, pas corriger.
