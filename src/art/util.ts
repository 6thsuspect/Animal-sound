export function shade(hex: string, amt: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = n >> 16;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  return "#" + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
}

export function isLight(hex: string): boolean {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = n >> 16;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 165;
}

export type Pt = [number, number];

/** Shrinks a triangle towards its centroid. */
export function shrink(p: [Pt, Pt, Pt], k: number): [Pt, Pt, Pt] {
  const cx = (p[0][0] + p[1][0] + p[2][0]) / 3;
  const cy = (p[0][1] + p[1][1] + p[2][1]) / 3;
  return p.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]) as [Pt, Pt, Pt];
}

export const triPath = (p: [Pt, Pt, Pt]) =>
  `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} L${p[1][0].toFixed(1)} ${p[1][1].toFixed(1)} L${p[2][0].toFixed(1)} ${p[2][1].toFixed(1)} Z`;

/** Shared glossy cartoon eye. */
export const EYE_DARK = "#1d1b2a";
