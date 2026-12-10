import { normalize, integrity } from './validation.js';
const keys = ['categories', 'paymentMethods', 'transactions'];
const canonical = (x) =>
  JSON.stringify(
    Object.fromEntries(
      Object.entries(x)
        .filter(([k]) => !['createdAt', 'updatedAt'].includes(k))
        .sort(([a], [b]) => a.localeCompare(b)),
    ),
  );
export function inspectBackup(raw, state, validate) {
  if (typeof raw !== 'string' || raw.length > 20000000)
    throw Error('Archivo inválido o demasiado grande');
  const b = JSON.parse(raw);
  if (
    !['full', 'partial'].includes(b?.scope) ||
    !validate('backup-' + b.scope, b)
  )
    throw Error('Respaldo inválido');
  if (b.sourceContext !== state.context) throw Error('Contexto incompatible');
  for (const k of keys) {
    if (
      new Set(b.data[k].map((x) => x.id.toLowerCase())).size !==
      b.data[k].length
    )
      throw Error('Identificadores duplicados');
    if (
      b.data[k].some((x) => Date.parse(x.updatedAt) < Date.parse(x.createdAt))
    )
      throw Error('Marcas temporales inválidas');
  }
  const candidate = { ...state, ...b.data };
  if (b.scope === 'full' && !integrity(candidate))
    throw Error('Integridad inválida');
  return b;
}
export function merge(state, b, choices = {}) {
  const next = structuredClone(state),
    conflicts = [],
    remap = { categories: new Map(), paymentMethods: new Map() };
  let added = 0,
    skipped = 0;
  for (const k of keys) {
    for (const raw of b.data[k]) {
      const x = structuredClone(raw);
      if (k === 'transactions') {
        x.categoryId =
          remap.categories.get(x.categoryId.toLowerCase()) || x.categoryId;
        x.paymentMethodId =
          remap.paymentMethods.get(x.paymentMethodId.toLowerCase()) ||
          x.paymentMethodId;
      }
      const list = next[k];
      let old = list.find((y) => y.id.toLowerCase() === x.id.toLowerCase());
      if (!old && k !== 'transactions')
        old = list.find(
          (y) => y.type === x.type && normalize(y.name) === normalize(x.name),
        );
      if (!old) {
        if (k !== 'transactions') remap[k].set(x.id.toLowerCase(), x.id);
        list.push(x);
        added++;
        continue;
      }
      if (k === 'categories' && old.type !== x.type)
        throw Error('Tipo de categoría inmutable');
      const original = x.id;
      x.id = old.id;
      if (k !== 'transactions') remap[k].set(original.toLowerCase(), old.id);
      if (canonical(old) === canonical(x)) {
        skipped++;
        continue;
      }
      const id = k + ':' + original;
      const choice = choices[id];
      if (!['local', 'imported'].includes(choice)) {
        conflicts.push({ id, local: old, imported: x });
        continue;
      }
      if (choice === 'imported') {
        if (
          k !== 'transactions' &&
          (old.isPredefined !== x.isPredefined ||
            (old.isPredefined && old.name !== x.name))
        )
          throw Error('Nombre protegido');
        list[list.indexOf(old)] = x;
      } else skipped++;
    }
  }
  return {
    candidate: next,
    conflicts,
    added,
    skipped,
    valid: conflicts.length === 0 && integrity(next),
  };
}
