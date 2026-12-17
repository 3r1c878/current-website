/**
 * Draws the level curves of log f(z), where
 *
 *   f(z) = (z - a)(z - b) / ((z - c)(z - d))
 *
 * has two zeros a, b and two poles c, d. The real part, log|f|, gives one family
 * of curves and the imaginary part, arg f, gives the other. Because log f is
 * analytic, the two families cross at right angles and share the gradient
 * magnitude |f'/f|. Dividing by that gradient turns a distance in value into a
 * distance in pixels, so each line keeps the same width everywhere.
 *
 * It is one full-screen triangle with no geometry and no library.
 */

const vertex = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const fragment = `
precision highp float;

uniform vec2 size;   // canvas size in device pixels
uniform float ratio; // device pixels per CSS pixel
uniform vec2 a, b, c, d;

const float TAU = 6.28318530718;
const float LINES = 18.0; // arg curves per full turn around a zero or pole

const vec3 LICHEN = vec3(0.655, 0.765, 0.518);
const vec3 INK = vec3(0.925, 0.902, 0.855);

// Adds one factor: log|z|, arg z, and 1/z for the gradient.
void term(vec2 z, float s, inout vec2 w, inout vec2 g) {
  float r2 = max(dot(z, z), 1e-7);
  w += s * vec2(0.5 * log(r2), atan(z.y, z.x));
  g += s * vec2(z.x, -z.y) / r2;
}

float line(float v, float spacing, float width) {
  float dist = abs(fract(v + 0.5) - 0.5) * spacing;
  return 1.0 - smoothstep(width - 0.5, width + 0.75, dist);
}

void main() {
  float unit = size.y;
  vec2 z = (gl_FragCoord.xy - 0.5 * size) / unit;

  vec2 w = vec2(0.0), g = vec2(0.0);
  term(z - a, 1.0, w, g);
  term(z - b, 1.0, w, g);
  term(z - c, -1.0, w, g);
  term(z - d, -1.0, w, g);

  float k = LINES / TAU;
  float spacing = unit / (k * max(length(g), 1e-4)); // pixels between lines
  float width = 0.5 * ratio;

  float modulus = line(w.x * k, spacing, width);
  float angle = line(w.y * k, spacing, width);

  // Lines crowd together near zeros and poles, so fade them out there.
  float room = smoothstep(4.0 * ratio, 16.0 * ratio, spacing);

  vec3 color = mix(INK, LICHEN, step(angle * 0.4, modulus));
  float alpha = max(modulus * 0.52, angle * 0.2) * room;
  gl_FragColor = vec4(color * alpha, alpha);
}
`;

const FRAME_MS = 1000 / 30;
const MAX_RATIO = 2;

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function startFieldLines(canvas: HTMLCanvasElement): void {
  const gl = canvas.getContext('webgl', { antialias: false, depth: false, powerPreference: 'low-power' });
  const program = gl && compile(gl);
  if (!gl || !program) return; // The page works without the background.

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = { size: uniform('size'), ratio: uniform('ratio') };
  const points = ['a', 'b', 'c', 'd'].map(uniform);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let onScreen = true;
  let frame = 0;
  let last = 0;
  let time = 0;

  function draw(): void {
    const aspect = canvas.width / canvas.height;
    const t = time / 1000;
    // Positions are in units of canvas height, measured from the center.
    const x = aspect * 0.25;
    const drift = (speed: number, phase: number) => 0.07 * Math.sin(t * speed + phase);
    const layout = [
      [x - 0.2 + drift(0.11, 0), 0.2 + drift(0.09, 1)],
      [x + 0.36 + drift(0.08, 2), -0.16 + drift(0.12, 3)],
      [x + 0.16 + drift(0.1, 4), 0.3 + drift(0.07, 5)],
      [x - 0.02 + drift(0.09, 6), -0.2 + drift(0.1, 7)],
    ];
    layout.forEach(([px, py], i) => gl!.uniform2f(points[i], px, py));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function tick(now: number): void {
    frame = requestAnimationFrame(tick);
    const elapsed = now - last;
    if (elapsed < FRAME_MS - 2) return;
    time += Math.min(elapsed, 100); // Don't jump after a pause.
    last = now;
    draw();
  }

  function update(): void {
    const animate = onScreen && !document.hidden && !reducedMotion.matches;
    if (animate && !frame) frame = requestAnimationFrame(tick);
    if (!animate && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function resize(): void {
    const ratio = Math.min(devicePixelRatio, MAX_RATIO);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(u.size, canvas.width, canvas.height);
    gl!.uniform1f(u.ratio, ratio);
    draw();
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);

  resize();
  canvas.dataset.ready = '';
  update();
}
