// The three shapes of the dot scene on the AI engineering page, as positions of
// the same dots: loose pages, a network that reads them, and tidy tables.
// Every dot takes 12 numbers:
//   0-2  its place on a page          3  when it leaves (0 first, 1 last)
//   4-6  its place in the network     7  below -1: part of a node; else its place on a wire
//   8-10 its place on a table        11  colour (see `look` in dotShaders.js), +10 per table behind
export const DOT_COUNT = 36000;
export const DOT_SIZE = 12;

const PAGES = 9;
const LINES = 9; // text lines on a page, and rows in a table
const LAYERS = [
  { nodes: 16, radius: 0.62 },
  { nodes: 26, radius: 0.86 },
  { nodes: 32, radius: 0.96 },
  { nodes: 26, radius: 0.82 },
  { nodes: 12, radius: 0.46 },
];
const WIRES_PER_NODE = 5;
const COLUMNS = [{ x: -0.98, width: 0.34 }, { x: -0.5, width: 0.52 }, { x: 0.16, width: 0.3 }, { x: 0.62, width: 0.34 }];

// Random numbers from a fixed seed, so the scene looks the same on every visit.
function makeRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const turn = (a, b, angle) => [a * Math.cos(angle) - b * Math.sin(angle), a * Math.sin(angle) + b * Math.cos(angle)];

function makePages(random) {
  return Array.from({ length: PAGES }, (_, i) => {
    const angle = i * 2.4 + 0.4;
    const radius = 0.28 + 0.62 * Math.sqrt((i + 0.3) / PAGES);
    return {
      x: radius * Math.cos(angle) * 1.1,
      y: radius * Math.sin(angle) * 0.82,
      z: (random() - 0.5) * 0.9,
      tiltX: (random() - 0.5) * 1.5,
      tiltY: (random() - 0.5) * 1.1,
      tiltZ: (random() - 0.5) * 1.3,
      size: 0.3 + 0.08 * random(),
      lines: Array.from({ length: LINES }, () => 0.45 + 0.5 * random()),
    };
  });
}

// A dot on the edge, on a line of text or loose on the sheet, as -1..1 across and down.
function placeOnSheet(page, random) {
  const kind = random();
  if (kind < 0.26) {
    const along = random() * 4.8;
    if (along < 1) return [along * 2 - 1, 1];
    if (along < 2) return [(along - 1) * 2 - 1, -1];
    if (along < 3.4) return [1, ((along - 2) / 1.4) * 2 - 1];
    return [-1, ((along - 3.4) / 1.4) * 2 - 1];
  }
  if (kind < 0.8) {
    // The first line is a short heading, a little higher.
    const line = Math.floor(random() * LINES);
    const down = 0.74 - line * 0.185 + (line ? 0 : 0.03) + (random() - 0.5) * 0.028;
    return [-0.78 + 1.56 * random() * (line ? page.lines[line] : 0.42), down];
  }
  return [2 * random() - 1, 2 * random() - 1];
}

function placeOnPage(page, random) {
  const [across, down] = placeOnSheet(page, random);
  let x = across * page.size;
  let y = down * page.size * 1.41; // A4
  let z = 0.2 * page.size * Math.sin(across * 2.2 + down * 1.4); // a slight curl
  [x, y] = turn(x, y, page.tiltZ);
  [y, z] = turn(y, z, page.tiltX);
  [z, x] = turn(z, x, page.tiltY);
  return [x + page.x, y + page.y, z + page.z];
}

