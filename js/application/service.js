import { initial } from '../domain/catalogs.js';
import { cents, validDate } from '../domain/finance.js';
import { normalize } from '../domain/validation.js';
import { demo } from '../domain/demo.js';
import { today, balance } from '../domain/finance.js';
export class Application {
  constructor(repo, store) {
    this.repo = repo;
    this.store = store;
    this.stale = false;
  }
  commit(candidate, event) {
    if (candidate.revision !== this.store.state.revision)
      throw Error('Conflicto de revisión');
    if (candidate.context !== this.store.state.context)
      throw Error('Contexto incompatible');
    if (this.stale)
      throw Error('Otra pestaña modificó los datos. Recarga la página.');
    const next = this.repo.save(candidate, this.store.state.revision);
    this.store.replace(next, event);
    return next;
  }
  activateDemo() {
    if (this.stale) throw Error('Revisión obsoleta');
    let s = this.repo.load('demo');
    if (s.revision === 0) s = this.repo.save(demo(), 0);
    this.store.replace(s, 'DEMO_ACTIVATED');
  }
  exitDemo() {
    this.store.replace(this.repo.load('real'), 'DEMO_DEACTIVATED');
  }
  summary() {
    const s = this.store.state,
      d = today(),
      effective = s.transactions.filter((x) => x.date <= d),
      period = effective.filter((x) => x.date.startsWith(d.slice(0, 7)));
    return {
      available: balance(effective, d),
      income: balance(
        period.filter((x) => x.type === 'income'),
        d,
      ),
      expense: -balance(
        period.filter((x) => x.type === 'expense'),
        d,
      ),
      result: balance(period, d),
    };
  }
}

