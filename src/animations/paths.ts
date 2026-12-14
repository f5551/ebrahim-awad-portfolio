// Trace packets through the same folded surface as the static core artwork.
// Each strip uses a different phase of the knot. Depth changes its apparent size.
const vertex = `#version 300 es
uniform float progress;
uniform vec2 tilt;
out vec4 light;

void main() {
  float lane = float(gl_VertexID / 120);
  float tail = float(gl_VertexID % 120) / 120.0;
  float phase = lane * 2.4;
  float u = progress * 4.8 + lane * 1.08 - tail * 0.46;
  float v = phase + 2.0*u + 0.6*sin(3.0*u);
  float r = 380.0 + 130.0*cos(v) + 50.0*sin(3.0*u+phase) + 23.0*sin(5.0*u+phase);
  vec3 p = vec3(r*cos(u), r*sin(u), 155.0*sin(v) + 145.0*sin(2.0*u+0.4));
  p.xy = mat2(0.91, -0.41, 0.41, 0.91) * p.xy;
  p.yz = mat2(0.76, -0.65, 0.65, 0.76) * p.yz;
  float depth = p.z / 800.0;
  gl_Position = vec4((p.xy + p.z * tilt) * vec2(1.0,-1.0) / 800.0, depth, 1.0 + depth * 0.09);
  gl_PointSize = (tail == 0.0 ? 13.0 : 4.0) * (1.0 - depth * 0.53);
  float pulse = smoothstep(0.0,0.12,progress) * (1.0 - smoothstep(0.82,1.0,progress));
  light = vec4(mix(vec3(0.25,0.94,1.0),vec3(0.82,0.69,1.0),smoothstep(-0.4,0.4,p.y/800.0)),
               (1.0-tail) * pulse);
}`;

const fragment = `#version 300 es
precision mediump float;
in vec4 light;
out vec4 color;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  color = vec4(light.rgb, light.a * (1.0 - smoothstep(0.07,0.5,radius)));
}`;

export function createPaths(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    failIfMajorPerformanceCaveat: true, powerPreference: 'low-power', antialias: false,
    premultipliedAlpha: false, depth: false,
  });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const time = gl.getUniformLocation(program, 'progress');
  const tilt = gl.getUniformLocation(program, 'tilt');
  const hero = canvas.closest('section')!;
  let frame = 0;
  let start = 0;
  let x = 0;
  let y = 0;

  function draw(now: number) {
    const progress = Math.min(1, (now - start) / 4200);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform1f(time, progress);
    gl!.uniform2f(tilt, x, y);
    gl!.drawArrays(gl!.POINTS, 0, 720);
    frame = progress < 1 ? requestAnimationFrame(draw) : 0;
  }
  function animate() {
    if (frame) return;
    start = performance.now();
    frame = requestAnimationFrame(draw);
  }
  function point(event: PointerEvent) {
    x = (event.clientX / window.innerWidth - .5) * .14;
    y = (event.clientY / window.innerHeight - .5) * .14;
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    hero.removeEventListener('pointermove', point);
    hero.removeEventListener('pointerenter', animate);
  }
  canvas.addEventListener('webglcontextlost', pause);
  return {
    play() {
      if (gl.isContextLost()) return;
      hero.addEventListener('pointermove', point);
      hero.addEventListener('pointerenter', animate);
      animate();
    },
    pause,
  };
}
