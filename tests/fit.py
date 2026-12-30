import asyncio,re,glob
from run import session,HERE
src=''.join(open(f,encoding='utf-8').read() for f in glob.glob(str(HERE.parent/'src'/'*.js')))
tk=sorted(set(re.findall(r"tell\('\w+', '(\w+)'",src))|{'b6','b7','kg2','kg3'}|{'r%d'%i for i in range(4,20)}); boss=[k for k in tk if re.match(r'(ox|kt|mo|kg|nk|b\d)',k)]
async def f(pg,shot,errs):
    print(await pg.evaluate("""([tk,boss])=>{const o=[W];const t=(k,w,P,big)=>{if(!VOICE[k])return 0;return wrap(big?'h':'b',nm(line(k)),w-P-12).length;};
      for(const big of [0,1]){for(const k of tk){const n=t(k,Math.min(380,W-78-26),44,big);if(n>3)o.push(['play',big,k,n]);}for(const k of boss){const n=t(k,Math.min(262,W-160),36,big);if(n>3)o.push(['boss',big,k,n]);}for(const k in VOICE)if(!tk.includes(k)&&VOICE[k].t){const n=t(k,Math.min(470,W-16),44,big);if(n>3)o.push(['cine',big,k,n]);}}return o}""",[tk,boss]))
asyncio.run(session(f,1536,864))
