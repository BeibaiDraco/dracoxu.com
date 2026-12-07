#version 300 es
// Cartoon brain for the opening figure of Solving Virtual Brain: two copies drawn side
// by side by ray marching one distance field. Flat region fills, a sticker outline and a
// few doodled folds; the left copy also darkens each region by how hard it pushes.
precision highp float;
uniform vec2 uRes, uVB, uC0, uC1;
uniform float uScale, uSplit;
uniform vec3 uDir, uUp, uRight, uTarget;
uniform vec3 uSeeds[30];
uniform float uLevel[30];
uniform vec3 cBase, cWave, cSumi, cSea, cContour, cBerlin, cStrong;
uniform sampler2D uSil;
out vec4 outColor;

vec3 hash3(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float gnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dot(hash3(i), f), dot(hash3(i + vec3(1, 0, 0)), f - vec3(1, 0, 0)), u.x),
                 mix(dot(hash3(i + vec3(0, 1, 0)), f - vec3(0, 1, 0)), dot(hash3(i + vec3(1, 1, 0)), f - vec3(1, 1, 0)), u.x), u.y),
             mix(mix(dot(hash3(i + vec3(0, 0, 1)), f - vec3(0, 0, 1)), dot(hash3(i + vec3(1, 0, 1)), f - vec3(1, 0, 1)), u.x),
                 mix(dot(hash3(i + vec3(0, 1, 1)), f - vec3(0, 1, 1)), dot(hash3(i + vec3(1, 1, 1)), f - vec3(1, 1, 1)), u.x), u.y), u.z);
}
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float smin(float a, float b, float k) { float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float sdCap(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - r; }
float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h); }

// R: signed distance to the side view of a hemisphere, G: how far it bulges sideways.
vec2 sil(vec2 yz) { vec2 uv = (yz + 1.3) / 2.6, c = clamp(uv, 0., 1.); vec2 t = texture(uSil, c).rg; return vec2(t.r + length(uv - c) * 2.6, t.g); }
float hemi(vec3 q) {
  vec2 sg = sil(q.yz);
  float xo = .015 + .62 * pow(clamp(sg.y, 0., 1.), .42);
  return max(max(sg.x, (q.x - xo) * .6), .015 - q.x);
}
float cerebrum(vec3 p) { return hemi(vec3(abs(p.x), p.y, p.z)); }
float cerebellum(vec3 p) {
  vec3 q = vec3(abs(p.x), p.y, p.z);
  return smin(sdEll(q - vec3(.20, -.58, -.47), vec3(.25, .27, .17)), sdEll(p - vec3(0., -.56, -.50), vec3(.10, .2, .13)), .06);
}
float stem(vec3 p) { return smin(sdCap(p, vec3(0., -.30, -.38), vec3(0., -.35, -.74), .075), sdEll(p - vec3(0., -.25, -.55), vec3(.10, .09, .11)), .05); }
float folia(vec3 p) { return exp(-pow(sin(dot(p, vec3(0., 30., 96.)) + .6 * sin(p.x * 14.)) / .5, 2.)); }
float doodle(vec3 p) { vec3 w = p + .1 * vec3(gnoise(p * 2.2), gnoise(p * 2.2 + 7.), gnoise(p * 2.2 + 13.)); return gnoise(w * 4.4); }

float field(vec3 p, float part) {
  float d = min(cerebrum(p), min(cerebellum(p), stem(p)));
  return part > .5 && part < 1.5 ? d + .004 * folia(p) : d;
}
vec3 nrm(vec3 p, float part) {
  const vec2 e = vec2(1., -1.) * .002;
  return normalize(e.xyy * field(p + e.xyy, part) + e.yyx * field(p + e.yyx, part) + e.yxy * field(p + e.yxy, part) + e.xxx * field(p + e.xxx, part));
}
void nearest2(vec3 p, out int k1, out int k2, out float d1, out float d2) {
  d1 = 1e9; d2 = 1e9; k1 = 0; k2 = 0;
  for (int i = 0; i < 30; i++) {
    float d = distance(p, uSeeds[i]);
    if (d < d1) { d2 = d1; k2 = k1; d1 = d; k1 = i; } else if (d < d2) { d2 = d; k2 = i; }
  }
}

