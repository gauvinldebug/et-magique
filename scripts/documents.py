#!/usr/bin/env python3
"""Documents d'illustration des cours (photos, tableaux, cartes) pris sur Wikimedia Commons.

Usage : python3 scripts/documents.py "File:Nom.jpg" histoire/3e/premiere-guerre-mondiale 1 ["Titre court"]

- Refuse toute licence incompatible avec un usage commercial (NC, ND, inconnue, fair use).
- Télécharge une vignette, la réduit (960 px de large au plus), la convertit en WebP léger
  dans public/documents/<cible>-<n>.webp.
- Note l'auteur, la licence et le lien dans src/data/documents.json (page /credits-documents/).
- Affiche le bloc <figure> à coller dans cours.md (légende à compléter).
"""
import io, json, re, sys, html, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
REGISTRE = RACINE / 'src/data/documents.json'
UA = {'User-Agent': 'AstrolabCoursBot/1.0 (https://astrolabcours.fr)'}
LARGEUR = 960
HAUTEUR = 1000
OK = re.compile(r'^(public domain|domaine public|pd\b|pd-|cc0|fal|cc by(-sa)? \d|cc by(-sa)?$|cc-by|attribution|no restrictions)', re.I)
INTERDIT = re.compile(r'nc|nd|fair use|non[- ]free|copyrighted', re.I)


def lire(url):
    for essai in range(6):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or essai == 5:
                raise
            time.sleep(5 * (essai + 1))


def propre(s):
    s = html.unescape(re.sub(r'<[^>]+>', '', str(s or '')))
    s = re.sub(r'date QS:.*$', '', s)
    return re.sub(r'\s+', ' ', s).strip()


def infos(fichier, largeur=960):
    q = urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'titles': fichier, 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata', 'iiurlwidth': largeur,
    })
    pages = json.loads(lire('https://commons.wikimedia.org/w/api.php?' + q))['query']['pages']
    p = next(iter(pages.values()))
    if 'imageinfo' not in p:
        sys.exit(f'Introuvable : {fichier}')
    ii = p['imageinfo'][0]
    m = {k: propre(v.get('value', '')) for k, v in ii.get('extmetadata', {}).items()}
    return p['title'], ii, m


def main():
    fichier, cible, n = sys.argv[1], sys.argv[2].strip('/'), sys.argv[3]
    titre, ii, m = infos(fichier)
    if ii['width'] <= 960:  # Commons ne sert pas de vignette plus large que l'original : on prend la taille standard inférieure
        titre, ii, m = infos(fichier, 500)
    licence = m.get('LicenseShortName', '')
    if not OK.search(licence) or (INTERDIT.search(licence) and not licence.lower().startswith('public')):
        sys.exit(f'Licence refusée : « {licence} » ({titre})')
    auteur = m.get('Artist', '') or 'Auteur inconnu'
    auteur = re.sub(r'\s*(Contact|e-?mail).*$', '', auteur, flags=re.I)[:120]
    try:
        brut = lire(ii['thumburl'])
    except Exception:
        brut = lire(ii['url'])  # vignettes parfois inaccessibles : on prend l'original
    img = Image.open(io.BytesIO(brut))
    img = img.convert('RGB')
    img.thumbnail((LARGEUR, HAUTEUR), Image.LANCZOS)
    dest = RACINE / 'public/documents' / f'{cible}-{n}.webp'
    dest.parent.mkdir(parents=True, exist_ok=True)
    qualite = 74
    while True:
        tampon = io.BytesIO()
        img.save(tampon, 'WEBP', quality=qualite, method=6)
        if tampon.tell() < 140_000 or qualite <= 50:
            break
        qualite -= 6
    dest.write_bytes(tampon.getvalue())
    src = '/' + str(dest.relative_to(RACINE / 'public'))
    domaine_public = licence.lower().startswith(('public', 'pd', 'cc0', 'domaine', 'no restrictions'))
    entree = {
        'src': src,
        'cible': cible,
        'titre': sys.argv[4] if len(sys.argv) > 4 else m.get('ObjectName', titre.removeprefix('File:')),
        'auteur': auteur,
        'date': m.get('DateTimeOriginal', '')[:40],
        'licence': 'Domaine public' if licence.lower().startswith(('public', 'pd', 'domaine')) else licence,
        'licenceUrl': m.get('LicenseUrl', ''),
        'source': ii['descriptionurl'],
        'largeur': img.width,
        'hauteur': img.height,
    }
    registre = json.loads(REGISTRE.read_text()) if REGISTRE.exists() else []
    registre = [e for e in registre if e['src'] != src] + [entree]
    registre.sort(key=lambda e: e['src'])
    REGISTRE.write_text(json.dumps(registre, ensure_ascii=False, indent=1) + '\n')
    lic = entree['licence']
    if entree['licenceUrl'] and not domaine_public:
        lic = f'<a href="{entree["licenceUrl"]}" rel="license noopener" target="_blank">{lic}</a>'
    print(f'{dest.stat().st_size // 1024} Ko, {img.width}x{img.height}, {entree["licence"]}, {auteur}')
    print(f'''<figure class="document">
<img src="{src}" width="{img.width}" height="{img.height}" alt="ALT" loading="lazy" decoding="async">
<figcaption><strong>TITRE</strong> LEGENDE <span class="credit">{auteur}. {lic}, <a href="{entree["source"]}" target="_blank" rel="noopener">Wikimedia Commons</a>.</span></figcaption>
</figure>''')


if __name__ == '__main__':
    main()
