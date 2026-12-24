import cv2,glob,sys,numpy as np
f=sorted(glob.glob('st/*.jpg'));c=int(sys.argv[1]);w=int(sys.argv[2]);r=[]
for x in f:
    i=cv2.resize(cv2.imread(x),(w,w*9//16),interpolation=cv2.INTER_AREA);cv2.putText(i,x[3:-4],(8,24),0,.7,(0,0,255),2);r.append(i)
while len(r)%c:r.append(np.zeros_like(r[0]))
cv2.imwrite('sheet.jpg',np.vstack([np.hstack(r[k:k+c]) for k in range(0,len(r),c)]))
