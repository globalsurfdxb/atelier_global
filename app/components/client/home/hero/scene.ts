import * as THREE from "three";
import { GLASS, GY, IH, IW, VOL, toY } from "./geometry";
import { PLAN_H, PLAN_W, buildPlan, drawPlan } from "./plan";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);

export type HeroScene = {
  /** v: hero progress (0–3). planT: how much of the plan is drawn (0–1). */
  render: (v: number, planT: number) => void;
  resize: () => void;
  dispose: () => void;
};

/**
 * The plan lies on the ground; as v goes 0 → 1 the camera tilts from a top
 * view to the front elevation while the massing model extrudes out of the
 * plan. Returns null when WebGL is unavailable.
 */
export function createHeroScene(canvas: HTMLCanvasElement, stage: HTMLElement, font: string): HeroScene | null {
  let r: THREE.WebGLRenderer;
  try {
    r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  // Match the flat, unmanaged colour of the original concept (three r128 defaults).
  THREE.ColorManagement.enabled = false;
  r.outputColorSpace = THREE.LinearSRGBColorSpace;
  r.setPixelRatio(Math.min(1.5, devicePixelRatio));

  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 9000);
  // Intensities × π: modern three uses physically based light units.
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d4cc, 0.85 * Math.PI));
  const dl = new THREE.DirectionalLight(0xffffff, 0.55 * Math.PI);
  dl.position.set(-0.6, 1, 0.8);
  scene.add(dl);

  const bld = new THREE.Group();
  bld.position.y = GY;
  scene.add(bld);
  const mSolid = new THREE.MeshLambertMaterial({ color: 0xf6f4f0, transparent: true });
  const mGlass = new THREE.MeshLambertMaterial({ color: 0xcfc8bf, transparent: true });
  const mEdge = new THREE.LineBasicMaterial({ color: 0x3a3a3a, transparent: true });
  const mats = [mSolid, mGlass, mEdge];
  const geos: THREE.BufferGeometry[] = [];

  const add = (x1: number, x2: number, y1: number, y2: number, z1: number, z2: number, mat: THREE.Material) => {
    const g = new THREE.BoxGeometry(x2 - x1, y2 - y1, z1 - z2);
    const eg = new THREE.EdgesGeometry(g);
    geos.push(g, eg);
    const m = new THREE.Mesh(g, mat);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2 - GY, (z1 + z2) / 2);
    bld.add(m);
    m.add(new THREE.LineSegments(eg, mEdge));
  };
  VOL.forEach((v) => add(v[0], v[1], toY(v[3]), toY(v[2]), v[4], v[5], mSolid));
  GLASS.forEach((g) => add(g[0], g[1], toY(g[3]), toY(g[2]), g[4] + 2, g[4] - 4, mGlass));

  // The plan is drawn into a canvas texture on the ground plane.
  const cv = document.createElement("canvas");
  cv.width = PLAN_W;
  cv.height = PLAN_H;
  const ctx = cv.getContext("2d")!;
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 8;
  const planeGeo = new THREE.PlaneGeometry(PLAN_W, PLAN_H);
  const planeMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.set(1200, GY + 0.5, -200);
  scene.add(plane);

  const SK = buildPlan();
  const paint = (t: number) => {
    drawPlan(ctx, SK, t, font);
    tex.needsUpdate = true;
  };
  paint(0);

  let last = -1,
    lastPlan = -1;
  let disposed = false;

  function resize() {
    const W = stage.clientWidth,
      H = stage.clientHeight;
    r.setSize(W, H, false);
    const sc = Math.max(W / IW, H / IH);
    const w = W / sc,
      h = H / sc;
    cam.left = -w / 2;
    cam.right = w / 2;
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.updateProjectionMatrix();
    last = -1;
  }
  resize();

  // Repaint the plan labels once the sketch font has loaded.
  const fontFamily = font.split(",")[0].trim();
  document.fonts?.load(`30px ${fontFamily}`).then(() => {
    lastPlan = -1;
  });

  function render(v: number, planT: number) {
    if (disposed) return;
    if (Math.abs(v - last) < 1e-4 && planT === lastPlan) return;
    last = v;
    if (planT !== lastPlan) {
      paint(planT);
      lastPlan = planT;
    }
    const c = ease(seg(v, 0, 0.9));
    const th = lerp((Math.PI / 2) * 0.999, 0, c);
    const px = 1200,
      py = lerp(GY, IH / 2, c),
      pz = lerp(-330, 0, c);
    cam.position.set(px, py + Math.sin(th) * 4000, pz + Math.cos(th) * 4000);
    cam.up.set(0, Math.cos(th), -Math.sin(th));
    cam.lookAt(px, py, pz);
    cam.zoom = lerp(0.74, 1, c);
    cam.updateProjectionMatrix();
    const ex = ease(seg(v, 0.15, 1));
    bld.scale.y = Math.max(0.001, ex);
    bld.visible = ex > 0.002;
    mats.forEach((m) => (m.opacity = Math.min(1, ex * 3)));
    planeMat.opacity = 1 - ease(seg(v, 0.5, 1)) * 0.8;
    r.render(scene, cam);
  }

  function dispose() {
    disposed = true;
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    planeGeo.dispose();
    planeMat.dispose();
    tex.dispose();
    r.dispose();
  }

  return { render, resize, dispose };
}
