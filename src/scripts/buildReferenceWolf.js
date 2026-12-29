// Proportions follow the user's multi-view review sheet: level back, compact head, raised heavy tail.
export function buildReferenceWolf(c,{THREE,wireObject}) {
  const objects=[],silver=0xc9d3df;
  const loft=(sections,sides=6,color=silver) => {
    const positions=[],indices=[];
    for(let i=0;i<sections.length;i++) {
      const p=new THREE.Vector3(...sections[i].slice(0,3));
      const tangent=new THREE.Vector3(...sections[Math.min(i+1,sections.length-1)].slice(0,3)).sub(new THREE.Vector3(...sections[Math.max(0,i-1)].slice(0,3))).normalize();
      const up=new THREE.Vector3().crossVectors(new THREE.Vector3(0,0,1),tangent).normalize();
      for(let j=0;j<sides;j++){const a=j*Math.PI*2/sides;positions.push(...p.clone().addScaledVector(up,Math.cos(a)*sections[i][3]).addScaledVector(new THREE.Vector3(0,0,1),Math.sin(a)*sections[i][4]).toArray());}
    }
    for(let i=0;i<sections.length-1;i++)for(let j=0;j<sides;j++){const a=i*sides+j,b=i*sides+(j+1)%sides,d=(i+1)*sides+j,e=(i+1)*sides+(j+1)%sides;indices.push(a,b,d,b,e,d);}
    for(let j=1;j<sides-1;j++){indices.push(0,j+1,j);const k=(sections.length-1)*sides;indices.push(k,k+j,k+j+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);
    objects.push(wireObject(g,0,0,0,color,c.topology!=='outline'));
  };
  const sideCount=c.topology==='dense'?8:6;
  loft([[-1.14,.06,0,.19,.19],[-.91,.08,0,.33,.31],[-.36,.07,0,.29,.28],[.28,.08,0,.35,.31],[.63,.1,0,.39,.3],[.84,.3,0,.3,.25]],sideCount);
  // Chest rises into a short sloping neck instead of the previous high guardian mane.
  loft([[.57,-.02,0,.29,.27],[.73,.26,0,.32,.27],[.91,.52,0,.26,.24],[1.05,.66,0,.22,.23]],sideCount);
  loft([[.92,.64,0,.2,.23],[1.13,.72,0,.26,.25],[1.34,.66,0,.19,.22],[1.65,.59,0,.105,.13],[1.77,.58,0,.085,.12]],sideCount);
  for(const side of [-1,1]) {
    const z=side*.18;
    loft([[1.07,.86,z,.12,.11],[1.02,1.12,z*1.15,.045,.04],[1.03,1.21,z*1.15,.008,.008]],4);
    const fx=.65+(side<0?-.16:.1),fy=-1.06;
    loft([[fx,.04,side*.23,.16,.15],[fx-.02,-.4,side*.23,.1,.09],[fx+.04,-.91,side*.23,.055,.065],[fx+.04,fy,side*.23,.065,.075]],sideCount);
    loft([[fx-.06,fy,side*.23,.075,.1],[fx+.15,fy-.025,side*.23,.085,.12],[fx+.25,fy-.01,side*.23,.05,.08]],6);
    const rx=-.92+(side<0?.12:0);
    loft([[rx,.04,side*.23,.22,.2],[rx+.17,-.37,side*.23,.16,.13],[rx-.08,-.73,side*.23,.07,.07],[rx-.01,fy,side*.23,.055,.07]],sideCount);
    loft([[rx-.1,fy,side*.23,.075,.1],[rx+.11,fy-.025,side*.23,.08,.12],[rx+.2,fy-.01,side*.23,.045,.075]],6);
    loft([[1.24,.75,side*.23,.012,.012],[1.36,.72,side*.19,.009,.009]],4,0x91b5ff);
  }
  loft([[-1.08,.12,0,.17,.18],[-1.43,.09,0,.22,.23],[-1.78,.17,0,.24,.24],[-2.08,.34,0,.19,.18],[-2.27,.52,0,.055,.065]],sideCount);
  if(c.topology==='dense') {
    // A few small cheek tufts retain the reference's faceted face without adding a long mane.
    for(const side of [-1,1])loft([[.97,.48,side*.17,.12,.12],[.78,.36,side*.27,.012,.012]],4);
  }
  const box=new THREE.Box3();objects.forEach(o=>box.expandByObject(o));
  const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),scale=Math.min(3.8/size.x,2.65/size.y);
  for(const o of objects){o.geometry.translate(-center.x,-center.y,-center.z);o.geometry.scale(scale,scale,scale);}
  return true;
}
