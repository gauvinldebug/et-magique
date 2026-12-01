---
titre: Puissance et énergie électriques
court: Puissance et énergie électriques
description: La puissance d'un appareil et la relation P = U × I, l'énergie consommée et la relation E = P × t, le kilowattheure et la facture d'électricité, les risques de surcharge et le rôle du disjoncteur, avec l'image d'un robinet. Exercices corrigés type brevet. Troisième physique-chimie.
ordre: 5
publie: 2026-11-24T01:54:00
video:
  youtube: ""
piege: "**La puissance et l'énergie ne sont pas la même chose.** Une ampoule de 10 W allumée 100 heures consomme autant qu'un radiateur de 1000 W allumé une heure."
pdf:
  cours: /pdf/physique/3e/puissance-et-energie-electriques-cours.pdf
  fiche: /pdf/physique/3e/puissance-et-energie-electriques-fiche.pdf
  exercices: /pdf/physique/3e/puissance-et-energie-electriques-exercices.pdf
suivant: l-univers
---

## Le problème

Sur un sèche-cheveux, on lit « 2000 W ». Sur une ampoule LED, « 8 W ». Sur la facture d'électricité, on paie des « kWh ». Que veulent dire ces chiffres, et lequel coûte vraiment de l'argent ?

## L'idée : le robinet

Pense à un robinet qui remplit une baignoire.

- La **puissance**, c'est le **débit** du robinet : ouvert à fond, il remplit vite. Un appareil puissant consomme beaucoup d'énergie chaque seconde.
- L'**énergie**, c'est la **quantité d'eau** dans la baignoire à la fin. Elle dépend du débit **et** du temps pendant lequel le robinet est resté ouvert.

Un petit filet d'eau laissé toute la nuit peut remplir autant qu'un robinet à fond pendant cinq minutes. <mark>Ce qu'on paie, c'est l'eau dans la baignoire : l'énergie.</mark>

## La puissance électrique

<div class="encadre">

$$
\cbleu{P} = \corange{U} \times \cvert{I}
$$

$P$ la puissance en watts (W), $U$ la tension en volts (V), $I$ l'intensité en ampères (A).

</div>

Chaque appareil porte une **puissance nominale**, celle qu'il reçoit quand il est branché sous sa tension nominale (230 V en France pour le secteur).

| Appareil | Puissance |
|---|---|
| ampoule LED | 5 à 15 W |
| ordinateur portable | 50 W |
| télévision | 100 W |
| four | 2500 W |
| radiateur | 1000 à 2000 W |

<figure class="document">
<a href="/documents/physique/3e/puissance-et-energie-electriques-1.webp"><img src="/documents/physique/3e/puissance-et-energie-electriques-1.webp" width="960" height="795" alt="Gravure : deux ampoules en verre en forme de poire, avec un filament en boucle, l&#x27;une séparée de sa douille, l&#x27;autre vissée dedans." loading="lazy" decoding="async"></a>
<figcaption><strong>La lampe à incandescence d'Edison, gravure de 1883.</strong> Dans ces premières ampoules, un filament de carbone chauffé par le courant devient lumineux. La plus grande partie de l'énergie part en chaleur, pas en lumière. C'est pour cela qu'une lampe LED de 8 W éclaire à peu près autant qu'une ancienne ampoule de 60 W. <span class="credit">Gravure anonyme. Domaine public, <a href="https://commons.wikimedia.org/wiki/File:The_Edison_Incandescent_Lamp_detached_from_and_screwed_in_socket.jpg" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>

## L'énergie électrique

<div class="encadre">

$$
E = P \times t
$$

- $P$ en W et $t$ en secondes : $E$ en **joules** (J).
- $P$ en kW et $t$ en heures : $E$ en **kilowattheures** (kWh).

$1\ \mathrm{kWh} = 1000\ \mathrm{W} \times 3600\ \mathrm{s} = 3{,}6 \times 10^{6}\ \mathrm{J}$.

</div>

