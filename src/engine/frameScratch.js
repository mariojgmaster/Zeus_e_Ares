// Reusable per-frame structures for the fixed Zeus/Ares roster.
// Methods mutate the same objects and arrays; they never create frame-local collections.
export function createFishFrameScratch(fish){
 if(!Array.isArray(fish)||fish.length===0)throw new TypeError('fish roster must be a non-empty array');
 const pose=fish.map(()=>({x:0,y:0,z:0,vx:0}));
 const bounds=fish.map(()=>({x:0,y:0,z:0,width:0}));
 const drawOrder=fish.slice();
 return {
  pose,bounds,drawOrder,
  updatePose(rect,width,height,depthWidth,depthHeight){
   for(let i=0;i<fish.length;i++){const f=fish[i],p=pose[i];p.x=(f.x*width-rect.x)/rect.dw*depthWidth;p.y=(f.y*height-rect.y)/rect.dh*depthHeight;p.z=f.z;p.vx=f.vx/rect.dw*depthWidth;}
   return pose;
  },
  updateBounds(width,height,widthOf,scale=1.14){
   for(let i=0;i<fish.length;i++){const f=fish[i],b=bounds[i];b.x=f.x*width;b.y=f.y*height;b.z=f.z;b.width=widthOf(f)*scale;}
   return bounds;
  },
  sortByDepth(){
   for(let i=0;i<fish.length;i++)drawOrder[i]=fish[i];
   for(let i=1;i<drawOrder.length;i++){const current=drawOrder[i];let j=i-1;while(j>=0&&drawOrder[j].z>current.z){drawOrder[j+1]=drawOrder[j];j--;}drawOrder[j+1]=current;}
   return drawOrder;
  }
 };
}
