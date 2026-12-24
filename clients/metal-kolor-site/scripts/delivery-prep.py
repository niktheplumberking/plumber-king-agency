# How the cut-outs were made from the approved photo. Run from the site folder; originals are not in the repo.
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter as G, map_coordinates as MC, binary_dilation as BD, binary_erosion as BE, distance_transform_edt as EDT
import scipy.sparse as sp, scipy.sparse.linalg as sl
S='./src/assets/home/'
I=np.asarray(Image.open(S+'a_van2.jpg').convert('RGB')).astype(float);H,W=I.shape[:2]
VAN=[(672,575),(677,562),(683,557),(700,554),(750,549.5),(800,545),(850,542),(900,540.7),(950,541.3),(1000,542.7),(1050,545.3),(1100,548.6),(1150,556),(1170,560),(1200,567.3),(1220,575),(1233,581.7),(1246.7,589.3),(1260,602.7),(1276.7,621.7),(1293.3,642.3),(1306.7,658.3),(1314,665.3),(1321.7,664),(1326.7,670),(1328.3,680),(1326.7,686),(1329,690.7),(1336.7,700),(1350,708.3),(1373,718.3),(1400,727.3),(1426.7,736),(1456.7,746.7),(1476.7,755),(1493,766.7),(1505,780),(1516.7,801.7),(1523,818),(1530.7,828),(1531.7,835),(1535.7,843),(1537,860),(1536.7,886.7),(1535,898),(1528,908),(1526.7,920),(1525,935),(1518,946.7),(1500,959),(1473,973),(1463,980.7),(1433,990.7),(1393,1003),(1360,1011.7),(1336.7,1017),(1325,1013),(1293,1019),(1287,1016),(1260,1015),(1237,1012.7),(1220,1011.7),(1214,1021.7),(1206.7,1033),(1196.7,1045),(1180,1055),(1160,1061.7),(1140,1062.7),(1120,1058),(1103,1048),(1090,1033),(1080,1016.7),(1075,1000),(1070,964),(1050,957),(1000,942.7),(950,928),(900,912.7),(850,899),(820,890.7),(800,886.7),(763,884),(758,906.7),(748,921.7),(733,929),(716.7,931.7),(700,925),(685,906.7),(675,883),(672.7,855),(660,848),(648,838),(644,823),(643,773),(646.7,766.7),(646.7,756.7),(646.7,696.7),(651.7,653),(658,613),(666.7,586.7)]
UNDER=[(763,880),(800,880),(1075,955),(1090,1040),(1010,1031),(985,1012),(940,985),(870,958),(790,930),(735,932)]
SHADE=[(735,840),(668,853),(575,848),(503,843),(460,834),(388,823),(309,819),(252,823),(222,816),(214,800),(212,757),(144,750),(-40,745),(-40,806),(0,808),(72,834),(135,850),(151,916),(180,952),(288,974),(374,988),(467,1004),(568,1020),(611,1028),(755,1036.5),(935,1048.5),(1079,1061),(1140,1064),(1100,900)]
def poly(p,ss=4):
    m=Image.new('L',(W*2,H*2));ImageDraw.Draw(m).polygon([(x*2+80,y*2) if 0 else (x*2,y*2) for x,y in p],fill=255)
    return np.asarray(m.resize((W,H),Image.BOX)).astype(float)/255
