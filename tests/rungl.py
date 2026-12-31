# The same as run.py, with 3D switched on (drawn by the processor), for the pause scenes.  Needs: pip install playwright
import asyncio,sys,json,os
from pathlib import Path
HERE=Path(__file__).resolve().parent; ROOT=HERE.parent; (HERE/'out').mkdir(exist_ok=True)
from playwright.async_api import async_playwright
async def session(fn,w=1440,h=810):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,channel=None if os.environ.get('CHROME') else 'chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':w,'height':h}); pg=await c.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)+'\n'+(e.stack or '')[:500])); pg.on('console',lambda m:errs.append('C:'+m.text) if m.type=='error' else None)
        await pg.add_init_script('window.TEST={};window.TESTGL=1'); await pg.goto(ROOT.as_uri()+'/'+os.environ.get('GAME','Ravanas_Revenge_2D.html')); await pg.wait_for_function('window.READY',timeout=20000)
        await pg.evaluate(open(HERE/'bot.js',encoding='utf-8').read()); await pg.evaluate('OPT.adv='+os.environ.get('ADV','0'))
        async def shot(n):
            await pg.evaluate('(()=>{AL=1;if(mode==="play")for(let i=0;i<30;i++){tick++;render();}render();flip();return 1})()'); await pg.screenshot(path=f'{HERE}/out/{n}.png')
        await fn(pg,shot,errs); print('errors:',errs); await b.close()
