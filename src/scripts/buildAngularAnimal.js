// Hand-shaped, triangulated volumes keep the animal silhouettes crisp rather than rounded.
export function buildAngularAnimal(shape, { THREE, wireObject }) {
  if (shape !== 'school-shark' && shape !== 'wolf' && !shape.startsWith('wolf-')) return false;
  const silver=0xc8d1df, ice=0xa8c0ff;
  const volume=(sections,color=silver) => {
    const vertices=[], indices=[];
    // Each x section is a pointed six-sided cross section: top, cheeks, belly.
    for(const [x,y,h,w] of sections) vertices.push(x,y+h,0, x,y+h*.4,w, x,y-h*.55,w*.8, x,y-h,0, x,y-h*.55,-w*.8, x,y+h*.4,-w);
    for(let r=0;r<sections.length-1;r++)for(let j=0;j<6;j++) {
      const a=r*6+j,b=r*6+(j+1)%6,c=(r+1)*6+j,d=(r+1)*6+(j+1)%6;
      indices.push(a,b,c,b,d,c);
    }
    for(let j=1;j<5;j++) { indices.push(0,j+1,j);const k=(sections.length-1)*6;indices.push(k,k+j,k+j+1); }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals();
    return wireObject(geometry,0,0,0,color,true);
  };
  const prism=(points,depth,z=0,color=silver) => {
    const path=new THREE.Shape();points.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();
    return wireObject(new THREE.ExtrudeGeometry(path,{depth,bevelEnabled:false}),0,0,z-depth/2,color,true);
  };
  const detail=(points,color=ice) => {
    const pieces=[];
    // The helper expects a source geometry and supplies edge extraction and disposal.
    // A narrow strip gives each detail two clean edges without disconnected tube pieces.
    for(let i=1;i<points.length;i++) {
      const a=new THREE.Vector3(...points[i-1]),b=new THREE.Vector3(...points[i]),v=b.clone().sub(a);
      const o=wireObject(new THREE.CylinderGeometry(.009,.009,v.length(),3),...a.add(b).multiplyScalar(.5).toArray(),color);
      o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
      pieces.push(o);
    }
    return pieces;
  };
  if(shape==='school-shark') {
    // Shallow extruded emblem traced in proportions from the supplied pub-shark1.png.
    // Its long left fin, swept dorsal fin, heavy brow and crescent grin define the mark.
    const point=([x,y],z=.19)=>[(x-120)/58,(85-y)/58,z];
    const contour=[[28,124],[47,118],[69,108],[73,104],[66,98],[63,88],[64,77],[70,67],[79,59],[90,53],[91,44],[89,33],[87,25],[94,29],[100,38],[105,49],[112,57],[130,57],[145,60],[160,66],[172,74],[178,82],[178,91],[175,104],[167,115],[155,121],[163,133],[147,130],[129,123],[117,118],[101,117],[84,122],[62,124],[43,125]];
    const path=new THREE.Shape();contour.forEach((p,i)=>{const [x,y]=point(p);i?path.lineTo(x,y):path.moveTo(x,y);});path.closePath();
    wireObject(new THREE.ExtrudeGeometry(path,{depth:.3,bevelEnabled:false}),0,0,-.15,silver);
    const trace=(pixels,color=silver,z=.17)=>detail(pixels.map(p=>point(p,z)),color);
    trace([[67,74],[84,68],[103,65],[122,66],[139,73],[153,80],[166,81],[177,79]]);
    trace([[66,89],[85,90],[99,88],[110,82]]);
    trace([[92,52],[98,55],[106,57]]);
    trace([[89,29],[94,43],[96,53]]);
    trace([[30,123],[75,113],[101,108],[111,111],[102,115],[79,120]]);
    trace([[101,97],[100,104],[107,110],[122,114],[137,119],[153,122]]);
    trace([[113,91],[120,94],[133,95],[149,94],[165,91],[176,87]],0xf2eee5);
    trace([[114,92],[121,103],[133,111],[145,114],[157,111],[169,102],[176,89]],0xf2eee5);
    trace([[126,81],[131,76],[137,76],[143,81],[135,80],[130,83],[126,81]],0xf2eee5);
    trace([[121,74],[128,71],[137,72],[145,76]],ice);
    for(let i=0;i<8;i++) {
      const x=119+i*6.8, y=94-(i>3?(i-3)*1.3:0);
      trace([[x,y],[x+3,y+6],[x+6,y-.2]],0xf2eee5,.2);
    }
    for(let i=0;i<6;i++) {
      const x=128+i*6.2,y=107+(i<3?i*1.5:(5-i)*1.4);
      trace([[x,y],[x+3,y-5],[x+6,y]],0xf2eee5,.2);
    }
    for(let i=0;i<4;i++)trace([[114-i*3,87],[110-i*3,92],[109-i*3,98]],ice);
    for(const [r,color] of [[1.35,0xf2d38c],[1.26,0xf2eee5],[1.17,0x5d9fdf]]) {
      const ring=wireObject(new THREE.TorusGeometry(r,.012,3,64),.2,-.03,-.3,color);ring.scale.y=.65;
    }
    return true;
  }
  const head=(x,y,howling=false,front=false) => {
    if(front) {
      // A broad forehead narrows into a long pointed muzzle; ears are tall triangular wedges.
      volume([[-.52,.25,.28,.23],[-.1,.35,.56,.53],[.35,.24,.43,.42],[.95,-.02,.19,.19],[1.16,-.02,.09,.13]]);
      for(const z of [-.34,.34])prism([[-.36,.61],[-.44,1.35],[.1,.75]],.22,z);
      for(const side of [-1,1])detail([[.04,.47,side*.5],[.33,.35,side*.42],[.43,.31,side*.34]],ice);
      prism([[-.28,.02],[-.58,-.6],[.08,-.3],[.4,-.55],[.25,.05]],.55);
      return;
    }
    const parts=[];
    parts.push(volume([[x-.27,y,.23,.2],[x,y+.06,.31,.29],[x+.25,y-.05,.2,.2],[x+.64,y-.14,.09,.1]]));
    for(const z of [-.19,.19])parts.push(prism([[x-.24,y+.17],[x-.27,y+.73],[x+.09,y+.32]],.13,z));
    parts.push(prism([[x-.24,y+.05],[x-.48,y-.42],[x-.12,y-.24],[x+.08,y-.38],[x+.17,y-.03]],.35));
    for(const side of [-1,1])parts.push(...detail([[x+.08,y+.12,side*.27],[x+.25,y+.08,side*.21]],ice));
    if(howling)for(const part of parts) {
      const offset=part.position.clone();
      part.geometry.translate(-x+offset.x,-y+offset.y,offset.z);
      part.position.set(x,y,0); // Geometry was built in model coordinates: rotate around the neck.
      part.rotateZ(.85);
    }
  };
  if(shape==='wolf-sitting') {
    head(0,0,false,true);
    return true;
  }
  const leap=shape==='wolf-leaping';
  const howl=shape==='wolf-howling';
  volume(howl ? [[-.7,-.6,.35,.32],[-.35,-.15,.52,.35],[.05,.12,.55,.33],[.36,.35,.36,.24]] : [[-1,0,.23,.22],[-.65,.06,.38,.32],[.05,.06,.33,.3],[.48,.18,.46,.34],[.66,.3,.3,.22]]);
  head(howl?.4:.7,howl?.78:.62,howl);
  for(const z of [-.23,.23]) {
    if(howl) {
      prism([[.1,-.15],[.36,-.2],[.32,-.95],[.57,-1.07],[.08,-1.07]],.13,z);
      prism([[-.65,-.35],[-.32,-.53],[-.65,-.9],[-.21,-1.05],[-.8,-1.05],[-.96,-.77]],.2,z);
    } else if(leap) {
      prism([[.36,-.06],[.6,-.1],[.96,-.5],[1.37,-.55],[1.4,-.69],[.78,-.67]],.14,z);
      prism([[-.88,-.03],[-.57,-.12],[-.9,-.47],[-1.4,-.61],[-1.53,-.76],[-1.13,-.76],[-.6,-.5]],.17,z);
    } else {
      prism([[.37,-.05],[.59,-.12],[.45,-.65],[.48,-1.04],[.72,-1.11],[.24,-1.11],[.24,-.65]],.13,z);
      prism([[-.91,-.03],[-.65,-.15],[-.5,-.58],[-.78,-.9],[-.66,-1.08],[-1.05,-1.08],[-.97,-.78],[-.78,-.53]],.17,z);
    }
  }
  prism(howl ? [[-.75,-.35],[-1.18,-.58],[-1.35,-1],[-.8,-.83],[-.48,-.7]] : [[-.95,.12],[-1.4,-.14],[-1.65,-.58],[-1.17,-.42],[-.88,-.17]],.24);
  return true;
}
