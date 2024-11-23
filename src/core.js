// Eye aspect ratio (EAR) and blink counting.
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** p is six [x, y] points: p1 outer corner, p2/p3 upper lid, p4 inner corner, p5/p6 lower lid. */
export function eyeAspectRatio(p) {
  const horizontal = dist(p[0], p[3]);
  if (horizontal === 0) return 0.0;
  return (dist(p[1], p[5]) + dist(p[2], p[4])) / (2.0 * horizontal);
}

export function countBlinks(ears, fps, closeThreshold = 0.21, minFrames = 2, maxMs = 400) {
  const events = [];
  let runStart = null;
  const series = [...ears, Infinity];
  for (let i = 0; i < series.length; i++) {
    if (series[i] < closeThreshold) {
      if (runStart === null) runStart = i;
      continue;
    }
    if (runStart !== null) {
      const length = i - runStart;
      const ms = Math.floor((length * 1000.0) / fps + 0.5);
      const reopened = i < ears.length;
      if (reopened && length >= minFrames && ms <= maxMs) events.push({ start: runStart, end: i - 1, duration_ms: ms });
      runStart = null;
    }
  }
  return { blinks: events.length, events };
}
