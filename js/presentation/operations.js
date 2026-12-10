import { alertDialog, confirmDialog } from './dialog.js';
import { translate as tr, catalogLabel } from './i18n.js';
import { historyControls } from './overview.js';
import { today } from '../domain/finance.js';
const el = (tag, text = '') => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
function button(text, fn) {
  const b = el('button', text);
  b.type = 'button';
  b.onclick = fn;
  return b;
}
function field(form, label, name, kind = 'text', value = '', options = []) {
  const wrap = el('label', label),
    n = el(
      kind === 'select' ? 'select' : kind === 'textarea' ? 'textarea' : 'input',
    );
  n.name = name;
  if (kind === 'select') {
    for (const [v, t] of options) {
      const o = el('option', t);
      o.value = v;
      n.append(o);
    }
  } else if (kind !== 'textarea') n.type = kind;
  n.value = value;
  if (kind === 'select' && !value && options.length) n.selectedIndex = 0;
  wrap.append(n);
  form.append(wrap);
  return n;
}
function limit(form, n, max) {
  n.maxLength = max;
  const c = el('small');
  const update = () => (c.textContent = `${[...n.value].length}/${max}`);
  n.addEventListener('input', update);
  update();
  n.after(c);
}
function submit(form, fn) {
  const b = el('button', tr('Guardar'));
  b.type = 'submit';
  form.append(b);
  form.onsubmit = (e) => {
    e.preventDefault();
    fn(Object.fromEntries(new FormData(form)));
  };
}
export function operations(
  main,
  r,
  app,
  refresh,
  report,
  money,
  historyPrefs = {},
  quickOnly = false,
) {
  const s = app.store.state;
  const run = async (fn, modalError = false) => {
    try {
      if ((await fn()) !== false) {
        refresh();
        report('Cambios guardados.');
      }
    } catch (e) {
      if (modalError) await alertDialog(e.message);
      else report(e.message, true);
    }
  };
  async function confirmed(fn, dialogOptions = {}) {
    const before = app.store.state;
    let warning;
    const preview = fn((msg) => {
      warning = msg || 'Confirmación';
      return false;
    });
    if (preview !== false) return preview;
    if (!warning) return false;
    if (
      !(await confirmDialog(
        warning
          .split('\n')
          .map((trLine) => tr(trLine))
          .join('\n'),
        dialogOptions,
      ))
    )
      return false;
    const now = app.store.state;
    if (
      now.context !== before.context ||
      now.revision !== before.revision ||
      app.stale
    )
      throw Error('Revisión obsoleta');
    return fn(() => true);
  }
  function transaction(old, type) {
    main.querySelector('.editor')?.remove();
    const f = el('form');
    f.className = 'editor';
    main.querySelector('h1').after(f);
    f.append(el('h2', tr(old ? 'Editar movimiento' : 'Registrar movimiento')));
    const t = field(f, tr('Tipo'), 'type', 'select', old?.type ?? type, [
      ['expense', tr('Gasto')],
      ['income', tr('Ingreso')],
    ]);
    const concept = field(
      f,
      tr('Concepto'),
      'concept',
      'text',
      old?.concept ?? '',
    );
    concept.required = true;
    limit(f, concept, 120);
    const amount = field(
      f,
      tr('Importe (Bs)'),
      'amount',
      'text',
      old ? (old.amountCents / 100).toFixed(2) : '',
    );
    amount.required = true;
    amount.inputMode = 'decimal';
    const cat = field(f, tr('Categoría'), 'categoryId', 'select');
    const method = field(
      f,
      tr('Método de pago'),
      'paymentMethodId',
      'select',
      old?.paymentMethodId ?? '',
      s.paymentMethods
        .filter((x) => x.isActive || x.id === old?.paymentMethodId)
        .map((x) => [
          x.id,
          catalogLabel(x) + (x.isActive ? '' : ' (' + tr('archivado') + ')'),
        ]),
    );
    method.required = true;
    const date = field(f, tr('Fecha'), 'date', 'date', old?.date ?? today());
    date.required = true;
    const notes = field(
      f,
      tr('Observaciones'),
      'notes',
      'textarea',
      old?.notes ?? '',
    );
    limit(f, notes, 500);
    const opening = field(
      f,
      tr('Ingreso de apertura'),
      'isOpening',
      'checkbox',
    );
    opening.checked = old?.isOpening ?? false;
    function update() {
      cat.replaceChildren();
      for (const x of s.categories.filter(
        (x) => x.type === t.value && (x.isActive || x.id === old?.categoryId),
      )) {
        const o = el(
          'option',
          catalogLabel(x) + (x.isActive ? '' : ' (' + tr('archivada') + ')'),
        );
        o.value = x.id;
        cat.append(o);
      }
      if (
        old &&
        Array.from(cat.options).some((o) => o.value === old.categoryId)
      )
        cat.value = old.categoryId;
      else if (cat.options.length) cat.selectedIndex = 0;
      opening.disabled = t.value !== 'income';
      if (opening.disabled) opening.checked = false;
    }
    t.onchange = update;
    update();
    cat.required = true;
    submit(f, (data) =>
      run(
        () =>
          confirmed(
            (cb) =>
              app.saveTransaction(
                { ...data, isOpening: opening.checked },
                old?.id,
                cb,
              ),
            { title: 'Advertencia', kind: 'warning-dialog' },
          ),
        true,
      ),
    );
    f.append(button(tr('Cancelar'), refresh));
    concept.focus();
  }
  if (quickOnly) {
    transaction(null, 'expense');
    return;
  }
  if (['expenses', 'income', 'history'].includes(r)) {
    const type = r === 'income' ? 'income' : 'expense';
    main.append(
      button(tr('Registrar movimiento'), () => transaction(null, type)),
    );
    if (
      location.hash === '#/expenses' &&
      sessionStorage.getItem('gge:quick') === '1'
    ) {
      sessionStorage.removeItem('gge:quick');
      transaction(null, type);
    }
    const draw = (target, rows) => {
      const list = el('section');
      list.className = 'records history-cards';
      const table = el('table');
      table.className = 'history-table';
      const head = el('thead'),
        hr = el('tr');
      for (const h of [
        tr('Fecha'),
        tr('Concepto'),
        tr('Tipo / importe'),
        tr('Categoría'),
        tr('Método'),
        tr('Observaciones'),
        tr('Acciones'),
      ]) {
        const th = el('th', h);
        th.scope = 'col';
        hr.append(th);
      }
      head.append(hr);
      table.append(head);
      const body = el('tbody');
      for (const x of rows) {
        const category = catalogLabel(
            s.categories.find((c) => c.id === x.categoryId),
          ),
          method = catalogLabel(
            s.paymentMethods.find((m) => m.id === x.paymentMethodId),
          ),
          amount = `${x.type === 'income' ? '+' : '−'} ${money(x.amountCents)}`,
          flags = `${x.date > today() ? ' · ' + tr('Futuro') : ''}${x.isOpening ? ' · ' + tr('Apertura') : ''}`;
        const actions = () => [
          button(tr('Editar'), () => transaction(x, type)),
          button(tr('Eliminar'), () =>
            run(() =>
              confirmed((cb) =>
                app.deleteTransaction(x.id, () =>
                  cb('¿Eliminar este movimiento?'),
                ),
              ),
            ),
          ),
        ];
        const card = el('article');
        card.className = 'card';
        card.append(
          el('strong', x.concept),
          el('p', `${x.date} · ${amount} · ${category}${flags}`),
          el('p', method),
          el('p', x.notes ?? ''),
          ...actions(),
        );
        list.append(card);
        const tableRow = el('tr');
        for (const v of [
          x.date,
          x.concept,
          amount + flags,
          category,
          method,
          x.notes ?? '',
        ])
          tableRow.append(el('td', v));
        const td = el('td');
        td.append(...actions());
        tableRow.append(td);
        body.append(tableRow);
      }
      table.append(body);
      if (rows.length) {
        target.append(list);
        if (r === 'history') target.append(table);
        else list.classList.remove('history-cards');
      } else target.append(el('p', tr('No hay movimientos.')));
    };
    if (r === 'history') historyControls(main, s, historyPrefs, draw);
    else
      draw(
        main,
        s.transactions
          .filter((x) => x.type === type)
          .sort((a, b) => b.date.localeCompare(a.date)),
      );
    return;
  }
  const key = r === 'categories' ? 'categories' : 'paymentMethods';
  function catalog(old) {
    main.querySelector('.editor')?.remove();
    const f = el('form');
    f.className = 'editor';
    main.querySelector('h1').after(f);
    f.append(el('h2', tr(old ? 'Editar elemento' : 'Crear elemento')));
    const n = field(f, tr('Nombre'), 'name', 'text', old?.name ?? '');
    n.required = true;
    n.readOnly = !!old?.isPredefined;
    limit(f, n, 50);
    if (key === 'categories') {
      const t = field(f, tr('Tipo'), 'type', 'select', old?.type ?? 'expense', [
        ['expense', tr('Gasto')],
        ['income', tr('Ingreso')],
      ]);
      t.disabled = !!old;
      field(
        f,
        tr('Color hexadecimal (opcional)'),
        'color',
        'text',
        old?.color ?? '',
      );
      field(
        f,
        tr('Icono alternativo (opcional)'),
        'icon',
        'select',
        old?.icon ?? '',
        [
          ['', tr('Predeterminado')],
          ...Array.from(
            new Set(
              [
                'wallet',
                'book-open',
                'bus',
                'heart',
                'utensils',
                'house',
                'briefcase',
                old?.icon,
              ].filter(Boolean),
            ),
          ).map((x) => [x, x]),
        ],
      );
    }
    submit(f, (data) =>
      run(() =>
        app.saveCatalog(
          key,
          { ...data, type: old?.type ?? data.type },
          old?.id,
        ),
      ),
    );
    f.append(button(tr('Cancelar'), refresh));
    n.focus();
  }
  main.append(button(tr('Crear elemento'), () => catalog(null)));
  const list = el('section');
  list.className = 'records';
  for (const x of s[key]) {
    const card = el('article');
    card.className = 'card';
    card.append(
      el('strong', catalogLabel(x)),
      el(
        'p',
        `${x.isActive ? 'Activo' : 'Archivado'} · ${x.isPredefined ? 'Predefinido' : 'Personalizado'}${x.type ? ' · ' + (x.type === 'income' ? 'Ingreso' : 'Gasto') : ''}`,
      ),
      button(tr('Editar'), () => catalog(x)),
      button(tr(x.isActive ? 'Archivar' : 'Reactivar'), () =>
        run(() =>
          confirmed((cb) =>
            app.catalogAction(
              key,
              x.id,
              x.isActive ? 'archive' : 'reactivate',
              () => cb('¿Archivar este elemento?'),
            ),
          ),
        ),
      ),
    );
    if (!x.isPredefined)
      card.append(
        button(tr('Eliminar'), () =>
          run(() =>
            confirmed((cb) =>
              app.catalogAction(key, x.id, 'delete', () =>
                cb('¿Eliminar este elemento?'),
              ),
            ),
          ),
        ),
      );
    list.append(card);
  }
  main.append(list);
}
