import { SalesSync } from './sales-sync.mjs';
const sync = new SalesSync();
const purchase = {eventId:'evt1', saleId:'sale1', productId:'product1', revision:1,
  amountMinor:2499, currency:'USD', status:'paid'};
console.log('Sales sync:', sync.ingest(purchase).status);
console.log('Duplicate delivery:', sync.ingest(purchase).status);
console.log('Current totals (minor units):', sync.totals());
console.log('Refund:', sync.ingest({...purchase,eventId:'evt2',revision:2,status:'refunded'}).status);
console.log('Record count:', sync.records.length, '| Paid totals:', sync.totals());
