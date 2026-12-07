"""Split an A4 document into a colour print file and a black-and-white print file.

Run:  python print-split.py                         (petrol station proposal, colour pages 1,2)
      python print-split.py index.html 15,16,17,18  (any other document: source file, colour pages)
Needs: Google Chrome, PyMuPDF (fitz).

The colour pages are the pages printed in colour. Keep them as whole sheets
(an odd page and the page after it) so a double-sided sheet is never half colour.
Every other page goes in the B&W file: photos and logos turned grey, and every
colour value turned into a neutral grey (R = G = B), so a copier that detects
colour counts those pages as black and white.

Output, in print/, named after the source file:
  <name>_COLOUR_pages.pdf    print in colour
  <name>_BW_pages.pdf        print in black and white
  <name>_PRINT_PREVIEW.pdf   all pages in final order, as they will look on paper
"""
import os
import re
import subprocess
import sys

import fitz  # PyMuPDF

SOURCE = sys.argv[1] if len(sys.argv) > 1 else 'proposal-petrol-station.html'
COLOUR_PAGES = [int(p) for p in sys.argv[2].split(',')] if len(sys.argv) > 2 else [1, 2]  # proposal: cover + BHP Seri Alam case
NAME = os.path.splitext(os.path.basename(SOURCE))[0]

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'print')
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

src = open(os.path.join(HERE, SOURCE), encoding='utf-8').read()

# split into head, page sections, tail
first = src.index('<section class="page')
tail_at = src.index('<script>', src.rindex('</section>'))
head, body, tail = src[:first], src[first:tail_at], src[tail_at:]
sections = re.findall(r'<section class="page.*?</section>', body, flags=re.S)


def grey_hex(m):
    h = m.group(1)
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    y = round(0.299 * r + 0.587 * g + 0.114 * b)
    return '#%02x%02x%02x' % (y, y, y)


def grey_rgba(m):
    parts = [p.strip() for p in m.group(2).split(',')]
    r, g, b = (float(p) for p in parts[:3])
    y = round(0.299 * r + 0.587 * g + 0.114 * b)
    rest = (',' + ','.join(parts[3:])) if len(parts) > 3 else ''
    return f'{m.group(1)}({y},{y},{y}{rest})'


def to_grey(html):
    html = re.sub(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b', grey_hex, html)
    return re.sub(r'(rgba?)\(([^)]*)\)', grey_rgba, html)


# B&W print style: photos stay (in grey). Large dark fills print as muddy, streaky
# blocks on a mono laser, so dark pages and dark boxes become white with black
# text and a thin black outline.
MONO_CSS = '''<style>
img{filter:grayscale(1)}
.field{background:#fff!important;color:#000!important}
.field .soft,.field .small,.field .lead,.field .folio{color:#444!important}
.pts > div,.specs.dark > div,.blocks > div:last-child,.claim > div,.lead-row > div,.incent > div,.caps .ev,.s-save{background:#fff!important;color:#000!important;border:.35mm solid #000}
.pts p,.pts > div:last-child p,.specs.dark p,.claim p,.lead-row p,.incent p,.caps .ev p,.caps .ev .for{color:#333!important}
.why .t tr.hl td{background:#fff!important;color:#000!important;border-top:.35mm solid #000;border-bottom:.35mm solid #000}
.why .t tr.hl td:nth-child(3){color:#333!important}
.figs p,.tl td.m,.back .lead,.offices p,.contact .webs,.qr + p{color:#333!important}
.figs b,.tl td{color:#000!important}
.tl tbody tr:not(.gap):nth-child(odd) td{background:#fff!important;border-bottom:.2mm solid #000}
.qr{border:.35mm solid #000}
.map img{opacity:.22}
.pin{color:#000!important}
.field b,.offices b,.offices p b{color:#000!important}
.pin::before{background:#000!important}
</style>
'''


def build(pages, mono):
    h = head + MONO_CSS if mono else head  # last, so it beats the document's own styles
    secs = '\n'.join(sections[p - 1] for p in pages)
    if mono:
        secs = secs.replace('assets/logo-white.png', 'assets/logo-ink.png')  # white logo vanishes on a white page
    html = h + (to_grey(secs) if mono else secs) + '\n</body>\n</html>\n'
    if mono:
        html = to_grey(html)
    return html


def export(html, name):
    tmp = os.path.join(HERE, f'_{name}.html')  # beside index.html so assets/ resolves
    open(tmp, 'w', encoding='utf-8').write(html)
    pdf = os.path.join(OUT, f'{name}.pdf')
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                    '--virtual-time-budget=15000', f'--print-to-pdf={pdf}',
                    'file:///' + tmp.replace('\\', '/')],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(tmp)
    return pdf


os.makedirs(OUT, exist_ok=True)
all_pages = list(range(1, len(sections) + 1))
colour = [p for p in all_pages if p in COLOUR_PAGES]
mono = [p for p in all_pages if p not in COLOUR_PAGES]

c_pdf = export(build(colour, False), f'{NAME}_COLOUR_pages')
m_pdf = export(build(mono, True), f'{NAME}_BW_pages')

# preview in final page order
c_doc, m_doc, prev = fitz.open(c_pdf), fitz.open(m_pdf), fitz.open()
for p in all_pages:
    if p in colour:
        prev.insert_pdf(c_doc, from_page=colour.index(p), to_page=colour.index(p))
    else:
        prev.insert_pdf(m_doc, from_page=mono.index(p), to_page=mono.index(p))
prev.save(os.path.join(OUT, f'{NAME}_PRINT_PREVIEW.pdf'))

print(f'colour file: {len(c_doc)} pages  (pages {colour})')
print(f'B&W file:    {len(m_doc)} pages')
print(f'cost per copy: RM{len(colour) * 0.8 + len(mono) * 0.3:.2f} '
      f'(all colour: RM{len(all_pages) * 0.8:.2f})')
