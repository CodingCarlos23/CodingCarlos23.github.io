import { buildMoon } from './buildMoon.js';
import { buildStandingWolf } from './buildStandingWolf.js';
export function buildWolfMoon(shape, {THREE, wireObject, mesh, material}) {
  if(!['wolf-moon-sitting','wolf-moon-pack','wolf-moon-trio'].includes(shape)) return false;
  const trio=shape==='wolf-moon-trio';
  const pack=shape==='wolf-moon-pack'||trio;
  const sceneObjects=[];
  const register=wireObject;
  wireObject=(...args)=>{const object=register(...args);sceneObjects.push(object);return object;};
  const poses=pack?[[.5,-.42,0,.65],[-1.05,-.6,-.3,.56],[1.6,-.7,.2,.53]]:[[-.35,-.4,0,.85]];
  for(const [index,[x,y,z,scale]] of poses.entries()) {
    const objects=[];
    buildStandingWolf(trio?['wolf-option-g-howl','wolf-option-g-edges','wolf-option-g-seated'][index]:pack?'wolf-option-g-howl':'wolf-option-g-seated',{THREE,wireObject(...args){const object=wireObject(...args);objects.push(object);return object;}});
    for(const [part,object] of objects.entries()) {object.userData.wolfBreath=part<2;object.userData.breathPhase=index*1.4;const size=scale*(trio&&index===1?1.12:1);object.geometry.scale(size,size,size).translate(x-(trio?.6:0)+(trio&&index===1?.3:0),y,z);}
  }
  if(trio) {
    const moonObjects=[];
    buildMoon('faceted-moon',{THREE,material,mesh(...args){const object=mesh(...args);moonObjects.push(object);return object;},wireObject(...args){const object=wireObject(...args);moonObjects.push(object);return object;}});
    for(const object of moonObjects) {object.geometry.scale(.53,.53,.53);object.position.set(1.45,1.2,-.6);object.userData.moonTurn=true;if(!sceneObjects.includes(object))sceneObjects.push(object);}
  } else wireObject(new THREE.IcosahedronGeometry(.45,1),1.15,1.2,-.6,0xf2e9cf,false);
  if(pack) for(const object of sceneObjects) {object.geometry.scale(.82,.82,.82);object.position.multiplyScalar(.82);object.position.x-=.2;}
  for(const object of sceneObjects) if(object.userData.wolfBreath) {
    const position=object.geometry.attributes.position;
    object.userData.breathRest=new Float32Array(position.array);
    object.geometry.computeBoundingBox();
    object.userData.breathBase=object.geometry.boundingBox.min.y;
  }
  return true;
}
