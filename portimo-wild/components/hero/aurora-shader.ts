export const vertex = /* glsl */ `
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`;

// Layered noise curtains. uSeason: 0 = winter aurora, 1 = summer haze.
export const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uSeason;
uniform vec2 uMouse;
uniform vec2 uRes;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

float curtain(vec2 uv, float t, float offset, float bend) {
  float x = uv.x * 1.6 + offset;
  float wave = fbm(vec2(x * 1.3, t * 0.06 + offset)) * 0.55 + sin(x * 2.2 + t * 0.12 + offset) * 0.08;
  float center = 0.62 + wave * 0.45 + bend;
  float d = uv.y - center;
  float body = smoothstep(0.32, 0.0, d) * smoothstep(-0.02, 0.05, d + 0.04);
  float rays = 0.55 + 0.45 * fbm(vec2(x * 9.0, t * 0.15 + offset * 3.0));
  float fade = smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.7, uv.x);
  return body * rays * fade;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 m = uMouse - 0.5;
  float bend = -m.y * 0.06 + sin((uv.x - uMouse.x) * 3.1416) * m.x * 0.05;
  float t = uTime;

  // Uniform branches: only the visible season is computed (the other is skipped entirely
  // except during the short cross-fade), roughly halving the fragment cost.
  vec3 winter = vec3(0.0);
  if (uSeason < 0.999) {
    float a1 = curtain(vec2(uv.x * aspect * 0.6, uv.y), t, 0.0, bend);
    float a2 = curtain(vec2(uv.x * aspect * 0.6, uv.y + 0.08), t * 0.8, 3.7, bend * 0.6);
    float a3 = curtain(vec2(uv.x * aspect * 0.6, uv.y - 0.05), t * 1.15, 7.1, bend * 1.3);
    vec3 green = vec3(0.45, 0.95, 0.68);
    vec3 teal = vec3(0.20, 0.75, 0.70);
    vec3 violet = vec3(0.55, 0.42, 0.85);
    winter = green * a1 * 0.9 + teal * a2 * 0.55 + violet * a3 * 0.35 * smoothstep(0.6, 0.95, uv.y);
  }

  // Summer: low warm haze hugging the horizon + slow drifting glow.
  vec3 summer = vec3(0.0);
  if (uSeason > 0.001) {
    float haze = smoothstep(0.75, 0.15, uv.y) * (0.55 + 0.45 * fbm(vec2(uv.x * 2.0 + t * 0.03, uv.y * 3.0)));
    float sun = exp(-pow(length((uv - vec2(0.68 + m.x * 0.03, 0.34)) * vec2(aspect, 1.0)) * 2.4, 2.0));
    summer = vec3(0.94, 0.62, 0.33) * haze * 0.45 + vec3(1.0, 0.78, 0.5) * sun * 0.5;
  }

  vec3 col = mix(winter, summer, uSeason);
  float alpha = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
}
`;
