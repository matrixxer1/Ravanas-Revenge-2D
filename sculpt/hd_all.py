# builds every fine model that is there and packs them into models.js. Finished ones are kept in hd_cache
import os,sys,pickle; from hdpack import pack; import importlib
os.makedirs('hd_cache',exist_ok=True); M={}
for n in ('sahan','king','ox','kite'):
    f=f'hd_cache/{n}.pkl'
    if n in sys.argv[1:] and os.path.exists(f'hd_{n}.py'): pickle.dump(importlib.import_module('hd_'+n).model(),open(f,'wb'))
    if os.path.exists(f): M[n]=pickle.load(open(f,'rb'))
pack(M,'/home/claude/game/models.js')
