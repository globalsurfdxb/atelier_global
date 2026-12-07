import type { SketchModel, Vec3 } from "./types";

type Jitter = [number, number, number, number];
type Hatch = { a: Vec3; b: Vec3; t: number; k: number };
type Face = { v: number[]; n: Vec3; c: Vec3; dens: number; hatch: Hatch[] };
type Edge = { a: number; b: number; f: [number, number]; o: number; j: Jitter; dbl: boolean };
type Detail = { a: Vec3; b: Vec3; box: number; face: number; o: number; j: Jitter };
type BuiltBox = { V: Vec3[]; faces: Face[]; edges: Edge[]; tier: number; c: Vec3; details: Detail[] };

export type BuiltSketch = { boxes: BuiltBox[]; ground: Detail[]; nEdge: number; nDet: number; target: Vec3 };

export type SketchDrawOptions = {
  w: number;
  h: number;
  dpr: number;
  yaw: number;
  pitch: number;
  dist: number;
  f: number;
  cx: number;
  cy: number;
  target: Vec3;
  pA: number;
  pB: number;
  color: string;
  bg: string;
  ha?: number;
};

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec3): Vec3 => {
  const l = Math.sqrt(dot(a, a)) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

const FACES: { v: number[]; n: Vec3; ax: "x" | "y" }[] = [
  { v: [0, 1, 2, 3], n: [0, 0, -1], ax: "y" },
  { v: [5, 4, 7, 6], n: [0, 0, 1], ax: "y" },
  { v: [4, 0, 3, 7], n: [-1, 0, 0], ax: "y" },
  { v: [1, 5, 6, 2], n: [1, 0, 0], ax: "y" },
  { v: [4, 5, 1, 0], n: [0, -1, 0], ax: "x" },
  { v: [3, 2, 6, 7], n: [0, 1, 0], ax: "x" },
];
const EDGES = [
  [0, 1, 0, 4], [1, 2, 0, 3], [2, 3, 0, 5], [3, 0, 0, 2],
  [4, 5, 1, 4], [5, 6, 1, 3], [6, 7, 1, 5], [7, 4, 1, 2],
  [0, 4, 2, 4], [1, 5, 3, 4], [2, 6, 3, 5], [3, 7, 2, 5],
];

export function buildSketch(model: SketchModel): BuiltSketch {
  const r = rng(model.seed || 7);
  const LIGHT = norm(model.light || [-0.45, 0.72, -0.53]);
  const boxes: BuiltBox[] = [];
  let order = 0;
  let dorder = 0;

  model.boxes.forEach((b) => {
    const [x0, x1, y0, y1, z0, z1] = b;
    const o = b[6] || {};
    const V: Vec3[] = [
      [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
      [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
    ];
    const faces: Face[] = FACES.map((f) => {
      const c: Vec3 = [0, 0, 0];
      f.v.forEach((k) => {
        c[0] += V[k][0] / 4;
        c[1] += V[k][1] / 4;
        c[2] += V[k][2] / 4;
      });
      const shade = 1 - Math.max(0, dot(f.n, LIGHT));
      let dens = Math.max(0, (shade - 0.4) / 0.6) * (o.tone === undefined ? 1 : o.tone);
      if (f.ax === "y") dens = Math.max(dens, 0.14);
      const hatch: Hatch[] = [];
      if (dens > 0.05 && !o.nohatch) {
        const A = V[f.v[0]];
        const B = V[f.v[1]];
        const C = V[f.v[2]];
        const D = V[f.v[3]];
        const spanU = Math.sqrt(dot(sub(B, A), sub(B, A)));
        const nLines = Math.round(dens * spanU * (o.hd || 6.5));
        for (let i = 0; i < nLines; i++) {
          const u = r();
          const v0 = r() * 0.22 * r();
          const v1 = 1 - r() * 0.22 * r();
          const p0 = lerp3(lerp3(A, B, u), lerp3(D, C, u), v0);
          const p1 = lerp3(lerp3(A, B, u + (r() - 0.5) * 0.012), lerp3(D, C, u + (r() - 0.5) * 0.012), v1);
          hatch.push({ a: p0, b: p1, t: r(), k: 0.55 + r() * 0.45 });
        }
        if (dens > 0.6) {
          const nX = Math.round((dens - 0.6) * spanU * 5);
          for (let x = 0; x < nX; x++) {
            const ua = r() * 0.85;
            const ub = ua + 0.14 + r() * 0.02;
            const va = r() * 0.55;
            const vb = va + 0.42 + r() * 0.04;
            hatch.push({
              a: lerp3(lerp3(A, B, ua), lerp3(D, C, ua), va),
              b: lerp3(lerp3(A, B, ub), lerp3(D, C, ub), vb),
              t: 0.5 + r() * 0.5,
              k: 0.22 + r() * 0.2,
            });
          }
        }
      }
      return { v: f.v, n: f.n, c, dens, hatch };
    });
    const edges: Edge[] = EDGES.map((e) => ({
      a: e[0],
      b: e[1],
      f: [e[2], e[3]],
      o: order++,
      j: [r(), r(), r(), r()],
      dbl: r() < 0.5,
    }));
    boxes.push({ V, faces, edges, tier: o.tier || 1, c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], details: [] });
  });

  const nEdge = order;
  const ground: Detail[] = [];
  model.details.forEach((d) => {
    const item: Detail = { a: d[0], b: d[1], box: d[2], face: d[3], o: dorder++, j: [r(), r(), r(), r()] };
    if (d[2] < 0) ground.push(item);
    else boxes[d[2]].details.push(item);
  });

  return { boxes, ground, nEdge, nDet: dorder, target: model.target[0] };
}

function camera(target: Vec3, yaw: number, pitch: number, dist: number) {
  const cy = Math.cos(pitch);
  const cam: Vec3 = [target[0] + dist * Math.sin(yaw) * cy, target[1] + dist * Math.sin(pitch), target[2] - dist * Math.cos(yaw) * cy];
  const fw = norm(sub(target, cam));
  const rt = norm(cross([0, 1, 0], fw));
  const up = cross(fw, rt);
  return { cam, fw, rt, up };
}

export function drawSketch(ctx: CanvasRenderingContext2D, S: BuiltSketch, o: SketchDrawOptions) {
  const C = camera(o.target || S.target, o.yaw, o.pitch, o.dist);
  const F = o.f * o.w;
  const P = (p: Vec3): Vec3 => {
    const d = sub(p, C.cam);
    const z = dot(d, C.fw);
    return [o.w * o.cx + (F * dot(d, C.rt)) / z, o.h * o.cy - (F * dot(d, C.up)) / z, z];
  };
  const s = o.w / 300;
  ctx.setTransform(o.dpr, 0, 0, o.dpr, 0, 0);
  ctx.clearRect(0, 0, o.w, o.h);
  ctx.lineCap = "round";
  ctx.strokeStyle = o.color;

  const seg = (a: number[], b: number[], t: number, ov: number, jit: number, width: number, alpha: number, jj: Jitter) => {
    if (t <= 0) return;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const L = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / L;
    const uy = dy / L;
    const o0 = ov * (0.4 + jj[0] * 0.8);
    const o1 = ov * (0.4 + jj[1] * 0.8);
    const sx = a[0] - ux * o0 + (jj[2] - 0.5) * jit;
    const sy = a[1] - uy * o0 + (jj[3] - 0.5) * jit;
    const ex = b[0] + ux * o1;
    const ey = b[1] + uy * o1;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (ex - sx) * t, sy + (ey - sy) * t);
    ctx.stroke();
  };
  const local = (p: number, i: number, count: number, span: number) =>
    Math.max(0, Math.min(1, (p - (i / Math.max(1, count)) * (1 - span)) / span));

  // ground lines
  S.ground.forEach((g) => {
    const t = local(o.pB, g.o, S.nDet, 0.45);
    if (t > 0) seg(P(g.a), P(g.b), t, 3 * s, 0.8 * s, 0.7 * s, 0.55, g.j);
  });

  const order = S.boxes
    .map((b, i) => ({ i, z: dot(sub(b.c, C.cam), C.fw) }))
    .sort((a, b) => b.z - a.z);

  order.forEach((it) => {
    const B = S.boxes[it.i];
    const PV = B.V.map(P);
    const front = B.faces.map((f) => dot(f.n, sub(C.cam, f.c)) > 0);

    const facePath = (f: Face) => {
      ctx.beginPath();
      f.v.forEach((k, idx) => {
        if (idx) ctx.lineTo(PV[k][0], PV[k][1]);
        else ctx.moveTo(PV[k][0], PV[k][1]);
      });
      ctx.closePath();
    };

    // faces
    ctx.globalAlpha = 1;
    ctx.fillStyle = o.bg;
    B.faces.forEach((f, fi) => {
      if (!front[fi]) return;
      facePath(f);
      ctx.fill();
    });

    // shading
    if (o.pB > 0) {
      B.faces.forEach((f, fi) => {
        if (!front[fi] || !f.hatch.length) return;
        ctx.save();
        facePath(f);
        ctx.clip();
        ctx.lineWidth = 0.55 * s;
        f.hatch.forEach((h) => {
          const t = Math.max(0, Math.min(1, (o.pB - h.t * 0.55) / 0.45));
          if (t <= 0) return;
          const a = P(h.a);
          const b = P(h.b);
          ctx.globalAlpha = (0.12 + 0.5 * f.dens) * h.k * (o.ha || 1);
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
          ctx.stroke();
        });
        ctx.restore();
      });
    }

    // edges
    B.edges.forEach((e) => {
      if (!front[e.f[0]] && !front[e.f[1]]) return;
      const t = local(o.pA, e.o, S.nEdge, 0.4);
      if (t <= 0) return;
      const w = (B.tier === 1 ? 1.15 : 0.85) * s;
      seg(PV[e.a], PV[e.b], t, (B.tier === 1 ? 4 : 2.5) * s, 0.8 * s, w, B.tier === 1 ? 0.95 : 0.8, e.j);
      if (e.dbl && B.tier === 1 && o.pB > 0) {
        const a = PV[e.a];
        const b = PV[e.b];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const L = Math.sqrt(dx * dx + dy * dy) || 1;
        const nx = (-dy / L) * 1.3 * s;
        const ny = (dx / L) * 1.3 * s;
        const a2 = [a[0] + dx * 0.08 + nx, a[1] + dy * 0.08 + ny];
        const b2 = [a[0] + dx * (0.85 + e.j[0] * 0.15) + nx * 1.4, a[1] + dy * (0.85 + e.j[0] * 0.15) + ny * 1.4];
        seg(a2, b2, Math.min(1, o.pB * 1.6) * t, 0, 0.6 * s, 0.6 * s, 0.32, e.j);
      }
    });

    // details
    B.details.forEach((d) => {
      if (d.face >= 0 && !front[d.face]) return;
      const t = local(o.pB, d.o, S.nDet, 0.45);
      if (t > 0) seg(P(d.a), P(d.b), t, 2.5 * s, 0.6 * s, 0.7 * s, 0.75, d.j);
    });
  });
  ctx.globalAlpha = 1;
}