vm=poly(VAN)
# --- closed-form matting in a band around the polygon
def matting(I,vm,b=5):
    x0,x1,y0,y1=625,1560,480,1080
    J=I[y0:y1,x0:x1]/255;m=vm[y0:y1,x0:x1]>.5;h,w=m.shape
    fg=BE(m,iterations=b);bg=~BD(m,iterations=b);unk=~(fg|bg)
    idx=np.arange(h*w).reshape(h,w);win=BD(unk,iterations=1);win[[0,-1]]=0;win[:,[0,-1]]=0
    ys,xs=np.nonzero(win);N=len(ys);off=[(a,c) for a in(-1,0,1) for c in(-1,0,1)]
    ii=np.stack([idx[ys+a,xs+c] for a,c in off],1);C=np.stack([J[ys+a,xs+c] for a,c in off],1)
    mu=C.mean(1,keepdims=True);D=C-mu;cov=np.einsum('nki,nkj->nij',D,D)/9+np.eye(3)*1e-6/9*9
    inv=np.linalg.inv(cov);w_=(1+np.einsum('nki,nij,nlj->nkl',D,inv,D))/9
    r=np.repeat(ii,9,axis=1).ravel();c=np.tile(ii,(1,9)).ravel()
    A=sp.csr_matrix((w_.reshape(N,-1).ravel(),(r,c)),shape=(h*w,h*w))
    L=sp.diags(np.asarray(A.sum(1)).ravel())-A
    pr=G(m.astype(float),1.0).ravel();k=np.where(unk.ravel(),.02,100.)
    t=np.where(fg.ravel(),1,np.where(bg.ravel(),0,pr))
    a=sl.spsolve((L+sp.diags(k)).tocsc(),k*t).reshape(h,w)
    o=np.zeros((H,W));o[y0:y1,x0:x1]=np.clip(a,0,1);return o
