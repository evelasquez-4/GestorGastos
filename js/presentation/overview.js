import { translate as tr, catalogLabel } from './i18n.js';
import { today } from '../domain/finance.js';
import { period, overview, filterRows } from '../domain/overview.js';
const el = (tag, text = '', cls = '') => {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
function control(parent, label, name, type, value, options) {
  const l = el('label', label),
    n = el(options ? 'select' : 'input');
  n.name = name;
  if (options) {
    for (const [v, t] of options) {
      const o = el('option', t);
      o.value = v;
      n.append(o);
    }
  } else n.type = type;
  n.value = value ?? '';
  l.append(n);
  parent.append(l);
  return n;
}
function btn(text, fn) {
  const b = el('button', text);
  b.type = 'button';
  b.onclick = fn;
  return b;
}
export function dashboard(main, s, money, prefs) {
  const day = today(),
    form = el('form', '', 'filters'),
    output = el('section');
  const kind = control(form, tr('Período'), 'kind', '', prefs.kind ?? 'month', [
    ['day', tr('Día')],
    ['week', tr('Semana')],
    ['month', tr('Mes')],
    ['year', tr('Año')],
    ['custom', tr('Personalizado')],
  ]);
  const start = control(form, tr('Desde'), 'start', 'date', prefs.start ?? day),
    end = control(form, tr('Hasta'), 'end', 'date', prefs.end ?? day),
    projection = control(
      form,
      tr('Proyectar hasta'),
      'projection',
      'date',
      prefs.projection >= day ? prefs.projection : day,
    );
  projection.min = day;
  const message = el('p');
  message.setAttribute('role', 'alert');
  function update() {
    start.parentElement.hidden = end.parentElement.hidden =
      kind.value !== 'custom';
    try {
      const range = period(kind.value, day, {
          start: start.value,
          end: end.value,
        }),
        v = overview(s.transactions, range, projection.value, day);
      Object.assign(prefs, {
        kind: kind.value,
        start: start.value,
        end: end.value,
        projection: projection.value,
      });
      message.textContent = '';
      const grid = el('section', '', 'metrics');
      for (const [label, key] of [
        ['Saldo disponible acumulado', 'available'],
        ['Ingresos efectivos del período', 'income'],
        ['Gastos efectivos del período', 'expense'],
        ['Resultado del período', 'result'],
        [tr('Saldo proyectado al') + ' ' + projection.value, 'projected'],
      ]) {
        const c = el('article', tr(label), 'card');
        c.append(el('strong', money(v[key])));
        grid.append(c);
      }
      output.replaceChildren(
        el(
          'p',
          `${range.start} — ${range.end} · ${tr('Fecha financiera')}: ${day}`,
        ),
        grid,
      );
      if (v.available < 0)
        output.append(
          el('p', tr('Advertencia: saldo disponible negativo.'), 'warning'),
        );
      output.append(
        el(
          'p',
          v.topCategory
            ? tr('Mayor gasto') +
                ': ' +
                catalogLabel(
                  s.categories.find((c) => c.id === v.topCategory[0]),
                ) +
                ' · ' +
                money(v.topCategory[1])
            : tr('Sin gastos efectivos en el período.'),
        ),
      );
      output.append(el('h2', tr('Movimientos recientes')));
      for (const x of v.recent)
        output.append(
          el(
            'p',
            `${x.date} · ${x.concept} · ${x.type === 'income' ? '+' : '−'} ${money(x.amountCents)}${x.date > day ? ' · ' + tr('Futuro') : ''}`,
          ),
        );
      if (!v.recent.length) output.append(el('p', tr('No hay movimientos.')));
    } catch (e) {
      message.textContent = tr(e.message);
      output.replaceChildren();
    }
  }
  form.onchange = update;
  form.onsubmit = (e) => {
    e.preventDefault();
    update();
  };
  main.append(form, message, output);
  update();
}
export function historyControls(main, s, prefs, draw) {
  const form = el('form', '', 'filters'),
    details = el('details', '', 'filter-panel');
  details.open = true;
  details.append(el('summary', tr('Buscar y filtrar')));
  details.append(form);
  const all = [['', tr('Todos')]];
  control(form, tr('Concepto u observaciones'), 'query', 'search', prefs.query);
  control(form, tr('Tipo'), 'type', '', prefs.type, [
    ...all,
    ['income', tr('Ingreso')],
    ['expense', tr('Gasto')],
  ]);
  control(form, tr('Categoría'), 'categoryId', '', prefs.categoryId, [
    ...all,
    ...s.categories.map((x) => [
      x.id,
      catalogLabel(x) + (x.isActive ? '' : ' (' + tr('archivada') + ')'),
    ]),
  ]);
  control(form, tr('Método'), 'paymentMethodId', '', prefs.paymentMethodId, [
    ...all,
    ...s.paymentMethods.map((x) => [
      x.id,
      catalogLabel(x) + (x.isActive ? '' : ' (' + tr('archivado') + ')'),
    ]),
  ]);
  for (const [label, name, type] of [
    ['Desde', 'start', 'date'],
    ['Hasta', 'end', 'date'],
    ['Importe mínimo (Bs)', 'min', 'text'],
    ['Importe máximo (Bs)', 'max', 'text'],
  ])
    control(form, tr(label), name, type, prefs[name]);
  control(form, tr('Orden'), 'order', '', prefs.order ?? 'date-desc', [
    ['date-desc', tr('Fecha reciente')],
    ['date-asc', tr('Fecha antigua')],
    ['amount-desc', tr('Mayor importe')],
    ['amount-asc', tr('Menor importe')],
  ]);
  const msg = el('p');
  msg.setAttribute('role', 'status');
  const results = el('section');
  function update() {
    Object.assign(prefs, Object.fromEntries(new FormData(form)));
    try {
      const rows = filterRows(s.transactions, prefs);
      msg.textContent = `${rows.length} ${tr('movimientos encontrados')}`;
      results.replaceChildren();
      draw(results, rows);
    } catch (e) {
      msg.textContent = tr(e.message);
      results.replaceChildren();
    }
  }
  form.append(
    btn(tr('Restablecer filtros'), () => {
      for (const n of form.elements)
        if (n.name) n.value = n.name === 'order' ? 'date-desc' : '';
      update();
    }),
  );
  form.oninput = update;
  form.onsubmit = (e) => {
    e.preventDefault();
    update();
  };
  main.append(details, msg, results);
  update();
}
