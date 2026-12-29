export function buildMoon(shape,{THREE,mesh,material,wireObject}) {
  if(shape!=='faceted-moon')return false;
  const craters=[{n:new THREE.Vector3(.34,.24,1).normalize(),r:.25,d:.13},{n:new THREE.Vector3(-.48,-.23,.95).normalize(),r:.21,d:.11},{n:new THREE.Vector3(-.22,.64,.9).normalize(),r:.15,d:.08},{n:new THREE.Vector3(.63,-.5,.8).normalize(),r:.13,d:.065}];
  // Deterministic, spaced craters over the whole sphere, revealed during rotation.
  const goldenAngle=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<42;i++) {
    const y=1-2*(i+.5)/42,r=Math.sqrt(1-y*y),angle=i*goldenAngle;
    const n=new THREE.Vector3(Math.cos(angle)*r,y,Math.sin(angle)*r);
    const radius=.065+((i*17)%11)/110;
    if(craters.every(c=>Math.acos(THREE.MathUtils.clamp(n.dot(c.n),-1,1))>c.r+radius+.045)) {
      craters.push({n,r:radius,d:radius*.42});
    }
  }
  const geometry=new THREE.IcosahedronGeometry(1.05,4),position=geometry.getAttribute('position');
  for(let i=0;i<position.count;i++) {
    const n=new THREE.Vector3().fromBufferAttribute(position,i).normalize();let radius=1.05;
    for(const c of craters){const a=Math.acos(THREE.MathUtils.clamp(n.dot(c.n),-1,1));radius-=c.d*Math.exp(-Math.pow(a/(c.r*.68),4));radius+=.028*Math.exp(-Math.pow((a-c.r)/(c.r*.18),2));}
    position.setXYZ(i,n.x*radius,n.y*radius,n.z*radius);
  }
  geometry.computeVertexNormals();
  const colors=[],light=new THREE.Vector3(-.4,.7,1).normalize();
  for(let i=0;i<position.count;i+=3){const a=new THREE.Vector3().fromBufferAttribute(position,i),b=new THREE.Vector3().fromBufferAttribute(position,i+1),c=new THREE.Vector3().fromBufferAttribute(position,i+2);const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();const center=a.clone().add(b).add(c).multiplyScalar(1/3).normalize();let shade=.67+.28*Math.max(0,n.dot(light));for(const crater of craters){const angle=Math.acos(THREE.MathUtils.clamp(center.dot(crater.n),-1,1));shade-=.18*Math.exp(-Math.pow(angle/(crater.r*.7),4));}const color=new THREE.Color(0xc6c3b7).multiplyScalar(shade);for(let j=0;j<3;j++)colors.push(color.r,color.g,color.b);}
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const finish=material(0xffffff);finish.vertexColors=true;if('flatShading' in finish)finish.flatShading=true;
  mesh(geometry,finish);
  // Polygonal rims sit on the spherical surface rather than floating as flat disks.
  for(const c of craters){const tangent=new THREE.Vector3().crossVectors(c.n,new THREE.Vector3(0,1,0)).normalize(),bitangent=new THREE.Vector3().crossVectors(c.n,tangent),vertices=[],indices=[];for(let j=0;j<10;j++){const a=j*Math.PI*2/10;for(const radius of [c.r*.87,c.r*1.07]){const n=c.n.clone().multiplyScalar(Math.cos(radius)).addScaledVector(tangent,Math.sin(radius)*Math.cos(a)).addScaledVector(bitangent,Math.sin(radius)*Math.sin(a));vertices.push(...n.multiplyScalar(1.073).toArray());}}for(let j=0;j<10;j++){const k=j*2,next=((j+1)%10)*2;indices.push(k,k+1,next,next,k+1,next+1);}const rim=new THREE.BufferGeometry();rim.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));rim.setIndex(indices);rim.computeVertexNormals();mesh(rim,material(0xd0ccbf));wireObject(rim.clone(),0,0,0,0x858a81);}
  return true;
}
