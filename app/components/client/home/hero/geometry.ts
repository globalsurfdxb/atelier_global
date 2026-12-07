/**
 * Hero geometry, in the pixel space of the hero photograph (IW × IH).
 * The 3D massing model and the floor plan are both laid out in this space so
 * that the final camera frame lines up with the photograph.
 */

export const IW = 2400;
export const IH = 1243;

/** Ground line of the building in the photograph, as a 3D y value. */
export const GY = IH - 1140;
/** Photograph y (top-down) → 3D y (bottom-up). */
export const toY = (yi: number) => IH - yi;
/** Plan depth (z) → plan canvas y. */
export const Zc = (z: number) => z + 900;

/** Solid volumes: [x1, x2, imgY1, imgY2, zFront, zBack]. */
export const VOL: [number, number, number, number, number, number][] = [
  [286, 996, 288, 816, 0, -520],
  [312, 666, 816, 1134, -30, -520],
  [708, 1116, 756, 870, 90, -160],
  [1038, 1506, 588, 1134, -120, -640],
  [1008, 1908, 426, 480, -80, -700],
  [1662, 1848, 462, 588, -420, -700],
  [1512, 2142, 522, 828, -20, -560],
  [1662, 2058, 882, 1134, -60, -560],
  [1704, 2196, 816, 882, 70, -300],
  [200, 2300, 1128, 1140, 460, -780],
];
// Roof fins.
for (let i = 0; i < 9; i++) {
  const x = 1050 + i * 46;
  VOL.push([x, x + 14, 480, 590, -110, -520]);
}

/** Glazing panes: [x1, x2, imgY1, imgY2, z]. */
export const GLASS: [number, number, number, number, number][] = [
  [348, 526, 426, 762, 1],
  [738, 948, 426, 762, 1],
  [1050, 1494, 620, 1128, -119],
  [1758, 2100, 564, 822, -19],
  [1782, 2016, 882, 1128, -59],
  [666, 1038, 888, 1128, -300],
];
