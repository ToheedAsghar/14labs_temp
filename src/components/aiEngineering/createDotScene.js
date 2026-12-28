import { fragmentShader, vertexShader } from "@/components/aiEngineering/dotShaders";
import { DOT_COUNT, DOT_SIZE, makeDots } from "@/components/aiEngineering/dotShapes";

const FLIGHT_S = 2.3; // from one shape to the next
const HOLD_S = [3.6, 5, 4.4]; // how long each shape stays
const CAMERA = { distance: 3.25, zoom: 0.84, pitch: 0.1, shiftY: 0.03 };
const SWAY = 0.34; // the scene turns slowly left and right by this angle
const MAX_PIXEL_RATIO = 2; // sharper than this costs a lot and can't be seen
const MAX_FRAME_S = 0.05;

const UNIFORMS = ["time", "aspect", "from", "to", "progress", "distance", "yaw", "pitch", "shiftY", "dotSize", "density", "glow", "pointer", "hover"];
const FLOAT_BYTES = Float32Array.BYTES_PER_ELEMENT;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function makeShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

// Program, dots and settings on the graphics card. null if it can't run them.
function setUp(gl, dots) {
  const program = gl.createProgram();
  gl.attachShader(program, makeShader(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, makeShader(gl, gl.FRAGMENT_SHADER, fragmentShader));
  ["page", "network", "table"].forEach((name, i) => gl.bindAttribLocation(program, i, name));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, dots, gl.STATIC_DRAW);
  for (let i = 0; i < 3; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, DOT_SIZE * FLOAT_BYTES, i * 4 * FLOAT_BYTES);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  return Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]));
}

// Runs the dot scene on `canvas`. It opens on the last shape, which is also the
// still picture, flies to the first one, and then goes round.
//   area           element in which the pointer pushes the dots; dragging the canvas turns the scene
//   onStep(i)      shape i has become the current one
//   onLive(bool)   it is drawing (true), or the graphics card dropped it (false)
// Returns null without WebGL. The scene stands still until play().
export function createDotScene(canvas, { area, onStep, onLive }) {
  // A computer that would have to draw this without a graphics card gets the still.
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const dots = makeDots();
  let uniforms = setUp(gl, dots);
  if (!uniforms) return null;

  let wanted = false;
  let lost = false;
  let frame = 0;
  let lastTime = 0;
  let clock = 0;
  let from = HOLD_S.length - 1;
  let to = 0;
  let progress = 0;
  let held = 0; // seconds since the last change of shape
  // The still picture was taken at the far end of the sway; the scene eases out of it.
  let openingYaw = SWAY;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, hover: 0, targetHover: 0 };
  let grab = null;
  let turned = 0; // by dragging
  let turnSpeed = 0;

  const draw = () => {
    if (lost || !canvas.clientWidth || !canvas.clientHeight) return;
    const ratio = Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const aspect = width / height;
    const values = {
      time: clock,
      aspect,
      from,
      to,
      progress,
      distance: (CAMERA.distance * (aspect < 1 ? Math.min(1.22, 1.02 / aspect) : 1)) / CAMERA.zoom,
      yaw: turned + openingYaw + SWAY * Math.sin(clock * 0.24) + pointer.x * 0.16 * pointer.hover,
      pitch: CAMERA.pitch - pointer.y * 0.1 * pointer.hover,
      shiftY: CAMERA.shiftY,
      dotSize: Math.max(1.5, Math.min(width, height) / 330),
      density: clamp(Math.min(canvas.clientWidth, canvas.clientHeight) / 440, 0.16, 1),
      hover: pointer.hover,
    };
    Object.entries(values).forEach(([name, value]) => gl.uniform1f(uniforms[name], value));
    gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.glow, 1);
    gl.drawArrays(gl.POINTS, 0, DOT_COUNT / 5);
    gl.uniform1f(uniforms.glow, 0);
    gl.drawArrays(gl.POINTS, 0, DOT_COUNT);
  };

  const show = (step) => {
    if (to === step && progress < 1) return;
    if (progress >= 0.5) from = to;
    if (from === step) from = to;
    to = step;
    progress = 0;
    held = 0;
    onStep(step);
  };

  const tick = (now) => {
    const dt = clamp((now - lastTime) / 1000, 0, MAX_FRAME_S);
    lastTime = now;
    clock += dt;
    progress = Math.min(1, progress + dt / FLIGHT_S);
    held += dt;
    openingYaw *= Math.exp(-dt * 2);
    const follow = Math.min(1, dt * 9);
    pointer.x += (pointer.targetX - pointer.x) * follow;
    pointer.y += (pointer.targetY - pointer.y) * follow;
    pointer.hover += (pointer.targetHover - pointer.hover) * Math.min(1, dt * 5);
    if (!grab) {
      turned += turnSpeed * dt;
      turnSpeed *= Math.exp(-dt * 2.2);
      if (held > FLIGHT_S + HOLD_S[to]) show((to + 1) % HOLD_S.length);
    }
    draw();
    frame = requestAnimationFrame(tick);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    if (!wanted || lost) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  area.addEventListener(
    "pointermove",
    (e) => {
      const box = canvas.getBoundingClientRect();
      pointer.targetX = ((e.clientX - box.left) / box.width) * 2 - 1;
      pointer.targetY = 1 - ((e.clientY - box.top) / box.height) * 2;
      pointer.targetHover = 1;
      if (pointer.hover < 0.05) [pointer.x, pointer.y] = [pointer.targetX, pointer.targetY];
      if (!grab) return;
      const angle = (e.clientX - grab.x) * 0.006;
      turned += angle;
      turnSpeed = clamp(angle / Math.max(0.008, (e.timeStamp - grab.time) / 1000), -3, 3);
      grab = { x: e.clientX, time: e.timeStamp };
    },
    { signal }
  );
  area.addEventListener("pointerleave", () => { pointer.targetHover = 0; }, { signal });
  canvas.addEventListener("pointerdown", (e) => { grab = { x: e.clientX, time: e.timeStamp }; turnSpeed = 0; }, { signal });
  ["pointerup", "pointercancel"].forEach((name) => window.addEventListener(name, () => { grab = null; }, { signal }));

  // The browser may drop the scene, e.g. when the computer sleeps, and offer it back.
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; update(); onLive(false); }, { signal });
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      uniforms = setUp(gl, dots);
      lost = !uniforms;
      draw();
      update();
      onLive(!lost);
    },
    { signal }
  );

  const resize = new ResizeObserver(draw);
  resize.observe(canvas);
  draw();
  onLive(true);

  return {
    show,
    play: () => { wanted = true; update(); },
    pause: () => { wanted = false; update(); },
    destroy: () => {
      wanted = false;
      update();
      listeners.abort();
      resize.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
