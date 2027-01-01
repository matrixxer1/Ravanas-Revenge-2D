# the one-file game alone in an empty folder: nothing may be asked for beside it. Songs, pause scenes, sounds, saving; three browser engines and a sealed frame without storage
import asyncio,os,shutil,sys,time,http.server,threading,functools
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'tests'/'out'; OUT.mkdir(exist_ok=True); FR=str(OUT/'frame')
from playwright.async_api import async_playwright
D=str(OUT/'alone'); shutil.rmtree(D,ignore_errors=True); os.makedirs(D); shutil.copy(ROOT/'Ravanas_Revenge_2D.html',D+'/game.html')
os.makedirs(FR,exist_ok=True); open(FR+'/index.html','w').write('<body style="margin:0"><iframe id="f" sandbox="allow-scripts" style="border:0;width:100vw;height:100vh" src="game.html"></iframe>'); shutil.copy(D+'/game.html',FR+'/game.html')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',8791),functools.partial(Q,directory=FR)).serve_forever,daemon=True).start()
SET="""(r)=>{MENU.length=0;cine=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};for(const q in ROOMN){S.met['r'+q]=1;S.seen[q]=1}S.seen.tut=1;S.seen.t1=1;S.seen.t3=1;S.seen.tmap=1;const L=LAMPP[r]||[12,12,0];load={to:r,x:L[0],y:L[1],yaw:0,t:0};mode='load';return 1}"""
GL=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CASE={'laptop':('chromium',dict(viewport={'width':1536,'height':864}),0),'pixel':('chromium',dict(viewport={'width':915,'height':412},device_scale_factor=2.625,is_mobile=True,has_touch=True),0),'sealed':('chromium',dict(viewport={'width':915,'height':412},device_scale_factor=2.625,is_mobile=True,has_touch=True),1),'ipad':('webkit',dict(viewport={'width':1376,'height':1032},device_scale_factor=2,is_mobile=True,has_touch=True),0),'firefox':('firefox',dict(viewport={'width':1536,'height':864}),0)}
async def go(name):
    eng,ctx,sealed=CASE[name]
    async with async_playwright() as p:
        b=await getattr(p,eng).launch(**(dict(channel='chrome',args=GL) if eng=='chromium' else {})); c=await b.new_context(**ctx); g=await c.new_page(); er=[]; rq=[]
        g.on('pageerror',lambda e:er.append(str(e)[:200])); g.on('console',lambda m:er.append('C:'+m.text[:160]) if m.type=='error' else None); g.on('request',lambda r:rq.append(r.url[:80]) if not r.url.startswith(('data:','blob:')) else None)
        await c.add_init_script('window.TEST={}'); t=time.time(); await g.goto('http://127.0.0.1:8791/index.html' if sealed else Path(D,'game.html').as_uri(),wait_until='commit')
        f=g
        if sealed:
            await g.wait_for_timeout(300); f=[x for x in g.frames if 'game.html' in x.url][0]
        await f.wait_for_function("window.READY&&MENU.length&&mode==='title'",timeout=90000); t1=time.time()-t; await f.wait_for_function("document.readyState==='complete'",timeout=90000); t2=time.time()-t; await g.wait_for_timeout(1500); await g.screenshot(path=f'{OUT}/al_{name}_title.png')
        print(f'== {name} ({eng}): main menu after {t1:.1f} s, whole file read after {t2:.1f} s; thread',await f.evaluate('VISTA.live.thread'),'scenes',await f.evaluate('VISTA.ok'),'nojs gone',await f.evaluate("!document.getElementById('nojs')"),flush=True)
        # a tap wakes the sound, as on a real device
        v=ctx['viewport']; await (g.touchscreen.tap(v['width']-20,v['height']-10) if ctx.get('has_touch') else g.mouse.click(v['width']-20,v['height']-10)); await g.wait_for_timeout(500); print('   sound engine',await f.evaluate("AU.ctx?AU.ctx.state:'none'"))
        for r in ('A5','B3','B5','king','A2'):
            if r=='king': await f.evaluate("()=>{MENU.length=0;cine=null;pop=null;mode='play';const q=pauseScene;window.__k=1;return 1}"); ok=await f.evaluate("()=>{VISTA.size(Math.ceil(VW),Math.ceil(VH));return VISTA.open('king',PWORDS,{})}"); await f.wait_for_function("VISTA.ready",timeout=60000); print('   king',ok,await f.evaluate("VISTA.ok")); continue
            await f.evaluate(SET,r); await g.wait_for_timeout(400); await f.wait_for_function("mode!=='load'&&!load",timeout=90000); await f.evaluate("MENU.length=0;cine=null;pop=null;pops=[];mode='play';foes=[];1"); await g.wait_for_timeout(400); await f.evaluate("cine=null;mode='play';foes=[];pauseMenu();1"); await f.wait_for_function("sceneUp()",timeout=60000); await g.wait_for_timeout(2500); await g.screenshot(path=f'{OUT}/al_{name}_{r}.png')
            so=await f.evaluate("()=>{const o=MUS.on[MUS.cur];return [AU.cur,MUS.cur,o&&o.st,!!(o&&o.s),o&&o.buf?+o.buf.duration.toFixed(0):0,o?+o.lv.toFixed(2):0]}"); print('   ',r,'pause up, song',so,flush=True); await f.evaluate("MENU.length=0;1")
        print('   sounds ready',await f.evaluate("Object.values(SB).filter(b=>b&&b!=='wait').length+'/'+Object.keys(SB).length"),'all 21 songs open',await f.evaluate("async()=>{let n=0;for(const k in SONGS){const b=await songBytes(k);const q=await openSong(b);if(q.duration>20)n++}return n}"),'save',await f.evaluate("()=>{save();return [saveOK,!!LS.get('rr2d.save')]}"))
        print('   asked for beside the file:',[u for u in rq if 'game.html' not in u and 'index.html' not in u and 'favicon' not in u],'errors',er[:4]); await b.close()
for n in (sys.argv[1:] or CASE):
    try: asyncio.run(go(n))
    except Exception as e: print('!!',n,str(e)[:400])
