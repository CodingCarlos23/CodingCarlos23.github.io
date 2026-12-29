import { lastStandWizardBlocks } from './lastStandWizard.js';
import { mirrorWizardContours } from './mirrorWizardContours.js';

export function buildGameWizard(shape, { THREE, wireObject }) {
  if (shape === 'last-stand-wizard') {
    for (const { size, position, color } of lastStandWizardBlocks) {
      wireObject(new THREE.BoxGeometry(...size), ...position, Number.parseInt(color.slice(1), 16));
    }
    return true;
  }
  if (shape !== 'mirror-wizard') return false;
  for (const { points, color, open } of mirrorWizardContours) {
    const finish = Number.parseInt(color.slice(1), 16);
    const vertices = points.map(([x,y]) => new THREE.Vector3((x - 120) * .019, (82 - y) * .019, 0));
    if (open) {
      for (let index = 1; index < vertices.length; index++) {
        const start = vertices[index - 1];
        const end = vertices[index];
        const direction = end.clone().sub(start);
        const center = start.clone().add(end).multiplyScalar(.5);
        const segment = wireObject(new THREE.CylinderGeometry(.005, .005, direction.length(), 4), ...center.toArray(), finish);
        segment.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      }
    } else {
      const outline = new THREE.Shape(vertices.map(vertex => new THREE.Vector2(vertex.x, vertex.y)));
      wireObject(new THREE.ShapeGeometry(outline), 0, 0, 0, finish);
    }
  }
  return true;
}
