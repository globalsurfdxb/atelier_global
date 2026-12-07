import { Zc } from "./geometry";

/**
 * The hand-drawn ground floor plan shown on the ground plane at the start of
 * the hero. Strokes are jittered polylines (seeded, so the drawing is the same
 * on every visit) revealed one after another.
 */

type Pt = [number, number];
type LineStroke = { pts: Pt[]; w: number; c: string; L?: number };
type TextStroke = { text: string; x: number; y: number; s: number; c: string; rot: number };
export type Stroke = LineStroke | TextStroke;

type LineOpts = { w?: number; c?: string; ov?: number; twice?: boolean };

export const PLAN_W = 2400;
export const PLAN_H = 1400;

export function buildPlan(): Stroke[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const jr = (a: number) => (rnd() - 0.5) * 2 * a;
  const SK: Stroke[] = [];

  function sline(x1: number, z1: number, x2: number, z2: number, o: LineOpts = {}) {
    const y1 = Zc(z1),
      y2 = Zc(z2);
    const L = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / L,
      uy = (y2 - y1) / L;
    const ov = o.ov ?? 6 + rnd() * 8;
    const ax = x1 - ux * ov * rnd(),
      ay = y1 - uy * ov * rnd(),
      bx = x2 + ux * ov,
      by = y2 + uy * ov;
    const bow = jr(Math.min(6, L * 0.01));
    const n = Math.max(4, Math.round(L / 24));
    const pts: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const b = Math.sin(Math.PI * t) * bow;
      pts.push([ax + (bx - ax) * t - uy * b + jr(0.7), ay + (by - ay) * t + ux * b + jr(0.7)]);
    }
    SK.push({ pts, w: o.w || 1.7, c: o.c || "rgba(40,40,40,.88)" });
    if (o.twice !== false && L > 40) {
      const p2 = pts.map((p): Pt => [p[0] + jr(1.2) + 0.8, p[1] + jr(1.2) + 0.6]);
      SK.push({ pts: p2, w: (o.w || 1.7) * 0.55, c: "rgba(40,40,40,.35)" });
    }
  }
  function srect(x1: number, x2: number, z1: number, z2: number, o?: LineOpts) {
    sline(x1, z1, x2, z1, o);
    sline(x2, z1, x2, z2, o);
    sline(x2, z2, x1, z2, o);
    sline(x1, z2, x1, z1, o);
  }
  function swall(x1: number, z1: number, x2: number, z2: number, t = 14) {
    if (z1 === z2) {
      sline(x1, z1 + t / 2, x2, z1 + t / 2, { w: 2.2 });
      sline(x1, z1 - t / 2, x2, z1 - t / 2, { w: 2.2 });
    } else {
      sline(x1 + t / 2, z1, x1 + t / 2, z2, { w: 2.2 });
      sline(x1 - t / 2, z1, x1 - t / 2, z2, { w: 2.2 });
    }
  }
  function scirc(x: number, z: number, r: number, o: LineOpts = {}) {
    const pts: Pt[] = [];
    const n = Math.max(12, Math.round(r));
    const s = rnd() * 6;
    for (let i = 0; i <= n + 2; i++) {
      const a = s + (i / n) * Math.PI * 2;
      const rr = r * (1 + jr(0.05));
      pts.push([x + Math.cos(a) * rr, Zc(z) + Math.sin(a) * rr]);
    }
    SK.push({ pts, w: o.w || 1.3, c: o.c || "rgba(40,40,40,.8)" });
  }
  function sarc(x: number, z: number, r: number, a0: number, a1: number) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 14; i++) {
      const a = a0 + ((a1 - a0) * i) / 14;
      pts.push([x + Math.cos(a) * r, Zc(z) + Math.sin(a) * r]);
    }
    SK.push({ pts, w: 1.1, c: "rgba(40,40,40,.6)" });
    sline(x, z, x + Math.cos(a1) * r, z + Math.sin(a1) * r, { w: 1.4, twice: false });
  }
  function label(text: string, x: number, z: number, s = 34, c = "#3a3a3a") {
    SK.push({ text, x, y: Zc(z), s, c, rot: jr(0.03) });
  }
  function tree(x: number, z: number, r: number) {
    scirc(x, z, r, { w: 1.1, c: "rgba(60,90,60,.55)" });
    scirc(x + jr(4), z + jr(4), r * 0.62, { w: 1, c: "rgba(60,90,60,.45)" });
  }
  const terra = "rgba(196,85,75,.55)";

  // Grid axes
  [312, 666, 1038, 1506, 1662, 2058].forEach((x, i) => {
    sline(x, 560, x, -840, { w: 0.9, c: terra, twice: false, ov: 0 });
    scirc(x, -870, 20, { w: 1, c: terra });
    label(String.fromCharCode(65 + i), x - 8, -860, 22, "rgba(196,85,75,.85)");
  });
  [-30, -300, -560].forEach((z, i) => {
    sline(170, z, 2330, z, { w: 0.9, c: terra, twice: false, ov: 0 });
    scirc(140, z, 20, { w: 1, c: terra });
    label(String(i + 1), 133, z + 8, 22, "rgba(196,85,75,.85)");
  });
  // External walls
  swall(312, -30, 666, -30);
  swall(312, -520, 666, -520);
  swall(312, -30, 312, -520);
  swall(666, -30, 666, -300);
  swall(1038, -120, 1038, -640);
  swall(1506, -120, 1506, -640);
  swall(1038, -640, 1506, -640);
  swall(1662, -60, 1662, -560);
  swall(2058, -60, 2058, -560);
  swall(1662, -560, 2058, -560);
  swall(666, -520, 1038, -520);
  // Glazing (thin double lines)
  (
    [
      [1050, 1494, -120],
      [1674, 2046, -60],
      [678, 1026, -300],
    ] as const
  ).forEach(([a, b, z]) => {
    sline(a, z + 4, b, z + 4, { w: 1.1, twice: false });
    sline(a, z - 4, b, z - 4, { w: 1.1, twice: false });
  });
  // Partitions
  swall(312, -300, 560, -300, 8);
  swall(480, -300, 480, -520, 8);
  swall(1270, -380, 1506, -380, 8);
  swall(1270, -380, 1270, -640, 8);
  swall(1662, -300, 1860, -300, 8);
  swall(1860, -300, 1860, -560, 8);
  swall(1930, -300, 2058, -300, 8);
  // Doors
  sarc(560, -300, 90, -Math.PI / 2, 0);
  sarc(480, -410, 80, 0, Math.PI / 2);
  sarc(1270, -460, 80, Math.PI, Math.PI * 1.5);
  sarc(1860, -300, 70, -Math.PI / 2, 0);
  // Kitchen
  srect(330, 380, -50, -280, { w: 1.2 });
  scirc(355, -120, 13);
  scirc(355, -200, 9);
  scirc(355, -235, 9);
  srect(450, 600, -130, -200, { w: 1.2 });
  label("Kitchen", 420, -250);
  // Bath + laundry
  srect(330, 460, -470, -505, { w: 1.1 });
  scirc(440, -330, 12);
  srect(330, 375, -320, -360, { w: 1.1 });
  label("Bath", 350, -420, 30);
  srect(500, 650, -480, -505, { w: 1.1 });
  label("Laundry", 505, -420, 28);
  // Dining
  srect(760, 940, -370, -450, { w: 1.2 });
  [790, 850, 910].forEach((x) => {
    scirc(x, -352, 11);
    scirc(x, -468, 11);
  });
  label("Dining", 800, -490, 32);
  label("Covered terrace", 705, -170, 28);
  srect(720, 780, -210, -260, { w: 1 });
  srect(820, 880, -210, -260, { w: 1 });
  // Living + stair
  srect(1080, 1250, -180, -210, { w: 1.2 });
  srect(1080, 1110, -210, -330, { w: 1.2 });
  srect(1140, 1220, -240, -300, { w: 1.1 });
  for (let i = 0; i < 11; i++) sline(1300 + i * 18, -400, 1300 + i * 18, -520, { w: 1, twice: false, ov: 2 });
  srect(1300, 1498, -400, -520, { w: 1.2 });
  sline(1310, -460, 1480, -460, { w: 1, twice: false });
  label("Living", 1110, -410, 40);
  label("Double height", 1090, -370, 22, "#7a746c");
  label("Stair", 1360, -545, 24);
  label("Courtyard", 1515, -330, 24);
  tree(1584, -260, 26);
  // Bedroom suite
  srect(1720, 1850, -110, -250, { w: 1.2 });
  srect(1730, 1840, -110, -140, { w: 1 });
  srect(1690, 1715, -110, -140, { w: 1 });
  srect(1855, 1880, -110, -140, { w: 1 });
  label("Bedroom", 1890, -200, 34);
  srect(1690, 1840, -330, -350, { w: 1 });
  srect(1690, 1840, -520, -540, { w: 1 });
  label("Dressing", 1700, -430, 28);
  srect(1890, 2040, -500, -545, { w: 1.1 });
  scirc(2010, -340, 12);
  srect(1900, 1950, -330, -370, { w: 1 });
  label("Bath", 1920, -440, 30);
  // Pool, deck, garden, entry
  srect(1032, 1728, 110, 380, { w: 1.6 });
  srect(1052, 1708, 130, 360, { w: 0.9 });
  for (let x = 1090; x < 1690; x += 48) sline(x, 150, x + 40, 340, { w: 0.7, c: "rgba(70,110,140,.35)", twice: false, ov: 0 });
  label("Pool", 1330, 265, 40, "#4f6f86");
  label("Deck", 820, 160, 30);
  srect(200, 2300, 460, -780, { w: 1, c: "rgba(40,40,40,.4)" });
  tree(330, 250, 46);
  tree(450, 330, 30);
  tree(2150, 190, 52);
  tree(2220, 330, 34);
  tree(250, -700, 40);
  tree(2230, -690, 44);
  sline(520, 400, 520, 40, { w: 1.3, twice: false });
  sline(500, 70, 520, 40, { w: 1.3, twice: false });
  sline(540, 70, 520, 40, { w: 1.3, twice: false });
  label("Entry", 540, 300, 28);
  // North arrow + title
  scirc(2160, -760, 34, { w: 1.2 });
  sline(2160, -720, 2160, -800, { w: 1.4, twice: false });
  sline(2145, -775, 2160, -800, { w: 1.2, twice: false });
  sline(2175, -775, 2160, -800, { w: 1.2, twice: false });
  label("N", 2152, -815, 24);
  label("Ground floor plan", 1830, 425, 36, "#2f2f2f");
  sline(1830, 437, 2200, 437, { w: 1.2, twice: false, c: terra });

  return SK;
}

