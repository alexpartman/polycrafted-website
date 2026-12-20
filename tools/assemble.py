#!/usr/bin/env python3
"""Assemble static pages from tools/pages/*.html bodies + shared nav/footer.
Output is plain HTML in the repo root; no runtime build step. Run: python3 tools/assemble.py"""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'tools', 'pages')

NAV = '''<nav class="nav" aria-label="Main">
  <div class="wrap">
    <a class="brand" href="index.html">The Polycrafted <span class="brand-sub">Art Studio</span></a>
    <ul>
      <li><a href="work.html">Work</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="journal.html">Journal</a></li>
      <li><a href="contact.html">Contact</a></li>
      <li class="nav-tel-li"><a href="tel:+19094366820">Call (909) 436-6820</a></li>
    </ul>
    <div class="right"><a class="nav-ic" href="https://www.instagram.com/thepolycrafted/" target="_blank" rel="noopener" aria-label="Instagram @thepolycrafted"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg></a><a class="nav-ic" href="tel:+19094366820" aria-label="Call The Polycrafted at (909) 436-6820" title="(909) 436-6820"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.7l1.5 4-2 1.5a12 12 0 0 0 6.200 6.200l1.500-2 4 1.500v2.700a2 2 0 0 1-2.100 2A16.500 16.500 0 0 1 4.600 5.600a2 2 0 0 1 2-2.100z"/></svg></a><a class="btn sm" href="contact.html">Contact</a><button class="nav-toggle" aria-expanded="false">Menu</button></div>
  </div>
</nav>'''

FOOTER = '''<footer>
  <div class="wrap">
    <div>
      <div class="brand">The Polycrafted <span class="brand-sub">Art Studio</span></div>
      <p class="mono" style="margin-top:12px">Custom art studio, Los Angeles</p>
    </div>
    <div class="cols mono">
      <a href="work.html">Work</a><a href="studio.html">Studio</a><a href="journal.html">Journal</a><a href="contact.html">Contact</a>
    </div>
    <div class="cols mono">
      <a href="tel:+19094366820">(909) 436-6820</a>
      <a href="mailto:info@thepolycrafted.com">info@thepolycrafted.com</a>
      <a href="https://www.instagram.com/thepolycrafted/" rel="noopener" target="_blank">Instagram @thepolycrafted</a>
    </div>
  </div>
  <div class="wrap legal mono"><span>&copy; <span data-year>2026</span> The Polycrafted Art Studio. All rights reserved.</span><span>Los Angeles, California</span></div>
</footer>
<form name="chat-lead" method="POST" data-netlify="true" netlify-honeypot="website" hidden>
  <input type="text" name="name"><input type="email" name="email"><input type="tel" name="phone"><input type="text" name="note"><input type="text" name="project"><input type="text" name="role"><input type="text" name="page"><textarea name="transcript"></textarea><input type="text" name="website">
</form>
<script src="js/main.js"></script>
<script src="js/chat.js" defer></script>'''

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="https://thepolycrafted.com/{canon}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="https://thepolycrafted.com/{canon}">
<meta property="og:image" content="https://thepolycrafted.com/images/site/{og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="images/site/favicon.png">
<link rel="stylesheet" href="css/style.css">
{schema}</head>
<body>
'''

for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.html'): continue
    raw = open(os.path.join(SRC, fn)).read()
    m = re.match(r'---\n(.*?)\n---\n(.*)$', raw, re.S)
    meta = json.loads(m.group(1)); body = m.group(2)
    schema = ''
    if meta.get('schema'):
        schema = '<script type="application/ld+json">\n' + json.dumps(meta['schema'], indent=1) + '\n</script>\n'
    if fn.startswith('journal-'):
        imps = ['can', 'eye', 'glove', 'lips', 'heart', 'bolt', 'tube']
        body = body.replace('</style>', '</style>\n<link rel="stylesheet" href="css/pop.css">', 1)
        body = body.replace('<header class="ar-head">', '<header class="ar-head"><i class="imp a" data-imp="%s" style="left:auto;bottom:auto"></i>' % imps[sum(map(ord, fn)) % 7], 1)
        body = '<div class="loft" aria-hidden="true"><img src="images/pop/room.webp" alt=""></div>\n' + body.rstrip() + '\n<script src="js/pop.js"></script>'
    html = HEAD.format(title=meta['title'], description=meta['description'], slug=fn, canon=('' if fn=='index.html' else fn), og=meta.get('og', 'og-home.jpg'), schema=schema)
    if fn in ('thank-you.html','session.html','private.html','home-v1.html','home-v2.html'): html = html.replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"')
    html += NAV + '\n' + body.strip() + '\n\n' + FOOTER + '\n</body>\n</html>\n'
    assert '—' not in html, fn + ' contains an em dash'
    open(os.path.join(ROOT, fn), 'w').write(html)
    print('wrote', fn)
