#!/usr/bin/env python3
"""Genera la versión en inglés de la landing y los datos para buscadores.

Uso (desde la raíz del proyecto):
    python3 tools/build_i18n.py          # escribe index.html, en.html y sitemap.xml
    python3 tools/build_i18n.py --check  # no escribe; falla si algo está desactualizado

Ejecútalo SIEMPRE después de cambiar un texto de index.html o de translations
en script.js. Hace cuatro cosas:
  1. index.html: pone en el HTML el texto español de translations.es, para que
     buscadores, IAs y previsualizaciones (que no ejecutan JavaScript) lo lean
     ya en español.
  2. en.html (servida en /en): copia de index.html con translations.en aplicado
     (data-i18n = contenido, data-i18n-attr = atributos), <html lang="en">.
  3. En las dos: enlaces hreflang entre idiomas y datos estructurados
     (schema.org: servicio profesional, persona y preguntas frecuentes) con el
     texto de cada idioma.
  4. sitemap.xml con las dos URLs y su relación de idioma.

Solo usa la biblioteca estándar de Python.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SITE = 'https://hermidadev.com'   # cámbialo aquí si pasas a dominio propio
ROOT = Path(__file__).resolve().parent.parent
URLS = {'es': f'{SITE}/', 'en': f'{SITE}/en'}
CV_URL = f'{SITE}/cv'
# Páginas sueltas en un solo idioma (sin hreflang) que también van al sitemap.
EXTRA_URLS = [CV_URL, f'{SITE}/diagnostico']
SAME_AS = [
    'https://github.com/Hermida95',
    'https://www.linkedin.com/in/miguel-garcía-hermida-796b67180/',
]
TELEFONO = '+34626356949'
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


# ---------- Diccionarios de script.js ----------

def load_translations():
    js = (ROOT / 'script.js').read_text(encoding='utf-8')
    out = {}
    for lang, start, end in (('en', '  en: {', '  es: {'), ('es', '  es: {', '\n};')):
        a = js.index(start)
        b = js.index(end, a + 1)
        block = js[a:b]
        d = {}
        for m in re.finditer(r'^\s*"([^"]+)":\s*("(?:[^"\\]|\\.)*")\s*,?\s*$', block, re.M):
            d[m.group(1)] = json.loads(m.group(2))
        out[lang] = d
    return out


# ---------- Localizar elementos traducibles con su posición exacta ----------

class Locator(HTMLParser):
    """Devuelve, para cada data-i18n, dónde empieza y acaba su contenido,
    y para cada data-i18n-attr, dónde está su etiqueta de apertura."""

    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.text = text
        self.line_starts = [0]
        for m in re.finditer('\n', text):
            self.line_starts.append(m.end())
        self.stack = []
        self.inner = []   # (inicio_contenido, fin_contenido, clave)
        self.attrs = []   # (inicio_tag, fin_tag, "attr:clave;...")

    def _offset(self):
        line, col = self.getpos()
        return self.line_starts[line - 1] + col

    def handle_starttag(self, tag, attrs):
        start = self._offset()
        end = start + len(self.get_starttag_text() or "")
        a = dict(attrs)
        if 'data-i18n-attr' in a:
            self.attrs.append((start, end, a['data-i18n-attr']))
        if tag in VOID:
            return
        self.stack.append((tag, end, a.get('data-i18n')))

    def handle_startendtag(self, tag, attrs):
        start = self._offset()
        end = start + len(self.get_starttag_text() or "")
        a = dict(attrs)
        if 'data-i18n-attr' in a:
            self.attrs.append((start, end, a['data-i18n-attr']))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        pos = self._offset()
        while self.stack:
            t, content_start, key = self.stack.pop()
            if t == tag:
                if key:
                    self.inner.append((content_start, pos, key))
                return


def locate(text):
    p = Locator(text)
    p.feed(text)
    p.close()
    spans = sorted(p.inner)
    for (a1, b1, k1), (a2, b2, k2) in zip(spans, spans[1:]):
        if a2 < b1:
            raise SystemExit(f'data-i18n anidado: "{k2}" dentro de "{k1}". Sepáralos.')
    return spans, p.attrs


def esc_attr(v):
    return v.replace('&', '&amp;').replace('"', '&quot;')


def apply(text, dicts, lang, *, attrs=True):
    """Aplica el diccionario `lang` sobre el HTML. Devuelve (html, textos)."""
    d = dicts[lang]
    spans, attr_tags = locate(text)
    edits = []
    texts = {}
    for a, b, key in spans:
        val = d.get(key, text[a:b])
        texts[key] = val
        if val != text[a:b]:
            edits.append((a, b, val))
    if attrs:
        for a, b, spec in attr_tags:
            tag = text[a:b]
            new = tag
            for pair in spec.split(';'):
                if ':' not in pair:
                    continue
                attr, key = (x.strip() for x in pair.split(':', 1))
                if key not in d:
                    continue
                new = re.sub(r'(\s' + re.escape(attr) + r'=")[^"]*(")',
                             lambda m: m.group(1) + esc_attr(d[key]) + m.group(2), new, count=1)
            if new != tag:
                edits.append((a, b, new))
    for a, b, val in sorted(edits, reverse=True):
        text = text[:a] + val + text[b:]
    return text, texts


# ---------- Bloques generados: hreflang y schema.org ----------

def plain(v):
    return html.unescape(re.sub(r'<[^>]+>', '', v)).replace('\xa0', ' ').strip()


def alternates_block():
    lines = [f'    <link rel="alternate" hreflang="{l}" href="{u}">' for l, u in URLS.items()]
    lines.append(f'    <link rel="alternate" hreflang="x-default" href="{URLS["es"]}">')
    return '\n'.join(lines)


def jsonld_block(lang, t, meta_desc):
    servicios = []
    i = 1
    while f'svc.s{i}.title' in t:
        servicios.append({
            '@type': 'Offer',
            'itemOffered': {
                '@type': 'Service',
                'name': plain(t[f'svc.s{i}.title']),
                'description': plain(t[f'svc.s{i}.line']),
            },
        })
        i += 1
    faq = []
    i = 1
    while f'faq.q{i}' in t:
        faq.append({
            '@type': 'Question',
            'name': plain(t[f'faq.q{i}']),
            'acceptedAnswer': {'@type': 'Answer', 'text': plain(t[f'faq.a{i}'])},
        })
        i += 1
    data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'ProfessionalService',
                '@id': f'{SITE}/#negocio',
                'name': 'Miguel García Hermida',
                'url': URLS[lang],
                'image': f'{SITE}/img/og.jpg',
                'description': meta_desc,
                'telephone': TELEFONO,
                'availableLanguage': ['es', 'en'],
                'founder': {'@id': f'{SITE}/#persona'},
                'makesOffer': servicios,
                'inLanguage': lang,
            },
            {
                '@type': 'Person',
                '@id': f'{SITE}/#persona',
                'name': 'Miguel García Hermida',
                'url': URLS[lang],
                'jobTitle': plain(t['hero.role']),
                'sameAs': SAME_AS + [CV_URL],
                'knowsLanguage': ['es', 'en', 'fr'],
            },
            {
                '@type': 'FAQPage',
                '@id': f'{URLS[lang]}#faq',
                'inLanguage': lang,
                'mainEntity': faq,
            },
        ],
    }
    body = json.dumps(data, ensure_ascii=False, indent=2).replace('</', '<\\/')
    return '    <script type="application/ld+json">\n' + body + '\n    </script>'


def fill_marker(text, name, block):
    rx = re.compile(r'(<!-- i18n:' + name + r'[^>]*-->)(.*?)(\s*<!-- /i18n:' + name + r' -->)', re.S)
    if not rx.search(text):
        raise SystemExit(f'Falta el marcador <!-- i18n:{name} --> en index.html')
    return rx.sub(lambda m: m.group(1) + '\n' + block + m.group(3), text, count=1)


def meta_desc_of(text):
    m = re.search(r'<meta name="description"[^>]*content="([^"]*)"', text, re.S)
    return html.unescape(m.group(1)) if m else ''


def sitemap(lastmod):
    alts = ''.join(f'\n    <xhtml:link rel="alternate" hreflang="{l}" href="{u}"/>' for l, u in URLS.items())
    alts += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{URLS["es"]}"/>'
    urls = ''.join(f'\n  <url>\n    <loc>{u}</loc>\n    <lastmod>{lastmod}</lastmod>{alts}\n  </url>' for u in URLS.values())
    urls += ''.join(f'\n  <url>\n    <loc>{u}</loc>\n    <lastmod>{lastmod}</lastmod>\n  </url>' for u in EXTRA_URLS)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
            '        xmlns:xhtml="http://www.w3.org/1999/xhtml">' + urls + '\n</urlset>\n')


# ---------- Versionado de CSS/JS (cache busting) ----------

OTHER_PAGES = ('cv.html', 'legal.html', 'legal-en.html', '404.html')
VERSIONED = ('style.css', 'script.js', 'js/proceso.js')


def bust_assets(text):
    import hashlib
    for asset in VERSIONED:
        digest = hashlib.sha256((ROOT / asset).read_bytes()).hexdigest()[:8]
        text = re.sub(r'((?:src|href)="/?' + re.escape(asset) + r')(?:\?v=[0-9a-f]+)?"',
                      lambda m: f'{m.group(1)}?v={digest}"', text)
    return text


# ---------- Programa ----------

def build():
    dicts = load_translations()
    src = (ROOT / 'index.html').read_text(encoding='utf-8')

    # 1. Español en el propio HTML (los atributos ya están en español).
    es_html, es_texts = apply(src, dicts, 'es', attrs=False)

    # 2. Inglés a partir del español.
    en_html, en_texts = apply(es_html, dicts, 'en')
    missing = sorted(k for k in es_texts if k not in dicts['en'] and not k.startswith('footer'))
    if missing:
        raise SystemExit('Faltan traducciones en translations.en: ' + ', '.join(missing))
    en_html = en_html.replace('<html lang="es" data-lang-page="es">', '<html lang="en" data-lang-page="en">', 1)

    # 3. hreflang y schema.org en cada idioma.
    out = {}
    for lang, page, texts in (('es', es_html, es_texts), ('en', en_html, en_texts)):
        page = fill_marker(page, 'alternates', alternates_block())
        page = fill_marker(page, 'jsonld', jsonld_block(lang, texts, meta_desc_of(page)))
        out[lang] = page
    # La copia inglesa avisa de que no se edita a mano.
    out['en'] = out['en'].replace(
        '<head>', '<head>\n    <!-- GENERADO por tools/build_i18n.py a partir de index.html: no lo edites a mano. -->', 1)

    files = {'index.html': out['es'], 'en.html': out['en']}
    # 4. Versión (?v=hash) en CSS/JS de todas las páginas: sin ella, la caché
    #    (4 h en Cloudflare/navegador) sirve el CSS viejo con el HTML nuevo.
    for name in OTHER_PAGES:
        if (ROOT / name).exists():
            files[name] = (ROOT / name).read_text(encoding='utf-8')
    for name in list(files):
        files[name] = bust_assets(files[name])
    # El sitemap solo cambia de fecha si cambia el contenido.
    import datetime
    old_sitemap = (ROOT / 'sitemap.xml').read_text(encoding='utf-8') if (ROOT / 'sitemap.xml').exists() else ''
    changed = any(not (ROOT / n).exists() or (ROOT / n).read_text(encoding='utf-8') != c for n, c in files.items())
    m = re.search(r'<lastmod>([^<]+)</lastmod>', old_sitemap)
    lastmod = datetime.date.today().isoformat() if changed or not m else m.group(1)
    files['sitemap.xml'] = sitemap(lastmod)
    return files


def main():
    check = '--check' in sys.argv
    files = build()
    stale = [n for n, c in files.items() if not (ROOT / n).exists() or (ROOT / n).read_text(encoding='utf-8') != c]
    if check:
        if stale:
            print('Desactualizado: ' + ', '.join(stale) + '. Ejecuta: python3 tools/build_i18n.py')
            sys.exit(1)
        print('OK: páginas y sitemap.xml al día.')
        return
    for n in stale:
        (ROOT / n).write_text(files[n], encoding='utf-8')
    print('Escrito: ' + (', '.join(stale) if stale else 'nada (ya estaba al día)'))


if __name__ == '__main__':
    main()
