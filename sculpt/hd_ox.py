from hd_relief import *
# the head may nod: everything above the breast plate and between the shoulder guards belongs to it
def wf(x,y,d,H,W):
    hx=x-.11; w=np.maximum(S_(-.02,.12,y)*S_(.52,.40,np.abs(hx)),S_(.22,.34,y)); nose=S_(.30,.22,np.abs(hx))*S_(-.34,-.27,y); w=np.maximum(w,nose); return np.clip(w,0,1),np.zeros(len(x))
def model():
    m=relief('/tmp/book/gen/ox_in.png','/home/claude/depth/ox_in.npy',7,236,.62,.64,sig=20,a=.40,wfun=wf); C=m['tr']; H,W=C.shape; k=W/1530
    A=[(130,165),(230,160),(340,180),(450,215),(560,320),(650,440),(560,455),(400,465),(290,435),(210,360),(150,260)]; B=[(160,430),(270,310),(380,220),(480,165),(600,160),(570,240),(530,340),(450,420),(360,440),(250,440)]
    for q,o in ((A,530),(B,980)): p=np.array([[(o+x/6)*k*8,(230+y/6)*k*8] for x,y in q]).astype('i4'); M=cv2.fillPoly(np.zeros((H*8,W*8),'u1'),[p],1)[4::8,4::8]>0; C[M]=8
    m['x']['ey']=[[(530+360/6)/1530,(230+315/6)/1026,43/1530,25/1026],[(980+420/6)/1530,(230+310/6)/1026,40/1530,25/1026]]; m['x']['eyc']=8; return m
