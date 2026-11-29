---
titre: "Comment les objets communiquent-ils entre eux ?"
---

<div class="encadre">

**L'image.** La poste : les données voyagent en paquets adressés, triés de centre en centre par les routeurs.

</div>

## L'essentiel

| Notion | À retenir |
|---|---|
| Transmissions | filaire / sans fil ; série / parallèle ; simplex / duplex |
| Commutateur | même réseau, adresse MAC |
| Routeur | entre réseaux, adresse IP |
| IP + masque | partie réseau + partie appareil |
| Adressage | statique ou dynamique (DHCP) |
| TCP | fiable, dans l'ordre |
| UDP | rapide, sans garantie |
| Client-serveur | requête puis réponse (HTTP) |

<div class="etape o">

Les données voyagent en paquets adressés ; le commutateur relie les appareils d'un réseau, le routeur relie les réseaux, et des protocoles en couches organisent l'échange.

</div>

## Les pièges

- <span class="p">Même partie réseau pour communiquer directement.</span>
- TCP fiable, UDP rapide.
