export type Point = [number, number, number];

export const POINT_COUNT = 1026;

type Vector = [number, number, number];

const normalize = (v: Vector): Vector => {
  const length = Math.hypot(v[0], v[1], v[2]) || 1;

  return [v[0] / length, v[1] / length, v[2] / length];
};

const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

// A (2, 3) torus knot.
const knotCurve = (u: number): Vector => {
  const radius = 0.55 + 0.28 * Math.cos(3 * u);

  return [
    radius * Math.cos(2 * u),
    -0.48 * Math.sin(3 * u),
    radius * Math.sin(2 * u),
  ];
};

/**
 * A thin tube around a torus knot: rings of 6 points spaced evenly by arc
 * length, every other ring rotated half a step so the points pack like a
 * honeycomb. 171 rings × 6 points = POINT_COUNT.
 */
export function createKnot(): Point[] {
  const samples = 6000;
  const lengths = [0];
  const curve: Vector[] = [knotCurve(0)];

  for (let i = 1; i <= samples; i++) {
    const point = knotCurve((i / samples) * Math.PI * 2);
    const previous = curve[i - 1];

    lengths.push(
      lengths[i - 1] +
        Math.hypot(
          point[0] - previous[0],
          point[1] - previous[1],
          point[2] - previous[2],
        ),
    );
    curve.push(point);
  }

  const total = lengths[samples];
  const rings = 171;
  const perRing = 6;
  const tube = 0.03;
  const points: Point[] = [];
  let sample = 0;

  for (let ring = 0; ring < rings; ring++) {
    const target = (ring / rings) * total;

    while (lengths[sample + 1] < target) sample++;

    const u = (sample / samples) * Math.PI * 2;
    const center = knotCurve(u);
    const ahead = knotCurve(u + 0.001);
    const tangent = normalize([
      ahead[0] - center[0],
      ahead[1] - center[1],
      ahead[2] - center[2],
    ]);
    const normal = normalize(cross(tangent, [0, 1, 0]));
    const binormal = cross(tangent, normal);

    for (let k = 0; k < perRing; k++) {
      const angle =
        (k / perRing) * Math.PI * 2 + (ring % 2) * (Math.PI / perRing);
      const cos = Math.cos(angle) * tube;
      const sin = Math.sin(angle) * tube;

      points.push([
        center[0] + normal[0] * cos + binormal[0] * sin,
        center[1] + normal[1] * cos + binormal[1] * sin,
        center[2] + normal[2] * cos + binormal[2] * sin,
      ]);
    }
  }

  return points;
}

/**
 * An octahedron drawn as an exact lattice: every integer point with
 * |x| + |y| + |z| = 16 (4 · 16² + 2 = POINT_COUNT), sorted top to bottom so
 * transitions rebuild it from the top.
 */
export function createCrystal(): Point[] {
  const n = 16;
  const scale = 0.62 / n;
  const points: Point[] = [];

  for (let x = -n; x <= n; x++) {
    for (let y = -n; y <= n; y++) {
      const z = n - Math.abs(x) - Math.abs(y);

      if (z < 0) continue;

      points.push([x * scale, y * scale * 1.15, z * scale]);

      if (z > 0) points.push([x * scale, y * scale * 1.15, -z * scale]);
    }
  }

  return points.sort((a, b) => b[1] - a[1]);
}

/** Every point at the center: the trace left when there is no answer. */
export function createSpark(): Point[] {
  return Array.from({ length: POINT_COUNT }, () => [0, 0, 0] as Point);
}

/**
 * The points needed to write `text` flat on the screen, left to right.
 * Returns null when the browser cannot rasterize text (no 2D canvas).
 */
export function createText(text: string, fontFamily: string): Point[] | null {
  if (typeof document === "undefined" || text.trim() === "") return null;

  const canvas = document.createElement("canvas");
  const width = 1200;
  const height = 300;

  canvas.width = width;
  canvas.height = height;

  let context: CanvasRenderingContext2D | null = null;

  try {
    context = canvas.getContext("2d");
  } catch {
    return null;
  }

  if (!context) return null;

  context.font = `600 120px ${fontFamily}`;

  const measured = context.measureText(text).width || 1;
  const fontSize = Math.min(120, (120 * (width * 0.92)) / measured);

  context.font = `600 ${fontSize}px ${fontFamily}`;
  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, width / 2, height / 2);

  const textWidth = context.measureText(text).width || 1;
  const data = context.getImageData(0, 0, width, height).data;
  let pixels: Array<[number, number]> = [];

  for (let step = 8; step >= 2; step--) {
    pixels = [];

    for (let y = 0; y < height; y += step) {
      const offset = (y / step) % 2 ? step / 2 : 0;

      for (let x = offset; x < width; x += step) {
        const alpha = data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3];

        if (alpha > 128) pixels.push([x, y]);
      }
    }

    if (pixels.length >= POINT_COUNT) break;
  }

  if (pixels.length === 0) return null;

  // Fit the line to 1.7 world units, about the width of the other figures.
  const unit = textWidth / 1.7;

  return Array.from({ length: POINT_COUNT }, (_, i) => {
    const [x, y] = pixels[Math.floor((i / POINT_COUNT) * pixels.length)];

    return [(x - width / 2) / unit, (y - height / 2) / unit, 0] as Point;
  }).sort((a, b) => a[0] - b[0]);
}

/** Parses #rgb or #rrggbb; anything else returns the fallback. */
export function parseHexColor(
  value: string,
  fallback: [number, number, number],
): [number, number, number] {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(value.trim());

  if (!match) return fallback;

  const hex =
    match[1].length === 3
      ? match[1]
          .split("")
          .map((digit) => digit + digit)
          .join("")
      : match[1];

  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ];
}
