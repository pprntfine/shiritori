# 3D とー君のスタンプに動きを付ける: 背景を透明に（透明でなければ rembg u2net）→ ぴょん／ゆらゆら の animated WebP（240px・16コマ）
import sys, math, io
from PIL import Image
def cut(path):
    im=Image.open(path).convert('RGBA')
    if im.getchannel('A').getextrema()[0]<10: return im
    from rembg import remove, new_session
    big=im.convert('RGB').resize((800,800),Image.LANCZOS)
    o=remove(big,session=new_session('u2net')).convert('RGBA')
    a=o.getchannel('A').point(lambda v: 0 if v<70 else min(255,int((v-70)*1.5))); o.putalpha(a)
    return o
def frames(im,kind,N=16,S=240):
    im=im.crop(im.getbbox()); sc=212/max(im.size)
    im=im.resize((max(1,int(im.size[0]*sc)),max(1,int(im.size[1]*sc))),Image.LANCZOS)
    out=[]
    for t in range(N):
        ph=t/N*2*math.pi; f=im
        if kind=='hop':
            up=max(0,math.sin(ph))*10; sq=1-0.05*max(0,-math.sin(ph))
            f=im.resize((int(im.size[0]*(2-sq)),int(im.size[1]*sq)),Image.LANCZOS); ang=0
        else:
            up=abs(math.sin(ph))*2; ang=math.sin(ph)*5
        c=Image.new('RGBA',(S,S),(0,0,0,0))
        c.alpha_composite(f,(int((S-f.size[0])/2),int(S-4-f.size[1]-up)))
        if ang: c=c.rotate(ang,resample=Image.BICUBIC,center=(S/2,S-6))
        out.append(c)
    return out
if __name__=='__main__':
    src,dst,kind=sys.argv[1],sys.argv[2],sys.argv[3]
    fr=frames(cut(src),kind)
    fr[0].save(dst,save_all=True,append_images=fr[1:],duration=80,loop=0,quality=86,method=6)
