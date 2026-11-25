// GrainSilk — layered sheets of flowing, billowing particles (WebGL2).
// Vanilla core: createGrainSilk(container, options) → { update, scatter, destroy }

export const GRAIN_SILK_DEFAULTS = {
  colors: ['#FF9FFC', '#5227FF'], // [light, deep]
  backgroundColor: '#0A0A0A',
  layers: 0, // 0 = automatic (3)
  particles: 1,
  strands: 14,
  grainSize: 1.1,
  fuzz: 0.3,
  opacity: 1,
  size: 1,
  width: 1,
  curl: 1,
  twist: 1,
  billow: 1,
  folds: 1,
  tilt: 0,
  turn: 0,
  angle: 0,
  centerX: 0,
  centerY: 0,
  speed: 1,
  flow: 1,
  drift: 1,
  sway: 1,
  lightX: -0.4,
  lightY: 0.7,
  gradient: 0.4,
  depth: 0.2,
  faces: 0.5,
  sheen: 0.3,
  shade: 0.6,
  highlight: 0.2,
  contrast: 1,
  blur: 0.4,
  stir: 1,
  scatter: 1,
  seed: 0,
  intro: true,
  interactive: true,
  paused: false,
  quality: 1
};

const VERT = `#version 300 es
precision highp float;
in vec4 aSeed;
uniform float uFlowT, uDriftT, uSwayT, uAspect, uIntro, uPx, uGrain, uOpacity;
uniform float uLayers, uWidth, uCurl, uTwist, uBillow, uFolds, uSize, uFuzz, uStrands;
uniform float uTilt, uTurn, uAngle, uSway, uSeed;
uniform vec2 uCenter, uLight;
uniform float uGradient, uDepth, uFaces, uSheen, uShade, uHighlight, uContrast, uBlur;
uniform vec3 uLightC, uDeepC;
uniform vec3 uMouse;
uniform float uStir, uScatterAmt, uInk;
out vec3 vCol;
out float vA;
out float vSoft;

float h(float n) { return fract(sin(n * 127.1 + uSeed * 17.31) * 43758.5453); }

mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c); }

void main() {
  float u0 = aSeed.x, v0 = aSeed.y, L = aSeed.z, r = aSeed.w;
  float ph = L * 2.399 + uSeed * 1.37;
  float lf = uLayers > 1.0 ? L / (uLayers - 1.0) : 0.5;

  // threads: pull particles onto fine strands, fraying more at the edges
  float threads = 30.0 + uStrands * 7.0;
  float vt = (floor(v0 * threads) + 0.5) / threads;
  float edge = abs(v0 - 0.5) * 2.0;
  float fz = uFuzz * (0.4 + 1.6 * edge * edge);
  float v = mix(v0, vt, clamp(uStrands / 14.0, 0.0, 1.0) * 0.9) + (h(r * 91.7) - 0.5) * fz * 4.0 / threads;

  // particles stream along their threads
  float u = fract(u0 + uFlowT * 0.010 * (0.7 + 0.6 * h(vt * 13.0 + L)));

  float span = max(uAspect, 1.0) * 1.25;
  float X = (u * 2.0 - 1.0) * span;
  float t = uDriftT;
  float fq = uFolds;
  float xs = X / max(uAspect, 1.0);

  float center = 0.20 * sin(xs * 1.7 * fq + t * 0.33 + ph)
               + 0.08 * sin(xs * 3.6 * fq - t * 0.47 + ph * 1.7)
               + (lf - 0.5) * 0.42;
  float dCenter = 0.20 * 1.7 * fq * cos(xs * 1.7 * fq + t * 0.33 + ph) / max(uAspect, 1.0);
  float W = uWidth * (0.62 + 0.26 * sin(xs * 1.2 * fq - t * 0.21 + ph * 0.7)) * (0.85 + 0.3 * h(L + 3.0));
  float s = (v - 0.5) * W;
  float theta = uCurl * (1.0 * sin(xs * 2.0 * fq + t * 0.29 + ph) + 0.55 * sin(xs * 0.9 * fq - t * 0.18 + ph * 2.1))
              + uTwist * xs * 0.9 + 0.35;
  float bil = uBillow * (0.09 * sin(xs * 3.0 * fq - t * 0.41 + ph + s * 4.0)
                       + 0.045 * sin(s * 7.0 + t * 0.6 + xs * 4.0 * fq));

  vec3 P = vec3(X, center + s * cos(theta) + bil, s * sin(theta) + bil * 0.6 - lf * 0.18);
  vec3 N = normalize(vec3(dCenter * sin(theta), -sin(theta), cos(theta)));

  float swayA = uSway * 0.05 * sin(uSwayT * 0.13 + uSeed);
  mat3 R = rotY(radians(uTurn) + uSway * 0.04 * sin(uSwayT * 0.09)) * rotX(radians(uTilt) + swayA);
  P *= uSize;
  P = R * P;
  N = R * N;

  float persp = 1.0 / (1.0 + P.z * 0.35);
  vec2 sp = P.xy * persp;
  float ca = cos(radians(uAngle) + swayA * 0.6), sa = sin(radians(uAngle) + swayA * 0.6);
  sp = mat2(ca, sa, -sa, ca) * sp;
  sp += vec2(uCenter.x * uAspect, -uCenter.y);

  float alpha = uOpacity * 0.3;

  // pointer stir: threads loosen into drifting dust around the cursor
  vec2 d = sp - uMouse.xy;
  float f = exp(-dot(d, d) / 0.05) * uMouse.z * uStir;
  vec2 jit = vec2(h(r * 7.3), h(r * 11.9)) - 0.5;
  sp += normalize(d + 1e-4) * f * 0.09 + jit * f * 0.22;

  // breathe out on click
  vec2 jit2 = vec2(h(r * 3.1), h(r * 5.7)) - 0.5;
  sp += jit2 * uScatterAmt * 0.8 + sp * uScatterAmt * 0.12;

  // intro: gather out of a haze
  vec2 haze = (vec2(h(r * 17.3), h(r * 19.1)) * 2.0 - 1.0) * vec2(uAspect, 1.0) * 1.1;
  float k = clamp(uIntro * 1.7 - h(r * 23.9) * 0.7, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  sp = mix(haze, sp, k);
  alpha *= mix(0.2, 1.0, k);

  // lighting
  vec3 n2 = N * (N.z < 0.0 ? -1.0 : 1.0);
  vec3 Ld = normalize(vec3(uLight, 0.75));
  float lit = 0.5 + 0.5 * dot(n2, Ld);
  float g = 0.5 + 0.5 * sin(xs * 1.6 + uDriftT * 0.12 + ph);
  float tone = mix(lit, g, uGradient);
  tone = (tone - 0.5) * uContrast + 0.5 + (0.5 - uShade) * 0.7;
  if (N.z < 0.0) tone -= uFaces * 0.35;
  tone += (lf - 0.5) * uDepth;
  tone = clamp(tone, 0.0, 1.0);
  vec3 col = mix(uDeepC, uLightC, smoothstep(0.0, 1.0, tone));
  col = mix(col, vec3(1.0), smoothstep(1.0 - uHighlight * 0.9, 1.0, tone) * 0.3);
  float grazing = 1.0 - abs(N.z);
  col += uSheen * grazing * grazing * 0.35 * uLightC;
  if (uInk > 0.5) col *= 0.82;

  float edgeFade = smoothstep(0.0, 0.14, v) * smoothstep(1.0, 0.86, v);
  alpha *= edgeFade * (0.85 + 0.3 * h(r * 29.3));
  alpha *= 1.0 - f * 0.35;

  float soft = uBlur * clamp(abs(P.z) * 2.2, 0.0, 1.0);
  float grow = 1.0 + soft * 3.0;
  gl_PointSize = max(1.0, uPx * uGrain * grow);
  alpha /= grow * 1.4 - 0.4;

  gl_Position = vec4(sp.x / uAspect, sp.y, 0.0, 1.0);
  vCol = clamp(col, 0.0, 1.0);
  vA = clamp(alpha, 0.0, 1.0);
  vSoft = soft;
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vCol;
in float vA;
in float vSoft;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float m = mix(1.0, 1.0 - smoothstep(0.15, 1.0, d), clamp(vSoft * 3.0, 0.0, 1.0));
  if (m <= 0.0) discard;
  float a = vA * m;
  o = vec4(vCol * a, a);
}`;

