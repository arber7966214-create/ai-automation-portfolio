const id = x => typeof x === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(x);
const currency = x => typeof x === 'string' && /^[A-Z]{3}$/.test(x);
const status = x => ['paid', 'refunded'].includes(x);

function normalize(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event) ||
      !id(event.eventId) || !id(event.saleId) || !id(event.productId) ||
      !Number.isSafeInteger(event.revision) || event.revision < 1 ||
      !Number.isSafeInteger(event.amountMinor) || event.amountMinor < 0 ||
      !currency(event.currency) || !status(event.status)) return null;
  return {
    eventId: event.eventId, saleId: event.saleId, productId: event.productId,
    revision: event.revision, amountMinor: event.amountMinor,
    currency: event.currency, status: event.status
  };
}

/**
 * Offline reference for a generic order-provider → table adapter.
 * No real provider schema is assumed and no external requests are made.
 */
export class SalesSync {
  #events = new Map();
  #sales = new Map();

  ingest(payload) {
    const e = normalize(payload);
    if (!e) return { status: 'rejected' };
    const fingerprint = JSON.stringify(e);
    const previousEvent = this.#events.get(e.eventId);
    if (previousEvent !== undefined) {
      return { status: previousEvent === fingerprint ? 'duplicate' : 'conflict' };
    }
    const { eventId, ...sale } = e;
    const old = this.#sales.get(e.saleId);
    if (old && (old.productId !== sale.productId || old.currency !== sale.currency)) {
      return { status: 'conflict' };
    }
    if (old && old.revision === e.revision) {
      if (JSON.stringify(old) !== JSON.stringify(sale)) return { status: 'conflict' };
      this.#events.set(eventId, fingerprint);
      return { status: 'duplicate' };
    }
    this.#events.set(eventId, fingerprint);
    if (old && old.revision > e.revision) return { status: 'stale' };
    this.#sales.set(e.saleId, sale);
    return { status: old ? 'updated' : 'created' };
  }

  get(saleId) {
    const sale = this.#sales.get(saleId);
    return sale ? { ...sale } : undefined;
  }

  get records() { return [...this.#sales.values()].map(x => ({ ...x })); }
  totals() {
    const byCurrency = {};
    for (const sale of this.#sales.values()) {
      if (sale.status !== 'paid') continue;
      const sum = (byCurrency[sale.currency] ?? 0) + sale.amountMinor;
      if (!Number.isSafeInteger(sum)) throw new RangeError('Amount exceeds safe integer range');
      byCurrency[sale.currency] = sum;
    }
    return byCurrency;
  }
}
