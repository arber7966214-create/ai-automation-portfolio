import test from 'node:test';
import assert from 'node:assert/strict';
import { Intake, normalize } from './lead-intake.mjs';

const valid = (changes = {}) => ({
  eventId: 'event-001', name: 'Demo User', business: 'Example Business',
  channel: 'email', contact: ' DEMO@example.com ', consent: true, ...changes
});

test('normalizes email', () => {
  assert.equal(normalize(valid()).lead.contact, 'demo@example.com');
});
test('normalizes international phone', () => {
  assert.equal(normalize(valid({channel:'phone', contact:'+380 (50) 123-4567'})).lead.contact, '+380501234567');
});
test('normalizes Telegram', () => {
  assert.equal(normalize(valid({channel:'telegram', contact:'@ExampleUser'})).lead.contact, '@exampleuser');
});
test('rejects missing or string consent', () => {
  for (const consent of [false, undefined, 'true']) {
    assert.ok(normalize(valid({consent})).errors.includes('MISSING_CONSENT'));
  }
});
test('rejects honeypot and invalid contact', () => {
  const result = normalize(valid({website:'spam', contact:'invalid'}));
  assert.ok(result.errors.includes('BOT_FIELD_FILLED'));
  assert.ok(result.errors.includes('INVALID_CONTACT'));
});
test('rejects malformed payloads and channels', () => {
  for (const payload of [null, 4, [], valid({channel:'constructor'}), valid({business:'', eventId:''})]) {
    assert.equal(normalize(payload).ok, false);
  }
});
test('creates a lead and simulated route', () => {
  const intake = new Intake();
  const result = intake.submit(valid());
  assert.equal(result.status, 'created');
  assert.equal(intake.outbox[0].route, 'email');
  assert.equal(intake.get(result.leadKey).status, 'new');
});
test('replayed event generates no duplicate action', () => {
  const intake = new Intake();
  intake.submit(valid());
  assert.equal(intake.submit(valid()).status, 'duplicate');
  assert.equal(intake.outbox.length, 1);
});
test('changed payload with same event ID conflicts', () => {
  const intake = new Intake();
  intake.submit(valid());
  assert.equal(intake.submit(valid({name:'Different'})).status, 'conflict');
  assert.equal(intake.outbox.length, 1);
});
test('repeat contact preserves review state without duplicate route', () => {
  const intake = new Intake();
  const {leadKey} = intake.submit(valid());
  assert.equal(intake.review(leadKey, 'qualified', 'Follow up'), true);
  assert.equal(intake.submit(valid({eventId:'event-002',name:'Updated'})).status, 'updated');
  assert.equal(intake.get(leadKey).status, 'qualified');
  assert.equal(intake.get(leadKey).managerNote, 'Follow up');
  assert.equal(intake.outbox.length, 1);
});
test('rejected input has no side effect', () => {
  const intake = new Intake();
  assert.equal(intake.submit(valid({consent:false})).status, 'rejected');
  assert.equal(intake.outbox.length, 0);
});

