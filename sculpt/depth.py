import onnxruntime as ort,cv2,numpy as np,sys
s=ort.InferenceSession('onnx_model.onnx',providers=['CPUExecutionProvider']); print([(i.name,i.shape) for i in s.get_inputs()],[(o.name,o.shape) for o in s.get_outputs()])
def depth(f,size=1022,bg=None):
    im=cv2.imread(f,-1); rgb=im[...,2::-1].astype('f4')/255; a=im[...,3:4]/255. if im.shape[2]==4 else 1
    if bg is not None: rgb=rgb*a+np.array(bg)*(1-a)
    H,W=rgb.shape[:2]; k=size/max(H,W); h,w=[int(round(v*k/14))*14 for v in (H,W)]; x=cv2.resize(rgb.astype('f4'),(w,h),interpolation=cv2.INTER_AREA); x=(x-[.485,.456,.406])/[.229,.224,.225]; d=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype('f4')})[0].squeeze(); return cv2.resize(d,(W,H),interpolation=cv2.INTER_CUBIC)
if __name__=='__main__':
    out=[]
    for n,bg in (('king_cut',(.92,.88,.80)),('ox_in',(.6,.55,.7)),('kite_in',(.22,.2,.22))):
        d=depth(f'/tmp/book/gen/{n}.png',1022,None if n!='king_cut' else bg); print(n,d.min(),d.max()); np.save(f'/home/claude/depth/{n}.npy',d.astype('f4')); v=((d-d.min())/(d.max()-d.min())*255).astype('u1'); out.append(cv2.resize(v,None,fx=640/v.shape[0],fy=640/v.shape[0]))
    cv2.imwrite('/tmp/depth.png',np.hstack(out))
