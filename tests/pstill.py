# the still pause screen: one picture, drawn again only when another word is chosen; real keys and a real mouse, in a thread and without one
import asyncio
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'tests'/'out'; OUT.mkdir(exist_ok=True)
from playwright.async_api import async_playwright
P=['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5']
SET="""(r)=>{MENU.length=0;cine=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};for(const q in ROOMN){S.met['r'+q]=1;S.seen[q]=1}S.seen.tut=1;S.seen.t1=1;S.seen.t3=1;S.seen.tmap=1;const L=LAMPP[r]||[12,12,0];load={to:r,x:L[0],y:L[1],yaw:0,t:0};mode='load';return 1}"""
async def go(hash_):
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=await b.new_page(viewport={'width':1440,'height':810}); er=[]
        g.on('pageerror',lambda e:er.append(str(e)[:400])); g.on('console',lambda m:er.append('C:'+m.text[:300]) if m.type in('error','warning') and 'ReadPixels' not in m.text else None)
        await g.add_init_script('window.TEST={}'+(';window.TESTGL=1' if hash_ else '')); await g.goto((ROOT/'Ravanas_Revenge_2D.html').as_uri()); await g.wait_for_function("window.READY&&MENU.length&&mode==='title'",timeout=60000); await g.wait_for_timeout(1500); ev=g.evaluate; print('thread',await ev('VISTA.live.thread'),'default',await ev('OPT.still'))
        # count every picture the engine makes
        await ev("(()=>{window.PICS=0;if(VISTA.live.thread){const L=VISTA.live;Object.defineProperty(window,'PICS',{get:()=>L.pics||0})}else{const st=VISTA.live.st,d=st.draw.bind(st);st.draw=(...a)=>{window.PICS++;return d(...a)}}return 1})()")
        async def area(r): await ev(SET,r); await g.wait_for_timeout(500); await g.wait_for_function("mode!=='load'&&!load",timeout=60000); await ev("MENU.length=0;cine=null;pop=null;pops=[];mode='play';foes=[];1"); await g.wait_for_timeout(500); await ev("cine=null;bubs=[];mode='play';foes=[];1"); await g.wait_for_timeout(300)
        async def pause(): await g.keyboard.press('Escape'); await g.wait_for_function("MENU.length===1&&sceneUp()",timeout=60000)
        # switch it on the way a player does: pause, Options, down to the line, right
        await area('A1'); await pause(); await g.wait_for_timeout(1200); a=await ev('PICS'); await g.wait_for_timeout(1500); print('moving: pictures in 1.5 s',await ev('PICS')-a)
        await ev("MENU[0].i=3;1"); await g.keyboard.press('Enter'); await g.wait_for_timeout(500); k=await ev("MENU[1].items.findIndex(i=>i.label==='Pause screen')"); 
        for _ in range(k): await g.keyboard.press('ArrowDown'); await g.wait_for_timeout(70)
        print('line',k,await ev("[MENU[1].i,MENU[1].items[MENU[1].i].label,MENU[1].items[MENU[1].i].val()]")); await g.keyboard.press('ArrowRight'); await g.wait_for_timeout(1200); print('now',await ev("[MENU[1].items[MENU[1].i].val(),OPT.still,JSON.parse(LS.get('rr2d.opt')).still]")); await g.screenshot(path=f'{OUT}/st_opt.png'); await g.keyboard.press('Escape'); await g.wait_for_timeout(1500); await g.keyboard.press('Escape'); await g.wait_for_function("mode==='play'&&!MENU.length"); bad=[]
        for r in P if not hash_ else ['A1','A5','B3','C5']:
            await area(r); await pause(); await g.wait_for_timeout(2500); first=await ev('!!(VISTA.S.i&&VISTA.S.i.poly&&VISTA.S.i.poly.every(Boolean))'); a=await ev('PICS'); await g.mouse.move(300,300); await g.mouse.move(500,420); await g.wait_for_timeout(1500); same=await ev('PICS')-a; sel0=await ev('MENU[0].i'); await ev('MENU[0].i=0;1'); await g.wait_for_timeout(1500); a=await ev('PICS'); seq=[]
            for q in range(6): seq.append(await ev("MENU[0].i")); await g.keyboard.press('ArrowRight' if r=='C5' else 'ArrowDown'); await g.wait_for_timeout(1300)
            n=await ev('PICS')-a; hit=[]
            for q in range(6):
                z=await ev("(k)=>{const p=VISTA.S.i.mid[k],c=CV.getBoundingClientRect();return [c.left+p[0]/VW*c.width,c.top+p[1]/VH*c.height]}",q); await g.mouse.move(z[0]-3,z[1]); await g.mouse.move(z[0],z[1]); await g.wait_for_timeout(300); hit.append(await ev("MENU[0].i"))
            await g.wait_for_timeout(1500); sel=await ev("VISTA.S.sel"); await g.screenshot(path=f"{OUT}/st_{r}{'d' if hash_ else ''}.png"); ok=first and seq==list(range(6)) and hit==list(range(6)) and same<=2 and n==6 and sel==5; print(r,'pictures at rest',same,'for 6 words',n,'ok' if ok else ('CHECK',first,seq,hit,sel),flush=True); bad+=[] if ok else [r]; await g.keyboard.press('Escape'); await g.wait_for_function("MENU.length===0&&mode==='play'",timeout=20000)
        print('BAD',bad)
        # back to moving, on the spot
        await area('A1'); await pause(); await ev("OPT.still=0;saveOpt();1"); await g.wait_for_timeout(800); a=await ev('PICS'); await g.wait_for_timeout(1500); print('moving again: pictures in 1.5 s',await ev('PICS')-a)
        # still, resized while paused, then save and quit: the main menu keeps moving
        await ev("OPT.still=1;saveOpt();1"); await g.wait_for_timeout(1500); await g.set_viewport_size({'width':1000,'height':750}); await g.wait_for_timeout(2000); print('resized',await ev("[VISTA.canvas.width,VISTA.canvas.height,Math.ceil(VW),Math.ceil(VH)]")); await g.screenshot(path=f'{OUT}/st_size.png'); await ev("MENU[0].i=5;1"); await g.keyboard.press('Enter'); await g.wait_for_timeout(4000); a=await ev('PICS'); await g.wait_for_timeout(1500); print('main menu',await ev("[mode,sceneUp(),VISTA.still]"),'pictures',await ev('PICS')-a); print('errors',er[:5]); await b.close()
import sys
for m in [int(c) for c in (sys.argv[1] if len(sys.argv)>1 else '01')]: asyncio.run(go(m))
