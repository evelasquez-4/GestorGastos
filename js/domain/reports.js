import { balance, today } from './finance.js';
import { period } from './overview.js';
const add = (a, b) => {
  const n = a + b;
  if (!Number.isSafeInteger(n)) throw Error('Total fuera de rango');
  return n;
};
export function statistics(rows, range, day = today()) {
  period('custom', day, range);
  const effective = rows.filter(
    (x) => x.date >= range.start && x.date <= range.end && x.date <= day,
  );
  const group = (type) => {
    const m = new Map();
    let total = 0;
    for (const x of effective.filter((x) => x.type === type)) {
      m.set(x.categoryId, add(m.get(x.categoryId) || 0, x.amountCents));
      total = add(total, x.amountCents);
    }
    return [...m]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([id, amount]) => ({ id, amount, percent: (amount / total) * 100 }));
  };
  const buckets = new Map();
  for (const x of effective) {
    const k = x.date;
    const b = buckets.get(k) || { date: k, income: 0, expense: 0 };
    b[x.type] = add(b[x.type], x.amountCents);
    buckets.set(k, b);
  }
  const comparison = [...buckets.values()].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const opening = balance(
    rows.filter((x) => x.date < range.start),
    day,
  );
  let running = opening;
  const evolution = comparison.map((x) => ({
    date: x.date,
    amount: (running = add(running, add(x.income, -x.expense))),
  }));
  return {
    expenses: group('expense'),
    income: group('income'),
    comparison,
    evolution,
    opening,
  };
}
export function backup(
  s,
  scope,
  rows = s.transactions,
  now = new Date().toISOString(),
) {
  if (!['full', 'partial'].includes(scope)) throw Error('Alcance inválido');
  const full = scope === 'full',
    transactions = full ? s.transactions : rows;
  const data = {
    transactions,
    categories: full
      ? s.categories
      : s.categories.filter((c) =>
          transactions.some((x) => x.categoryId === c.id),
        ),
    paymentMethods: full
      ? s.paymentMethods
      : s.paymentMethods.filter((c) =>
          transactions.some((x) => x.paymentMethodId === c.id),
        ),
  };
  if (full) data.settings = s.settings;
  return structuredClone({
    format: 'GGE_BACKUP',
    schemaVersion: 1,
    scope,
    sourceContext: s.context,
    exportedAt: now,
    currency: 'BOB',
    data,
  });
}
export function csvCell(v) {
  let s = String(v ?? '');
  if (/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/u.test(s)) s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
}
export function reportRows(
  s,
  rows,
  day = today(),
  t = (x) => x,
  label = (x) => x?.name,
) {
  return rows.map((x) => [
    x.date,
    t(x.type === 'income' ? 'Ingreso' : 'Gasto'),
    x.concept,
    (x.amountCents / 100).toFixed(2),
    label(s.categories.find((c) => c.id === x.categoryId)) ?? x.categoryId,
    label(s.paymentMethods.find((c) => c.id === x.paymentMethodId)) ??
      x.paymentMethodId,
    t(x.date > day ? 'Futuro' : 'Efectivo'),
    x.notes ?? '',
    t(x.isOpening ? 'Sí' : 'No'),
  ]);
}
export const headers = [
  'Fecha',
  'Tipo',
  'Concepto',
  'Importe BOB',
  'Categoría',
  'Método',
  'Estado',
  'Observaciones',
  'Apertura',
];
export function csv(
  s,
  rows,
  day = today(),
  t = (x) => x,
  label = (x) => x?.name,
) {
  return (
    '\uFEFF' +
    [
      [t('Contexto'), ...headers.map(t)],
      ...reportRows(s, rows, day, t, label).map((r) => [
        t(s.context === 'demo' ? 'FICTICIO' : 'REAL'),
        ...r,
      ]),
    ]
      .map((r) => r.map(csvCell).join(','))
      .join('\r\n') +
    '\r\n'
  );
}
export function totals(rows, day = today()) {
  const t = { income: 0, expense: 0, futureIncome: 0, futureExpense: 0 };
  for (const x of rows) {
    const k =
      x.date > day
        ? x.type === 'income'
          ? 'futureIncome'
          : 'futureExpense'
        : x.type;
    t[k] = add(t[k], x.amountCents);
  }
  return { ...t, result: add(t.income, -t.expense) };
}
