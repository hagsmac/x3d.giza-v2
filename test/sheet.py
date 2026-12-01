import sys; from PIL import Image
out,*n=sys.argv[1:]; ims=[Image.open(k).convert('RGB') for k in n]; w=960; h=int(ims[0].height*w/ims[0].width)
o=Image.new('RGB',(w*2,h*((len(ims)+1)//2)))
for i,m in enumerate(ims): o.paste(m.resize((w,h)),((i%2)*w,(i//2)*h))
o.save(out,quality=85)
