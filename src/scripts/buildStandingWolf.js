import { buildReferenceWolf } from './buildReferenceWolf.js';
export const wolfOptions = {
  'wolf-option-a': { name: '01 / Twilight silhouette', length: 1.9, chest: .58, waist: .27, neck: .9, head: 1.04, muzzle: .61, legs: 1.2, paw: .28, mane: .31, tail: 'swept', sides: 6 },
  'wolf-option-b': { name: '02 / Forest guardian', length: 1.65, chest: .67, waist: .36, neck: .95, head: 1.15, muzzle: .5, legs: 1.12, paw: .31, mane: .47, tail: 'low', sides: 6 },
  'wolf-option-c': { name: '03 / Twilight crown', length: 1.85, chest: .64, waist: .25, neck: .97, head: 1.13, muzzle: .62, legs: 1.27, paw: .3, mane: .4, tail: 'swept', sides: 6 },
  'wolf-option-d': { name: '04 / Twilight ranger', length: 2.08, chest: .57, waist: .24, neck: .87, head: 1.01, muzzle: .66, legs: 1.3, paw: .27, mane: .33, tail: 'low', sides: 6 },
  'wolf-option-e': { name: '05 / Crystal wolf', length: 1.95, chest: .5, waist: .23, neck: .77, head: .95, muzzle: .64, legs: 1.24, paw: .23, mane: .24, tail: 'straight', sides: 4 },
  'wolf-option-f': { name: '06 / Forest monarch', length: 1.75, chest: .72, waist: .34, neck: 1.02, head: 1.23, muzzle: .53, legs: 1.2, paw: .32, mane: .54, tail: 'swept', sides: 6 },
  'wolf-option-g': { name: '07 / Forest wanderer', length: 1.9, chest: .64, waist: .3, neck: .92, head: 1.12, muzzle: .59, legs: 1.3, paw: .3, mane: .44, tail: 'bushy', sides: 6, eyes: false },
  'wolf-option-h': { name: '08 / Crystal guardian', length: 1.78, chest: .64, waist: .25, neck: .91, head: 1.12, muzzle: .61, legs: 1.22, paw: .28, mane: .42, tail: 'swept', sides: 4 },
  'wolf-option-i': { name: '09 / Review-sheet replica', reference: true, topology: 'triangles', length: 2.2, chest: .39, waist: .29, neck: .52, head: .72, muzzle: .55, legs: 1.06, paw: .25, mane: .04, tail: 'straight', sides: 6 },
  'wolf-option-j': { name: '10 / Review-sheet clean edges', reference: true, topology: 'outline', length: 2.2, chest: .39, waist: .29, neck: .52, head: .72, muzzle: .55, legs: 1.06, paw: .25, mane: .04, tail: 'straight', sides: 6 },
  'wolf-option-k': { name: '11 / Review-sheet detailed mesh', reference: true, topology: 'dense', length: 2.2, chest: .39, waist: .29, neck: .52, head: .72, muzzle: .55, legs: 1.06, paw: .25, mane: .04, tail: 'straight', sides: 8 },
  'wolf-option-g-clean': { name: '07A / Clean wanderer', length: 1.9, chest: .64, waist: .3, neck: .92, head: 1.12, muzzle: .59, legs: 1.3, paw: .3, mane: .28, tail: 'bushy', sides: 6, clean: true, ruffLayers: 1 },
  'wolf-option-g-minimal': { name: '07B / Minimal wanderer', length: 1.9, chest: .64, waist: .3, neck: .92, head: 1.12, muzzle: .59, legs: 1.3, paw: .3, mane: .19, tail: 'bushy', sides: 4, clean: true, ruffLayers: 1 },
  'wolf-option-g-soft': { name: '07C / Quiet wanderer', length: 1.9, chest: .6, waist: .3, neck: .92, head: 1.12, muzzle: .59, legs: 1.3, paw: .3, mane: .12, tail: 'bushy', sides: 5, clean: true, ruffLayers: 0 },
  'wolf-option-young': { name: 'Young wolf / First adventure', length: 1.4, chest: .44, waist: .31, neck: .62, head: .87, muzzle: .36, legs: .84, paw: .29, mane: .08, tail: 'young', sides: 6, clean: true, ruffLayers: 0, young: true },
};

// Keep every vertex and proportion of approved 07; vary edge visibility only.
for (const [key, name, threshold] of [
  ['wolf-option-g-edges', '07D / Clear edges', 1],
  ['wolf-option-g-sparse', '07E / Sparse edges', 24],
  ['wolf-option-g-outline', '07F / Bold contours', 42],
]) wolfOptions[key] = { ...wolfOptions['wolf-option-g'], name, edgeThreshold: threshold };

