// Color rules for the Paganini technique map. These match the original heatmap:
// a red-to-green scale for individual scores, and a teal ramp for coverage sums.

/** Coverage sums reach full teal at this value. */
export const SUM_FULL_AT = 10;

/** Individual score, 0 to 10: hue 0 (red) through 120 (green). */
export function scoreColor(value: number): string {
  return `hsl(${(value / 10) * 120}, 75%, 52%)`;
}

/** Ink text on the bright middle and greens, white on the reds. */
export function scoreText(value: number): string {
  return value >= 6 ? "#0e0e10" : "#ffffff";
}

/**
 * Coverage sum cell. When every caprice is selected, the row goes black.
 * Text turns white only on the darkest teals, where it has enough contrast.
 */
export function sumStyle(sum: number, allSelected: boolean): { background: string; color: string } {
  if (allSelected) return { background: "#000", color: "#fff" };
  const t = Math.max(0, Math.min(1, sum / SUM_FULL_AT));
  return {
    background: `hsl(186, ${28 + t * 28}%, ${90 - t * 62}%)`,
    color: t >= 0.75 ? "#fff" : "#0e0e10",
  };
}
