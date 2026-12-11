import { ApprovalGate } from './approval-gate.mjs';
const gate = new ApprovalGate();
const draft = gate.draft('message1','An offline demonstration of an approved action.');
console.log('Before review:',gate.execute('message1',draft.revision).status);
console.log('Review:',gate.decide('message1',draft.revision,'approve').status);
console.log('After review:',gate.execute('message1',draft.revision).status);
console.log('Replay:',gate.execute('message1',draft.revision).status);
console.log('Simulated actions:',gate.outbox.length);
