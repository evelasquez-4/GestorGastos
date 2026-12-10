import { today, validDate, balance, cents } from './finance.js';
const iso = (d) => d.toISOString().slice(0, 10);
export function period(kind = 'month', day = today(), custom = {}) {
  if (!validDate(day)) throw Error('Fecha inválida');
  const d = new Date(day + 'T00:00:00Z'),
    y = d.getUTCFullYear(),
    m = d.getUTCMonth();
  let start = day,
    end = day;
  if (kind === 'week') {
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    start = iso(d);
    d.setUTCDate(d.getUTCDate() + 6);
    end = iso(d);
  } else if (kind === 'month') {
    start = iso(new Date(Date.UTC(y, m, 1)));
    end = iso(new Date(Date.UTC(y, m + 1, 0)));
  } else if (kind === 'year') {
    start = `${y}-01-01`;
    end = `${y}-12-31`;
  } else if (kind === 'custom') {
    ({ start, end } = custom);
  } else if (kind !== 'day') throw Error('Período inválido');
  if (!validDate(start) || !validDate(end) || start > end)
    throw Error('Rango de fechas inválido');
  return { start, end };
}
export function overview(rows, range, projection, day = today()) {
  if (!validDate(projection) || projection < day)
    throw Error('La proyección no puede ser anterior a hoy');
  const effective = rows.filter(
      (x) => x.date <= day && x.date >= range.start && x.date <= range.end,
    ),
    income = balance(
      effective.filter((x) => x.type === 'income'),
      day,
    ),
    expense = -balance(
      effective.filter((x) => x.type === 'expense'),
      day,
    ),
    totals = new Map();
  for (const x of effective.filter((x) => x.type === 'expense')) {
    const n = (totals.get(x.categoryId) ?? 0) + x.amountCents;
    if (!Number.isSafeInteger(n)) throw Error('Total fuera de rango');
    totals.set(x.categoryId, n);
  }
  return {
    available: balance(rows, day),
    projected: balance(rows, projection),
    income,
    expense,
    result: balance(effective, day),
    topCategory:
      [...totals].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] ??
      null,
    recent: [...rows]
      .sort(
        (a, b) =>
          b.date.localeCompare(a.date) ||
          b.createdAt.localeCompare(a.createdAt),
      )
      .slice(0, 5),
  };
}
export function filterRows(rows, f = {}) {
  const q = (f.query ?? '').trim().normalize('NFC').toLowerCase(),
    min = f.min && !/^0+(?:[.,]0{1,2})?$/.test(f.min) ? cents(f.min) : 0,
    max = f.max
      ? /^0+(?:[.,]0{1,2})?$/.test(f.max)
        ? 0
        : cents(f.max)
      : Infinity;
  if (
    min > max ||
    (f.start && !validDate(f.start)) ||
    (f.end && !validDate(f.end)) ||
    (f.start && f.end && f.start > f.end)
  )
    throw Error('Rango inválido');
  return rows
    .filter(
      (x) =>
        (!q ||
          [x.concept, x.notes ?? ''].some((t) =>
            t.normalize('NFC').toLowerCase().includes(q),
          )) &&
        (!f.type || x.type === f.type) &&
        (!f.categoryId || x.categoryId === f.categoryId) &&
        (!f.paymentMethodId || x.paymentMethodId === f.paymentMethodId) &&
        (!f.start || x.date >= f.start) &&
        (!f.end || x.date <= f.end) &&
        x.amountCents >= min &&
        x.amountCents <= max,
    )
    .sort((a, b) => {
      const dir = f.order?.endsWith('asc') ? 1 : -1;
      return (
        dir *
          (f.order?.startsWith('amount')
            ? a.amountCents - b.amountCents
            : a.date.localeCompare(b.date)) || a.id.localeCompare(b.id)
      );
    });
}