Le fournisseur d'électricité facture en kWh. Le **compteur** mesure l'énergie consommée dans le logement.

## La surcharge et la sécurité

Dans une maison, les appareils sont branchés **en dérivation** : ils reçoivent tous 230 V, et leurs intensités **s'additionnent** dans le fil principal.

Si on branche trop d'appareils sur la même prise multiple, l'intensité devient trop grande, les fils **chauffent** : c'est la **surcharge**, qui peut provoquer un incendie. Le **disjoncteur** (ou le fusible) coupe le courant quand l'intensité dépasse une valeur maximale, par exemple 16 A.

Pour trouver l'intensité dans un appareil : $I = \dfrac{P}{U}$.


## Lire une plaque signalétique

Sous chaque appareil électrique, une petite étiquette donne ses **valeurs nominales**, celles pour lesquelles il est conçu. Sur un sèche-cheveux on lit par exemple : **230 V ; 50 Hz ; 1 800 W**.

<div class="etape o">

- **230 V** : la tension sous laquelle il doit fonctionner, celle du secteur en France.
- **50 Hz** : la fréquence du courant alternatif du secteur.
- **1 800 W** : sa puissance nominale, quand il fonctionne normalement.

</div>

On en déduit l'intensité qui le traverse : $I = \dfrac{P}{U} = \dfrac{1\,800}{230} \approx 7{,}8\ \mathrm{A}$.

## Deux unités pour l'énergie

L'énergie se calcule avec $E = P \times t$, et l'unité dépend des unités choisies :

| Puissance | Durée | Énergie |
|---|---|---|
| watts (W) | secondes (s) | joules (J) |
| kilowatts (kW) | heures (h) | kilowattheures (kWh) |

Le **joule** est l'unité du système international, mais il est minuscule : un four de 2 000 W en consomme 2 000 chaque seconde. Les fournisseurs d'électricité facturent donc en **kilowattheures**. On retient : $1\ \mathrm{kWh} = 1\,000\ \mathrm{W} \times 3\,600\ \mathrm{s} = 3\,600\,000\ \mathrm{J}$.

## Calculer le coût

Le compteur électrique mesure l'énergie consommée en kWh. Le coût est simplement le produit de l'énergie par le prix du kWh. Une plaque de cuisson de 2,5 kW qui chauffe 2 h consomme $2{,}5 \times 2 = 5\ \mathrm{kWh}$ ; à 0,25 € le kWh, cela coûte $5 \times 0{,}25 = 1{,}25$ €.

Les appareils qui **chauffent** (four, radiateur, bouilloire, sèche-linge) ont les plus grandes puissances : ce sont eux qui pèsent le plus sur la facture.

## Exemple guidé

Compare, sur un mois de 30 jours, un sèche-cheveux de 2 000 W utilisé 10 minutes par jour et une ampoule LED de 8 W allumée 5 heures par jour. Le kWh coûte environ 0,25 €.

1. **Sèche-cheveux** : 10 min $= \dfrac{1}{6}$ h. Par jour : $2 \times \dfrac{1}{6} \approx 0{,}33$ kWh. Par mois : $0{,}33 \times 30 = 10$ kWh, soit 2,50 €.
2. **LED** : par jour $0{,}008 \times 5 = 0{,}04$ kWh. Par mois : $1{,}2$ kWh, soit 0,30 €.
3. Le sèche-cheveux est 250 fois plus puissant, mais fonctionne bien moins longtemps.

## Retour au problème

Les watts indiquent la **puissance**, c'est-à-dire la vitesse à laquelle l'appareil consomme l'énergie. <mark>Ce qu'on paie, c'est l'énergie, en kWh</mark> : la puissance multipliée par la durée d'utilisation, $E = P \times t$.

## Les pièges

- **W** pour la puissance, **J** ou **kWh** pour l'énergie.
- Dans $E = P \times t$, garder des unités cohérentes : W et s, ou kW et h.
- 1500 W = 1,5 kW.
- Les intensités des appareils en dérivation s'**additionnent**.
