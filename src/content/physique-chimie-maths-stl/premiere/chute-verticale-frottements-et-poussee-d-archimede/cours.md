---
titre: "Pourquoi une plume et une bille ne tombent-elles pas pareil ?"
court: "Chute verticale et frottements"
description: "Physique-chimie et mathématiques, première STL : modèle de la chute libre verticale, accélération égale à g, lois v(t) = gt + v₀ et z(t) obtenues par primitives, poussée d'Archimède, force de frottement fluide, vitesse limite, confrontation de mesures au modèle de la chute libre, mesure d'une force de frottement et de la viscosité d'un fluide (loi de Stokes), ordres de grandeur des forces. Exercices corrigés. Physique-chimie et mathématiques, première STL."
ordre: 13
publie: 2026-11-28T18:13:00
video:
  youtube: ""
piege: "**Dans le vide, tous les objets tombent avec la même accélération, quelle que soit leur masse.** Si la plume tombe plus lentement dans l'air, ce n'est pas parce qu'elle est légère en soi, mais parce que les frottements de l'air sont grands par rapport à son poids. Sur la Lune, sans atmosphère, plume et marteau arrivent ensemble."
pdf:
  cours: /pdf/physique-chimie-maths-stl/premiere/chute-verticale-frottements-et-poussee-d-archimede-cours.pdf
  fiche: /pdf/physique-chimie-maths-stl/premiere/chute-verticale-frottements-et-poussee-d-archimede-fiche.pdf
  exercices: /pdf/physique-chimie-maths-stl/premiere/chute-verticale-frottements-et-poussee-d-archimede-exercices.pdf
suivant: energie-cinetique-travail-et-puissance
---

## Ce que tu vas comprendre

Lâche une bille et une feuille de papier : la bille arrive bien avant. Froisse la feuille en boule : elles arrivent presque ensemble. Ce chapitre construit le **modèle de la chute libre**, en déduit les lois de **vitesse** et de **position**, puis ajoute les deux forces qui expliquent les écarts au modèle dans un fluide : la **poussée d'Archimède** et les **frottements fluides**, jusqu'à la **vitesse limite** et à la mesure d'une **viscosité**.

## L'idée : le parachutiste

En sautant de l'avion, le parachutiste accélère. Plus il va vite, plus l'air le freine. Au bout de quelques secondes, le freinage égale son poids : il ne va plus plus vite, il atteint sa **vitesse limite**, environ 200 km/h. Quand le parachute s'ouvre, le freinage augmente énormément et la vitesse limite tombe à 20 km/h.

## Les mots du sujet

<div class="encadre">

- **Chute libre** : mouvement d'un objet soumis à son **seul poids**.
- **Poussée d'Archimède** $\vec\Pi$ : force verticale, vers le haut, exercée par un fluide sur un objet immergé, de valeur égale au poids du fluide déplacé : $\Pi = \rho_{\text{fluide}}\,V_{\text{immergé}}\,g$.
- **Frottement fluide** $\vec f$ : force opposée à la vitesse, qui augmente avec elle.
- **Vitesse limite** $v_\ell$ : vitesse constante atteinte quand les forces se compensent.
- **Viscosité** $\eta$ (Pa·s) : résistance d'un fluide à l'écoulement (miel très visqueux, eau peu visqueuse).

</div>

## 1. Le modèle de la chute libre

Avec un axe $z$ vertical orienté vers le bas, la seconde loi de Newton donne, pour une force unique, le poids :

$$
m\,a = m\,g \quad\Longrightarrow\quad a = g
$$

L'accélération **ne dépend pas de la masse**. En cherchant des primitives, pour un objet lâché avec une vitesse $v_0$ depuis $z_0$ :

$$
v(t) = g\,t + v_0 \qquad z(t) = \frac{1}{2}\,g\,t^2 + v_0\,t + z_0
$$

Une bille lâchée sans vitesse parcourt environ 4,9 m en 1 s et 19,6 m en 2 s, et atteint 19,6 m/s.

## 2. Confronter le modèle à l'expérience

On filme la chute, on pointe les positions, on calcule les vitesses avec un tableur et on trace $v(t)$.

- Si la courbe est une **droite** de pente proche de 9,8 m/s², le modèle de chute libre est valable.
- Si la pente diminue et que la vitesse tend vers une valeur constante, les **frottements** ne sont pas négligeables.

