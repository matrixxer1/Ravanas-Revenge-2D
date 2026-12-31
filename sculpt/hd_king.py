from hd_relief import *
def fixd(d,H,W): # the ground at his feet came forward in the depth picture
    y=np.linspace(0,1,H)[:,None]; return d-np.clip((y-.86)/.14,0,1)*np.clip(d-2.4,0,9)
def wf(x,y,d,H,W):
    a=H/W; r=np.hypot((x-.015)/.40,(y-(a-.47))/.40); w=np.where((y>a-.68)&((np.abs(x-.015)>.155)|(y>a-.14)),1.,0.); w2=S_(.28,.95,np.abs(x-.05))*S_(.30,-.10,y)*np.where(x>-.35,1,.35); return w,np.clip(w2,0,1)
def model(): return relief('/tmp/book/gen/king_cut.png','/home/claude/depth/king_cut.npy',7,210,.30,.62,sig=14,a=.55,wfun=wf,fixd=fixd,clipd=(.55,3.1),up=.85)
