/** @param {unknown} value @returns {value is number} */
const isTime = value => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

/**
 * Union of selected half-open intervals inside one same-clock request window.
 * @param {unknown} spans
 * @param {unknown} windowStartMs
 * @param {unknown} windowEndMs
 * @returns {{ elapsedMs: number, coveredMs: number, uncoveredMs: number, ranges: Array<[number, number]> } | null}
 */
export function measureCoverage(spans, windowStartMs, windowEndMs) {
  if (!Array.isArray(spans) || !isTime(windowStartMs) || !isTime(windowEndMs)
    || windowEndMs < windowStartMs) return null;
  /** @type {Array<[number, number]>} */
  const clipped = [];
  for (const span of spans) {
    if (span === null || typeof span !== 'object' || !isTime(span.startMs)
      || !isTime(span.endMs) || span.endMs < span.startMs) continue;
    const start = Math.max(windowStartMs, span.startMs);
    const end = Math.min(windowEndMs, span.endMs);
    if (start < end) clipped.push([start, end]);
  }
  clipped.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  /** @type {Array<[number, number]>} */
  const ranges = [];
  for (const [start, end] of clipped) {
    const previous = ranges[ranges.length - 1];
    if (previous && start <= previous[1]) previous[1] = Math.max(previous[1], end);
    else ranges.push([start, end]);
  }
  const elapsedMs = windowEndMs - windowStartMs;
  const coveredMs = ranges.reduce((total, [start, end]) => total + (end - start), 0);
  return { elapsedMs, coveredMs, uncoveredMs: elapsedMs - coveredMs, ranges };
}
