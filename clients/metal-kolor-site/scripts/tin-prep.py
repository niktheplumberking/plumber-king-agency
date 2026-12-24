# How the cut-outs were made from the approved photo. Run from the site folder; originals are not in the repo.
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as G, map_coordinates as MC, percentile_filter as PF, zoom
from scipy.optimize import minimize
A='./src/assets/home/'
I=np.asarray(Image.open(A+'tin.jpg').convert('RGB')).astype(float);H,W=I.shape[:2];k=1.5
Im=np.asarray(Image.open(A+'tin-m.jpg').convert('RGB')).astype(float);Hm,Wm=Im.shape[:2]
yy,xx=np.mgrid[0:H,0:W].astype(float);X=xx/k;Y=yy/k
CX,CY=722.,575.;R=406.
r=np.hypot(X-CX,Y-CY)
# stick with its wet tip and the rings around it: stands still
def pm(p):
    m=Image.new('L',(W,H));ImageDraw.Draw(m).polygon([(a*k,b*k) for a,b in p],fill=255);return np.asarray(m)/255.
stick=pm([(1160,0),(1250,0),(1085,240),(990,358),(975,400),(935,452),(905,455),(872,425),(858,395),(868,350),(915,310),(912,285)])
st=G(stick,14);st=np.clip(st*2.2,0,1);st=G(st,5)
# smooth paint without streaks
q=4;s=np.stack([zoom(G(I[...,c],2),1/q,order=1) for c in range(3)],-1)
lum=s.sum(2);rs=np.hypot(np.mgrid[0:s.shape[0],0:s.shape[1]][1]*q/k-CX,np.mgrid[0:s.shape[0],0:s.shape[1]][0]*q/k-CY)
sts=zoom(st,1/q,order=1)[:s.shape[0],:s.shape[1]]
bad=(rs>400)|(sts>.05)
env=[]
for c in range(3):
    v=np.where(bad,np.nan,s[...,c]);f=np.where(bad,300,s[...,c])
    e=PF(f,25,size=31);w=(~bad)*1.;e=np.where(e>290,np.nan,e);ww=np.isfinite(e)*w;e=np.nan_to_num(e)
    env.append(G(e*ww,9)/np.maximum(G(ww,9),1e-3))
env=np.stack(env,-1)
B=np.stack([MC(env[...,c],[yy/q,xx/q],order=1,mode='nearest') for c in range(3)],-1)
B=np.clip(B,2,250)
fade=np.clip((R-8-r)/16,0,1)*(1-st)      # soft edge at the tin wall and around the stick
d=I-B
al=np.where(d>0,d/(255-B),-d/B).max(2);al=np.clip(al*1.02,0,1);al=np.where(al<.012,0,al)
F=np.where(al[...,None]>0,(I-(1-al[...,None])*B)/np.maximum(al[...,None],1e-3),255);F=np.clip(F,0,255)
al*=np.where((d.sum(2)<0),np.clip((352-r)/40,0,1)*(1-np.clip(G(stick,40)*4,0,1)),1)
al*=fade
al=np.clip((al-.035)/.965,0,1);al[al<.004]=0
wF=al+1e-4;Fb=G(F*wF[...,None],(3,3,0))/G(wF,3)[...,None];t_=np.clip((al-.08)/.25,0,1)[...,None];F=np.clip(Fb*(1-t_)+F*t_,0,255)
def blob(px,py,cx,cy,rx,ry,lo):   # same ellipse as the CSS mask
    e=np.hypot((px-cx)/rx,(py-cy)/ry);return lo+(1-lo)*np.clip((e-.76)/.24,0,1)
def solve(I,al,F,B):
    b=(I-F*al[...,None])/np.maximum(1-al,.05)[...,None]
    w=np.clip((al-.55)/.3,0,1)[...,None]
    return np.clip(b*(1-w)+B*w,0,255)
