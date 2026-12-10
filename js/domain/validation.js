import { initial } from './catalogs.js';
import { validDate } from './finance.js';
export function validator(schemas) {
  const refs = new Map(schemas.map((s) => [s.$id, s]));
  function check(s, v) {
    if (s.$ref) {
      if (!refs.has(s.$ref)) throw Error('Referencia de esquema desconocida');
      return check(refs.get(s.$ref), v);
    }
    if (
      s.type &&
      !{
        object: v !== null && typeof v === 'object' && !Array.isArray(v),
        array: Array.isArray(v),
        string: typeof v === 'string',
        integer: Number.isInteger(v),
        boolean: typeof v === 'boolean',
      }[s.type]
    )
      return false;
    if ('const' in s && v !== s.const) return false;
    if (s.enum && !s.enum.includes(v)) return false;
    if (s.anyOf && !s.anyOf.some((x) => check(x, v))) return false;
    if (typeof v === 'string') {
      if (s.pattern && !new RegExp(s.pattern).test(v)) return false;
      if (
        [...v].length < (s.minLength ?? 0) ||
        [...v].length > (s.maxLength ?? Infinity)
      )
        return false;
      if (s.format === 'date' && !validDate(v)) return false;
      if (
        s.format === 'date-time' &&
        (!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?Z$/.test(
          v,
        ) ||
          !validDate(v.slice(0, 10)) ||
          !Number.isFinite(Date.parse(v)))
      )
        return false;
    }
    if (
      typeof v === 'number' &&
      (v < (s.minimum ?? -Infinity) || v > (s.maximum ?? Infinity))
    )
      return false;
    if (
      Array.isArray(v) &&
      (v.length < (s.minItems ?? 0) ||
        (s.items && !v.every((x) => check(s.items, x))))
    )
      return false;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (s.required?.some((k) => !Object.hasOwn(v, k))) return false;
      if (
        s.additionalProperties === false &&
        Object.keys(v).some((k) => !Object.hasOwn(s.properties ?? {}, k))
      )
        return false;
      for (const [k, x] of Object.entries(s.properties ?? {}))
        if (Object.hasOwn(v, k) && !check(x, v[k])) return false;
    }
    if (s.if) {
      const branch = check(s.if, v) ? s.then : s.else;
      if (branch && !check(branch, v)) return false;
    }
    return true;
  }
  return (name, value) =>
    check(
      refs.get('https://gge.invalid/schema/' + name + '.schema.json'),
      value,
    );
}
export const normalize = (s) =>
  s.normalize('NFC').trim().replace(/\s+/gu, ' ').toLowerCase();
export function integrity(s) {
  const base = initial(s.context);
  for (const key of ['categories', 'paymentMethods', 'transactions']) {
    const rows = s[key];
    if (new Set(rows.map((x) => x.id.toLowerCase())).size !== rows.length)
      return false;
    if (rows.some((x) => Date.parse(x.updatedAt) < Date.parse(x.createdAt)))
      return false;
    if (key !== 'transactions') {
      if (
        new Set(rows.map((x) => (x.type ?? '') + ':' + normalize(x.name)))
          .size !== rows.length
      )
        return false;
      if (
        base[key].some(
          (b) =>
            !rows.some(
              (x) =>
                x.id === b.id &&
                x.name === b.name &&
                x.type === b.type &&
                x.isPredefined,
            ),
        )
      )
        return false;
    }
  }
  const cats = new Map(s.categories.map((x) => [x.id, x])),
    methods = new Set(s.paymentMethods.map((x) => x.id));
  return s.transactions.every(
    (x) =>
      cats.get(x.categoryId)?.type === x.type && methods.has(x.paymentMethodId),
  );
}
export function contextValidator(validate) {
  return (s) => validate('data-context', s) && integrity(s);
}