/** Draws the plan up to progress t (0–1) onto a PLAN_W × PLAN_H canvas. */
export function drawPlan(cx: CanvasRenderingContext2D, SK: Stroke[], t: number, font: string) {
  cx.clearRect(0, 0, PLAN_W, PLAN_H);
  cx.lineCap = "round";
  cx.lineJoin = "round";
  const N = SK.length,
    head = t * N * 1.08;
  for (let i = 0; i < N; i++) {
    const s = SK[i];
    const k = Math.min(1, Math.max(0, head - i));
    if (k <= 0) break;
    if ("text" in s) {
      cx.save();
      cx.globalAlpha = k;
      cx.translate(s.x, s.y);
      cx.rotate(s.rot);
      cx.font = `${s.s}px ${font}`;
      cx.fillStyle = s.c;
      cx.fillText(s.text, 0, 0);
      cx.restore();
      continue;
    }
    cx.strokeStyle = s.c;
    cx.lineWidth = s.w;
    cx.beginPath();
    const m = Math.max(1, Math.ceil((s.pts.length - 1) * k));
    cx.moveTo(s.pts[0][0], s.pts[0][1]);
    for (let j = 1; j <= m; j++) cx.lineTo(s.pts[j][0], s.pts[j][1]);
    cx.stroke();
  }
}
