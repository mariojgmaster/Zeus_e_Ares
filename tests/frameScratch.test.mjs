import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createFishFrameScratch} from '../src/engine/frameScratch.js';

test('pose and mask records are reused and updated in place',()=>{
 const fish=[{x:.25,y:.4,z:.9,vx:.02},{x:.75,y:.6,z:1.02,vx:-.01}],scratch=createFishFrameScratch(fish);
 const poseRecords=scratch.pose.slice(),maskRecords=scratch.bounds.slice(),poseArray=scratch.pose,maskArray=scratch.bounds;
 const rect={x:10,y:20,dw:200,dh:100};
 assert.equal(scratch.updatePose(rect,220,120,1000,500),poseArray);
 assert.equal(poseArray[0].x,225);assert.equal(poseArray[0].y,140);assert.equal(poseArray[0].z,.9);assert.ok(Math.abs(poseArray[0].vx-.1)<1e-9);
 assert.equal(poseArray[1].x,775);assert.equal(poseArray[1].y,260);assert.equal(poseArray[1].z,1.02);assert.ok(Math.abs(poseArray[1].vx+.05)<1e-9);
 assert.equal(scratch.updateBounds(220,120,f=>100*f.z),maskArray);
 assert.deepEqual(maskArray.map(({x,y,z})=>({x,y,z})),[{x:55,y:48,z:.9},{x:165,y:72,z:1.02}]);
 assert.ok(Math.abs(maskArray[0].width-102.6)<1e-9);assert.ok(Math.abs(maskArray[1].width-116.28)<1e-9);
 fish[0].x=.3;fish[0].z=1.1;
 scratch.updatePose(rect,220,120,1000,500);scratch.updateBounds(220,120,f=>100*f.z);
 assert.equal(scratch.pose,poseArray);assert.equal(scratch.bounds,maskArray);
 assert.equal(scratch.pose[0],poseRecords[0]);assert.equal(scratch.bounds[0],maskRecords[0]);
 assert.equal(scratch.pose[0].x,280);assert.ok(Math.abs(scratch.bounds[0].width-125.4)<1e-9);
});

test('depth sorting reuses its array and preserves stable order for equal depths',()=>{
 const a={id:'a',z:.9},b={id:'b',z:.8},c={id:'c',z:.8},fish=[a,b,c],scratch=createFishFrameScratch(fish),order=scratch.drawOrder;
 assert.equal(scratch.sortByDepth(),order);assert.deepEqual(order.map(f=>f.id),['b','c','a']);
 a.z=.7;assert.equal(scratch.sortByDepth(),order);assert.deepEqual(order.map(f=>f.id),['a','b','c']);
});

test('scratch rejects an empty or invalid roster',()=>{
 assert.throws(()=>createFishFrameScratch([]),TypeError);
 assert.throws(()=>createFishFrameScratch(null),TypeError);
});
