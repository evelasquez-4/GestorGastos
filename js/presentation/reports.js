import { translate as tr, catalogLabel } from './i18n.js';
import {
  statistics,
  backup,
  csv,
  reportRows,
  headers,
  totals,
} from '../domain/reports.js';
import { period, filterRows } from '../domain/overview.js';
import { today } from '../domain/finance.js';
const el = (tag, text = '') => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
const money = (n) => 'Bs ' + (n / 100).toFixed(2);
function table(parent, heads, rows) {
  const t = el('table');
  t.className = 'report-table';
  const h = t.createTHead().insertRow();
  for (const x of heads) {
    const c = el('th', tr(x));
    c.scope = 'col';
    h.append(c);
  }
  const b = t.createTBody();
  for (const r of rows) {
    const tr = b.insertRow();
    for (const x of r) tr.append(el('td', String(x)));
  }
  parent.append(t);
}
let charts = [];
export function disposeCharts() {
  for (const c of charts) c.destroy();
  charts = [];
}
export function statsView(main, s, prefs) {
  const day = today(),
    f = el('form');
  f.className = 'filters';
  const select = el('select');
  for (const [v, n] of [
    ['day', tr('Día')],
    ['week', tr('Semana')],
    ['month', tr('Mes')],
    ['year', tr('Año')],
    ['custom', tr('Personalizado')],
  ]) {
    const o = el('option', n);
    o.value = v;
    select.append(o);
  }
  select.value = prefs.kind || 'month';
  const label = el('label', tr('Período'));
  label.append(select);
  f.append(label);
  const dates = ['start', 'end'].map((k, i) => {
    const l = el('label', tr(i ? 'Hasta' : 'Desde')),
      n = el('input');
    n.type = 'date';
    n.value = prefs[k] || day;
    l.append(n);
    f.append(l);
    return n;
  });
  const out = el('section');
  out.className = 'chart-grid';
  main.append(f, out);
  function draw() {
    disposeCharts();
    out.replaceChildren();
    dates.forEach((n) => (n.parentElement.hidden = select.value !== 'custom'));
    try {
      const range = period(select.value, day, {
        start: dates[0].value,
        end: dates[1].value,
      });
      Object.assign(prefs, {
        kind: select.value,
        start: dates[0].value,
        end: dates[1].value,
      });
      const v = statistics(s.transactions, range, day),
        name = (id) =>
          catalogLabel(s.categories.find((c) => c.id === id)) || id;
      const groups = [
        [
          'Gastos por categoría',
          'doughnut',
          v.expenses.map((x) => name(x.id)),
          [
            {
              label: tr('Gastos'),
              data: v.expenses.map((x) => x.amount / 100),
            },
          ],
          ['Categoría', tr('Importe'), tr('Porcentaje')],
          v.expenses.map((x) => [
            name(x.id),
            money(x.amount),
            x.percent.toFixed(2) + '%',
          ]),
        ],
        [
          'Ingresos y gastos',
          'bar',
          v.comparison.map((x) => x.date),
          [
            {
              label: tr('Ingresos'),
              data: v.comparison.map((x) => x.income / 100),
              backgroundColor: '#15803D',
            },
            {
              label: tr('Gastos'),
              data: v.comparison.map((x) => x.expense / 100),
              backgroundColor: '#B91C1C',
            },
          ],
          ['Fecha', tr('Ingresos'), tr('Gastos')],
          v.comparison.map((x) => [x.date, money(x.income), money(x.expense)]),
        ],
        [
          'Evolución del saldo',
          'line',
          [tr('Saldo anterior'), ...v.evolution.map((x) => x.date)],
          [
            {
              label: tr('Saldo'),
              data: [v.opening, ...v.evolution.map((x) => x.amount)].map(
                (x) => x / 100,
              ),
              borderColor: '#2563EB',
            },
          ],
          ['Fecha', tr('Saldo')],
          [
            [tr('Saldo anterior'), money(v.opening)],
            ...v.evolution.map((x) => [x.date, money(x.amount)]),
          ],
        ],
        [
          'Fuentes de ingresos',
          'bar',
          v.income.map((x) => name(x.id)),
          [
            {
              label: tr('Ingresos'),
              data: v.income.map((x) => x.amount / 100),
              backgroundColor: '#0F766E',
            },
          ],
          ['Categoría', tr('Importe'), tr('Porcentaje')],
          v.income.map((x) => [
            name(x.id),
            money(x.amount),
            x.percent.toFixed(2) + '%',
          ]),
        ],
      ];
      for (const [title, type, labels, datasets, heads, rows] of groups) {
        const card = el('article');
        card.className = 'card';
        card.append(el('h2', tr(title)));
        if (!rows.length)
          card.append(el('p', tr('Sin movimientos efectivos.')));
        else {
          if (globalThis.Chart) {
            const canvas = el('canvas');
            canvas.setAttribute('aria-hidden', 'true');
            card.append(canvas);
            charts.push(
              new globalThis.Chart(canvas, {
                type,
                data: { labels, datasets },
                options: {
                  responsive: true,
                  animation: false,
                  indexAxis: title === 'Fuentes de ingresos' ? 'y' : 'x',
                },
              }),
            );
          } else {
            const max = Math.max(
              1,
              ...datasets.flatMap((d) => d.data.map(Math.abs)),
            );
            const visual = el('div');
            visual.setAttribute('aria-hidden', 'true');
            for (let i = 0; i < labels.length; i++) {
              const p = el('p', labels[i]);
              visual.append(p);
              for (const d of datasets) {
                const bar = el('div');
                bar.className = 'fallback-bar';
                bar.style.width = (Math.abs(d.data[i]) / max) * 100 + '%';
                bar.textContent = d.label + ': ' + d.data[i].toFixed(2);
                visual.append(bar);
              }
            }
            card.append(
              visual,
              el('p', tr('Vista gráfica provisional: Chart.js no instalado.')),
            );
          }
          table(card, heads, rows);
        }
        out.append(card);
      }
    } catch (e) {
      out.append(el('p', tr(e.message)));
    }
  }
  f.onchange = draw;
  f.onsubmit = (e) => {
    e.preventDefault();
    draw();
  };
  draw();
}
function download(text, type, name) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = el('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function reportsView(main, s, filters, validate) {
  const scope = el('select');
  for (const [v, n] of [
    ['full', tr('Todos los registros')],
    ['partial', tr('Filtros del historial')],
  ]) {
    const o = el('option', n);
    o.value = v;
    scope.append(o);
  }
  const l = el('label', tr('Alcance'));
  l.append(scope);
  main.append(l);
  const status = el('p');
  status.setAttribute('role', 'status');
  main.append(status);
  const selected = () =>
    scope.value === 'full'
      ? s.transactions
      : filterRows(s.transactions, filters);
  const prefix = () =>
    `GGE-${s.context === 'demo' ? 'FICTICIO' : 'real'}-${scope.value}-${today()}`;
  function action(label, fn) {
    const b = el('button', label);
    b.onclick = () => {
      try {
        fn(selected());
        status.textContent = tr('Solicitud de descarga o impresión iniciada.');
      } catch (e) {
        status.textContent = tr(e.message);
      }
    };
    main.append(b);
  }
  action('CSV', (rows) =>
    download(
      csv(
        s,
        rows,
        today(),
        (x) => tr(x),
        (x) => catalogLabel(x) || undefined,
      ),
      'text/csv;charset=utf-8',
      prefix() + '.csv',
    ),
  );
  action('JSON', (rows) => {
    const doc = backup(s, scope.value, rows);
    if (!validate('backup-' + scope.value, doc))
      throw Error('Respaldo inválido');
    download(
      JSON.stringify(doc, null, 2),
      'application/json',
      prefix() + '.json',
    );
  });
  const report = el('section');
  report.id = 'print-report';
  main.append(report);
  action('PDF', (rows) => {
    const t = totals(rows),
      title =
        'GGE — ' +
        tr('Reporte financiero') +
        ' ' +
        tr(s.context === 'demo' ? 'FICTICIO' : 'REAL'),
      summary = [
        `${tr('Fecha')}: ${today()} | BOB | ${scope.value}`,
        `${tr('Filtros')}: ${scope.value === 'partial' ? JSON.stringify(filters) : tr('Todos')}`,
        `${tr('Ingresos')}: ${money(t.income)} | ${tr('Gastos')}: ${money(t.expense)} | ${tr('Resultado')}: ${money(t.result)}`,
        `${tr('Futuros')}: ${tr('Ingresos')} ${money(t.futureIncome)} | ${tr('Gastos')} ${money(t.futureExpense)}`,
      ];
    const cats = new Map();
    for (const x of rows) {
      const k =
        tr(x.type === 'income' ? 'Ingreso' : 'Gasto') +
        ' / ' +
        (catalogLabel(s.categories.find((c) => c.id === x.categoryId)) ||
          x.categoryId) +
        ' / ' +
        tr(x.date > today() ? 'Futuro' : 'Efectivo');
      cats.set(k, (cats.get(k) || 0) + x.amountCents);
    }
    const body = reportRows(
      s,
      rows,
      today(),
      (x) => tr(x),
      (x) => catalogLabel(x) || undefined,
    );
    if (globalThis.jspdf?.jsPDF) {
      const doc = new globalThis.jspdf.jsPDF({ orientation: 'landscape' });
      if (typeof doc.autoTable !== 'function')
        throw Error('AutoTable no instalado');
      doc.setFontSize(14);
      doc.text(title, 14, 15);
      doc.setFontSize(9);
      const lines = summary.flatMap((x) => doc.splitTextToSize(x, 265));
      doc.text(lines, 14, 24);
      doc.autoTable({
        startY: 28 + lines.length * 4,
        head: [[tr('Categoría'), tr('Importe')]],
        body: [...cats].map(([k, v]) => [k, money(v)]),
      });
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 8,
        head: [headers.map((x) => tr(x))],
        body,
        styles: { fontSize: 7 },
      });
      for (let i = 1; i <= doc.getNumberOfPages(); i++) {
        doc.setPage(i);
        doc.text(`${i}/${doc.getNumberOfPages()}`, 270, 200);
      }
      doc.save(prefix() + '.pdf');
    } else {
      report.replaceChildren(
        el('h1', title),
        ...summary.map((x) => el('p', x)),
      );
      table(
        report,
        ['Categoría', tr('Importe')],
        [...cats].map(([k, v]) => [k, money(v)]),
      );
      table(report, headers, body);
      window.print();
    }
  });
  main.append(
    el(
      'p',
      tr(
        'PDF: si jsPDF y AutoTable no están instalados, utiliza Guardar como PDF en el diálogo de impresión. Los filtros se toman del historial de esta sesión.',
      ),
    ),
  );
}