MD=(720,570,365,290,.2)
M=blob(X,Y,*MD)
base=solve(I,al*M,F,B)
rest=base*(1-(al*M)[...,None])+F*(al*M)[...,None];print('desk rest diff',np.abs(rest-I).mean(),np.abs(rest-I).max())
Image.fromarray(np.uint8(base.round())).save('tb.png')
# rotating disc, square around the centre
n=2*int(R*k)
def disc(al,F):
    x0=int(round(CX*k-n/2));y0=int(round(CY*k-n/2));return np.dstack([F,al*255])[y0:y0+n,x0:x0+n]
D=disc(al,F);Image.fromarray(np.uint8(np.clip(D,0,255).round())).save('disc.png');print('disc',n,n/k)
sk=np.clip(G(stick,3.5)*1.15,0,1);bx=(int(835*k),int(130*k),int(1120*k),int(480*k))
Image.fromarray(np.uint8(np.dstack([I,sk*255]))[bx[1]:bx[3],bx[0]:bx[2]]).save('stick.png');print('stick box design',[b/k for b in bx])
# phone picture = the same photo: find scale and place
gm=G(Im.sum(2),3)
gd=G(I.sum(2),2)
ys,xs=np.mgrid[150:1950:9,5:970:9].astype(float)
def f(p):
    s_,ox,oy=p;return np.abs(MC(gd,[(ys-oy)/s_,(xs-ox)/s_],order=1)-gm[ys.astype(int),xs.astype(int)]).mean()
best=min(((f((s0,ox,oy)),s0,ox,oy) for s0 in np.arange(1.05,1.11,.01) for ox in np.arange(492-CX*k*s0-15,492-CX*k*s0+16,6) for oy in np.arange(1045-CY*k*s0-15,1045-CY*k*s0+16,6)))
o=minimize(f,best[1:],method='Nelder-Mead',options=dict(xatol=1e-4,fatol=1e-4,initial_simplex=[best[1:],(best[1]+.004,)+best[2:],(best[1],best[2]+3,best[3]),(best[1],best[2],best[3]+3)]))
sm,ox,oy=o.x;print('fit',best[0],o.fun,o.x)
ym,xm=np.mgrid[0:Hm,0:Wm].astype(float);q=[(ym-oy)/sm,(xm-ox)/sm]
wa=lambda Z:MC(Z,q,order=1,mode='constant') if Z.ndim==2 else np.stack([MC(Z[...,c],q,order=1,mode='nearest') for c in range(3)],-1)
MM=(195,385,200,240,.2)
Mm=blob(xm/2.5,ym/2.5,*MM);am=wa(al)*Mm;Fm=wa(F);Bm=wa(B);bm=solve(Im,am,Fm,Bm)
# headline on the phone: the light streak behind its first letters is calmer (contrast)
hw=G(((xm/2.5>62)&(xm/2.5<326)&(ym/2.5>212)&(ym/2.5<304)).astype(float),18)*np.clip(wa(fade),0,1)*.72
hw=np.where((bm-Bm).sum(2)>0,hw,0)[...,None];bm0=bm;bm=bm*(1-hw)+Bm*hw
rm=bm*(1-am[...,None])+Fm*am[...,None];print('phone rest diff',np.abs(rm-Im).mean(),np.abs(rm-Im).max())
Image.fromarray(np.uint8(bm.round())).save('tbm.png')
cxm,cym=(CX*k*sm+ox)/2.5,(CY*k*sm+oy)/2.5;print('phone centre',cxm,cym,'disc size',n*sm/2.5)
# readability while it turns
from scipy.ndimage import rotate
def lumi(c): c=c/255.;c=np.where(c<=.03928,c/12.92,((c+.055)/1.055)**2.4);return c@np.array([.2126,.7152,.0722])
pre=np.dstack([D[...,:3]*D[...,3:]/255,D[...,3]/255]).astype(np.float32)
def turn(a,size): 
    t=rotate(pre,a,reshape=False,order=1);z=size/n;return np.stack([zoom(t[...,c],z,order=1) for c in range(4)],-1)
