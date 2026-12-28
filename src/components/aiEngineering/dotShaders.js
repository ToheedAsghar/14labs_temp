// WebGL shaders of the dot scene. Each dot knows its place in three shapes (see
// dotShapes.js) and flies from shape `from` to shape `to` as `progress` goes 0 to 1.

export const vertexShader = `
precision highp float;

attribute vec4 page;    // place on a page, and when the dot leaves
attribute vec4 network; // place in the network, and place on its wire
attribute vec4 table;   // place on a table, and colour

uniform float time, aspect, from, to, progress;
uniform float distance, yaw, pitch, shiftY;
uniform float dotSize, density, glow; // glow 1: the soft halo pass
uniform vec2 pointer;
uniform float hover; // 0 to 1, how much the pointer pushes the dots

varying vec4 colour;

// Simplex noise (Ashima Arts, MIT licence).
vec4 permute(vec4 x) { return mod(((x * 34.) + 1.) * x, 289.); }
float noise(vec3 v) {
  const vec2 C = vec2(1. / 6., 1. / 3.);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz), l = 1. - g;
  vec3 i1 = min(g, l.zxy), i2 = max(g, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx, x2 = x0 - i2 + C.yyy, x3 = x0 - .5;
  i = mod(i, 289.);
  vec4 p = permute(permute(permute(i.z + vec4(0., i1.z, i2.z, 1.)) + i.y + vec4(0., i1.y, i2.y, 1.)) + i.x + vec4(0., i1.x, i2.x, 1.));
  vec4 j = p - 49. * floor(p / 49.);
  vec4 x_ = floor(j / 7.), y_ = floor(j - 7. * x_);
  vec4 x = x_ * (2. / 7.) + .5 / 7. - 1., y = y_ * (2. / 7.) + .5 / 7. - 1.;
  vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy), b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2. + 1., s1 = floor(b1) * 2. + 1., sh = -step(h, vec4(0.));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy, a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x), p1 = vec3(a0.zw, h.y), p2 = vec3(a1.xy, h.z), p3 = vec3(a1.zw, h.w);
  vec4 n = 1.79284291 - .85373472 * vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3));
  p0 *= n.x; p1 *= n.y; p2 *= n.z; p3 *= n.w;
  vec4 m = max(.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.);
  m *= m;
  return 42. * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 place(float shape) {
  // The pages drift a little.
  if (shape < .5) return page.xyz + vec3(.03 * sin(time * .7 + page.z * 9.), .035 * sin(time * .6 + page.x * 4.), 0.);
  return shape < 1.5 ? network.xyz : table.xyz;
}

void look(float shape, out vec3 rgb, out float light, out float size) {
  rgb = vec3(.66, .78, 1.);
  light = .42;
  size = 1.;
  if (shape > .5 && shape < 1.5) {
    if (network.w < -1.) { // a node, slowly pulsing
      rgb = mix(vec3(.55, .72, 1.), vec3(.25, 1., .82), .5 + .5 * sin(time * 1.6 + network.x * 3. - network.w * 6.));
      light = .62;
      size = 1.15;
    } else { // a wire, with a bright signal running along it
      float along = fract(network.w - time * .34);
      float signal = pow(along, 14.) + .10;
      rgb = mix(vec3(.24, .42, 1.), vec3(.15, 1., .80), smoothstep(.6, 1., along));
      light = .26 + signal * 1.1;
      size = .9 + signal;
    }
  } else if (shape > 1.5) {
    float depth = floor(table.w / 10. + .01);
    float kind = table.w - 10. * depth;
    rgb = kind > 1.5 ? vec3(1., .70, .28) : kind > .5 ? vec3(.12, .95, .74) : kind > .2 ? vec3(.72, .82, 1.) : vec3(.34, .48, .95);
    light = (kind > .2 ? .55 : .34) * (depth < .5 ? 1. : .42 / depth);
  }
}

vec4 project(vec3 p) {
  float s = sin(yaw), c = cos(yaw);
  p = vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
  s = sin(pitch); c = cos(pitch);
  p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  float w = distance - p.z;
  return vec4(p.x * 2.35 / aspect, p.y * 2.35 + shiftY * w, 0., w);
}

void main() {
  // Halfway between two shapes the dots swirl.
  float t = smoothstep(page.w * .55, page.w * .55 + .45, progress);
  vec3 p = mix(place(from), place(to), t);
  float swirl = sin(3.1416 * t);
  p += .55 * swirl * vec3(noise(p * 1.6 + time * .12), noise(p * 1.6 + 7. + time * .12), noise(p * 1.6 + 19.));
  p.xy += .35 * swirl * vec2(-p.y, p.x);

  vec3 rgbA, rgbB;
  float lightA, lightB, sizeA, sizeB;
  look(from, rgbA, lightA, sizeA);
  look(to, rgbB, lightB, sizeB);
  float light = mix(lightA, lightB, t);

  vec4 q = project(p);
  vec2 xy = q.xy / q.w;
  vec2 away = (xy - pointer) * vec2(aspect, 1.);
  float push = hover * exp(-dot(away, away) * 22.);
  xy += away * push * .22 / vec2(aspect, 1.);

  gl_Position = q.w < .1 ? vec4(2., 2., 2., 1.) : vec4(xy, 0., 1.);
  gl_PointSize = clamp(dotSize * mix(sizeA, sizeB, t) * (distance / q.w) * (1. + push * .5) * (glow > .5 ? 13. : 1.), 1., glow > .5 ? 90. : 16.);

  light *= clamp(1.55 - (q.w - distance) * .62, .35, 1.9) * (1. + push * .22) * 1.18;
  if (glow > .5) light *= .075 * (1. - .45 * push);
  // Alpha 0 with premultiplied blending: light is added to what is behind.
  colour = vec4(mix(rgbA, rgbB, t) * light * density, 0.);
}`;

export const fragmentShader = `
precision highp float;
varying vec4 colour;
uniform float glow;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  gl_FragColor = colour * (glow > .5 ? pow(max(0., 1. - r), 2.) : smoothstep(1., .35, r));
}`;
