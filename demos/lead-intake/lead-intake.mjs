import { createHash } from 'node:crypto';

const text = (x) => typeof x === 'string' ? x.trim() : '';
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phone = /^\+[1-9]\d{7,14}$/;
const telegram = /^@[A-Za-z][A-Za-z0-9_]{4,31}$/;

export function normalize(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, errors: ['INVALID_PAYLOAD'] };
  }
  const errors = [];
  const eventId = text(input.eventId);
  const name = text(input.name);
  const business = text(input.business);
  const channel = text(input.channel).toLowerCase();
  let contact = text(input.contact);
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(eventId)) errors.push('INVALID_EVENT_ID');
  if (!name || name.length > 100) errors.push('INVALID_NAME');
  if (!business || business.length > 150) errors.push('INVALID_BUSINESS');
  if (input.consent !== true) errors.push('MISSING_CONSENT');
  if (input.website != null && input.website !== '') errors.push('BOT_FIELD_FILLED');
  const patterns = { email, phone, telegram };
  if (channel === 'email' || channel === 'telegram') contact = contact.toLowerCase();
  if (channel === 'phone') contact = contact.replace(/[\s()-]/g, '');
  if (!Object.hasOwn(patterns, channel)) errors.push('UNKNOWN_CHANNEL');
  else if (contact.length > 254 || !patterns[channel].test(contact)) errors.push('INVALID_CONTACT');
  if (errors.length) return { ok: false, errors };
  const leadKey = createHash('sha256').update(JSON.stringify([channel, contact])).digest('hex');
  const lead = { leadKey, name, business, channel, contact };
  return { ok: true, eventId, lead };
}

/** Offline reference store; not durable or safe for multi-process deployment. */
export class Intake {
  #events = new Map();
  #leads = new Map();
  #outbox = [];

  submit(input) {
    const result = normalize(input);
    if (!result.ok) return { status: 'rejected', errors: result.errors };
    const { eventId, lead } = result;
    const fingerprint = JSON.stringify(lead);
    if (this.#events.has(eventId)) {
      return this.#events.get(eventId) === fingerprint
        ? { status: 'duplicate' } : { status: 'conflict' };
    }
    const old = this.#leads.get(lead.leadKey);
    this.#leads.set(lead.leadKey, {
      ...lead, status: old?.status ?? 'new', managerNote: old?.managerNote ?? ''
    });
    this.#events.set(eventId, fingerprint);
    // Only a synthetic action record; there are no network side effects.
    if (!old) this.#outbox.push({ eventId, leadKey: lead.leadKey, route: lead.channel });
    return { status: old ? 'updated' : 'created', leadKey: lead.leadKey };
  }

  review(key, status, managerNote) {
    const lead = this.#leads.get(key);
    if (!lead || !['new', 'qualified', 'closed'].includes(status)) return false;
    this.#leads.set(key, { ...lead, status, managerNote: text(managerNote) });
    return true;
  }

  get(key) {
    const lead = this.#leads.get(key);
    return lead ? { ...lead } : undefined;
  }

  get outbox() { return this.#outbox.map(x => ({ ...x })); }
}

