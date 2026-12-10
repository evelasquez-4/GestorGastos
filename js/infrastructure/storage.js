import { initial } from '../domain/catalogs.js';
export class StorageAdapter {
  constructor(storage) {
    this.storage = storage;
  }
  key(context) {
    if (!['real', 'demo'].includes(context)) throw Error('Contexto inválido');
    return context === 'real' ? 'gge:data' : 'gge:demo';
  }
  load(context) {
    const raw = this.storage.getItem(this.key(context));
    if (raw === null) return initial(context);
    const value = JSON.parse(raw);
    if (
      value.context !== context ||
      value.schemaVersion !== 1 ||
      !Number.isSafeInteger(value.revision) ||
      value.revision < 0 ||
      !Array.isArray(value.transactions) ||
      !Array.isArray(value.categories) ||
      !Array.isArray(value.paymentMethods) ||
      !value.settings
    )
      throw Error('Estado incompatible o corrupto');
    return value;
  }
  save(candidate, expected, validate) {
    const current = this.load(candidate.context);
    if (current.revision !== expected) throw Error('Conflicto de revisión');
    const next = {
      ...structuredClone(candidate),
      revision: expected + 1,
      updatedAt: new Date().toISOString(),
    };
    if (!Number.isSafeInteger(next.revision)) throw Error('Revisión inválida');
    if (typeof validate !== 'function' || validate(next) !== true)
      throw Error('Validación requerida');
    this.storage.setItem(this.key(next.context), JSON.stringify(next));
    return next;
  }
}
