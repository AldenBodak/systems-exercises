import { canSend } from './can-send.mjs';

export type ActiveStatus = 'planning' | 'drafting' | 'awaiting-approval' | 'ready';
export type Status = 'idle' | ActiveStatus | 'paused' | 'completed' | 'rejected' | 'cancelled';
export type Action = 'step' | 'approve' | 'reject' | 'revise' | 'pause' | 'resume' | 'cancel';
export interface RunEvent { id: string; type: Action; version?: number }
export interface RunState {
  status: Status;
  resumeStatus: ActiveStatus | null;
  draft: { version: number; text: string } | null;
  approvedVersion: number | null;
  receipts: { id: string; version: number }[];
  seenEvents: string[];
  history: { id: string; action: Action; from: Status; to: Status; note: string }[];
}
export interface TransitionResult { state: RunState; accepted: boolean; note: string }

export const statusLabels: Record<Status, string> = {
  idle: 'Ready to start', planning: 'Making a plan', drafting: 'Draft prepared',
  'awaiting-approval': 'Waiting for approval', ready: 'Approved to send', paused: 'Paused',
  completed: 'Finished', rejected: 'Rejected', cancelled: 'Cancelled',
};
export const stepLabels: Partial<Record<Status, string>> = {
  idle: 'Start the task', planning: 'Write the draft', drafting: 'Ask for approval', ready: 'Record the send',
};
export const prompts: Record<Status, string> = {
  idle: 'Start a small task: prepare an announcement for a community coding night.',
  planning: 'The plan is to write a draft, ask you to review it, and send only after approval.',
  drafting: 'The draft is ready. The next step asks you to review it.',
  'awaiting-approval': 'Read the draft. Approve it, change it, or reject it. The agent will wait.',
  ready: 'This version is approved. You can record the send, or change the draft and review it again.',
  paused: 'Nothing moves while paused. Resume to return to the same step, or cancel the task.',
  completed: 'One pretend send was recorded. Repeating its event will not record another.',
  rejected: 'You rejected the draft. This run is over. Start a new run to try another path.',
  cancelled: 'You cancelled the task. It cannot resume. Start a new run to try again.',
};

export function createRun(): RunState {
  return { status: 'idle', resumeStatus: null, draft: null, approvedVersion: null,
    receipts: [], seenEvents: [], history: [] };
}

export function allowedActions(state: RunState): Action[] {
  if (state.status === 'idle') return ['step'];
  if (state.status === 'paused') return ['resume', 'cancel'];
  if (['completed', 'cancelled', 'rejected'].includes(state.status)) return [];
  const controls: Action[] = ['pause', 'cancel'];
  if (state.status === 'awaiting-approval') return ['approve', 'reject', 'revise', ...controls];
  if (state.status === 'ready') return ['step', 'revise', ...controls];
  return ['step', ...controls];
}

export function transition(state: RunState, event: RunEvent): TransitionResult {
  const ignore = (note: string): TransitionResult => ({ state, accepted: false, note });
  if (!event.id.trim()) return ignore('The event needs an ID. Nothing changed.');
  if (state.seenEvents.includes(event.id)) return ignore('That event was already handled. Nothing changed.');
  if (!allowedActions(state).includes(event.type)) {
    return ignore(`That action is not available while the task is ${statusLabels[state.status].toLowerCase()}.`);
  }
  let next: RunState = { ...state };
  let note = '';

  switch (event.type) {
    case 'step':
      if (state.status === 'idle') {
        next.status = 'planning'; note = 'Task started. Plan: draft, review, then send.';
      } else if (state.status === 'planning') {
        next.status = 'drafting';
        next.draft = { version: 1, text: 'Join our community coding night on Thursday at 6 pm. Bring a small project or a question. Beginners are welcome.' };
        note = 'Draft 1 prepared. Nothing has been sent.';
      } else if (state.status === 'drafting') {
        next.status = 'awaiting-approval'; note = 'Review requested. The agent is waiting for your decision.';
      } else if (state.status === 'ready') {
        if (!canSend(state)) return ignore('The current draft needs approval and an unused send slot. Nothing was sent.');
        next.status = 'completed';
        next.receipts = [...state.receipts, { id: 'announcement-send', version: state.draft!.version }];
        note = `Pretend send recorded for draft ${state.draft!.version}. No real message was sent.`;
      }
      break;
    case 'approve':
      if (!state.draft || event.version !== state.draft.version) {
        return ignore('That approval is for an older or missing draft. Review the current version.');
      }
      next.approvedVersion = state.draft.version; next.status = 'ready';
      note = `Draft ${state.draft.version} approved. Sending is now allowed.`;
      break;
    case 'reject':
      next.status = 'rejected'; next.approvedVersion = null;
      note = 'Draft rejected. The run ended without sending.';
      break;
    case 'revise': {
      if (!state.draft) return ignore('There is no draft to change yet.');
      const version = state.draft.version + 1;
      const day = version % 2 === 0 ? 'Friday' : 'Thursday';
      next.draft = { version, text: `Join our community coding night on ${day} at 6 pm. Bring a small project or a question. Beginners are welcome.` };
      next.approvedVersion = null; next.status = 'awaiting-approval';
      note = `Draft ${version} changes the event day. Review it again before sending.`;
      break;
    }
    case 'pause':
      next.resumeStatus = state.status as ActiveStatus; next.status = 'paused';
      note = 'Paused. The draft, approval, and place in the workflow are kept.';
      break;
    case 'resume':
      if (!state.resumeStatus) return ignore('There is no saved step to resume.');
      next.status = state.resumeStatus; next.resumeStatus = null;
      note = `Resumed at: ${statusLabels[next.status].toLowerCase()}. Earlier steps were not repeated.`;
      break;
    case 'cancel':
      next.status = 'cancelled'; next.resumeStatus = null; next.approvedVersion = null;
      note = 'Task cancelled. This run cannot resume.';
      break;
  }
  next.seenEvents = [...state.seenEvents, event.id];
  next.history = [...state.history, { id: event.id, action: event.type, from: state.status, to: next.status, note }];
  return { state: next, accepted: true, note };
}
