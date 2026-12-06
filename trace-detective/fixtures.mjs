// Authored synthetic timings on one monotonic clock, not measured performance.
/**
 * @param {string} id
 * @param {string} label
 * @param {string} kind
 * @param {number} startMs
 * @param {number} endMs
 * @param {string} outcome
 * @param {string} detail
 * @param {string} parentId
 * @param {string} operation
 * @param {number} attempt
 */
const span = (id, label, kind, startMs, endMs, outcome, detail, parentId = 'request', operation = id, attempt = 1) =>
  ({ id, label, kind, startMs, endMs, outcome, detail, parentId, operation, attempt });
export const scopes = [{ id: 'all', label: 'All recorded work' }, { id: 'search', label: 'Lookups only' }, { id: 'model', label: 'Model attempts only' }, { id: 'tool', label: 'Tool spans only' }];
export const defaultSelection = { trace: 'overlap', scope: 'all', spanId: 'lookup-handbook' };
export const traces = [
  {
    id: 'overlap', label: 'Parallel lookups', startMs: 0, endMs: 1600,
    question: 'Two lookups overlap before a fictional reply is drafted. How much of the request window do the recorded spans cover?',
    observation: 'The two lookups share 300 ms. Adding their durations counts that shared time twice. Their union counts each moment once.',
    limit: 'This trace records when the operations were open. It does not measure CPU use or establish which lookup constrained the reply.',
    spans: [
      span('lookup-handbook', 'Read workshop handbook', 'search', 100, 700, 'completed', 'The fictional handbook lookup returned three passages.'),
      span('lookup-hours', 'Read opening hours', 'search', 100, 400, 'completed', 'A second fictional lookup ran during part of the handbook lookup.'),
      span('draft', 'Draft a reply', 'model', 800, 1400, 'completed', 'The scripted model attempt produced a fictional draft. No model was contacted.'),
    ],
  },
  {
    id: 'retries', label: 'A repeated model attempt', startMs: 0, endMs: 2200,
    question: 'A fictional model call fails and is tried again. Keep both attempts visible while measuring the time they cover.',
    observation: 'The two model spans share an operation label but have distinct attempt numbers. The 300 ms between them is an authored retry wait, with no work span covering it.',
    limit: 'The retry wait is supplied by this fictional scenario. In an unfamiliar trace, an uncovered interval alone would not establish why the application waited.',
    spans: [
      span('draft-1', 'Draft reply / attempt 1', 'model', 100, 600, 'failed', 'The first scripted attempt ended with a transient failure.', 'request', 'draft-reply', 1),
      span('draft-2', 'Draft reply / attempt 2', 'model', 900, 1500, 'completed', 'The second scripted attempt completed after the authored retry wait.', 'request', 'draft-reply', 2),
      span('format', 'Format the response', 'tool', 1600, 2000, 'completed', 'A fictional formatter prepared the draft for display.'),
    ],
  },
  {
    id: 'nested', label: 'A parent and its children', startMs: 0, endMs: 1500,
    question: 'A tool span contains a lookup and a model attempt. What happens if you add the parent duration to both children?',
    observation: 'The 1200 ms tool span already contains its 300 ms lookup and 600 ms model child. Their combined duration is 2100 ms, but their union covers 1200 ms.',
    limit: 'Parent-child structure shows recorded nesting, not CPU time or a complete dependency graph. The longest span is not automatically a fixable bottleneck.',
    spans: [
      span('compose', 'Compose a workshop answer', 'tool', 100, 1300, 'completed', 'The parent tool span stays open while its recorded child operations run.'),
      span('child-lookup', 'Read a workshop note', 'search', 300, 600, 'completed', 'This child lookup is nested inside the compose tool.', 'compose'),
      span('child-draft', 'Draft the answer', 'model', 500, 1100, 'completed', 'This child model span overlaps the lookup and remains inside the parent tool.', 'compose'),
    ],
  },
  {
    id: 'gaps', label: 'Gaps in the recorded work', startMs: 0, endMs: 1800,
    question: 'Only two work spans are included. What can you say about the rest of the request window?',
    observation: 'The selected spans cover 600 ms of an 1800 ms request. The remaining 1200 ms has no selected span covering it.',
    limit: 'Uncovered time may include uninstrumented work, waiting, or missing spans. This excerpt does not identify which explanation applies.',
    spans: [
      span('read-note', 'Read a workshop note', 'search', 100, 300, 'completed', 'The fictional note lookup occupies the first recorded work interval.'),
      span('late-draft', 'Draft a reply', 'model', 1100, 1500, 'completed', 'The next recorded work begins much later. No cause is supplied for the gap.'),
    ],
  },
];
