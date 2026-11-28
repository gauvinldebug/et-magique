# Astrolab Cours · le site

Le site de la chaîne YouTube **Astrolab Cours** (@astrolabcours) : `astrolabcours.fr/maths/…`. En attendant le domaine, le site tourne sur `et-magique.etmagique.workers.dev`.
Gratuit, sans compte, sans publicité, sans cookie de suivi.

## Ce qu'il y a dedans

| Page | Adresse |
|---|---|
| Accueil maths | `/maths/` |
| Un niveau | `/maths/terminale/` (6e, 5e, 4e, 3e, seconde, premiere, terminale) |
| Un chapitre, 4 onglets | `/maths/terminale/suites-et-recurrence/` + `cours/`, `exercices/`, `qcm/` |
| Fiche à imprimer | `/maths/terminale/suites-et-recurrence/fiche/` |
| Fiches, annales, planning bac, recherche | `/maths/fiches/`, `/maths/annales/`, `/maths/planning-bac/`, `/maths/recherche/` |
| Demandes (formulaire + tableau « moi aussi ») | `/demandes/` |
| Espace admin (mot de passe) | `/admin/` |
| Liens courts YouTube / QR code | `/r/terminale/suites-et-recurrence`, `/qr/terminale/suites-et-recurrence` |

## Technique

- **Astro 5**, site statique. Le contenu est en Markdown et YAML dans `src/content/` (voir [CONTRIBUER.md](CONTRIBUER.md)).
- Formules en **KaTeX**, avec le code couleur des vidéos (`\cbleu`, `\corange`, `\cvert`, `\crouge`, `\un`, `\unn`…).
- Recherche **Pagefind** (index construit au build, aucun service externe).
- **Cloudflare Workers** : hébergement, API (`serveur/functions/`, branchée par `cloudflare/worker.ts`) et stockage **Cloudflare KV** pour les demandes, les votes et les inscriptions.
- Stats **Umami** (sans cookie, donc sans bandeau). E‑mails **Brevo** (double confirmation), branché dès que les clés sont là.
- Vidéos YouTube chargées seulement au clic, depuis `youtube-nocookie.com`.

```sh
npm install
npm run dev        # http://localhost:4321/maths/
npm run build      # site dans dist/ + index de recherche
npm run pdf        # régénère les PDF (cours, fiche, exercices) depuis dist/, puis relancer npm run build
```

## Mise en ligne sur Cloudflare Workers (hébergeur principal)

Le projet Cloudflare « et-magique » est un **Worker** relié au dépôt GitHub : chaque fusion sur `main` construit (`npm run build`) puis déploie selon `wrangler.jsonc` (pages de `dist/`, API `/api/*` via `cloudflare/worker.ts`, KV `DONNEES` créé automatiquement, `nodejs_compat`). Il reste seulement à mettre les clés dans *Settings → Variables and Secrets* (type Secret).

Les fonctions de l'API sont dans `serveur/functions/` ; `cloudflare/worker.ts` les appelle via `cloudflare/adaptateur.ts`, avec Cloudflare KV pour les données. Les liens courts `/r/` et `/qr/` et les en-têtes sont dans `public/_redirects` et `public/_headers`. Chaque fusion dans `main` est mise en ligne.

Le site n’est plus hébergé sur Netlify (site supprimé le 28/11/2026) : aucune configuration Netlify ne doit revenir dans le dépôt.
