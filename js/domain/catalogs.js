export function initial(context = 'real', now = new Date().toISOString()) {
  if (!['real', 'demo'].includes(context)) throw Error('Contexto inválido');
  const base = {
    isPredefined: true,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  };
  const categories = [
    [
      'G',
      'expense',
      [
        'Alimentación',
        'Transporte',
        'Educación',
        'Vivienda y servicios',
        'Salud',
        'Entretenimiento',
        'Compras personales',
        'Otros gastos',
      ],
    ],
    [
      'I',
      'income',
      ['Apoyo familiar', 'Becas', 'Trabajo', 'Ventas', 'Otros ingresos'],
    ],
  ].flatMap(([prefix, type, names]) =>
    names.map((name, i) => ({
      ...base,
      id: `CAT-${prefix}0${i + 1}`,
      type,
      name,
    })),
  );
  const paymentMethods = [
    'Efectivo',
    'Tarjeta débito',
    'Tarjeta crédito',
    'Transferencia bancaria',
    'Pago mediante QR',
    'Otro método',
  ].map((name, i) => ({ ...base, id: `MP-00${i + 1}`, name }));
  return {
    schemaVersion: 1,
    context,
    revision: 0,
    updatedAt: now,
    transactions: [],
    categories,
    paymentMethods,
    settings: { language: 'es', theme: 'light' },
  };
}
