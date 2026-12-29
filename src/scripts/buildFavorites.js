export function buildFavorites(shape, {THREE,wireObject,outlineBlock,mesh,material}) {
  if(!['minecraft','minecraft-classic','handheld','handheld-v2','samus','bonfire'].includes(shape))return false;
  const ivory=0xd3dfef,blue=0x91b5ff;
  const rounded=(w,h,r=.12,depth=.12) => {
    const s=new THREE.Shape(),x=-w/2,y=-h/2;
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    return new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:3}).translate(0,0,-depth/2);
  };
  const face=(points,depth=.06,color=ivory,z=0) => {
    const s=new THREE.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
    return wireObject(new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false}),0,0,z-depth/2,color);
  };
  if(shape==='minecraft'||shape==='minecraft-classic') {
    const grid=shape==='minecraft-classic'?16:8;
    const size=1.8,cell=size/grid;
    // Tile the visible surfaces directly: overlapping large faces can cover pixels in SVG's painter ordering.
    const dirt=[0x725038,0x866044,0x976c49,0x5f4431,0xa47b55],grass=[0x609b3e,0x77ad4c,0x4e8831,0x87b951];
    for(let i=0;i<grid;i++)for(let j=0;j<grid;j++) {
      const x=-.9+cell*(i+.5),y=-.9+cell*(j+.5),hash=(i*37+j*19+i*j*7)% (grid===16?97:23);
      const top=mesh(new THREE.PlaneGeometry(cell,cell),material(grass[hash%4]),x,.9,y);top.rotation.x=-Math.PI/2;
      // Grass spills over the upper edge in a jagged pixel fringe.
      const green=j===grid-1||(j===grid-2&&hash%3!==0)||(j===grid-3&&hash%5===0);
      const finish=material(green?grass[hash%4]:dirt[hash%5]);
      for(const side of [-1,1]) {
        const front=mesh(new THREE.PlaneGeometry(cell,cell),finish,x,y,side*.9);if(side<0)front.rotation.y=Math.PI;
        const edge=mesh(new THREE.PlaneGeometry(cell,cell),finish,side*.9,y,x);edge.rotation.y=side*Math.PI/2;
      }
    }
    for(let i=1;i<grid;i++) {
      const v=-.9+i*cell;
      outlineBlock(.004,.004,1.8,v,.91,0,0x446d31);outlineBlock(1.8,.004,.004,0,.91,v,0x446d31);
    }
  } else if(shape==='handheld'||shape==='handheld-v2') {
    const second=shape==='handheld-v2';
    const lidParts=[];
    wireObject(rounded(2.7,1.6,.2,.18).rotateX(-Math.PI/2),0,-.57,.28,ivory);
    lidParts.push(wireObject(rounded(2.65,1.6,.2,.14).rotateX(-.12),0,.3,-.59,ivory));
    lidParts.push(wireObject(rounded(1.98,1.1,.035,.025).rotateX(-.12),0,.28,-.49,blue));
    wireObject(rounded(1.47,1.04,.035,.025).rotateX(-Math.PI/2),0,-.465,.25,blue);
    wireObject(new THREE.CylinderGeometry(.1,.1,2.5,10).rotateZ(Math.PI/2),0,-.48,-.5,ivory);
    const disk=(r,x,y,z,color=ivory)=>wireObject(new THREE.CylinderGeometry(r,r,.025,12),x,y,z,color);
    disk(.17,-1.02,-.455,.05);disk(.06,.99,-.455,-.16);
    const pad=[[-.055,-.2],[.055,-.2],[.055,-.055],[.2,-.055],[.2,.055],[.055,.055],[.055,.2],[-.055,.2],[-.055,.055],[-.2,.055],[-.2,-.055],[-.055,-.055]];
    const dpad=face(pad,.025,ivory);dpad.rotation.x=-Math.PI/2;dpad.position.set(-1.02,-.45,.59);
    for(const [dx,dz,col] of [[0,-.17,0x83b1f2],[.17,0,0xef9d9e],[0,.17,0xe7cd70],[-.17,0,0x87c4a2]])disk(.075,1+dx,-.45,.25+dz,col);
    for(const z of [.68,.88])disk(.047,.98,-.45,z);
    disk(.06,0,-.455,.96);outlineBlock(.19,.02,.05,.7,-.46,.97,blue);
    // Camera and speaker holes are on the lid's front-facing surface.
    for(const [x,y,r] of [[0,.96,.05],[-.66,.96,.025],[.66,.96,.025]])lidParts.push(wireObject(new THREE.TorusGeometry(r,.007,3,10),x,y,-.43,ivory));
    for(const side of [-1,1])for(let i=0;i<3;i++)lidParts.push(wireObject(new THREE.TorusGeometry(.012,.004,3,6),side*1.16,.16+i*.09,-.43,ivory));
    if(second) {
      // Fill the side walls only; large coplanar caps can obscure controls in the SVG renderer.
      const caps=material(0x172030);caps.transparent=true;caps.opacity=0;
      const shellFinish=[caps,material(0x172030)];
      mesh(rounded(2.7,1.6,.2,.17).rotateX(-Math.PI/2),shellFinish,0,-.58,.28);
      const shell=mesh(rounded(2.65,1.6,.2,.13).rotateX(-.12),shellFinish,0,.3,-.6);lidParts.push(shell);
      for(let i=0;i<4;i++)for(let j=0;j<2;j++)outlineBlock(.24,.025,.25,-.46+i*.31,-.44,.04+j*.36,[0x83b1f2,0xe7cd70,0x87c4a2,0xef9d9e][(i+j)%4]);
      const pivot=new THREE.Vector3(0,-.48,-.5),axis=new THREE.Vector3(1,0,0);
      for(const part of lidParts){part.position.sub(pivot).applyAxisAngle(axis,-.22).add(pivot);part.rotateOnWorldAxis(axis,-.22);}
    }
  } else if(shape==='samus') {
    const red=0xed6f65,green=0x79edb2;
    const dome=wireObject(new THREE.SphereGeometry(.92,12,8),0,.15,0,red,true);dome.scale.set(1,1.1,.9);
    face([[-.9,.2],[-.83,.68],[-.44,1.02],[0,1.13],[.44,1.02],[.83,.68],[.9,.2],[.71,-.55],[.34,-.98],[-.34,-.98],[-.71,-.55]],.08,red,.28);
    const visorPoints=[[-.74,.39],[-.3,.31],[-.19,.45],[.19,.45],[.3,.31],[.74,.39],[.65,-.08],[.23,-.48],[.18,-.68],[-.18,-.68],[-.23,-.48],[-.65,-.08]];
    face(visorPoints,.055,green,.88);
    const visorShape=new THREE.Shape();visorPoints.forEach(([x,y],i)=>i?visorShape.lineTo(x,y):visorShape.moveTo(x,y));visorShape.closePath();
    mesh(new THREE.ShapeGeometry(visorShape),material(0x123d32),0,0,.88);
    face([[-.76,-.13],[-.27,-.56],[-.19,-.99],[.19,-.99],[.27,-.56],[.76,-.13],[.6,-.48],[.28,-1.12],[-.28,-1.12],[-.6,-.48]],.1,red,.8);
    for(let i=0;i<4;i++)outlineBlock(.2-i*.02,.045,.025,0,-.73-i*.07,.94,ivory);
    for(const side of [-1,1]) {
      wireObject(new THREE.CylinderGeometry(.35,.35,.2,10).rotateZ(Math.PI/2),side*.88,-.03,.02,red);
      const route=new THREE.CatmullRomCurve3([new THREE.Vector3(side*.9,-.17,.18),new THREE.Vector3(side*.92,-.45,.4),new THREE.Vector3(side*.74,-.73,.62),new THREE.Vector3(side*.4,-.86,.84)]);
      wireObject(new THREE.TubeGeometry(route,12,.055,5,false),0,0,0,ivory);
      wireObject(new THREE.TorusGeometry(.07,.012,4,10),side*.4,-.86,.84,red);
      face([[side*.28,1.04],[side*.4,.75],[side*.43,.47]],.02,red,.6);
    }
  } else if(shape==='bonfire') {
    const amber=0xf0a55a,fire=0xf06b3f;
    wireObject(new THREE.CylinderGeometry(1.05,1.1,.1,12),0,-1,0,0x9b9aa5);
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3;
      const log=wireObject(new THREE.CylinderGeometry(.11,.14,1.32,5),Math.cos(a)*.24,-.84,Math.sin(a)*.24,0xb9a18c,true);log.rotation.set(Math.PI/2,0,a);
    }
    for(const [x,y,h,lean] of [[-.43,-.71,1.14,-.16],[0,-.73,1.56,.18],[.4,-.7,1.06,.2],[.12,-.7,.88,-.25]]) {
      const flame=face([[x-.19,y],[x-.28,y+h*.34],[x-.09,y+h*.63],[x+lean,y+h],[x+.14,y+h*.62],[x+.27,y+h*.3],[x+.16,y]],.04,fire,(x+.5)*.26);
      flame.rotation.y=x;
      face([[x-.09,y],[x-.12,y+h*.3],[x+.02,y+h*.67],[x+.12,y+h*.25],[x+.07,y]],.03,amber,.35);
    }
    // The embedded sword has a long twisted-looking blade and a flared crossguard.
    const blade=face([[-.07,-.8],[.05,-.65],[.11,.92],[-.1,.92]],.07,ivory,.03);blade.rotation.z=.15;
    const guard=face([[-.46,1],[-.43,1.12],[-.1,1.05],[.1,1.05],[.42,1.18],[.38,.99],[.1,.94],[-.1,.94]],.09,amber,.03);guard.rotation.z=.15;
    const grip=wireObject(new THREE.CylinderGeometry(.055,.055,.48,6),-.18,1.3,.03,amber);grip.rotation.z=.15;
    wireObject(new THREE.IcosahedronGeometry(.085,0),-.22,1.56,.03,amber);
    for(let i=0;i<7;i++)wireObject(new THREE.IcosahedronGeometry(.02,0),Math.sin(i*2.3)*.7,-.1+i*.16,Math.cos(i)*.3,amber);
  }
  return true;
}
