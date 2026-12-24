from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage as nd
S='/tmp/claude-0/-home-user/acf31383-c651-5b87-aaf0-17bc3e9b5fa6/scratchpad/d/'
O='/home/user/plumber-king-agency/clients/metal-kolor-site/src/assets/home/'
# ---- facade mask, same steps as the approved recolour
im=Image.open(S+'gen/fac.png').convert('RGB');W,H=im.size
ox,oy=int(240*W/990),int(120*W/990)
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m)
r=lambda b,f:d.rectangle((b[0]+ox,b[1]+oy,b[2]+ox,b[3]+oy),fill=f)
r((31,46,1366,967),255)
for b in [(256,185,437,387),(803,185,1115,388),(246,633,449,967),(762,628,901,860),(1018,628,1157,860)]: r(b,0)
A=np.asarray(im).astype(float);M=np.array(m).astype(float)/255;Y=np.arange(H)[:,None]-oy
M*=~((Y<72)&(A.mean(2)<112))
M=Image.fromarray((M*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))
X0,Y0,CW,CH=540,261,1080,828
im2=im.resize((2160,1215),Image.LANCZOS);fm=M.resize((2160,1215),Image.LANCZOS).crop((X0,Y0,X0+CW,Y0+CH))
im2.crop((X0,Y0,X0+CW,Y0+CH)).save(O+'colours-white.webp',quality=84,method=6)
# ---- woodwork + plinth masks, supersampled
k=4
def canvas(): 
    a=Image.new('L',(2160*k,1215*k),0);return a,ImageDraw.Draw(a)
def rc(d,x0,y0,x1,y1,f):d.rectangle((x0*k,y0*k,x1*k-1,y1*k-1),fill=f)
w,dw=canvas()
def w1(x):return 710+x/4
def w2(x):return 1140+(x-680)/4
def g(x):return 1115+x*1.04/4
def dr(x):return 710+(x*1.04-1360)/4
def ya(y):return 395+y/4
def yb(y):return 745+y*1.04/4
glass=[]
rc(dw,w1(88),ya(86),w1(626),ya(674),255);rc(dw,w1(62),ya(674),w1(642),ya(692),255)
rc(dw,w2(767),ya(88),w2(1733),ya(680),255);rc(dw,w2(763),ya(680),w2(1757),ya(694),255)
for a,b in((52,472),(833,1247)): rc(dw,g(a),yb(62),g(b),yb(144),255)
for a,b in((53,465),(835,1231)): rc(dw,g(a),yb(144),g(b),yb(737),255)
for a,b in((52,477),(834,1260)): rc(dw,g(a),yb(735),g(b),yb(761),255)
rc(dw,dr(1395),yb(88),dr(1959),yb(1186),255);rc(dw,dr(1395),yb(1186),dr(1420),yb(1202),255)
G=[(w1(142),ya(139),w1(337),ya(638)),(w1(409),ya(139),w1(605),ya(638)),(w2(806),ya(146),w2(1043),ya(641)),(w2(1127),ya(142),w2(1362),ya(642)),(w2(1446),ya(142),w2(1680),ya(642)),
   (g(100),yb(211),g(411),yb(678)),(g(865),yb(243),g(1172),yb(678)),(dr(1424),yb(118),dr(1959),yb(223))]