const hexToRgb = hex => {
  let h = String(hex || '#ffffff').replace('#', '').trim();
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return [1, 1, 1];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const isLightColor = c => {
  if (!c || c === 'transparent') return false;
  const [r, g, b] = hexToRgb(c);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55;
};

const mulberry32 = a => () => {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createGrainSilk(container, options = {}) {
  let opts = { ...GRAIN_SILK_DEFAULTS, ...options };
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
  container.appendChild(canvas);

  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return { update() {}, scatter() {}, destroy() { canvas.remove(); } };

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, 'aSeed');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(prog));
  const U = {};
  const nU = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < nU; i++) {
    const info = gl.getActiveUniform(prog, i);
    U[info.name] = gl.getUniformLocation(prog, info.name);
  }

  const vao = gl.createVertexArray();
  const buf = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const view = { w: 1, h: 1, dpr: 1 };
  let count = 0;
  let builtKey = '';
  const layerCount = () => (opts.layers > 0 ? Math.round(opts.layers) : 3);

  const build = () => {
    const area = view.w * view.h;
    const q = clamp(opts.quality, 0.25, 1);
    const target = clamp(Math.round(area * 0.62 * opts.particles * q), 20000, 900000);
    const layers = layerCount();
    const key = `${layers}|${opts.seed}`;
    if (key === builtKey && Math.abs(target - count) / Math.max(count, 1) < 0.2) return;
    builtKey = key;
    count = target;
    const rand = mulberry32(1337 + Math.round(opts.seed) * 9973);
    const data = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      data[i * 4] = rand();
      data[i * 4 + 1] = rand();
      data[i * 4 + 2] = Math.floor(rand() * layers);
      data[i * 4 + 3] = rand() * 1000;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  };

  const resize = () => {
    const rect = container.getBoundingClientRect();
    view.w = Math.max(1, rect.width);
    view.h = Math.max(1, rect.height);
    view.dpr = Math.min(window.devicePixelRatio || 1, 2) * clamp(opts.quality, 0.25, 1);
    canvas.width = Math.round(view.w * view.dpr);
    canvas.height = Math.round(view.h * view.dpr);
    build();
  };

  const pointer = { x: 0, y: 0, inside: false, speed: 0, lastX: 0, lastY: 0 };
  const mouse = { x: 0, y: 0, presence: 0 };
  let flowT = 0, driftT = 0, swayT = 0;
  let intro = opts.intro && !reduced ? 0 : 1;
  let scatterAge = -1, scatterStrength = 1;
  let raf = 0, last = 0, visible = true;

  const toUnits = (px, py) => [((px / view.w) * 2 - 1) * (view.w / view.h), 1 - (py / view.h) * 2];

  const draw = () => {
    const light = isLightColor(opts.backgroundColor);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    if (light) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    else gl.blendFunc(gl.ONE, gl.ONE);

    const [lc, dc] = [hexToRgb(opts.colors[0]), hexToRgb(opts.colors[1])];
    const set1 = (n, v) => U[n] && gl.uniform1f(U[n], v);
    set1('uFlowT', flowT);
    set1('uDriftT', driftT);
    set1('uSwayT', swayT);
    set1('uAspect', view.w / view.h);
    set1('uIntro', intro);
    set1('uPx', view.dpr);
    set1('uGrain', opts.grainSize);
    set1('uOpacity', opts.opacity * (light ? 0.9 : 1));
    set1('uLayers', layerCount());
    set1('uWidth', opts.width);
    set1('uCurl', opts.curl);
    set1('uTwist', opts.twist);
    set1('uBillow', opts.billow);
    set1('uFolds', opts.folds);
    set1('uSize', opts.size);
    set1('uFuzz', opts.fuzz);
    set1('uStrands', opts.strands);
    set1('uTilt', opts.tilt);
    set1('uTurn', opts.turn);
    set1('uAngle', opts.angle);
    set1('uSway', opts.sway);
    set1('uSeed', opts.seed);
    set1('uGradient', opts.gradient);
    set1('uDepth', opts.depth);
    set1('uFaces', opts.faces);
    set1('uSheen', opts.sheen);
    set1('uShade', opts.shade);
    set1('uHighlight', opts.highlight);
    set1('uContrast', opts.contrast);
    set1('uBlur', opts.blur);
    set1('uStir', opts.interactive ? opts.stir : 0);
    set1('uInk', light ? 1 : 0);
    let sc = 0;
    if (scatterAge >= 0) sc = opts.scatter * scatterStrength * (1 - Math.exp(-scatterAge * 9)) * Math.exp(-scatterAge * 1.7);
    set1('uScatterAmt', sc);
    U.uCenter && gl.uniform2f(U.uCenter, opts.centerX, opts.centerY);
    U.uLight && gl.uniform2f(U.uLight, opts.lightX, opts.lightY);
    U.uLightC && gl.uniform3fv(U.uLightC, lc);
    U.uDeepC && gl.uniform3fv(U.uDeepC, dc);
    U.uMouse && gl.uniform3f(U.uMouse, mouse.x, mouse.y, mouse.presence);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const frame = now => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 1 / 60;
    last = now;
    const moving = !opts.paused && !reduced;
    if (moving) {
      flowT += dt * opts.speed * opts.flow;
      driftT += dt * opts.speed * opts.drift;
      swayT += dt * opts.speed;
    }
    if (intro < 1) intro = Math.min(1, intro + dt / 2.4);
    if (scatterAge >= 0) {
      scatterAge += dt;
      if (scatterAge > 4) scatterAge = -1;
    }
    const [tx, ty] = toUnits(pointer.x, pointer.y);
    const follow = 1 - Math.exp(-dt / 0.12);
    mouse.x += (tx - mouse.x) * follow;
    mouse.y += (ty - mouse.y) * follow;
    pointer.speed *= Math.exp(-dt * 3);
    const want = pointer.inside && opts.interactive ? clamp(0.45 + pointer.speed * 0.004, 0, 1) : 0;
    mouse.presence += (want - mouse.presence) * (1 - Math.exp(-dt / (want > mouse.presence ? 0.15 : 0.8)));
    draw();
    const busy = moving || intro < 1 || scatterAge >= 0 || mouse.presence > 0.002;
    if (busy) raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (!raf && visible && !document.hidden) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };

  const onMove = e => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
    if (inside) {
      if (!pointer.inside) {
        const [ux, uy] = toUnits(x, y);
        mouse.x = ux;
        mouse.y = uy;
      } else {
        pointer.speed += Math.hypot(x - pointer.lastX, y - pointer.lastY);
      }
      pointer.x = pointer.lastX = x;
      pointer.y = pointer.lastY = y;
    }
    pointer.inside = inside;
    wake();
  };
  const onLeave = () => { pointer.inside = false; wake(); };
  const onDown = e => {
    if (!opts.interactive || reduced) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
    scatter(1);
  };
  const scatter = (strength = 1) => {
    scatterStrength = strength;
    scatterAge = 0;
    wake();
  };

  const ro = new ResizeObserver(() => { resize(); draw(); wake(); });
  ro.observe(container);
  const io = new IntersectionObserver(entries => {
    visible = entries.some(en => en.isIntersecting);
    wake();
  });
  io.observe(container);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', wake);

  const applyBg = () => {
    container.style.backgroundColor = opts.backgroundColor === 'transparent' ? '' : opts.backgroundColor;
  };
  applyBg();
  resize();
  wake();

  return {
    update(next) {
      const prevQ = opts.quality;
      opts = { ...opts, ...next };
      applyBg();
      if (opts.quality !== prevQ) resize();
      else build();
      draw();
      wake();
    },
    scatter,
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', wake);
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      canvas.remove();
    }
  };
}
