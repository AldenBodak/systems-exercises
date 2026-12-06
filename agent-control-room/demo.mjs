import { createRun, transition } from './workflow.ts';
let state = createRun();
const events = [
  { id: '1', type: 'step' }, { id: '2', type: 'step' }, { id: '3', type: 'step' },
  { id: '4', type: 'approve', version: 1 }, { id: '5', type: 'pause' },
  { id: '6', type: 'resume' }, { id: '7', type: 'step' },
];
for (const event of events) {
  const result = transition(state, event); state = result.state;
  console.log(result.note);
}
const replay = transition(state, events.at(-1));
console.log(replay.note);
console.log(`Pretend sends: ${replay.state.receipts.length}`);
