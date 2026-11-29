#!/usr/bin/env python3
"""Produit le bloc <figure class="document"> d'un document déjà téléchargé (scripts/documents.py),
avec le crédit tiré de src/data/documents.json.
Usage en module : figure(src, alt, titre, legende)."""
import json, html
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent


def figure(src, alt, titre, legende=''):
    reg = {e['src']: e for e in json.loads((RACINE / 'src/data/documents.json').read_text())}
    e = reg[src]
    w, h = Image.open(RACINE / 'public' / src.lstrip('/')).size
    lic = e['licence']
    if e['licence'] != 'Domaine public' and e.get('licenceUrl'):
        lic = f'<a href="{e["licenceUrl"]}" target="_blank" rel="license noopener">{lic}</a>'
    credit = f'{e["auteur"]}. {lic}, <a href="{e["source"]}" target="_blank" rel="noopener">Wikimedia Commons</a>.'
    leg = f' {legende}' if legende else ''
    return (f'<figure class="document">\n'
            f'<a href="{src}"><img src="{src}" width="{w}" height="{h}" alt="{html.escape(alt)}" loading="lazy" decoding="async"></a>\n'
            f'<figcaption><strong>{titre}</strong>{leg} <span class="credit">{credit}</span></figcaption>\n'
            f'</figure>')
