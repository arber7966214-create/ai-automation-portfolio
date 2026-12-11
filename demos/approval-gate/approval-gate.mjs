import { createHash } from 'node:crypto';
const validId = x => typeof x === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(x);
const digest = s => createHash('sha256').update(s).digest('hex');

/** Offline controlled workflow; never publishes or sends an actual message. */
export class ApprovalGate {
  #items = new Map();
  #outbox = [];

  draft(id, content) {
    if (!validId(id) || typeof content !== 'string' || !content.trim() || content.length > 10000) {
      return { status: 'invalid' };
    }
    const old = this.#items.get(id);
    if (old?.state === 'executed') return { status: 'terminal' };
    if (old?.content === content) return {status:'unchanged', revision:old.revision};
    const number = (old?.number ?? 0) + 1;
    const revision = digest(JSON.stringify([id, number, content]));
    this.#items.set(id, {id, content, number, revision, state:'pending'});
    return { status:'pending', revision };
  }

  decide(id, revision, decision) {
    const item = this.#items.get(id);
    if (!item) return {status:'not_found'};
    if (item.revision !== revision) return {status:'stale_revision'};
    if (item.state !== 'pending') return {status:'not_pending'};
    if (!['approve','reject'].includes(decision)) return {status:'invalid'};
    item.state = decision === 'approve' ? 'approved' : 'rejected';
    return {status:item.state};
  }

  execute(id, revision) {
    const item = this.#items.get(id);
    if (!item) return {status:'not_found'};
    if (item.revision !== revision) return {status:'stale_revision'};
    if (item.state === 'executed') return {status:'duplicate'};
    if (item.state !== 'approved') return {status:'blocked'};
    item.state = 'executed';
    this.#outbox.push({id, revision, content:item.content});
    return {status:'executed'};
  }

  get outbox() { return this.#outbox.map(record => ({...record})); }
}
