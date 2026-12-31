# image -> 3D shape on a small CPU: one part of the model in memory at a time
import sys,time,gc,os,yaml,torch,numpy as np
sys.path.insert(0,'/home/claude/hy3d/code'); from PIL import Image; from safetensors import safe_open
from hy3dgen.shapegen import pipelines as PL
torch.set_num_threads(2); F='/home/claude/hy3d/mini_turbo.safetensors'; C=yaml.safe_load(open('/home/claude/hy3d/mini_turbo.yaml')); D=torch.bfloat16
def part(cfg,name,D=D):
    torch.set_default_dtype(D)
    try: m=PL.instantiate_from_config(C[cfg])
    finally: torch.set_default_dtype(torch.float32)
    f=safe_open(F,'pt'); sd={k[len(name)+1:]:f.get_tensor(k) for k in f.keys() if k.startswith(name+'.')}
    if name=='conditioner':
        o={}
        for k,v in sd.items():
            for p,q in (('attention.attention.key.','attention.k_proj.'),('attention.attention.query.','attention.q_proj.'),('attention.attention.value.','attention.v_proj.'),('attention.output.dense.','attention.o_proj.'),('mlp.weights_out.','mlp.down_proj.')): k=k.replace(p,q)
            if 'mlp.weights_in.' in k: x=v.chunk(2,0); o[k.replace('weights_in','gate_proj')]=x[0].clone(); o[k.replace('weights_in','up_proj')]=x[1].clone()
            else: o[k]=v
        sd=o
    r=m.load_state_dict(sd,strict=False); print(name,len(r.missing_keys),len(r.unexpected_keys),flush=True); del sd; gc.collect(); return m.to(D).eval()
src,out=sys.argv[1],sys.argv[2]; steps=int(sys.argv[3]); octr=int(sys.argv[4]); seed=int(sys.argv[5]) if len(sys.argv)>5 else 1; t0=time.time(); T=lambda:round(time.time()-t0)
with torch.inference_mode():
    lat=out+f'.lat{seed}.pt'
    if not os.path.exists(lat):
        ip=PL.instantiate_from_config(C['image_processor']); q=ip(Image.open(src).convert('RGBA')); img=q['image']; print('image',img.shape,T(),flush=True)
        c=part('conditioner','conditioner'); extra={k:v.to(D) for k,v in q.items() if k!='image' and torch.is_tensor(v)}
        cond=c(image=img.to(D),**({} if 'mask' not in extra else {'mask':extra['mask']})); print('cond',{k:v.shape for k,v in cond.items() if v is not None},T(),flush=True); del c; gc.collect()
        m=part('model','model'); sch=PL.instantiate_from_config(C['scheduler']); ts,n=PL.retrieve_timesteps(sch,steps,'cpu',sigmas=np.linspace(0,1,steps)); L=torch.randn((1,3072,64),generator=torch.manual_seed(seed),dtype=torch.float32).to(D)*getattr(sch,'init_noise_sigma',1.0); g=torch.tensor([5.0],dtype=D)
        for i,t in enumerate(ts): e=m(L,(t.expand(1).to(D)/sch.config.num_train_timesteps),cond,guidance=g); L=sch.step(e,t,L).prev_sample.to(D); print('step',i,T(),float(L.float().std()),flush=True)
        torch.save(L,lat); del m,cond; gc.collect()
    L=torch.load(lat); v=part('vae','vae',torch.float32); L=L.float(); v.enable_flashvdm_decoder(enabled=True,adaptive_kv_selection=True,topk_mode='merge',mc_algo='mc')
    z=v(1./v.scale_factor*L); print('vae',z.shape,T(),flush=True); o=v.latents2mesh(z,bounds=1.01,mc_level=0.0,num_chunks=20000,octree_resolution=octr,mc_algo='mc',enable_pbar=True); mesh=PL.export_to_trimesh(o)[0]; print(mesh.vertices.shape,mesh.faces.shape,T(),flush=True); mesh.export(out)
