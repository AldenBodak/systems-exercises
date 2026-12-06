// Starter: adds durations and returns raw ranges without clipping or merging.
export function measureCoverage(spans, windowStartMs, windowEndMs) {
  const isTime = value => Number.isSafeInteger(value) && value >= 0;
  if (!Array.isArray(spans) || !isTime(windowStartMs) || !isTime(windowEndMs)
    || windowEndMs < windowStartMs) return null;
  const ranges = spans.filter(span => span && typeof span === 'object'
    && isTime(span.startMs) && isTime(span.endMs) && span.endMs >= span.startMs)
    .map(span => [span.startMs, span.endMs]);
  const elapsedMs = windowEndMs - windowStartMs;
  const coveredMs = ranges.reduce((sum, [start, end]) => sum + (end - start), 0);
  return { elapsedMs, coveredMs, uncoveredMs: elapsedMs - coveredMs, ranges };
}
