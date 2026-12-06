"""Build one self-contained HTML file: python3 tools/build-single.py
Inlines the stylesheet, fonts (base64), icon and every script. Output: dist/mon-petit-quartier.html
Open it by double-clicking; progress is saved in that browser (localStorage)."""
import base64, hashlib, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def read(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
html = read('index.html')
css = read('css/app.css')
for w in ('400', '700'):
    f = f'andika-latin-{w}-normal.woff2'
    b64 = base64.b64encode(open(os.path.join(ROOT, 'fonts', f), 'rb').read()).decode()
    css = css.replace(f"url('../fonts/{f}')", f"url(data:font/woff2;base64,{b64})")
html = html.replace('<link rel="stylesheet" href="css/app.css">', '<style>\n' + css + '\n</style>')
icon = base64.b64encode(read('icon.svg').encode()).decode()
html = html.replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', f'<link rel="icon" href="data:image/svg+xml;base64,{icon}">')
html = html.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
def inline(m):
    src = read(m.group(1)).replace('</script', '<\\/script')
    return '<script>/* ' + m.group(1) + ' */\n' + src + '\n</script>'
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
# no service worker in the single-file version (it is already fully offline)
html = re.sub(r"\n  if \('serviceWorker' in navigator.*?\n  }\n", "\n", html, flags=re.S)
# Content-Security-Policy: every script is inline here, so allow exactly these scripts by their hash. Anything
# injected later (an onerror attribute, a new <script>) has no matching hash and does not run.
hashes = ["'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode() + "'"
          for m in re.finditer(r'<script>(.*?)</script>', html, flags=re.S)]
assert "script-src 'self';" in html and hashes, 'CSP meta missing from index.html'
html = html.replace("script-src 'self';", 'script-src ' + ' '.join(hashes) + ';', 1)
html = html.replace(" manifest-src 'self';", '', 1)
os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
out = os.path.join(ROOT, 'dist', 'mon-petit-quartier.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, round(os.path.getsize(out) / 1024), 'KB')
