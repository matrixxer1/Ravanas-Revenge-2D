# the whole game by finger: menus, name, story scenes, walking, every button, prompts, lamp, pause scene, scrolling lists. Phone and tablet
import asyncio,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent; OUT=ROOT/'tests'/'out'; OUT.mkdir(exist_ok=True)
from playwright.async_api import async_playwright
SET="""([r,x,y])=>{MENU.length=0;cine=null;S=NEW();S.F={introSeen:1,ox:1,kite:1};for(const q in ROOMN){S.met['r'+q]=1;S.seen[q]=1}S.seen.tut=1;S.seen.t1=1;S.seen.t3=1;S.seen.tmap=1;S.shells=340;const L=LAMPP[r]||[12,12,0];load={to:r,x:x||L[0],y:y||L[1],yaw:0,t:0};mode='load';return 1}"""
async def go(n,v,d):
    async with async_playwright() as p:
        b=await p.chromium.launch(channel='chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=await b.new_context(viewport={'width':v[0],'height':v[1]},device_scale_factor=d,is_mobile=True,has_touch=True); g=await c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:300])); ev=g.evaluate; cdp=await c.new_cdp_session(g); F={}
        async def send(t): await cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in F.items()]})
        async def down(i,x,y): F[i]=(x,y); await send('touchStart')
        async def move(i,x,y): F[i]=(x,y); await send('touchMove')
        async def up(i): F.pop(i); await send('touchEnd')
        async def tap(x,y,ms=70): await down(9,x,y); await g.wait_for_timeout(ms); await up(9); await g.wait_for_timeout(260)
        css=lambda q:(f"(([x,y])=>{{const r=CV.getBoundingClientRect();return [r.left+(x-1)/VW*r.width,r.top+(y-1)/VH*r.height]}})({q})")
        async def btn(k): return await ev(css(f"(()=>{{const b=touchBtns().find(b=>b.k==='{k}');return [b.x,b.y]}})()"))
        async def word(t): # a word of a scene or a line of a list, by its label
            return await ev(css("(t=>{const m=MENU[MENU.length-1],k=m.items.findIndex(i=>i.label===t);if(m.scene)return VISTA.S.i.mid[k].map(q=>q+1);return window.LY&&LY[t]})("+repr(t)+")"))
        await g.add_init_script('window.TEST={}'); await g.goto((ROOT/'Ravanas_Revenge_2D.html').as_uri()); await g.wait_for_function("window.READY&&MENU.length&&mode==='title'",timeout=60000); await g.wait_for_timeout(1500)
        # where every line of a list stands, for the test only
        await ev("()=>{window.LY={};const d=drawList;window.__dl=d;return 1}")
        async def line(t): return await ev(css("(t=>{const m=MENU[MENU.length-1],k=m.items.findIndex(i=>i.label===t),n=m.rows||99,sc=max(0,min(m.items.length-n,m.i-n+2));const nn=min(m.items.length,floor((H-56)/14)),h=nn*14+46,y=max(2,(H-h)/2)|0;return [W/2,y+36+(k-sc)*14+6]})("+repr(t)+")"))
        print('==',n,await ev("[VW|0,VH|0]"),'dev',await ev("inp.dev"))
        await tap(*await word('New game')); await g.wait_for_timeout(500); print('New game ->',await ev("[MENU.length,MENU[MENU.length-1].items.map(i=>i.label).join('/'),inp.dev,AU.ctx&&AU.ctx.state]")); await g.screenshot(path=f'{OUT}/to_{n}_name.png')
        # the name menu: find its first line by what the finger is over
        async def find(label):
            for y in range(20,v[1]-10,8):
                await ev(f"(()=>{{const r=CV.getBoundingClientRect();inp.mx={v[0]/2}/r.width*VW+1;inp.my={y}/r.height*VH+1;inp.mv=0;inp.over=-1;return 1}})()"); await g.wait_for_timeout(60)
                if await ev(f"(()=>{{const m=MENU[MENU.length-1];return inp.over>=0&&m.items[inp.over]&&m.items[inp.over].label==={label!r}}})()"): return v[0]/2,y+5
        q=await find('Take this name'); print('   name line at',q); await tap(*q); await g.wait_for_timeout(2500); print('   ->',await ev("[mode,cine&&cine.id,MENU.length]")); await g.screenshot(path=f'{OUT}/to_{n}_cine.png')
        for _ in range(3): await tap(v[0]*.5,v[1]*.5); await g.wait_for_timeout(500)
        print('   taps move the story on',await ev("[mode,cine&&cine.id,cine&&+cine.t]")); await down(1,v[0]*.9,8); await g.wait_for_timeout(600); print('   skip ring',await ev("cine&&cine.sk")); await g.wait_for_timeout(2500); await up(1); await g.wait_for_timeout(2500); print('   held to skip ->',await ev("[mode,cine&&cine.id,room]"),er[:2]); await g.screenshot(path=f'{OUT}/to_{n}_start.png')
        await ev(SET,['A2',0,0]); await g.wait_for_timeout(500); await g.wait_for_function("mode!=='load'&&!load",timeout=60000); await ev("MENU.length=0;cine=null;pop=null;pops=[];mode='play';1"); await g.wait_for_timeout(800)
        # walk with the left thumb, then strike with the right one at the same time
        a=await ev("[pl.x,pl.y]"); await down(1,v[0]*.2,v[1]*.7); await move(1,v[0]*.2-40,v[1]*.7+36); await g.wait_for_timeout(900); z=await ev("[pl.x,pl.y]"); print('walk',[round(z[i]-a[i],2) for i in (0,1)],'stick',await ev("TCH.v.map(q=>+q.toFixed(2))")); R=[]
        for k in ('atk','heavy','dodge','parry','drink','lock'):
            await ev("pl.act=null;pl.hp=40;foes.forEach(f=>{f.st='idle'});1"); q=await btn(k); await down(2,*q); await g.wait_for_timeout(120); R.append((k,await ev("[pl.act&&pl.act.n,!!TCH.s,S.drinks]"))); 
            if k=='heavy': await g.screenshot(path=f'{OUT}/to_{n}_play.png')
            await up(2); await g.wait_for_timeout(700)
        print('buttons while walking',R); await up(1); await g.wait_for_timeout(200); s0=await ev("[pl.x,pl.y]"); await g.wait_for_timeout(400); print('finger off: stands still',await ev("[TCH.p.size,TCH.v.join()]"))
        # the lamp: tap the prompt, look, leave with the cross
        await ev("(()=>{const L=LAMPP.A2;pl.x=L[0];pl.y=L[1];pl.act=null;foes=[];return 1})()"); await g.wait_for_timeout(900); print('prompt',await ev("TCH.box"),await ev("near1()&&1")); q=await ev(css("[TCH.box[0]+20,TCH.box[1]+9]")); await tap(*q); await g.wait_for_timeout(2600); print('tap on the prompt ->',await ev("[pl.act&&pl.act.n,MENU.length,mode]"));
        for _ in range(3):
            if await ev("MENU.length"): break
            await ev("pl.act=null;1"); await g.wait_for_timeout(500)
            if await ev("!!TCH.box"): await tap(*await ev(css("[TCH.box[0]+20,TCH.box[1]+9]"))); await g.wait_for_timeout(1500)
        await g.screenshot(path=f'{OUT}/to_{n}_lamp.png'); print('lamp menu',await ev("[MENU.length,MENU[0]&&!!MENU[0].lamp]")); q=await ev(css("(()=>{const b=touchBack();return b?[b.x,b.y]:[5,5]})()")); await tap(*q); await g.wait_for_timeout(600); print('cross ->',await ev("MENU.length")); await ev("MENU.length=0;pl.act=null;1")
        # pause by its button, look around by finger, pick Options, scroll the list, go back
        await tap(*await btn('pause')); await g.wait_for_function("MENU.length===1&&sceneUp()",timeout=60000); await g.wait_for_timeout(1500); await down(3,v[0]*.5,v[1]*.5); await move(3,v[0]*.9,v[1]*.3); await g.wait_for_timeout(900); print('look by finger',await ev("lookXY().map(q=>+q.toFixed(2))")); await g.screenshot(path=f'{OUT}/to_{n}_pause.png'); F.pop(3); await cdp.send('Input.dispatchTouchEvent',{'type':'touchCancel','touchPoints':[]}); await g.wait_for_timeout(1500)
        await tap(*await word('Options'),ms=500); await g.wait_for_timeout(900); print('Options ->',await ev("[MENU.length,MENU[MENU.length-1].items.length]")); await down(4,v[0]*.5,v[1]*.8)
        for k in range(1,12): await move(4,v[0]*.5,v[1]*(.8-.05*k)); await g.wait_for_timeout(60)
        await up(4); await g.wait_for_timeout(300); print('dragged: line',await ev("MENU[1].i")); await g.screenshot(path=f'{OUT}/to_{n}_opt.png'); a=await ev("OPT.shake"); await tap(*await line('Screen shake')); print('shake',a,'->',await ev("OPT.shake")); q=await ev(css("(()=>{const b=touchBack();return [b.x,b.y]})()")); await tap(*q); await g.wait_for_timeout(500); print('cross ->',await ev("MENU.length")); await g.wait_for_timeout(1200); await tap(*await word('Resume'),ms=500); await g.wait_for_timeout(600); print('Resume ->',await ev("[MENU.length,mode]"))
        await tap(*await btn('journal')); await g.wait_for_timeout(700); print('journal ->',await ev("MENU.length")); await g.screenshot(path=f'{OUT}/to_{n}_journal.png'); q=await ev(css("(()=>{const b=touchBack();return [b.x,b.y]})()")); await tap(*q); print('cross ->',await ev("MENU.length"))
        await g.keyboard.press('KeyD'); await g.wait_for_timeout(300); print('a key puts the buttons away',await ev("inp.dev")); print('errors',er[:5]); await b.close()
D={'pixel':((915,412),2.625),'ipad':((1376,1032),2)}
for n in (sys.argv[1:] or D): asyncio.run(go(n,*D[n]))
