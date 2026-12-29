export const toolLogos = [
  ['blender','Blender','3D modeling & asset creation'],['python','Python','Scientific software & automation'],
  ['html5','HTML','Structure for the web'],['css3','CSS','Layouts, color & visual detail'],
  ['javascript','JavaScript','Interactive experiences'],['java','Java','Programming & computer science'],
  ['react','React','Interfaces & interactive tools'],['nodejs','Node.js','JavaScript tooling'],
  ['numpy','NumPy','Numerical data & arrays'],['git','Git','Version control'],
  ['astro','Astro','This portfolio'],['threejs','Three.js','These little 3D worlds'],
];
const colors={blender:0xf2ab6b,python:0x9fc5f0,html5:0xf09d77,css3:0x8cbdff,javascript:0xf1d878,java:0xebac87,react:0x9bdcf0,nodejs:0xa0d28d,numpy:0x94c6df,git:0xee9b84,astro:0xccb5f4,threejs:0xd4dfee};

export async function buildToolLogo(shape,{THREE,wireObject}) {
  if(!shape.startsWith('logo-'))return false;
  const name=shape.slice(5);
  if(!toolLogos.some(([id])=>id===name))return false;
  const {SVGLoader}=await import('three/addons/loaders/SVGLoader.js');
  const response=await fetch(`/images/tool-logos/${name}.svg`);
  if(!response.ok)throw new Error(`Logo asset failed: ${name} (${response.status})`);
  // Only contours are used, so gradient fills do not need texture generation.
  const source=(await response.text()).replace(/url\(#[^)]+\)/g,'#b8ceff');
  const data=new SVGLoader().parse(source),objects=[];
  for(const path of data.paths) {
    for(const outline of path.toShapes()) {
      const geo=new THREE.ExtrudeGeometry(outline,{depth:5,bevelEnabled:false,curveSegments:6});
      geo.scale(.024,-.024,.024);
      const object=wireObject(geo,0,0,0,colors[name]);objects.push(object);
    }
  }
  if(!objects.length)throw new Error(`Logo has no contours: ${name}`);
  const box=new THREE.Box3();objects.forEach(o=>box.expandByObject(o));
  const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
  const scale=2.5/Math.max(size.x,size.y);
  for(const object of objects){object.geometry.translate(-center.x,-center.y,-center.z);object.geometry.scale(scale,scale,scale);}
  return true;
}
