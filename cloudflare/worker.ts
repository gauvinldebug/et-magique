// Point d'entrée du site sur Cloudflare Workers (projet « et-magique » créé en Workers, pas en Pages).
// Les pages viennent de dist/ (Workers Static Assets, avec public/_redirects et public/_headers) ;
// seules les adresses /api/* passent par ce code, qui réutilise les fonctions de serveur/functions/.
import admin from '../serveur/functions/admin';
import bilan from '../serveur/functions/bilan';
import confirmer from '../serveur/functions/confirmer';
import demandes from '../serveur/functions/demandes';
import desinscription from '../serveur/functions/desinscription';
import inscription from '../serveur/functions/inscription';
import reclamer from '../serveur/functions/reclamer';
import tableau from '../serveur/functions/tableau';
import video from '../serveur/functions/video';
import { adapter } from './adaptateur';

const ROUTES: Record<string, ReturnType<typeof adapter>> = {
  '/api/bilan': adapter(bilan),
  '/api/confirmer': adapter(confirmer),
  '/api/demandes': adapter(demandes),
  '/api/desinscription': adapter(desinscription),
  '/api/inscription': adapter(inscription),
  '/api/reclamer': adapter(reclamer),
  '/api/tableau': adapter(tableau),
  '/api/video': adapter(video, { stockage: false, cacheSecondes: 900 }),
};
const ADMIN = adapter(admin);

type Env = Record<string, unknown> & { ASSETS: { fetch(r: Request): Promise<Response> }; DOMAINE?: string };

export default {
  async fetch(request: Request, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }) {
    const url = new URL(request.url);
    // Domaine principal (variable DOMAINE dans wrangler.jsonc, ex. astrolabcours.fr) : toute autre adresse
    // (www., *.workers.dev) renvoie en 301 vers lui, en gardant le chemin. Les appels /api/ ne sont pas redirigés.
    if (env.DOMAINE && url.hostname !== env.DOMAINE && !url.pathname.startsWith('/api/')) {
      return Response.redirect(`https://${env.DOMAINE}${url.pathname}${url.search}`, 301);
    }
    const chemin = url.pathname.replace(/\/$/, '');
    const c = { request, env, waitUntil: (p: Promise<unknown>) => ctx.waitUntil(p) };
    if (chemin.startsWith('/api/admin/')) return ADMIN(c);
    const route = ROUTES[chemin];
    if (route) return route(c);
    return env.ASSETS.fetch(request);
  },
};
