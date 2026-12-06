import { createWindowState } from './window-input.mjs';
const config = { limit: 2, windowMs: 1000 };
const request = (atMs, caller = 'a') => ({ caller, atMs });
const caller = (id, ...acceptedAt) => ({ id, acceptedAt });
const yes = remaining => ({ allowed: true, remaining, retryAfterMs: 0 });
const no = retryAfterMs => ({ allowed: false, remaining: 0, retryAfterMs });
const example = (name, requests, decisions, nowMs, callers, settings = config) => ({ name, config: settings, requests,
  expected: { decisions, state: { ...settings, nowMs, callers } } });

// These reports are authored from the schedules, not calculated by the policy under test.
export const cases = [
  example('a caller starts with its full allowance', [request(0)], [yes(1)], 0, [caller('a', 0)]),
  example('equal timestamps count as distinct accepted requests', [request(0), request(0)], [yes(1), yes(0)], 0, [caller('a', 0, 0)]),
  example('a burst beyond capacity is limited', [request(0), request(0), request(0)], [yes(1), yes(0), no(1000)], 0, [caller('a', 0, 0)]),
  example('one millisecond before expiry is still inside', [request(0), request(0), request(999)], [yes(1), yes(0), no(1)], 999, [caller('a', 0, 0)]),
  example('timestamps expire exactly at the cutoff', [request(0), request(0), request(1000)], [yes(1), yes(0), yes(1)], 1000, [caller('a', 1000)]),
  example('a request after expiry also gets room', [request(0), request(0), request(1001)], [yes(1), yes(0), yes(1)], 1001, [caller('a', 1001)]),
  example('staggered timestamps expire separately', [request(0), request(400), request(999), request(1000)], [yes(1), yes(0), no(1), yes(0)], 1000, [caller('a', 400, 1000)]),
  example('limited attempts do not extend the window', [request(0), request(0), request(100), request(999), request(1000)], [yes(1), yes(0), no(900), no(1), yes(1)], 1000, [caller('a', 1000)]),
  example('two callers each get a full allowance', [request(0, 'a'), request(0, 'a'), request(0, 'b'), request(0, 'b')], [yes(1), yes(0), yes(1), yes(0)], 0, [caller('a', 0, 0), caller('b', 0, 0)]),
  example('retry timing belongs to the caller', [request(0), request(100), request(200, 'b'), request(300, 'b'), request(900), request(900, 'b')], [yes(1), yes(0), yes(1), yes(0), no(100), no(300)], 900, [caller('a', 0, 100), caller('b', 200, 300)]),
  example('expiry does not erase another caller active entries', [request(0), request(0), request(500, 'b'), request(500, 'b'), request(1000)], [yes(1), yes(0), yes(1), yes(0), yes(1)], 1000, [caller('a', 1000), caller('b', 500, 500)]),
  example('caller keys are strings, not object prototype properties', [request(0, '__proto__'), request(0, 'constructor')], [yes(0), yes(0)], 0, [caller('__proto__', 0), caller('constructor', 0)], { limit: 1, windowMs: 1000 }),
  example('a long pause clears old accepted timestamps', [request(0), request(0), request(100000)], [yes(1), yes(0), yes(1)], 100000, [caller('a', 100000)]),
  example('the one-request allowance has the same boundary', [request(0), request(999), request(1000)], [yes(0), no(1), yes(0)], 1000, [caller('a', 1000)], { limit: 1, windowMs: 1000 }),
  example('late arriving new callers have independent state', [request(10000), request(10000, 'b')], [yes(1), yes(1)], 10000, [caller('a', 10000), caller('b', 10000)]),
  example('an empty schedule leaves a fresh state', [], [], 0, []),
  { name: 'a zero allowance is invalid', config: { limit: 0, windowMs: 1000 }, requests: [], error: true },
  { name: 'a fractional interval is invalid', config: { limit: 2, windowMs: 1000.5 }, requests: [], error: true },
  { name: 'time cannot go backward', config, requests: [request(10), request(9)], error: true },
  { name: 'request times use integer milliseconds', config, requests: [request(0.5)], error: true },
  { name: 'the caller key cannot be empty', config, requests: [request(0, '')], error: true },
  { name: 'non-finite timestamps are rejected', config, requests: [request(Infinity)], error: true },
];

export function runCase(step, example) {
  let state = createWindowState(example.config);
  const decisions = [];
  for (const request of example.requests) {
    const result = step(state, request);
    decisions.push({ allowed: result.allowed, remaining: result.remaining, retryAfterMs: result.retryAfterMs });
    state = result.state;
  }
  return { decisions, state };
}
