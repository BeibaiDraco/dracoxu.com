// Shape of the cartoon brain in the opening figure of Solving Virtual Brain.
// The same functions run at build time (region seeds, camera, lead endpoints)
// and in the browser (the silhouette texture the ray marcher samples).

export type Vec3 = [number, number, number];

export const v3 = {
  sub: (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  add: (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s],
  dot: (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  len: (a: Vec3) => Math.hypot(a[0], a[1], a[2]),
  norm: (a: Vec3): Vec3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
};

// Side view of one hemisphere in (y forward, z up), rounded by four Chaikin passes.
const OUTLINE: [number, number][] = (() => {
  let p: [number, number][] = [[.97, .05], [.90, .30], [.74, .48], [.50, .60], [.22, .655], [-.08, .655], [-.38, .59], [-.64, .46],
    [-.86, .26], [-.99, .02], [-.96, -.16], [-.80, -.28], [-.55, -.36], [-.26, -.46], [.02, -.53], [.24, -.50], [.40, -.38],
    [.44, -.27], [.37, -.19], [.52, -.21], [.74, -.20], [.89, -.11]];
  for (let k = 0; k < 4; k++) p = p.flatMap((a, i): [number, number][] => {
    const b = p[(i + 1) % p.length];
    return [[.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]], [.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1]]];
  });
  return p;
})();
const EDGES = (() => {
  const n = OUTLINE.length, e = new Float64Array(n * 5);
  OUTLINE.forEach((a, i) => {
    const b = OUTLINE[(i + 1) % n], ex = b[0] - a[0], ez = b[1] - a[1];
    e.set([a[0], a[1], ex, ez, 1 / (ex * ex + ez * ez)], i * 5);
  });
  return e;
})();

/** Signed distance to the side view (negative inside). */
export function sil(y: number, z: number) {
  let d2 = 1e18, inside = false;
  for (let k = 0; k < EDGES.length; k += 5) {
    const ay = EDGES[k], az = EDGES[k + 1], ex = EDGES[k + 2], ez = EDGES[k + 3];
    const t = Math.max(0, Math.min(1, ((y - ay) * ex + (z - az) * ez) * EDGES[k + 4]));
    const dy = y - ay - ex * t, dz = z - az - ez * t, d = dy * dy + dz * dz;
    if (d < d2) d2 = d;
    if ((az > z) !== (az + ez > z) && y < ay + (z - az) / ez * ex) inside = !inside;
  }
  return inside ? -Math.sqrt(d2) : Math.sqrt(d2);
}

export const DOMAIN = 1.3;

/** A smooth dome over the side view (Poisson solve, normalised): how far each point bulges sideways. */
export function makeDome(N = 128) {
  const h = 2 * DOMAIN / N, u = new Float32Array(N * N), cells: number[] = [];
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++)
    if (sil(-DOMAIN + h * (i + .5), -DOMAIN + h * (j + .5)) < 0) cells.push(j * N + i);
  for (let it = 0; it < 600; it++) for (const k of cells) u[k] += 1.9 * ((u[k - 1] + u[k + 1] + u[k - N] + u[k + N] + h * h) / 4 - u[k]);
  let mx = 0; for (const v of u) mx = Math.max(mx, v);
  for (let k = 0; k < u.length; k++) u[k] /= mx;
  return (y: number, z: number) => {
    const fx = (y + DOMAIN) / h - .5, fz = (z + DOMAIN) / h - .5;
    const i = Math.max(0, Math.min(N - 2, Math.floor(fx))), j = Math.max(0, Math.min(N - 2, Math.floor(fz)));
    const a = Math.min(1, Math.max(0, fx - i)), b = Math.min(1, Math.max(0, fz - j)), k = j * N + i;
    return (u[k] * (1 - a) + u[k + 1] * a) * (1 - b) + (u[k + N] * (1 - a) + u[k + N + 1] * a) * b;
  };
}

/** R: signed distance to the side view, G: dome, on an N by N grid over the domain (what the shader samples). */
export function silhouetteTexture(N: number, dome: (y: number, z: number) => number) {
  const out = new Float32Array(N * N * 2), h = 2 * DOMAIN / N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const y = -DOMAIN + h * (i + .5), z = -DOMAIN + h * (j + .5);
    out[(j * N + i) * 2] = sil(y, z);
    out[(j * N + i) * 2 + 1] = dome(y, z);
  }
  return out;
}

/** The cerebrum: two hemispheres, each the side view pushed out sideways by the dome. */
export function cerebrumOf(dome: (y: number, z: number) => number) {
  const hemi = (x: number, y: number, z: number) => {
    const xo = .015 + .62 * Math.pow(Math.min(1, Math.max(0, dome(y, z))), .42);
    return Math.max(sil(y, z), (x - xo) * .6, .015 - x);
  };
  return (p: Vec3) => hemi(Math.abs(p[0]), p[1], p[2]);
}

/** Thirty region centres, 15 per hemisphere, from k-means on surface samples (deterministic). */
export function regionSeeds(cerebrum: (p: Vec3) => number) {
  let rs = 20261207;
  const rnd = () => { rs = (rs * 1664525 + 1013904223) % 4294967296; return rs / 4294967296; };
  const surface = (centre: Vec3, dir: Vec3) => {
    let lo = 0, hi = 1.6;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (cerebrum(v3.add(centre, v3.mul(dir, mid))) < 0) lo = mid; else hi = mid; }
    return v3.add(centre, v3.mul(dir, lo));
  };
  const out: Vec3[] = [];
  for (const sx of [-1, 1]) {
    const centre: Vec3 = [sx * .12, -.02, .06], pts: Vec3[] = [];
    while (pts.length < 3000) {
      const z = 2 * rnd() - 1, a = 2 * Math.PI * rnd(), r = Math.sqrt(1 - z * z);
      const p = surface(centre, [r * Math.cos(a), r * Math.sin(a), z]);
      if (p[0] * sx < .05 || (p[2] < -.30 && p[0] * sx < .30)) continue;
      pts.push(p);
    }
    let cs = pts.slice(0, 15).map(p => p.slice() as Vec3);
    for (let it = 0; it < 30; it++) {
      const acc = cs.map(() => [0, 0, 0, 0]);
      for (const p of pts) {
        let b = 0, bd = 1e9;
        cs.forEach((c, i) => { const d = v3.len(v3.sub(p, c)); if (d < bd) { bd = d; b = i; } });
        acc[b][0] += p[0]; acc[b][1] += p[1]; acc[b][2] += p[2]; acc[b][3]++;
      }
      cs = acc.map((a, i) => a[3] ? surface(centre, v3.norm(v3.sub([a[0] / a[3], a[1] / a[3], a[2] / a[3]], centre))) : cs[i]);
    }
    out.push(...cs);
  }
  const e = 1e-3;
  return out.map(p => ({
    p,
    n: v3.norm([cerebrum([p[0] + e, p[1], p[2]]) - cerebrum([p[0] - e, p[1], p[2]]),
      cerebrum([p[0], p[1] + e, p[2]]) - cerebrum([p[0], p[1] - e, p[2]]),
      cerebrum([p[0], p[1], p[2] + e]) - cerebrum([p[0], p[1], p[2] - e])]),
  }));
}

/** Orthographic camera looking along dir, z kept up. */
export function camera(dirIn: Vec3, target: Vec3) {
  const dir = v3.norm(dirIn), z: Vec3 = [0, 0, 1];
  const up = v3.norm(v3.sub(z, v3.mul(dir, v3.dot(z, dir))));
  return { dir, up, right: v3.cross(dir, up), target };
}