def test(b,Mk,kk,cx,cy,size,boxes,name):
    b1=np.stack([zoom(b[...,c],1/kk,order=1) for c in range(3)],-1);M1=zoom(Mk,1/kk,order=1);h,w=M1.shape
    res={q:[] for q in boxes}
    for a in range(0,360,30):
        t=turn(a,size);N=t.shape[0];full=np.zeros((h+2*N,w+2*N,4));y0=int(round(cy-N/2))+N;x0=int(round(cx-N/2))+N;full[y0:y0+N,x0:x0+N]=t;t=full[N:N+h,N:N+w]*M1[...,None]
        c=b1*(1-t[...,3:])+t[...,:3];kk1=np.stack([zoom(Z,1/kk,order=1) for Z in np.moveaxis(np.dstack([SI,SA*255]),2,0)],-1);ka=kk1[...,3:]/255;c=c*(1-ka)+kk1[...,:3]*ka;Lc=G(1.05/(lumi(c)+.05),1.2)
        for qn,(x0,y0,x1,y1) in boxes.items(): z=Lc[y0:y1,x0:x1];res[qn].append((z.min(),np.percentile(z,1)))
        if a in(0,90,210): Image.fromarray(np.uint8(np.clip(c,0,255))).save(f'{name}-{a}.png')
    for qn in res: v=np.array(res[qn]);print(name,qn,'rest min %.1f p1 %.1f'%tuple(v[0]),'turning min %.1f p1 %.1f'%(v[:,0].min(),v[:,1].min()))
SI,SA=I,sk
test(base,M,k,CX,CY,n/k,dict(h1=(434,410,1008,475),h2=(515,490,925,630),lead=(476,658,964,714)),'D')
SI,SA=wa(I),wa(sk)
test(bm,Mm,2.5,cxm,cym,n*sm/2.5,dict(h1=(70,218,322,300),h2=(100,305,290,400),lead=(68,436,322,505)),'P')

Wt,Ht=int(640*2.2),int(840*2.2);yt,xt=np.mgrid[0:Ht,0:Wt].astype(float);xp=xt/2.2-125;yp=yt/2.2
# px in desk photo
qx=(xp*2.5-ox)/sm;qy=(yp*2.5-oy)/sm
def warp(Z,y): return np.stack([MC(Z[...,c],[y,qx],order=1,mode='reflect') for c in range(3)],-1)
Iw=warp(I,qy);aw=warp(np.dstack([al]*3),qy)[...,0]*blob(xp,yp,*MM);bw=solve(Iw,aw,warp(F,qy),warp(B,qy))
inm=np.stack([MC(bm[...,c],[yp*2.5,xp*2.5],order=1,mode='nearest') for c in range(3)],-1)
wm=np.clip(np.minimum(xp,390-xp)/8,0,1)[...,None];bw=bw*(1-wm)+inm*wm
im=lambda Z:Image.fromarray(np.uint8(np.clip(Z,0,255).round()))
im(base).save(A+'tin-paint.jpg',quality=92,subsampling=0);im(bm).save(A+'tin-paint-m.jpg',quality=92,subsampling=0);im(bw).save(A+'tin-paint-tab.jpg',quality=90,subsampling=0);im(bw).save('tab.png')
Image.open('disc.png').save(A+'tin-swirl.webp',quality=84,alpha_quality=90);Image.open('stick.png').save(A+'tin-stick.webp',quality=86,alpha_quality=90)
b=[835,130,1120,480];z=lambda x,o:(x*k*sm+o)/2.5;print('stick phone',z(bx[0]/k,ox),z(bx[1]/k,oy),(bx[2]-bx[0])*sm/2.5,(bx[3]-bx[1])*sm/2.5)
