"""Regenerate replaceable homepage artwork without touching the carrier or jet."""
from pathlib import Path
import json,re
from html import escape
ROOT=Path(__file__).resolve().parents[1]
CLASSES={'left':'hero-card-left','right':'hero-card-right','bottom':'hero-card-omaha'}
def checked(path):
    if not path.startswith('/') or path.startswith('//') or '..' in path.split('/'):
        raise ValueError(f'Expected local public site path: {path}')
    f=ROOT/path.lstrip('/').split('?')[0]
    if not (f.is_file() or (f/'index.html').is_file()):
        raise ValueError(f'Missing site path: {path}')
    return escape(path,quote=True)
def build():
    config=json.loads((ROOT/'data/home-hero.json').read_text())
    if set(config)!={'left','right','bottom','foreground'}:raise ValueError('Only three surrounding cards and foreground can be configured')
    path=ROOT/'index.html';old=path.read_text();new=old
    for key in config:
        c=config[key]
        dim={k:int(c[k]) for k in ('width','height')}
        if min(dim.values())<=0:raise ValueError('Invalid image size')
        if key=='foreground':
            tag=f'<img class="robot" src="{checked(c["src"])}" width="{dim["width"]}" height="{dim["height"]}" alt="" aria-hidden="true">'
        else:
            srcset=', '.join(checked(part.strip().split()[0])+' '+part.strip().split()[1] for part in c['srcset'].split(','))
            if not c['alt'].strip():raise ValueError('Card alt text is required')
            tag=f'<a class="hero-card {CLASSES[key]}" href="{checked(c["href"])}"><img src="{checked(c["src"])}" srcset="{srcset}" sizes="{escape(c["sizes"],quote=True)}" width="{dim["width"]}" height="{dim["height"]}" alt="{escape(c["alt"],quote=True)}"></a>'
        start=f'<!-- HERO_{key.upper()}_START -->';end=f'<!-- HERO_{key.upper()}_END -->'
        if new.count(start)!=1 or new.count(end)!=1:raise ValueError('Missing or duplicate hero marker: '+key)
        new=re.sub(re.escape(start)+r'.*?'+re.escape(end),lambda _:start+'\n    '+tag+'\n    '+end,new,count=1,flags=re.S)
    if new!=old:path.write_text(new)
if __name__=='__main__':build()