wolfOptions['wolf-option-g-seated'] = { ...wolfOptions['wolf-option-g-edges'], pose: 'seated' };
wolfOptions['wolf-option-g-howl'] = { ...wolfOptions['wolf-option-g-edges'], pose: 'howl' };

export function buildStandingWolf(shape, { THREE, wireObject }) {
  const c=wolfOptions[shape];
  if(!c)return false;
  if(c.reference)return buildReferenceWolf(c,{THREE,wireObject});
  const silver=0xcbd5e4, accent=0x95baff;
  const created=[];
  // Rings follow each centerline, producing tapered limbs/tails with connected joints.
  const loft=(sections,sides=c.sides,color=silver) => {
    const vertices=[],indices=[];
    for(let i=0;i<sections.length;i++) {
      const p=new THREE.Vector3(...sections[i].slice(0,3));
      const a=new THREE.Vector3(...sections[Math.max(0,i-1)].slice(0,3));
      const b=new THREE.Vector3(...sections[Math.min(sections.length-1,i+1)].slice(0,3));
      const tangent=b.sub(a).normalize();
      const across=new THREE.Vector3(0,0,1);
      const up=new THREE.Vector3().crossVectors(across,tangent).normalize();
      for(let j=0;j<sides;j++) {
        const angle=j*Math.PI*2/sides;
        vertices.push(...p.clone().addScaledVector(up,Math.cos(angle)*sections[i][3]).addScaledVector(across,Math.sin(angle)*sections[i][4]).toArray());
      }
    }
    for(let i=0;i<sections.length-1;i++)for(let j=0;j<sides;j++) {
      const a=i*sides+j,b=i*sides+(j+1)%sides,d=(i+1)*sides+j,e=(i+1)*sides+(j+1)%sides;
      indices.push(a,b,d,b,e,d);
    }
    for(let j=1;j<sides-1;j++){indices.push(0,j+1,j);const k=(sections.length-1)*sides;indices.push(k,k+j,k+j+1);}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);
    geometry.userData.edgeThreshold=c.edgeThreshold;
    const object=wireObject(geometry,0,0,0,color,c.edgeThreshold===undefined&&!c.clean&&c.sides!==4);created.push(object);return object;
  };
  const spike=(base,tip,w,h,color=silver) => {
    const [x,y,z]=base;
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute([x-w,y-h,z, x+w,y-h,z, x+w,y+h,z, x-w,y+h,z, ...tip],3));
    g.setIndex([0,1,4,1,2,4,2,3,4,3,0,4,0,3,2,0,2,1]);
    g.userData.edgeThreshold=c.edgeThreshold;
    const object=wireObject(g,0,0,0,color,c.edgeThreshold===undefined&&!c.clean);created.push(object);
  };
  const rear=-c.length*.53, shoulder=c.length*.42, hy=c.head;
  // Broad shoulders flow into a tucked waist and muscular hindquarters.
  loft([[rear-.18,.02,0,.1,.12],[rear+.02,.05,0,.37,.31],[-.3,.04,0,c.waist,.26],[shoulder-.25,.08,0,c.chest,.37],[shoulder,.27,0,c.chest*.83,.34],[shoulder+.12,.55,0,.28,.24]]);
  loft([[shoulder-.13,.06,0,.4,.31],[shoulder-.03,.45,0,c.chest*.75,.34],[shoulder+.08,c.neck,0,.32,.28],[shoulder+.21,hy,0,.24,.23]]);
  if (c.pose === 'seated') {
    // Lower the haunches while preserving the chest, neck and original mesh style.
    for (const object of created) {
      const a=object.geometry.attributes.position;
      for(let i=0;i<a.count;i++) {
        const weight=THREE.MathUtils.clamp((shoulder-a.getX(i))/c.length,0,1);
        a.setY(i,a.getY(i)-weight*.75);
      }
      a.needsUpdate=true;
    }
  }
  const headStart=created.length;
  const hx=shoulder+.22;
  // Low, forward forehead, wedge muzzle, compact ears: wolf rather than fox proportions.
  loft([[hx-.22,hy+.01,0,.2,.22],[hx+.02,hy+.09,0,.28,.29],[hx+.23,hy+.02,0,.19,.23],[hx+c.muzzle,hy+.01,0,.1,.12],[hx+c.muzzle+.05,hy+.02,0,.07,.1]]);
  if (!c.clean) loft([[hx+.13,hy-.14,0,.075,.17],[hx+c.muzzle-.01,hy-.12,0,.055,.1]],4);
  for(const side of [-1,1]) {
    const z=side*.2;
    spike([hx-.07,hy+.25,z],[hx-.16,hy+(c.young?.56:.65),z*1.15],c.young?.16:.14,.1);
    if (!c.clean) spike([hx-.14,hy-.06,side*.21],[hx-.4,hy-.31,side*.35],.16,.11);
    // Eye/brow accents stay small and readable among the wire edges.
    if (!c.clean && c.eyes !== false) loft([[hx+.1,hy+.13,side*.26,.013,.013],[hx+.25,hy+.1,side*.21,.012,.012]],4,accent);
  }
  if (c.pose) {
    const pivot=new THREE.Vector3(hx-.18,hy-.08,0);
    for(const object of created.slice(headStart)) object.geometry.translate(-pivot.x,-pivot.y,0).rotateZ(c.pose==='howl'?.92:.62).translate(pivot.x,pivot.y,0);
  }
  // Layered triangular ruff follows the neck rather than floating around the head.
  const layers=c.ruffLayers??(c.sides===4?2:3);
  for(let i=0;i<layers;i++) {
    const y=.37+i*.2;
    spike([shoulder-.15,y,0],[shoulder-.45-c.mane,y-.2,0],.13,.12);
    for(const side of [-1,1])spike([shoulder-.08,y,side*.27],[shoulder-.25-c.mane*.5,y-.24,side*(.32+c.mane*.4)],.13,.1);
  }
  for(const side of [-1,1]) {
    const far=side<0, z=side*.24, fx=shoulder+(far?-.16:.14), ground=-c.legs;
    loft([[fx,.13,z,.19,.18],[fx-.08,-.36,z,.12,.115],[fx-.03,ground+.16,z,.075,.085],[fx+.02,ground+.04,z,.085,.09]]);
    loft(c.clean?[[fx-.07,ground+.04,z,.1,.12],[fx+c.paw,ground+.035,z,.08,.13]]:[[fx-.07,ground+.04,z,.1,.12],[fx+c.paw*.55,ground+.01,z,.11,.15],[fx+c.paw,ground+.035,z,.065,.1]],c.clean?4:6);
    const rx=rear+(far?.14:-.03);
    loft(c.pose==='seated'?[[rx,-.65,z,.27,.22],[rx+.4,ground+.16,z,.25,.18],[rx+.52,ground+.08,z,.085,.09]]:[[rx,.02,z,.24,.2],[rx+.25,-.35,z,.2,.16],[rx-.02,-.73,z,.085,.09],[rx+.05,ground+.09,z,.065,.075]]);
    if(c.pose==='seated') loft([[rx+.4,ground+.06,z,.1,.12],[rx+.8,ground+.03,z,.07,.12]],6);
    else loft(c.clean?[[rx-.02,ground+.05,z,.09,.12],[rx+c.paw,ground+.03,z,.08,.12]]:[[rx-.02,ground+.05,z,.09,.12],[rx+c.paw*.6,ground+.01,z,.1,.14],[rx+c.paw,ground+.03,z,.06,.095]],c.clean?4:6);
  }
  const tail={
    swept: [[rear,.12,0,.18,.18],[rear-.43,.22,0,.2,.2],[rear-.76,.65,0,.16,.16],[rear-.68,1.02,0,.1,.1],[rear-.35,1.11,0,.015,.015]],
    low: [[rear,.13,0,.17,.17],[rear-.4,-.12,0,.2,.2],[rear-.64,-.5,0,.18,.18],[rear-.72,-.85,0,.02,.02]],
    bushy: [[rear,.13,0,.23,.23],[rear-.4,-.08,0,.28,.27],[rear-.65,-.4,0,.25,.24],[rear-.77,-.7,0,.025,.025]],
    straight: [[rear,.12,0,.14,.14],[rear-.5,.04,0,.18,.16],[rear-.95,-.12,0,.02,.02]],
    young: [[rear,.12,0,.15,.15],[rear-.28,.03,0,.19,.18],[rear-.48,-.19,0,.16,.15],[rear-.58,-.38,0,.035,.035]],
  }[c.tail];
  if(c.pose==='seated') for(const point of tail) {point[1]=Math.max(-c.legs+.05,point[1]-.65);}
  loft(tail);
  // Normalize every option to the same display area without changing its proportions.
  const bounds=new THREE.Box3();for(const o of created)bounds.expandByObject(o);
  const size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
  const scale=Math.min(3.8/size.x,2.65/size.y);
  for(const object of created) {object.geometry.translate(-center.x,-center.y,-center.z);object.geometry.scale(scale,scale,scale);}
  return true;
}
