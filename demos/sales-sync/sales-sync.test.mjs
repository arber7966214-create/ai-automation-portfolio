import test from 'node:test';
import assert from 'node:assert/strict';
import { SalesSync } from './sales-sync.mjs';
const event = (changes = {}) => ({
  eventId: 'evt_1', saleId: 'sale_1', productId: 'product_1', revision: 1,
  amountMinor: 2499, currency: 'USD', status: 'paid', ...changes
});
test('creates one record and preserves integer money', () => {
  const s = new SalesSync();
  assert.equal(s.ingest(event()).status, 'created');
  assert.deepEqual(s.totals(), { USD: 2499 });
  assert.equal(s.records.length, 1);
});
test('identical retry has no duplicate record', () => {
  const s = new SalesSync(); s.ingest(event());
  assert.equal(s.ingest(event()).status, 'duplicate');
  assert.equal(s.records.length, 1);
});
test('rejects conflicting replay with same event ID', () => {
  const s = new SalesSync(); s.ingest(event());
  assert.equal(s.ingest(event({ amountMinor: 999 })).status, 'conflict');
  assert.deepEqual(s.totals(), { USD: 2499 });
});
test('equal revision is duplicate or conflict by content', () => {
  const s = new SalesSync(); s.ingest(event());
  assert.equal(s.ingest(event({ eventId: 'evt_2' })).status, 'duplicate');
  assert.equal(s.ingest(event({ eventId: 'evt_3', amountMinor: 1 })).status, 'conflict');
});
test('refund replaces state; older event cannot restore paid state', () => {
  const s = new SalesSync(); s.ingest(event());
  assert.equal(s.ingest(event({ eventId: 'evt_3', revision: 3, status: 'refunded' })).status, 'updated');
  assert.equal(s.ingest(event({ eventId: 'evt_2', revision: 2 })).status, 'stale');
  assert.deepEqual(s.totals(), {});
});
test('rejects product or currency change for existing sale', () => {
  const s = new SalesSync(); s.ingest(event());
  assert.equal(s.ingest(event({ eventId: 'evt_2', revision: 2, currency: 'EUR' })).status, 'conflict');
  assert.equal(s.ingest(event({ eventId: 'evt_3', revision: 2, productId: 'product_2' })).status, 'conflict');
});
test('groups multiple currencies without converting them', () => {
  const s = new SalesSync(); s.ingest(event());
  s.ingest(event({ eventId: 'evt_2', saleId: 'sale_2', currency: 'EUR', amountMinor: 950 }));
  assert.deepEqual(s.totals(), { USD: 2499, EUR: 950 });
});
test('rejects malformed amounts, identifiers, revision, status or currency', () => {
  const s = new SalesSync();
  for (const p of [null, {}, event({amountMinor: 1.2}), event({amountMinor: -1}),
    event({revision: 0}), event({saleId: ''}), event({status:'unknown'}), event({currency:'usd'})]) {
    assert.equal(s.ingest(p).status, 'rejected');
  }
  assert.equal(s.records.length, 0);
});
test('returned records are copies', () => {
  const s = new SalesSync(); s.ingest(event());
  s.get('sale_1').amountMinor = 0; s.records[0].status = 'refunded';
  assert.deepEqual(s.totals(), { USD: 2499 });
});
