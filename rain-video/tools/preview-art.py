import cv2,numpy as np
o=[];cm=lambda n:(cv2.imread(f'baked/{n}_col.png')[:,:,:3].astype(float),cv2.imread(f'baked/{n}_ink.png',-1)[:,:,3:]/255*.8)
c,i=cm('room_bg');c,i=c.copy(),i.copy()
for n in 'room_arm5','room_body0':
    a,b=cm(n);m=cv2.imread(f'baked/{n}_msk.png',-1)[:,:,3:]/255.;y,x=990,1260;q=np.s_[y:y+a.shape[0],x:x+a.shape[1]];m=m[:c[q].shape[0]];a=a[:len(m)];b=b[:len(m)];c[q]=c[q]*(1-m)+a*m;i[q]=np.maximum(i[q]*(1-m),b)
P=np.array([.87,.93,.96]);o=[cv2.resize(c*(1-i)*P+30*i,(1100,619),interpolation=cv2.INTER_AREA)]
for k in range(1,7):
    c,i=cm(f'people_p{k}');o.append(cv2.resize(c*(1-i)*P+30*i,(1100,619),interpolation=cv2.INTER_AREA))
o.append(o[0]*0);cv2.imwrite('sheet.jpg',np.vstack([np.hstack(o[j:j+2]) for j in(0,2,4,6)]).astype(np.uint8))