for b in G: rc(dw,*b,0)
s,ds=canvas()
P=lambda p:ds.polygon([(x*k,y*k) for x,y in p],fill=255)
P([(553.5,1030.5),(719.7,1030.5),(732,1022.5),(732,1057.5),(719.7,1067),(719.7,1082.5),(553.5,1082.5)]);P([(880.6,1030.5),(1605.5,1030.5),(1605.5,1082.5),(880.6,1082.5)])
dn=lambda a:a.resize((2160,1215),Image.BOX).crop((X0,Y0,X0+CW,Y0+CH))
wm,sm=dn(w),dn(s)
Image.merge('RGB',(fm,sm,wm)).save(O+'colours-masks.webp',lossless=True,method=6)
# ---- dusk: multiply picture (light on sky, roofs, walls) and lit windows
B=np.asarray(im2).astype(float);L=B.mean(2)
lab,_=nd.label((L>150)&(np.abs(B[...,0]-B[...,2])<45)&(np.arange(1215)[:,None]<260))
sky=(lab==lab[5,1000]).astype(float);sky=nd.binary_opening(np.pad(sky,20,mode='edge'),structure=np.ones((13,13)))[20:-20,20:-20].astype(float)
sky=nd.gaussian_filter(sky,.8)
n=lambda ox,oy,x0,y0,x1,y1:(ox+x0/3,oy+y0/3,ox+x1/3,oy+y1/3)
N=[n(290,745,132,178,271,529),n(290,745,328,178,467,529),n(1710-200,745,645,174,775,522),n(1710-200,745,829,174,961,522),n(1710-200,745,1028,174,1157,522)]
lit=[G[2],G[3],G[4],G[5],G[7]]+N
gm,dg=canvas()
for b in lit: rc(dg,*b,255)
gm=np.asarray(gm.resize((2160,1215),Image.BOX)).astype(float)/255
out=np.zeros((1215,2160,3))
for i,b in enumerate(lit):
    x0,y0,x1,y1=[int(round(v)) for v in b];t=L[y0:y1,x0:x1]
    t=np.clip((t-np.percentile(t,2))/(np.percentile(t,98)-np.percentile(t,2)+1),0,1)
    if i==4:t=t*0+.45
    yy=np.linspace(0,1,y1-y0)[:,None];v=.38+.55*t+.14*(1-yy)
    c=np.array([255,206,124]);c2=np.array([196,112,44])
    q=np.clip(v,0,1)[...,None];out[y0:y1,x0:x1]=c2*(1-q)+c*q*1.0
gl=nd.gaussian_filter(gm,5);out2=np.where(gm[...,None]>.02,out,np.array([255,190,100]))
al=np.clip(np.maximum(gm*.94,gl*.5),0,1)
rgba=np.dstack([out2,al*255]).clip(0,255).astype('uint8')
Image.fromarray(rgba,'RGBA').crop((0,360,2160,1050)).resize((1440,460),Image.LANCZOS).save(O+'colours-lit.webp',quality=80,method=6)
y=np.arange(1215)/1215
def ramp(ps):
    return np.stack([np.interp(y,[p[0] for p in ps],[p[1][c] for p in ps]) for c in range(3)],1)[:,None,:]
skyf=ramp([(0,(.86,.80,.90)),(.16,(1.0,.83,.74)),(1,(1.0,.83,.74))])
hou=ramp([(0,(.70,.58,.66)),(.22,(.75,.68,.72)),(.5,(.68,.665,.74)),(.85,(.60,.56,.68)),(.99,(1,1,1)),(1,(1,1,1))])
F=skyf*sky[...,None]+hou*(1-sky[...,None])
sp=nd.gaussian_filter(gm,38)[...,None]*np.array([.62,.40,.12])*(1-sky[...,None])
F=np.clip(F+sp,0,1)
Image.fromarray((F*255).round().astype('uint8')).resize((1440,810),Image.LANCZOS).save(O+'colours-dusk.webp',quality=82,method=6)
# ---- roller: blue paint -> neutral, so it takes any shade
R=np.asarray(Image.open(O+'goods-roller.webp').convert('RGBA')).astype(float);h,wd=R.shape[:2]
a=R[...,3]/255;rgb=R[...,:3]
blue=np.clip((rgb[...,2]-rgb[...,0]-18)/30,0,1);xx=np.arange(wd)[None,:]
sl=(xx<175)&(np.arange(h)[:,None]>42);bl=np.where(sl,1,blue)*np.where((xx<175),1,0)
l=rgb.max(2);ref=np.percentile(l[sl&(a>.9)],60);print('ref',ref)
sh=np.clip(.22+.68*l/ref,0,1)
sleeve=np.dstack([sh*255]*3+[a*bl*255]).astype('uint8')
g_=rgb.mean(2);mt=rgb.copy();q=(blue*(xx>=175))[...,None];mt=mt*(1-q)+g_[...,None]*q
metal=np.dstack([mt,a*(1-bl)*255]).astype('uint8')
for nme,x in(('sleeve',sleeve),('handle',metal)): Image.fromarray(x,'RGBA').resize((654,round(724*654/839)),Image.LANCZOS).save(O+f'colours-{nme}.webp',quality=82,method=6)
