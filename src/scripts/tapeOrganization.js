export const tapeSlots = Array.from({ length: 36 }, (_, index) => [
  (Math.floor(index / 12) - 1) * 1.8 + (index % 3 - 1) * .43,
  .95 - Math.floor(index % 12 / 3) * .62,
  .2,
]);

export const initialTapeSlots = [1, 2, 4, 6, 7, 8, 10, 12, 14, 15, 16, 18, 20, 22, 23, 25, 27, 28, 29, 31, 32, 33, 34, 35];

export function createTapeOrganization() {
  const positions = [...initialTapeSlots];
  const moves = [];
  const transfer = (cartridge, destination) => {
    const before = [...positions];
    const source = positions[cartridge];
    positions[cartridge] = destination;
    moves.push({ cartridge, source, destination, before, after: [...positions] });
  };
  for (let destination = 0; destination < positions.length; destination++) {
    if (positions.includes(destination)) continue;
    const source = Math.max(...positions);
    transfer(positions.indexOf(source), destination);
  }
  return moves;
}

export function sampleTapeOrganization(elapsed, reducedMotion = false) {
  const moves = organizationMoves;
  const duration = moves.length * 7;
  const end = duration + 2;
  const cycle = reducedMotion ? end : elapsed % (end * 2);
  const time = cycle <= end ? cycle : end * 2 - cycle;
  const moveIndex = Math.min(Math.floor(time / 7), moves.length - 1);
  const move = moves[moveIndex];
  const local = Math.min(7, time - moveIndex * 7);
  const source = tapeSlots[move.source];
  const destination = tapeSlots[move.destination];
  const previous = moveIndex ? tapeSlots[moves[moveIndex - 1].destination] : source;
  const stops = [
    [0, previous[0], previous[1], .9],
    [1, source[0], source[1], .9],
    [2, source[0], source[1], .4],
    [3, source[0], source[1], .9],
    [5, destination[0], destination[1], .9],
    [6, destination[0], destination[1], .4],
    [7, destination[0], destination[1], .9],
  ];
  const stopIndex = stops.findIndex((stop, index) => index < stops.length - 1 && local <= stops[index + 1][0]);
  const current = stops[stopIndex];
  const next = stops[stopIndex + 1];
  const fraction = (local - current[0]) / (next[0] - current[0]);
  const eased = fraction * fraction * (3 - 2 * fraction);
  const gripper = current.slice(1).map((value, index) => value + (next[index + 1] - value) * eased);
  const positions = move.before.map(slot => [...tapeSlots[slot]]);
  positions[move.cartridge] = local <= 2 ? [...source] : local >= 6 ? [...destination] : [gripper[0], gripper[1], gripper[2] - .2];
  return { gripper, positions, activeCartridge: local > 2 && local < 6 ? move.cartridge : -1, duration: end * 2 };
}

const organizationMoves = createTapeOrganization();