av=matting(I,vm)
# antenna: a thin dark line
yy,xx=np.mgrid[0:H,0:W].astype(float)
ax,ay,bx,by=1088,497,1136,566
t=np.clip(((xx-ax)*(bx-ax)+(yy-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1)
d=np.hypot(xx-(ax+t*(bx-ax)),yy-(ay+t*(by-ay)))
ant=np.clip(1.5+1.6*t**3-d,0,1)*.9

C0=np.array([8,26,45.])
sh=poly(SHADE)
soft=G(sh,1.6);wide=G(sh,6);ws=np.clip((xx-430)/160,0,1);edge=soft*ws+wide*(1-ws)
# strength: asphalt .72, gravel .7, grass .56, wheat .5
xr=335+(yy-556)*.88  # right end of the verge: road's left edge
A=np.interp(xx,[150,235,470,600],[.54,.66,.68,.70]);A=np.where(xx>600,np.interp(xx,[600,700],[.70,.72]),A);A=G(A,8)
K=edge*A
L=(I-K[...,None]*C0)/(1-K[...,None])
Lc=np.where(L>200,200+(L-200)*.3,L);sm=np.clip(K/.3,0,1)[...,None];L=np.clip(L*(1-sm)+Lc*sm,0,255)
gr=np.clip(1-np.abs(xx-330)/160,0,1)[...,None]*sm  # grass comes out too green
L=np.clip(L*(1-gr)+gr*(L*.82+.18*L.mean(2,keepdims=True)*np.array([1.25,1.05,.6])),0,255)
reg=G((edge>.3)*(xx<590)*(yy>735)*1.,5)[...,None]
core=((edge>.8)*(xx<600)*(yy>740))*1.;cn=np.maximum(G(core,16),1e-3)[...,None];Glow=G(L*core[...,None],(16,16,0))/cn
tx=np.clip((xx-140)/130,0,1)[...,None];tg=np.clip((xx-430)/80,0,1)[...,None]
T=np.array([176,132,68.])*(1-tx)+np.array([100,92,50.])*tx;T=T*(1-tg)+np.array([140,116,92.])*tg
det=(L-G(L,(16,16,0))).mean(2,keepdims=True)
L=L*(1-reg)+np.clip(T*(1+np.where(det>0,45*np.tanh(det/45),60*np.tanh(det/60))*1.0/105),0,225)*reg
# old shade edge on road and gravel: rebuild a thin band from the ground just above and below it
def shift(X,dx,dy): return MC(X,[yy+dy,xx+dx],order=1,mode='reflect') if X.ndim==2 else np.stack([shift(X[...,c],dx,dy) for c in range(3)],-1)
e=(EDT(sh>.5)+EDT(sh<=.5)); road=np.clip((xx-470)/40,0,1)*(av<.02)*(BD(av>.02,iterations=6)==0)
band=G(((e<8)*1.),2)*road*(yy>800)
mixL=.5*shift(L,3,14)+.5*shift(L,-3,-14)
hi=lambda X:X-G(X,(4,4,0))
fill=G(mixL,(3,3,0))+hi(shift(L,9,15))
L=L*(1-band[...,None])+fill*band[...,None]
bad=(L.min(2)<6)&(K>.1);L[bad]=G(L,(2,2,0))[bad]
# --- the road behind the van
VX,VY=335.,556.
Ls=L.copy()
# without the centre dash, so it does not come twice
r1=(yy-VY)-(xx-VX)*.390;dash=G(((np.abs(r1)<27)&(xx>1530)&(xx<1975)).astype(float),2)[...,None]
# offset across the dash, near and far
off=np.where(r1>0,1,-1);off=np.where(yy+off*44>H-2,-1,off);nb=np.stack([MC(L[...,c],[np.clip(yy+off*44,0,H-1),xx-off*16],order=1,mode='reflect') for c in range(3)],-1)
Ls=Ls*(1-dash)+nb*dash
UN2=[(620,850),(700,955),(800,1010),(822,1026),(832,1056),(935,1066),(1090,1084),(1160,1086),(1190,1000),(1100,900),(760,850)]
low=np.clip((yy-940)/30,0,1)*np.clip((xx-1150)/40,0,1)
hole=np.maximum(np.maximum(BD(av>.01,iterations=2)*1.,poly(UN2)),(BD((av>.5)&(yy>930)&(xx>1150),iterations=125)&(yy>930)&(xx>1150))*1.)
feather=G(hole,2)*(1-low)+G(hole,16)*low
block=BD(np.maximum(BD(av>.01,iterations=3)*1.,np.maximum(poly(UN2),(BD((av>.5)&(yy>930)&(xx>1150),iterations=70)&(yy>930)&(xx>1150))*1.))>0,iterations=4)
R=lambda q:(VX+q*(xx-VX),VY+q*(yy-VY))
cand=[(xx+340,yy+118),R(1.37),R(1.55),(xx+120,yy+170),(xx+20,yy+106),(xx-60,yy+78),R(1.9),R(2.3),R(2.8),R(3.4)]
left=np.ones((H,W));acc=np.zeros((H,W,3));sw=np.zeros((H,W))
free=np.ones((H,W),bool)
for i,(qx,qy) in enumerate(cand):
    ok=(qx>=0)&(qx<W-2)&(qy<H-2)&(MC(block.astype(float),[qy,qx],order=0,mode='nearest')<.5)
    if i in(3,4): ok&=(yy>VY+.30*(xx-VX))&(xx>(800 if i==3 else 1100))
    if i==5: ok&=(yy>1060)&(xx>1090)
    if i==0: ok&=(yy>1000)&(xx>806)&(xx<1165)
    w=(ok&free)*1.;free&=~ok
    w=G(w,5)*G(ok*1.,1)*ok
    acc+=np.stack([MC(Ls[...,c],[qy,qx],order=1,mode='nearest') for c in range(3)],-1)*w[...,None];sw+=w
print('unfilled',(free&(hole>0)&(yy>600)).sum())
okm=(sw>1e-3)*1.;B=acc/np.maximum(sw,1e-3)[...,None]
w2=okm*(yy>VY+.26*(xx-VX));soft_=G(B*w2[...,None],(40,40,0))/np.maximum(G(w2,40),1e-4)[...,None]
tex=hi(MC(L.mean(2),[1090+(yy-606)%110,1190+(xx-600)%330],order=1))[...,None] if 0 else 0
B=np.where(okm[...,None]>0,B,np.where((block&(yy>600))[...,None],soft_,L))
sx=np.where(xx<960,600,300);Astrip=np.stack([MC(I[...,c],[yy,xx+sx],order=1,mode='reflect') for c in range(3)],-1)
u=np.clip((yy-600)/5,0,1)[...,None]
P=Astrip*(1-u)+B*u
hole=np.maximum(feather,G((d<4)*1.,.7))
antp=(d<4)&(av<.02)
P2=P.copy();P2[antp]=shift(I,14,0)[antp]
# match tone to the surroundings (smooth difference spread over the hole)
wgt=(EDT(hole<.02)>4)*(hole<.02)*(yy>606)*1.
num=G((L-P2)*wgt[...,None],(22,22,0));dn=G(wgt,22)[...,None]
corr=np.where(yy[...,None]>606,num/np.maximum(dn,1e-3)*np.clip(dn*4,0,1),0)
P2=np.clip(P2+corr,0,255)
plate=L*(1-hole[...,None])+P2*hole[...,None]
# --- one moving layer: van + its shade, solved so that the resting picture is the approved photo
und=G(poly(UNDER),7)
gd=EDT((av<.5));gnd=np.clip(1-gd/125,0,1)**1.4*np.clip((yy-935)/25,0,1)*np.clip((xx-1165)/35,0,1);gnd=G(gnd,3)*.97
strip=G(poly([(822,1020),(832,1058),(935,1066),(1090,1084),(1190,1086),(1190,1000)]),3)*.6
ring=G(BD(av>.01,iterations=2)*1.,.8)*.4
K1=np.maximum(np.maximum(K,strip),G((e<9)*(xx>470)*(xx<840)*(yy>800)*1.,2)*.5)
a=1-(1-av)*(1-np.maximum(np.maximum(und,gnd),ring))*(1-ant)*(1-K1)
F=np.where(a[...,None]>.02,(I-(1-a[...,None])*plate)/np.maximum(a[...,None],.02),I)
F=np.where((a<=.02)[...,None],G(F,(3,3,0)),F);F=np.clip(F,0,255);Kv=np.zeros((H,W))
np.savez('/tmp/st.npz',plate=plate,K=Kv,F=F,a=a,av=av)
Image.fromarray(np.uint8(plate)).save('plate.png')
VVX,VVY=-378.,556.
def sc(X,z):
    q=[VVY+(yy-VVY)/z,VVX+(xx-VVX)/z]
    return MC(X,q,order=1,mode='constant') if X.ndim==2 else np.stack([MC(X[...,c],q,order=1,mode='nearest') for c in range(3)],-1)
def frame(z):
    kz=sc(Kv,z)[...,None];az=sc(a,z)[...,None]
    return (plate*(1-kz)+C0*kz)*(1-az)+sc(F,z)*az
if __name__=='__main__':
    np.savez('vis.npz',hole=hole)
    out=frame(1.);dd=np.abs(out-I);print('rest diff mean',dd.mean(),'p99.9',np.percentile(dd,99.9),'max',dd.max())
    for z in (.84,.92,1.): Image.fromarray(np.uint8(np.clip(frame(z),0,255))).save(f'f{int(z*100)}.png')

    A=np.concatenate([np.clip(frame(z),0,255)[720:1200,0:1300] for z in(.84,1.)],0);Image.fromarray(np.uint8(np.concatenate([A,I[720:1200,0:1300]],0))).save('cmp.png')
    Image.fromarray(np.uint8(np.clip(frame(.84),0,255)[480:1200,900:2000])).save('cmpr.png')
    Image.fromarray(np.uint8(np.clip(dd.max(2)*4,0,255))).save('dd.png')

    # moving layer, cropped
    x1,y0,y1=1700,470,1190
    R4=np.dstack([F,a*255]);R4[a<.004]=0
    Image.fromarray(np.uint8(np.clip(R4.round(),0,255))[y0:y1,0:x1]).save('layer.png');Image.fromarray(np.uint8(plate.round())).save('plate.png')
    ys,xs=np.nonzero(a>.01);print('layer bbox',xs.min(),xs.max(),ys.min(),ys.max())
    # wheels: discs seen straight on
    from scipy.linalg import sqrtm
    O={}
    for n,(cx,cy,hw,hh,t) in dict(f1=(1131.5,973.5,30,48,5),f0=(1125.7,974.3,22,32.5,3),r1=(705,867,16.5,34,3),r0=(703.2,867,11.5,20,1.5)).items():
        M=np.real(sqrtm(np.array([[hw**2,t*hh],[t*hh,hh**2]])));N=128
        v,u=np.mgrid[0:N,0:N];u=(u+.5)/N*2-1;v=(v+.5)/N*2-1;rr=np.hypot(u,v)
        qx=cx+M[0,0]*u+M[0,1]*v;qy=cy+M[1,0]*u+M[1,1]*v
        T=np.stack([MC(I[...,c],[qy,qx],order=3) for c in range(3)],-1);al=np.clip((1-rr)/.1,0,1)*255
        Image.fromarray(np.uint8(np.clip(np.dstack([T,al]),0,255))).save(f'w-{n}.png');O[n]=dict(c=(cx,cy),M=M.round(3).tolist())
    import json;print(json.dumps(O));json.dump(O,open('wheels.json','w'))
