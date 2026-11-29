# 3D とー君を「しゃべっているように」動かす: 背景を透明に → 口（黄色い所）を開け閉め＋体を小さく上下・左右に
import sys, math, collections
from PIL import Image, ImageFilter
def transparent(im):
    im=im.convert('RGBA'); W,H=im.size; px=im.load()
    if im.getextrema()[3][0]==0: return im   # すでに透明
    def bg(c): return c[0]>232 and c[1]>232 and c[2]>232 and max(c[:3])-min(c[:3])<16
    seen=bytearray(W*H); q=collections.deque([(x,y) for x in range(W) for y in (0,H-1)]+[(x,y) for y in range(H) for x in (0,W-1)])
    mask=Image.new('L',(W,H),255); mp=mask.load()
    while q:
        x,y=q.popleft(); i=y*W+x
        if seen[i]: continue
        seen[i]=1
        if not bg(px[x,y]): continue
        mp[x,y]=0
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx,ny=x+dx,y+dy
            if 0<=nx<W and 0<=ny<H and not seen[ny*W+nx]: q.append((nx,ny))
    im.putalpha(mask.filter(ImageFilter.GaussianBlur(0.8))); return im
def mouth_box(im):
    # 黄色（口のまわり）の一番大きい塊の枠
    W,H=im.size; px=im.load(); xs=[];ys=[]
    for y in range(H):
        for x in range(W):
            r,g,b,a=px[x,y]
            if a>200 and r>200 and 150<g<235 and b<110: xs.append(x); ys.append(y)
    if len(xs)<30: return None
    xs.sort(); ys.sort(); n=len(xs)
    return (xs[n//20],ys[n//20],xs[-n//20-1],ys[-n//20-1])
def frames(im,N=16,S=240):
    im=transparent(im); bb=im.getbbox(); im=im.crop(bb)
    sc=196/max(im.size); im=im.resize((int(im.size[0]*sc),int(im.size[1]*sc)),Image.LANCZOS)
    mb=mouth_box(im); out=[]
    for t in range(N):
        ph=t/N*2*math.pi
        f=im.copy()
        if mb:
            x0,y0,x1,y1=mb; h=y1-y0
            k=1+0.10*max(0,math.sin(ph*2))   # 口がぱくぱく（1周で2回）
            part=f.crop((x0,y0,x1+1,y1+1)); nh=int((h+1)*k)
            part=part.resize((x1-x0+1,nh),Image.LANCZOS)
            f.alpha_composite(part,(x0,y0))
        c=Image.new('RGBA',(S,S),(0,0,0,0))
        dy=math.sin(ph)*3; ang=math.sin(ph)*2.5
        c.alpha_composite(f,(int((S-f.size[0])/2),int(S-6-f.size[1]-abs(dy))))
        out.append(c.rotate(ang,resample=Image.BICUBIC,center=(S/2,S-8)))
    return out
if __name__=='__main__':
    src,dst=sys.argv[1],sys.argv[2]
    fr=frames(Image.open(src))
    fr[0].save(dst,save_all=True,append_images=fr[1:],duration=70,loop=0,quality=85,method=6)
