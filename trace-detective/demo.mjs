import { measureCoverage } from './measure-coverage.mjs';
import { traces } from './fixtures.mjs';
for (const trace of traces) {
  const result = measureCoverage(trace.spans, trace.startMs, trace.endMs);
  console.log(`${trace.id}: ${result.coveredMs} ms covered, ${result.uncoveredMs} ms uncovered, ${result.elapsedMs} ms elapsed`);
}
