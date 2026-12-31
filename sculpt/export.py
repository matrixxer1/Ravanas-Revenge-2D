import numpy as np,base64,json
O={}
for n in ('head0','head1','head2','sahan','cloud0','cloud1'):
    m=np.load(n+'.npz'); v=m['v']; lo,hi=v.min(0),v.max(0); q=np.round((v-lo)/(hi-lo)*65535).astype('<u2'); nn=np.round(m['n']*127).astype('i1'); a=np.round(m['ao']*255).astype('u1'); t=m['t'].astype('<u2'); assert len(v)<65536
    b=lambda x:base64.b64encode(x.tobytes()).decode(); O[n]=dict(lo=[round(float(x),4) for x in lo],hi=[round(float(x),4) for x in hi],p=b(q),n=b(nn),a=b(a),t=b(t),m=b(m['m']))
s='const MESH='+json.dumps(O,separators=(',',':'))+';'; open('mesh.js','w').write(s); print(len(s))
