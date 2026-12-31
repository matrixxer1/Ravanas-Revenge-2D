# the pause menus as a player gets them: scenes in their own thread, the game running, real keys and a real mouse
import asyncio,os
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'tests'/'out'; OUT.mkdir(exist_ok=True)
from playwright.async_api import async_playwright
P=['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5']
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); g=await b.new_page(viewport={'width':1440,'height':810}); er=[]
        g.on('pageerror',lambda e:er.append(str(e)[:400])); g.on('console',lambda m:er.append('C:'+m.text[:300]) if m.type in('error','warning') and 'ReadPixels' not in m.text else None)
        await g.add_init_script('window.TEST={}'); await g.goto((ROOT/os.environ.get('GAME','Ravanas_Revenge_2D.html')).as_uri()); await g.wait_for_function("typeof MENU!=='undefined'&&MENU.length&&mode==='title'",timeout=60000); await g.wait_for_timeout(2500); ev=g.evaluate
        print('thread',await ev('VISTA.live.thread'),'title up',await ev('sceneUp()')); await g.screenshot(path=f'{OUT}/pt_title.png'); bad=[]
        for r in P:
            await ev("(r)=>{MENU.length=0;cine=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};for(const q in ROOMN){S.met['r'+q]=1;S.seen[q]=1}S.seen.tut=1;S.seen.t1=1;S.seen.t3=1;S.seen.tmap=1;const L=LAMPP[r]||[12,12,0];load={to:r,x:L[0],y:L[1],yaw:0,t:0};mode='load';return 1}",r); await g.wait_for_timeout(600); await g.wait_for_function("mode!=='load'&&!load",timeout=60000); await ev("MENU.length=0;cine=null;pop=null;pops=[];mode='play';foes=[];1"); await g.wait_for_timeout(900)
            await g.keyboard.press('Escape'); await g.wait_for_function("MENU.length===1&&sceneUp()",timeout=60000); await g.wait_for_timeout(1500); key=await ev("VISTA.S.key.split('|')[0]")
            seq=[]
            for k in range(6): seq.append(await ev("MENU[0].i")); await g.keyboard.press('ArrowRight' if r in('C5',) else 'ArrowDown'); await g.wait_for_timeout(260)
            hit=[]
            for k in range(6):
                q=await ev("(k)=>{const p=VISTA.S.i.mid[k],c=CV.getBoundingClientRect();return [c.left+p[0]/VW*c.width,c.top+p[1]/VH*c.height]}",k); await g.mouse.move(q[0]-3,q[1]); await g.mouse.move(q[0],q[1]); await g.wait_for_timeout(350); hit.append(await ev("MENU[0].i"))
            await g.screenshot(path=f'{OUT}/pt_{r}.png'); ok=seq==list(range(6)) and hit==list(range(6)); print(r,key,'ok' if ok else ('CHECK',seq,hit),flush=True); bad+=[] if ok else [r]
            await g.keyboard.press('Escape'); await g.wait_for_function("MENU.length===0&&mode==='play'",timeout=20000)
        print('BAD',bad)
        await g.keyboard.press('Escape'); await g.wait_for_function("MENU.length===1&&sceneUp()"); await g.wait_for_timeout(900)
        for i,n in ((1,'journal'),(3,'options'),(4,'controls')):
            await ev("(i)=>{MENU[0].i=i;1}",i); await g.keyboard.press('Enter'); await g.wait_for_timeout(700); a=await ev("[MENU.length,sceneUp()]"); await g.screenshot(path=f'{OUT}/pt_{n}.png'); await g.keyboard.press('Escape'); await g.wait_for_timeout(500); print(n,a,'back',await ev("[MENU.length,sceneUp()]"))
        await ev("MENU[0].i=5;1"); await g.keyboard.press('Enter'); await g.wait_for_timeout(4000); print('save and quit',await ev("[MENU.length,mode,sceneUp(),VISTA.S.key.slice(0,12)]")); print('errors',er[:5]); await b.close()
asyncio.run(go())
