from hd_relief import *
def wf(x,y,d,H,W):
    # head and crest turn on the neck; the crest and the ragged feathers of the nape trail after
    w=S_(-.10,.25,y+(x-.10)*.10)*S_(-.62,-.42,x+y*.0); w2=np.where((x<.10)&(y>-.30)&(x>-.80),S_(.12,-.45,x)*.85,0)*S_(-.75,-.50,x); return np.clip(w,0,1),np.clip(w2,0,.85)
def model(): return relief('/tmp/book/gen/kite_in.png','/home/claude/depth/kite_in.npy',7,230,.70,.66,sig=22,a=.5,wfun=wf)
