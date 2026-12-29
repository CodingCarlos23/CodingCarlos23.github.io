import { buildWolfMoon } from './buildWolfMoon.js';
import { buildMoon } from './buildMoon.js';
import { buildFavorites } from './buildFavorites.js';
import { buildStandingWolf } from './buildStandingWolf.js';
import { buildAngularAnimal } from './buildAngularAnimal.js';
// Small decorative gallery studies; all geometry and materials use the host's disposal registry.
export function buildPreviewModel(shape, { THREE, wireObject, outlineBlock, mesh, material }) {
  if (buildWolfMoon(shape, { THREE, wireObject, mesh, material })) return true;
  if (buildMoon(shape, { THREE, mesh, material, wireObject })) return true;
  if (buildFavorites(shape, { THREE, wireObject, outlineBlock, mesh, material })) return true;
  if (buildStandingWolf(shape, { THREE, wireObject })) return true;
  if (buildAngularAnimal(shape, { THREE, wireObject })) return true;
  const ice = 0xb8ceff, silver = 0xc8d1df, gold = 0xf2d38c, red = 0xe95767;
  const ball = (r,x,y,z,color=ice,detail=1) => wireObject(new THREE.IcosahedronGeometry(r,detail),x,y,z,color,true);
  const oval = (x,y,z,sx,sy,sz,color=silver) => { const o=ball(1,x,y,z,color); o.scale.set(sx,sy,sz); return o; };
  const polygon = (points,depth,x=0,y=0,z=0,color=ice) => {
    const path=new THREE.Shape();
    points.forEach(([px,py],i)=>i?path.lineTo(px,py):path.moveTo(px,py)); path.closePath();
    return wireObject(new THREE.ExtrudeGeometry(path,{depth,bevelEnabled:false}),x,y,z-depth/2,color);
  };
  const line = (points,color=ice) => {
    // Thin polygonal links remain visible in both Three.js renderers.
    for(let i=1;i<points.length;i++) {
      const a=new THREE.Vector3(...points[i-1]),b=new THREE.Vector3(...points[i]);
      const delta=b.clone().sub(a), center=a.clone().add(b).multiplyScalar(.5);
      const o=wireObject(new THREE.CylinderGeometry(.013,.013,delta.length(),4),...center.toArray(),color);
      o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    }
  };
  const star = (r,x=0,y=0,z=0,color=gold) => {
    const pts=Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5;return [Math.cos(a)*r*(i%2?.42:1),Math.sin(a)*r*(i%2?.42:1)];});
    return polygon(pts,.12,x,y,z,color);
  };
  const orbit = (r,color=ice,tilt=1.15) => { const o=wireObject(new THREE.TorusGeometry(r,.012,3,48),0,0,0,color);o.rotation.x=tilt;return o; };
  if(shape==='sword') {
    polygon([[-.17,-.55],[.17,-.55],[.17,.85],[0,1.22],[-.17,.85]],.13,0,.1,0,silver);
    outlineBlock(1,.14,.25,0,-.5,0,gold);outlineBlock(.18,.65,.2,0,-.9,0,ice);ball(.17,0,-1.28,0,gold,0);
    line([[0,-.4,.08],[0,.95,.08]],silver);star(.18,.75,.7,-.1);
  } else if(shape==='shield') {
    polygon([[-.9,1],[.9,1],[.8,-.25],[0,-1.2],[-.8,-.25]],.22,0,0,0,ice);
    polygon([[-.68,.8],[.68,.8],[.59,-.15],[0,-.92],[-.59,-.15]],.03,0,0,.14,gold);
    star(.42,0,.15,.2,gold);
  } else if(shape==='potion') {
    oval(0,-.25,0,.8,.85,.7,0xc5a9f5);outlineBlock(.48,.6,.48,0,.65,0,0xc5a9f5);
    outlineBlock(.6,.18,.6,0,1.02,0,gold);orbit(.65,0x95d9c9,Math.PI/2).position.y=-.35;
    for(const [x,y,r] of [[.15,-.25,.13],[-.2,.1,.08],[.8,.8,.12]])ball(r,x,y,0,0x95d9c9,0);
  } else if(shape==='arcade') {
    polygon([[-.75,-1.2],[.75,-1.2],[.75,-.3],[.45,0],[.65,1.15],[-.65,1.15],[-.7,.1],[-.9,-.2]],.9,0,0,0,ice);
    outlineBlock(1,.7,.03,0,.53,.48,0xb3e9db);outlineBlock(1.2,.26,.04,0,1,.48,red);
    outlineBlock(1.25,.08,.5,0,-.22,.6,red);outlineBlock(.035,.25,.035,-.35,-.05,.64,gold);ball(.09,-.35,.1,.64,gold,0);
    for(const x of [.14,.4])wireObject(new THREE.CylinderGeometry(.09,.09,.05,8),x,-.13,.65,gold);
  } else if(shape==='retro-console') {
    outlineBlock(2.1,.45,1.4,0,-.1,0,ice);outlineBlock(.85,.05,.65,-.3,.15,-.1,silver);
    outlineBlock(.35,.08,.15,.7,.15,.3,red);outlineBlock(.5,.08,.15,.25,.15,.3,gold);
    outlineBlock(1.25,.18,.55,0,-.7,1,ice);outlineBlock(.3,.035,.08,-.36,-.58,1,silver);outlineBlock(.08,.035,.3,-.36,-.58,1,silver);
    for(const x of [.25,.45])ball(.065,x,-.57,1,red,0);
    line([[-.5,-.25,.7],[-.9,-.4,1.3],[-.5,-.7,1.25]],ice);
  } else if(shape==='moon-study') {
    ball(.95,0,0,0,silver,2);
    for(const [x,y,r] of [[-.4,.4,.2],[.35,.1,.26],[-.1,-.5,.15]]) {const ring=wireObject(new THREE.TorusGeometry(r,.018,3,10),x,y,Math.sqrt(.95**2-x*x-y*y),silver);ring.rotation.y=x*.5;}
    star(.18,1.2,.8,0);star(.1,-1.2,-.6,0);
  } else if(shape==='ringed-world') {
    ball(.7,0,0,0,0x9abcf7,2);orbit(1.12,gold,.95);orbit(1.35,gold,.95);ball(.16,1.4,.9,-.2,silver,0);
  } else if(shape==='solar-system') {
    ball(.32,0,0,0,gold);
    for(const [i,r] of [.6,1,1.5].entries()) {orbit(r,0x6e88b6);const a=.5+i*2.2;ball(.09+i*.045,Math.cos(a)*r,Math.sin(a)*r*Math.cos(1.15),Math.sin(a)*r*Math.sin(1.15),[silver,0x7daafa,0xe6a089][i]);}
  } else if(shape==='binary-stars') {
    ball(.5,-.7,.1,0,gold);ball(.35,.8,-.15,0,0xa9c9ff);orbit(1.35,0x6e88b6);
    for(const [x,y] of [[-1.25,.9],[.6,.9],[1,-.95]])star(.12,x,y,0);
  } else if(shape==='constellation') {
    const pts=[[-1.3,.9,0],[-.5,.65,.15],[.15,.85,0],[.4,.1,-.1],[1.15,-.4,0],[.35,-.6,.1],[-.1,-1,0]];
    line(pts,0x809bcc);for(const [i,p] of pts.entries())star(i===3?.19:.12,...p,i%2?silver:gold);
    line([pts[1],[-1,-.15,0],pts[5]],0x809bcc);star(.1,-1,-.15,0,silver);
  } else if(shape==='comet') {
    ball(.32,.65,-.45,0,silver);
    for(let i=0;i<5;i++)line([[.5,-.3,(i-2)*.09],[-.5-i*.15,.2+i*.18,(i-2)*.14],[-1.3-i*.09,.5+i*.18,(i-2)*.16]],i%2?ice:gold);
    star(.14,1.1,.8,0);star(.1,-.5,-.9,0);
  } else if(shape==='school-shield') {
    polygon([[-.95,1.1],[0,1.28],[.95,1.1],[.9,-.2],[.55,-.8],[0,-1.25],[-.55,-.8],[-.9,-.2]],.22,0,0,0,red);
    star(.29,-.42,.45,.15,silver);
    for(let i=0;i<5;i++)line([[-.1+i*.19,1.15,.14],[.05+i*.19,-.95+i*.24,.14]],silver);
    line([[-.15,1.18,.14],[-.12,-1.1,.14]],red);
  } else return false;
  return true;
}