void main() {
  vec2 vb = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) * (uVB.x / uRes.x);
  bool left = vb.x < uSplit;
  vec2 uv = (vb - (left ? uC0 : uC1)) / uScale;
  vec3 ro = uTarget + uRight * uv.x - uUp * uv.y - uDir * 2.5, rd = uDir;
  vec3 oc = ro - vec3(0., -.12, -.12);
  float bb = dot(oc, rd), h = bb * bb - dot(oc, oc) + 1.35 * 1.35;
  if (h < 0.) { outColor = vec4(0.); return; }
  float t = max(0., -bb - sqrt(h)), tmax = -bb + sqrt(h);
  float part = 0., minAll = 1e9, minB = 1e9, minS = 1e9;
  bool hit = false;
  for (int i = 0; i < 220; i++) {
    vec3 p = ro + rd * t;
    float dc = cerebrum(p), db = cerebellum(p), ds = stem(p), d = min(dc, min(db, ds));
    minAll = min(minAll, d); minB = min(minB, db); minS = min(minS, ds);
    if (d < .0012) { hit = true; part = dc <= d ? 0. : db <= d ? 1. : 2.; break; }
    t += d * .6;
    if (t > tmax) break;
  }
  vec3 ink = mix(cContour, cSumi, .4);
  float hwLine = .85 / uScale, hwFold = .68 / uScale;
  if (!hit) { outColor = minAll < hwLine * 2. ? vec4(ink, 1.) : vec4(0.); return; }
  vec3 q = ro + rd * t, n = nrm(q, part);
  bool edge = (part < .5 && (minB < hwLine * 2. || minS < hwLine * 2.)) || (part > .5 && part < 1.5 && minS < hwLine * 2.);
  vec3 fill = part > 1.5 ? mix(cBase, cSea, .26) : mix(cBase, cSea, .15);
  float line = 0.;
  if (part < .5) {
    // Regions: nearest seed after a small wobble; each keeps a steady identity tint,
    // and on the left copy deepens with how hard it pushes.
    vec3 qw = q + .05 * vec3(gnoise(q * 4.1), gnoise(q * 4.1 + 3.3), gnoise(q * 4.1 + 6.6));
    int r1, r2; float e1, e2;
    nearest2(qw, r1, r2, e1, e2);
    float lv = left ? uLevel[r1] : 0.;
    float hsh = fract(sin(float(r1) * 12.9898 + 4.1) * 43758.5453);
    vec3 id = hsh < .25 ? mix(cBase, cWave, .12) : hsh < .5 ? mix(cBase, cWave, .24) : hsh < .75 ? mix(cBase, cSea, .20) : mix(cBase, cBerlin, .17);
    fill = lv < .5 ? id : lv < 1.5 ? mix(id, cWave, .45) : lv < 2.5 ? mix(id, cWave, .78) : cStrong;
    line = (1. - smoothstep(hwFold * .5, hwFold * 1.1, .5 * (e2 - e1))) * .55;
    // Doodled folds: zero lines of a smooth noise, broken into dashes.
    float f = doodle(q);
    const float s = .004;
    vec3 g = vec3(doodle(q + vec3(s, 0, 0)) - f, doodle(q + vec3(0, s, 0)) - f, doodle(q + vec3(0, 0, s)) - f) / s;
    g -= n * dot(g, n);
    float dash = smoothstep(-.16, -.06, gnoise(q * 2.4 + 31.));
    line = max(line, (1. - smoothstep(hwFold * .6, hwFold * 1.25, abs(f) / max(length(g), 1e-3))) * dash);
    // The lateral fissure.
    vec2 yz = q.yz + .02 * vec2(gnoise(q * 5.), gnoise(q * 5. + 5.));
    float syl = seg(yz, vec2(.37, -.18), vec2(-.22, .07)) + (abs(q.x) < .25 ? 1. : 0.);
    line = max(line, 1. - smoothstep(hwFold * .7, hwFold * 1.4, syl));
  } else if (part < 1.5) {
    float a = dot(q, vec3(0., 11., 30.)) + 1.;
    line = (1. - smoothstep(hwFold * .6, hwFold * 1.25, abs(sin(a)) / (32. * max(abs(cos(a)), .25)))) * .9;
  }
  float under = dot(n, normalize(-uDir * .7 + uUp * .75 + uRight * .1));
  vec3 col = mix(fill * mix(.86, 1., smoothstep(.0, .1, under)), ink, line);
  outColor = vec4(edge ? ink : col, 1.);
}