En pratique, le modèle de chute libre convient pour un objet **dense**, **compact** et une chute **courte**.

## 3. La poussée d'Archimède

Dans l'air, elle est en général négligeable pour un solide (l'air est environ 800 fois moins dense que l'eau). Dans l'eau ou l'huile, elle compte : un objet **flotte** si sa masse volumique est inférieure à celle du fluide, il **coule** sinon.

## 4. Le frottement fluide et la vitesse limite

Pour une petite bille qui tombe lentement dans un liquide visqueux, la force de frottement suit la **loi de Stokes** :

$$
f = 6\pi\,\eta\,r\,v
$$

avec $r$ le rayon de la bille. Les forces sont le poids $P$ (vers le bas), la poussée d'Archimède $\Pi$ et le frottement $f$ (vers le haut). Au début, $f$ est faible et la bille accélère ; quand $P = \Pi + f$, la somme des forces est nulle et la bille atteint sa **vitesse limite** (principe d'inertie).

En mesurant cette vitesse limite, on déduit la **viscosité** du liquide :

$$
\eta = \frac{P - \Pi}{6\pi\,r\,v_\ell}
$$

C'est le principe du **viscosimètre à chute de bille**, utilisé pour contrôler des huiles, des sirops ou des produits cosmétiques.

## 5. Ordres de grandeur

| Situation | Force |
|---|---|
| Poids d'une bille d'acier de 1 cm de diamètre | 0,04 N |
| Poussée d'Archimède de l'air sur cette bille | 5 × 10⁻⁶ N |
| Poussée d'Archimède de l'eau sur cette bille | 5 × 10⁻³ N |
| Poids d'un adulte | 700 N |

On compare toujours les forces avant de choisir celles qu'on peut négliger.

## Exemple guidé

Une bille d'acier de rayon $r = 1{,}0$ mm ($\rho = 7\,800$ kg/m³) tombe dans du glycérol ($\rho = 1\,260$ kg/m³). Sa vitesse limite mesurée est 2,0 cm/s. Calcule la viscosité.

1. **Volume** : $V = \dfrac{4}{3}\pi r^3 \approx 4{,}19 \times 10^{-9}$ m³.
2. **Poids moins poussée** : $(7\,800 - 1\,260) \times 4{,}19 \times 10^{-9} \times 9{,}8 \approx 2{,}69 \times 10^{-4}$ N.
3. **Viscosité** : $\eta = \dfrac{2{,}69 \times 10^{-4}}{6\pi \times 1{,}0 \times 10^{-3} \times 0{,}020} \approx 0{,}71$ Pa·s.
4. **Comparaison** : la valeur tabulée pour le glycérol à 25 °C est d'environ 0,9 Pa·s ; l'écart peut venir de la température ou des parois de l'éprouvette.

## Deuxième exemple guidé, commenté

Un bouchon de liège de 10 cm³ ($\rho = 240$ kg/m³) est maintenu au fond d'un bassin, puis lâché.

1. **Poids** : $P = \rho_{liège} \times V \times g = 240 \times 1{,}0 \times 10^{-5} \times 9{,}8 \approx 0{,}024$ N.
2. **Poussée d'Archimède** (totalement immergé) : $\Pi = \rho_{eau} \times V \times g = 1\,000 \times 1{,}0 \times 10^{-5} \times 9{,}8 \approx 0{,}098$ N.
3. **Bilan** : la poussée l'emporte, la résultante est dirigée vers le haut : le bouchon remonte.
4. **À la surface** : il s'arrête quand la poussée, due à la seule partie immergée, égale son poids. La fraction immergée vaut alors $\dfrac{240}{1\,000} = 24\,\%$.

*Commentaire* : on compare toujours la masse volumique de l'objet à celle du fluide. Plus dense que le fluide, il coule (la bille d'acier dans le glycérol) ; moins dense, il flotte. C'est pour la même raison que 90 % d'un iceberg est sous l'eau : la glace a une masse volumique proche de 90 % de celle de l'eau de mer.

## Les pièges

- Croire qu'un objet lourd tombe plus vite dans le vide.
- Oublier la poussée d'Archimède dans un liquide.
- Prendre le diamètre au lieu du rayon dans la loi de Stokes.
- Appliquer le modèle de chute libre à une feuille de papier.
