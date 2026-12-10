import { initial } from './catalogs.js';
import { today } from './finance.js';
export function demo(now = new Date(), uuid = () => crypto.randomUUID()) {
  const stamp = now.toISOString(),
    s = initial('demo', stamp),
    [y, m, d] = today(now).split('-').map(Number);
  for (let month = 0; month < 3; month++) {
    const incomes = month === 2 ? 2 : 3,
      expenses = month === 2 ? 8 : 7;
    for (let i = 0; i < incomes + expenses; i++) {
      const income = i < incomes,
        day = Math.min(i + 1, month === 0 ? d : 28),
        date = new Date(Date.UTC(y, m - 1 - month, day))
          .toISOString()
          .slice(0, 10);
      s.transactions.push({
        id: uuid(),
        type: income ? 'income' : 'expense',
        concept:
          (income ? 'Ingreso ficticio ' : 'Gasto ficticio ') +
          (s.transactions.length + 1),
        amountCents: income ? 50000 + i * 15000 : 2500 + i * 1200,
        categoryId: income ? `CAT-I0${(i % 5) + 1}` : `CAT-G0${(i % 8) + 1}`,
        paymentMethodId: `MP-00${(i % 6) + 1}`,
        date,
        isOpening: false,
        createdAt: stamp,
        updatedAt: stamp,
      });
    }
  }
  return s;
}
