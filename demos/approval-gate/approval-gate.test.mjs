import test from 'node:test';
import assert from 'node:assert/strict';
import { ApprovalGate } from './approval-gate.mjs';
test('blocks unapproved execution', () => {
  const g = new ApprovalGate(), d = g.draft('post1','Draft content');
  assert.equal(g.execute('post1',d.revision).status,'blocked');
  assert.equal(g.outbox.length,0);
});
test('approved revision executes exactly once in the reference store', () => {
  const g = new ApprovalGate(), d = g.draft('post1','Draft content');
  assert.equal(g.decide('post1',d.revision,'approve').status,'approved');
  assert.equal(g.execute('post1',d.revision).status,'executed');
  assert.equal(g.execute('post1',d.revision).status,'duplicate');
  assert.equal(g.outbox.length,1);
});
test('rejected content cannot execute', () => {
  const g = new ApprovalGate(), d = g.draft('post1','Draft content');
  assert.equal(g.decide('post1',d.revision,'reject').status,'rejected');
  assert.equal(g.execute('post1',d.revision).status,'blocked');
});
test('editing approved draft invalidates old approval', () => {
  const g = new ApprovalGate(), a = g.draft('post1','First');
  g.decide('post1',a.revision,'approve');
  const b = g.draft('post1','Edited');
  assert.notEqual(a.revision,b.revision);
  assert.equal(g.execute('post1',a.revision).status,'stale_revision');
  assert.equal(g.execute('post1',b.revision).status,'blocked');
});
test('reverting content still requires a new approval revision', () => {
  const g = new ApprovalGate(), a = g.draft('post1','A');
  g.draft('post1','B'); const c = g.draft('post1','A');
  assert.notEqual(a.revision,c.revision);
  assert.equal(g.decide('post1',a.revision,'approve').status,'stale_revision');
});
test('unchanged draft is idempotent', () => {
  const g = new ApprovalGate(), a = g.draft('post1','A');
  assert.deepEqual(g.draft('post1','A'),{status:'unchanged',revision:a.revision});
});
test('invalid or missing data has no side effects', () => {
  const g = new ApprovalGate();
  assert.equal(g.draft('','A').status,'invalid');
  assert.equal(g.draft('x','').status,'invalid');
  assert.equal(g.execute('x','bad').status,'not_found');
  assert.equal(g.outbox.length,0);
});
test('executed item cannot be silently rewritten', () => {
  const g = new ApprovalGate(), a = g.draft('post1','A');
  g.decide('post1',a.revision,'approve'); g.execute('post1',a.revision);
  assert.equal(g.draft('post1','B').status,'terminal');
  assert.equal(g.outbox[0].content,'A');
});
