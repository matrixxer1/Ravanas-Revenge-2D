# Joins src/, voice/ and assets/ into the one playable file, Ravanas_Revenge_2D.html.  Run: python build.py
import json,glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src='\n'.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('src/[01]*.js'),key=os.path.basename))
import base64
M=json.load(open('voice/manifest.json',encoding='utf-8')); V={k:{'w':m['w'],'t':m['t'],'d':m['d'],'e':m['e'],'a':base64.b64encode(open(f'voice/mp3/{k}.mp3','rb').read()).decode()} for k,m in M.items()}
A={'voice':V,'pal':json.load(open('assets/pal.json',encoding='utf-8')),'fonts':json.load(open('assets/fonts.json',encoding='utf-8'))}
html='''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Ravana's Revenge</title>
<meta name="claude:search" content="A complete playable 2D pixel-art action RPG with an isometric view, set in a mythic Sri Lankan reservoir, a sun-baked rock archive and a court of falling rain. The player guides a ferryman through fifteen linked places in three regions, fights eighteen kinds of creature and four guardians, solves water, echo and loom puzzles, rests at oil lamps, and follows eight voiced pixel cutscenes to the ending. Retro souls-like game with parry, dodge, posture, supers and shortcuts.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;height:100%;background:#0b0a12;overflow:hidden;color:#f8f0dc;font:16px/1.4 ui-monospace,monospace}body{display:grid;place-items:center}
canvas{image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated;display:block;cursor:crosshair;grid-area:1/1}#msg{grid-area:1/1;z-index:1}
#nm{position:fixed;left:50%;top:40%;width:200px;margin-left:-100px;opacity:0;pointer-events:none;font-size:16px;display:none}</style></head>
<body><div id="msg">Raising the water…</div><canvas id="c" width="480" height="270" aria-label="Ravana's Revenge, a pixel-art action game"></canvas><input id="nm" autocomplete="off" spellcheck="false" aria-label="Name of the ferryman">
<script>
'''+src+'''
const ASSETS='''+json.dumps(A,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+''';
boot(ASSETS).catch(e=>{const m=document.getElementById('msg');if(m)m.textContent='The game could not start: '+e.message;console.error(e);});
</script></body></html>'''
open('Ravanas_Revenge_2D.html','w',encoding='utf-8',newline='\n').write(html); print(len(html))
