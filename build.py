import json,re
g=json.load(open('src/glyphs.json'))
defs=''.join(f'<path id="g-{k}" d="{v["d"]}" transform="scale(0.04,-0.04)"/>' for k,v in g.items())
eng=re.sub(r"^if\(typeof module.*$","",open('src/engine.js').read(),flags=re.M)
s=open('src/shell.html').read().replace('__GLYPHS__',defs).replace('__ENGINE__',eng).replace('__UI__',open('src/ui.js').read())
open('index.html','w').write(s)
