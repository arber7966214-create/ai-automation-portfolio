import { Intake } from './lead-intake.mjs';
const intake = new Intake();
const input = { eventId:'demo-1', name:'Demo User', business:'Example Business',
  contact:'demo@example.com', channel:'email', consent:true };
const first = intake.submit(input);
console.log('First intake:', first.status);
console.log('Webhook retry:', intake.submit(input).status);
console.log('Missing consent:', intake.submit({...input,eventId:'demo-2',consent:false}).status);
console.log('Simulated actions:', intake.outbox.length);

