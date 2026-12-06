// Independent fictional records. No real people, logs, or incident details.
const record = (id, source, requestId, event, outcome, reported, observed, message) =>
  ({ id, source, requestId, event, outcome, reported, observed, message });

export const requests = ['req-41', 'req-42'];
export const defaultSelection = { scenario: 'late', requestId: 'req-41', source: 'all', order: 'observed' };
export const scenarios = [
  {
    id: 'late', label: 'A late completion record',
    question: 'A visitor saw a timeout while exporting the fictional workshop notebook. What outcome do the available records report?',
    coverage: 'This excerpt includes both gateway and exporter records. The exporter batch reached the collector later.',
    clockNote: 'Source clocks have no stated accuracy bound. Collector arrival times use one clock. Neither view establishes exact cross-service event order.',
    records: [
      record('L1', 'gateway', 'req-41', 'request.accepted', 'accepted', '10:00:00', '10:00:01', 'The gateway accepted the notebook export request.'),
      record('L2', 'gateway', 'req-41', 'response.timeout', 'timeout', '10:00:04', '10:00:05', 'The gateway stopped waiting and returned a timeout.'),
      record('L3', 'exporter', 'req-41', 'export.started', 'started', '10:00:01', '10:00:07', 'The exporter recorded the start of the export.'),
      record('L4', 'exporter', 'req-41', 'export.finished', 'completed', '10:00:03', '10:00:08', 'The exporter recorded a completed export.'),
      record('L5', 'exporter', 'req-42', 'export.finished', 'failed', '10:00:02', '10:00:06', 'A different request ended with a recorded export failure.'),
    ],
  },
  {
    id: 'missing', label: 'An incomplete collection',
    question: 'The gateway recorded a timeout. The exporter log file is missing from this collection. Can this excerpt settle the export outcome?',
    coverage: 'The exporter log file was not included. The gap is in the collection, not evidence that the exporter did nothing.',
    clockNote: 'Only gateway records are available. No cross-service timing conclusion is possible.',
    records: [
      record('M1', 'gateway', 'req-41', 'request.accepted', 'accepted', '10:00:00', '10:00:01', 'The gateway accepted the notebook export request.'),
      record('M2', 'gateway', 'req-41', 'response.timeout', 'timeout', '10:00:04', '10:00:05', 'The gateway returned a timeout; the export outcome is not recorded here.'),
    ],
  },
  {
    id: 'nearby', label: 'A nearby success',
    question: 'A completion appears near a timeout in the collected logs. Does it belong to the request you are investigating?',
    coverage: 'Both sources are present, but the only exporter completion belongs to req-42. No final exporter record for req-41 is included.',
    clockNote: 'Nearby times do not connect requests. Match the exact request ID before considering an outcome.',
    records: [
      record('N1', 'gateway', 'req-41', 'response.timeout', 'timeout', '10:00:04', '10:00:05', 'The gateway returned a timeout for req-41.'),
      record('N2', 'exporter', 'req-42', 'export.finished', 'completed', '10:00:04', '10:00:06', 'The exporter recorded completion for req-42.'),
      record('N3', 'exporter', 'req-41', 'export.started', 'started', '10:00:01', '10:00:07', 'The exporter recorded a start for req-41, with no final record in this excerpt.'),
    ],
  },
  {
    id: 'clock', label: 'Clocks that disagree',
    question: 'The completion looks earlier than the request when sorted by source time. What changes when you sort by collector arrival?',
    coverage: 'Both sources are present. In this authored case, the exporter clock is 12 seconds behind the gateway clock. The records retain their original timestamps.',
    clockNote: 'The 12-second offset is supplied as part of this fictional case, not inferred from the logs. Arrival order is collection order, not a corrected event timeline.',
    records: [
      record('C1', 'gateway', 'req-41', 'request.accepted', 'accepted', '10:00:12', '10:00:13', 'The gateway accepted the notebook export request.'),
      record('C2', 'exporter', 'req-41', 'export.started', 'started', '10:00:01', '10:00:14', 'The exporter recorded the start on its slower clock.'),
      record('C3', 'exporter', 'req-41', 'export.finished', 'completed', '10:00:03', '10:00:16', 'The exporter recorded completion on its slower clock.'),
    ],
  },
  {
    id: 'conflicting', label: 'Two final outcomes',
    question: 'One request ID has both completed and failed exporter records. Should a later timestamp make either one disappear?',
    coverage: 'The excerpt has two incompatible final outcomes for a request ID intended to identify one export attempt. Keep both for investigation.',
    clockNote: 'Sorting cannot resolve incompatible claims. Check record provenance, instrumentation, and whether the request ID was reused.',
    records: [
      record('X1', 'gateway', 'req-41', 'request.accepted', 'accepted', '10:00:00', '10:00:01', 'The gateway accepted the notebook export request.'),
      record('X2', 'exporter', 'req-41', 'export.finished', 'completed', '10:00:03', '10:00:04', 'The exporter recorded completion.'),
      record('X3', 'exporter', 'req-41', 'export.finished', 'failed', '10:00:05', '10:00:06', 'The exporter also recorded failure under the same request ID.'),
    ],
  },
];