// All mutations use a detached candidate and publish only after persistence.
Application.prototype.saveTransaction = function (
  input,
  id,
  confirmWarnings = () => false,
) {
  const s = this.store.state,
    old = id ? s.transactions.find((x) => x.id === id) : null;
  if (id && !old) throw Error('Movimiento inexistente');
  const type = input.type,
    category = s.categories.find((x) => x.id === input.categoryId),
    method = s.paymentMethods.find((x) => x.id === input.paymentMethodId);
  if (
    !category ||
    category.type !== type ||
    (!category.isActive && old?.categoryId !== category.id)
  )
    throw Error('Categoría no disponible');
  if (!method || (!method.isActive && old?.paymentMethodId !== method.id))
    throw Error('Método no disponible');
  const stamp = new Date().toISOString(),
    x = {
      id: old?.id ?? crypto.randomUUID(),
      type,
      concept: input.concept.trim().normalize('NFC'),
      amountCents: cents(input.amount),
      categoryId: category.id,
      paymentMethodId: method.id,
      date: input.date,
      isOpening: !!input.isOpening,
      createdAt: old?.createdAt ?? stamp,
      updatedAt: stamp,
    };
  if (input.notes?.trim()) x.notes = input.notes.trim().normalize('NFC');
  if (
    !['income', 'expense'].includes(type) ||
    !x.concept ||
    [...x.concept].length > 120 ||
    [...(x.notes ?? '')].length > 500 ||
    !validDate(x.date) ||
    (type === 'expense' && x.isOpening)
  )
    throw Error('Datos del movimiento inválidos');
  s.transactions = old
    ? s.transactions.map((t) => (t.id === id ? x : t))
    : [...s.transactions, x];
  const warnings = [];
  if (x.date > today())
    warnings.push('Fecha futura: no afecta el saldo disponible todavía.');
  if (balance(s.transactions, today()) < 0)
    warnings.push('El saldo disponible será negativo.');
  if (warnings.length && !confirmWarnings(warnings.join('\n'))) return false;
  return this.commit(s, old ? 'TRANSACTION_UPDATED' : 'TRANSACTION_CREATED');
};
Application.prototype.deleteTransaction = function (id, confirm) {
  const s = this.store.state;
  if (!s.transactions.some((x) => x.id === id))
    throw Error('Movimiento inexistente');
  if (!confirm()) return false;
  s.transactions = s.transactions.filter((x) => x.id !== id);
  return this.commit(s, 'TRANSACTION_DELETED');
};
Application.prototype.saveCatalog = function (key, input, id) {
  const s = this.store.state;
  if (!['categories', 'paymentMethods'].includes(key))
    throw Error('Catálogo inválido');
  const old = id ? s[key].find((x) => x.id === id) : null;
  if (id && !old) throw Error('Elemento inexistente');
  const name = input.name.trim().normalize('NFC').replace(/\s+/gu, ' '),
    stamp = new Date().toISOString();
  if (!name || [...name].length > 50) throw Error('Nombre inválido');
  if (old?.isPredefined && name !== old.name) throw Error('Nombre protegido');
  const x = {
    ...old,
    id: old?.id ?? crypto.randomUUID(),
    name,
    isPredefined: old?.isPredefined ?? false,
    isActive: old?.isActive ?? true,
    createdAt: old?.createdAt ?? stamp,
    updatedAt: stamp,
  };
  if (key === 'categories') {
    x.type = old?.type ?? input.type;
    if (input.type !== x.type || !['income', 'expense'].includes(x.type))
      throw Error('Tipo inmutable o inválido');
    for (const k of ['color', 'icon']) {
      if (input[k]) x[k] = input[k];
      else delete x[k];
    }
  }
  if (
    s[key].some(
      (t) =>
        t.id !== id &&
        t.type === x.type &&
        normalize(t.name) === normalize(name),
    )
  )
    throw Error('Nombre duplicado');
  s[key] = old ? s[key].map((t) => (t.id === id ? x : t)) : [...s[key], x];
  return this.commit(
    s,
    key === 'categories' ? 'CATEGORY_CHANGED' : 'PAYMENT_CHANGED',
  );
};
Application.prototype.catalogAction = function (
  key,
  id,
  action,
  confirm = () => false,
) {
  const s = this.store.state;
  if (!['categories', 'paymentMethods'].includes(key))
    throw Error('Catálogo inválido');
  const x = s[key].find((t) => t.id === id);
  if (!x) throw Error('Elemento inexistente');
  if (action === 'delete') {
    if (
      x.isPredefined ||
      s.transactions.some(
        (t) =>
          t[key === 'categories' ? 'categoryId' : 'paymentMethodId'] === id,
      )
    )
      throw Error('Elemento protegido o utilizado; archívalo');
    if (!confirm()) return false;
    s[key] = s[key].filter((t) => t.id !== id);
  } else if (['archive', 'reactivate'].includes(action)) {
    if (action === 'archive' && !confirm()) return false;
    x.isActive = action === 'reactivate';
    x.updatedAt = new Date().toISOString();
  } else throw Error('Acción inválida');
  return this.commit(
    s,
    key === 'categories' ? 'CATEGORY_CHANGED' : 'PAYMENT_CHANGED',
  );
};

Application.prototype.updateSettings = function (settings) {
  const s = this.store.state;
  const event =
    settings.language !== s.settings.language
      ? 'LANGUAGE_CHANGED'
      : 'THEME_CHANGED';
  s.settings = { ...settings };
  return this.commit(s, event);
};
Application.prototype.reset = function (confirm) {
  if (this.stale) throw Error('Revisión obsoleta');
  if (!confirm()) return false;
  const s = this.store.state;
  if (s.context !== 'real')
    throw Error('Sal de demostración antes de restablecer');
  const adapter = this.repo.adapter;
  const demoRaw = adapter.storage.getItem('gge:demo');
  if (adapter.load('real').revision !== s.revision)
    throw Error('Conflicto de revisión');
  adapter.storage.removeItem('gge:demo');
  try {
    const next = this.repo.save(initial('real'), s.revision);
    this.store.replace(next, 'SYSTEM_RESET');
    return next;
  } catch (e) {
    try {
      if (demoRaw !== null) adapter.storage.setItem('gge:demo', demoRaw);
    } catch (rollback) {
      this.stale = true;
      throw new AggregateError(
        [e, rollback],
        'Falló la recuperación; recarga y verifica el respaldo',
      );
    }
    throw e;
  }
};
