import { decideNext } from './policy.mjs';

export type Task = 'quick' | 'reasoning' | 'private';
export type Scenario = 'healthy' | 'outage' | 'invalid' | 'all-down' | 'slow';
export type Policy = 'bounded' | 'repeat';
type Outcome = 'success' | 'transient' | 'permanent' | 'timeout';
export type Status = 'success' | 'deadline' | 'budget' | 'rejected' | 'exhausted';

export interface Provider {
  id: string; name: string; cost: number; headerMs: number; streamMs: number;
  tasks: Task[]; description: string;
}

// Explicit routing preference, independent of the simulated failure fixture.
export const providers: Provider[] = [
  { id: 'swift', name: 'Swift', cost: 2, headerMs: 400, streamMs: 200,
    tasks: ['quick'], description: 'Quick tasks · first preference' },
  { id: 'deep', name: 'Deep', cost: 6, headerMs: 900, streamMs: 300,
    tasks: ['quick', 'reasoning'], description: 'Quick + reasoning tasks' },
  { id: 'local', name: 'Local', cost: 1, headerMs: 1200, streamMs: 200,
    tasks: ['quick', 'private'], description: 'Quick + private tasks' },
];

export const scenarios: { id: Scenario; name: string; description: string }[] = [
  { id: 'outage', name: 'Swift is unavailable', description: 'Swift returns 503 after 450 ms on every attempt. The other routes are healthy.' },
  { id: 'healthy', name: 'Everything is healthy', description: 'Each eligible route responds at its fictional baseline speed.' },
  { id: 'invalid', name: 'The request is invalid', description: 'Every provider rejects the unchanged request with 400 after 120 ms. Fallback cannot repair it.' },
  { id: 'all-down', name: 'Every provider is unavailable', description: 'All providers return 503 after their baseline time to headers.' },
  { id: 'slow', name: 'Responses take too long', description: 'Every provider takes 5,000 ms to send headers, followed by its normal simulated stream.' },
];

export interface Input { task: Task; scenario: Scenario; budgetCredits: number; deadlineMs: number }
export const defaults: Input = { task: 'quick', scenario: 'outage', budgetCredits: 8, deadlineMs: 2000 };
export interface Attempt {
  provider: string; name: string; startMs: number; durationMs: number;
  headerMs: number; streamMs: number; cost: number; outcome: Outcome;
  reason: string; detail: string;
}
export interface Result {
  policy: Policy; status: Status; elapsedMs: number; spentCredits: number;
  attempts: Attempt[]; summary: string; deliveredBy: string | null;
}

export function simulate(input: Input, policy: Policy = 'bounded'): Result {
  if (!['quick', 'reasoning', 'private'].includes(input.task)
    || !scenarios.some((item) => item.id === input.scenario)
    || !['bounded', 'repeat'].includes(policy)
    || !Number.isFinite(input.deadlineMs) || input.deadlineMs <= 0 || input.deadlineMs > 10000
    || !Number.isFinite(input.budgetCredits) || input.budgetCredits < 0 || input.budgetCredits > 100) {
    throw new RangeError('Choose a supported task/scenario, a 1 to 10,000 ms deadline, and a 0 to 100 credit budget.');
  }

  const eligible = providers.filter((provider) => provider.tasks.includes(input.task));
  const preferred = eligible.find((provider) => provider.cost <= input.budgetCredits) ?? eligible[0];
  const attempts: Attempt[] = [];
  let elapsedMs = 0;
  let spentCredits = 0;
  let lastError: Outcome | null = null;
  const attempted = new Set<string>();

  function finish(status: Status, deliveredBy: string | null = null): Result {
    const summaries: Record<Status, string> = {
      success: `Response completed through ${deliveredBy}.`,
      deadline: 'The shared deadline is exhausted. No more attempts can start.',
      budget: 'No remaining route fits the credit budget. Nothing further was dispatched.',
      rejected: 'The request is invalid. Retrying the same request cannot repair it.',
      exhausted: 'The available routes or the three-attempt limit are exhausted.',
    };
    return { policy, status, elapsedMs, spentCredits, attempts, summary: summaries[status], deliveredBy };
  }

  while (true) {
    const available = policy === 'bounded'
      ? eligible.filter((provider) => !attempted.has(provider.id))
     : [preferred];
    const candidate = available.find((provider) => provider.cost <= input.budgetCredits - spentCredits)
      ?? available[0];

    // The baseline deliberately resets the clock and ignores permanent errors.
    // It still honors capability, credit, and attempt limits for a bounded comparison.
    const decision = decideNext({
      elapsedMs: policy === 'bounded' ? elapsedMs: 0,
      deadlineMs: input.deadlineMs, spentCredits, budgetCredits: input.budgetCredits,
      nextCost: candidate?.cost ?? 0, attempts: attempts.length, maxAttempts: 3,
      lastError: policy === 'bounded' ? lastError: null,
    });
    if (decision.action === 'stop') {
      const status = decision.reason === 'permanent-error' ? 'rejected'
       : decision.reason === 'attempt-limit' ? 'exhausted': decision.reason;
      return finish(status);
    }
    if (!candidate) return finish('exhausted');

    let headerMs = candidate.headerMs;
    let streamMs = candidate.streamMs;
    let outcome: Outcome = 'success';
    if (input.scenario === 'outage' && candidate.id === 'swift') {
      headerMs = 450; streamMs = 0; outcome = 'transient';
    } else if (input.scenario === 'all-down') {
      streamMs = 0; outcome = 'transient';
    } else if (input.scenario === 'invalid') {
      headerMs = 120; streamMs = 0; outcome = 'permanent';
    } else if (input.scenario === 'slow') {
      headerMs = 5000;
    }
    const fullDuration = headerMs + streamMs;
    const durationMs = Math.min(fullDuration, decision.timeoutMs);
    const timedOut = fullDuration > decision.timeoutMs;
    const actualOutcome = timedOut ? 'timeout': outcome;
    const observedHeaderMs = Math.min(headerMs, durationMs);
    const observedStreamMs = Math.max(0, durationMs - observedHeaderMs);
    const details: Record<Outcome, string> = {
      success: 'Headers arrived and the simulated response finished.',
      transient: '503 unavailable. Another eligible provider may still work.',
      permanent: '400 invalid request. The unchanged request cannot succeed.',
      timeout: durationMs < headerMs ? 'Timeout while waiting for headers.': 'Timeout before the simulated stream completed.',
    };
    attempts.push({
      provider: candidate.id, name: candidate.name, startMs: elapsedMs,
      durationMs, headerMs: observedHeaderMs, streamMs: observedStreamMs,
      cost: candidate.cost, outcome: actualOutcome,
      reason: attempts.length === 0 ? 'First supported, affordable route in the preference order.'
       : policy === 'bounded' ? 'Fallback to the next supported, affordable, untried route.'
         : 'Retry the original route with a fresh per-attempt timeout.',
      detail: details[actualOutcome],
    });
    elapsedMs += durationMs;
    spentCredits += candidate.cost;
    attempted.add(candidate.id);
    if (actualOutcome === 'success') return finish('success', candidate.name);
    lastError = actualOutcome;
  }
}
