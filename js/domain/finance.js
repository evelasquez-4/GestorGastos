export function cents(text) {
  const s = String(text).trim();
  if (!/^\d{1,6}(?:[.,]\d{1,2})?$/.test(s)) throw Error('Importe inválido');
  const [a, b = ''] = s.split(/[.,]/);
  const n = Number(a) * 100 + Number(b.padEnd(2, '0'));
  if (n < 1 || n > 99999999) throw Error('Importe fuera de rango');
  return n;
}
export function today(now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/La_Paz',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}`;
}
export function balance(rows, until) {
  return rows
    .filter((x) => x.date <= until)
    .reduce((s, x) => {
      const n = s + (x.type === 'income' ? x.amountCents : -x.amountCents);
      if (!Number.isSafeInteger(n)) throw Error('Saldo fuera de rango');
      return n;
    }, 0);
}
export function validDate(s) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    !Number.isNaN(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s
  );
}