function makeNetwork(random) {
  const layers = LAYERS.map(({ nodes, radius }, layer) =>
    Array.from({ length: nodes }, (_, i) => {
      const angle = i * 2.39996 + layer; // golden angle: an even disc of nodes
      const r = radius * Math.sqrt((i + 0.5) / nodes);
      return [-1.12 + layer * 0.56 + 0.1 * (1 - r) * (layer - 2), r * Math.cos(angle), r * Math.sin(angle)];
    })
  );
  // Each node is wired to the nodes nearest to it in the next layer, give or take.
  const wires = layers.slice(0, -1).flatMap((nodes, layer) =>
    nodes.flatMap((start) =>
      layers[layer + 1]
        .map((end) => ({ start, end, distance: Math.hypot(end[1] - start[1], end[2] - start[2]) + random() * 0.35 }))
        .sort((a, b) => a.distance - b.distance)
        .slice(0, WIRES_PER_NODE)
        .map((wire) => ({ ...wire, offset: random() }))
    )
  );
  return { layers, wires };
}

function placeInNetwork({ layers, wires }, i, random) {
  if (i % 9 < 2) {
    // On the surface of a small ball around a node.
    const layer = layers[i % LAYERS.length];
    const node = layer[Math.floor(random() * layer.length)];
    const y = 2 * random() - 1;
    const angle = 2 * Math.PI * random();
    const r = Math.sqrt(1 - y * y);
    return [node[0] + r * Math.cos(angle) * 0.042, node[1] + y * 0.042, node[2] + r * Math.sin(angle) * 0.042, -2 - random()];
  }
  const { start, end, offset } = wires[Math.floor(random() * wires.length)];
  const along = random();
  const eased = along * along * (3 - 2 * along);
  return [start[0] + (end[0] - start[0]) * along, start[1] + (end[1] - start[1]) * eased, start[2] + (end[2] - start[2]) * eased, along + offset];
}

function placeInTable(i, random) {
  // Three tables behind each other; most dots go to the front one.
  const depth = [0, 0, 0, 0, 0, 0, 1, 1, 2, 2][i % 10];
  const kind = random();
  let x;
  let y;
  let colour = 0;
  if (kind < 0.16) {
    const along = random();
    if (random() < 0.6) [x, y] = [along * 2 - 1, random() < 0.5 ? 0.78 : -0.78];
    else [x, y] = [random() < 0.5 ? 1 : -1, (along * 2 - 1) * 0.78];
    x *= 1.08;
  } else if (kind < 0.34) {
    [x, y] = [(random() * 2 - 1) * 1.08, 0.6 - Math.floor(random() * LINES) * 0.165];
  } else {
    const row = Math.floor(random() * LINES);
    const c = Math.floor(random() * COLUMNS.length);
    const isStatus = c === COLUMNS.length - 1;
    const fill = isStatus ? 0.8 : 0.45 + 0.5 * (((row * 7 + c * 3) % 5) / 4);
    x = COLUMNS[c].x + random() * COLUMNS[c].width * fill;
    y = 0.69 - row * 0.165 + (random() - 0.5) * (row ? 0.052 : 0.07);
    colour = 0.3;
    if (row && isStatus) colour = row % 4 === 2 ? 2 : 1; // gold, else teal
  }
  const scale = 1 - depth * 0.05;
  return [x * scale, y * scale + depth * 0.16, 0.3 - depth * 0.42, colour + depth * 10];
}

function shuffledIndexes(count, random) {
  const order = Uint32Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function makeDots() {
  const random = makeRandom(7);
  const dots = new Float32Array(DOT_COUNT * DOT_SIZE);

  const pages = makePages(random);
  for (let i = 0; i < DOT_COUNT; i++) dots.set(placeOnPage(pages[i % PAGES], random), i * DOT_SIZE);

  // Neighbours on a page go to different parts of the next shapes, so the places
  // are dealt out in another order: 7919 is a prime, which reaches every dot once.
  const network = makeNetwork(random);
  for (let i = 0; i < DOT_COUNT; i++) dots.set(placeInNetwork(network, i, random), ((i * 7919) % DOT_COUNT) * DOT_SIZE + 4);

  const order = shuffledIndexes(DOT_COUNT, random);
  for (let i = 0; i < DOT_COUNT; i++) dots.set(placeInTable(i, random), order[i] * DOT_SIZE + 8);

  for (let i = 0; i < DOT_COUNT; i++) dots[i * DOT_SIZE + 3] = random();
  return dots;
}
