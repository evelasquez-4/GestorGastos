import { translate as tr } from './i18n.js';
import { confirmDialog } from './dialog.js';
import { inspectBackup, merge } from '../domain/imports.js';
import { backup } from '../domain/reports.js';
import { integrity } from '../domain/validation.js';
const el = (tag, text = '') => {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
};
function button(parent, text, fn) {
  const b = el('button', text);
  b.type = 'button';
  b.onclick = fn;
  parent.append(b);
  return b;
}
function download(s) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(backup(s, 'full'), null, 2)], {
      type: 'application/json',
    }),
  );
  try {
    const a = el('a');
    a.href = url;
    a.download = `GGE-${s.context}-backup.json`;
    a.click();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
export function complement(main, r, app, validate, render, notify) {
  const s = app.store.state,
    en = s.settings.language === 'en',
    t = (a, b) => (en ? b : a);
  const safe = (fn) => async () => {
    try {
      await fn();
    } catch (e) {
      notify(tr(e.message), true);
    }
  };
  if (r === 'settings') {
    const settings = el('section');
    settings.className = 'settings-form';
    for (const [key, label, options] of [
      [
        'language',
        t('Idioma', 'Language'),
        [
          ['es', 'Español'],
          ['en', 'English'],
        ],
      ],
      [
        'theme',
        t('Tema', 'Theme'),
        [
          ['light', t('Claro', 'Light')],
          ['dark', t('Oscuro', 'Dark')],
        ],
      ],
    ]) {
      const l = el('label', label),
        select = el('select');
      for (const [v, n] of options) {
        const o = el('option', n);
        o.value = v;
        select.append(o);
      }
      select.value = s.settings[key];
      select.onchange = safe(() => {
        app.updateSettings({
          ...app.store.state.settings,
          [key]: select.value,
        });
        render();
      });
      l.append(select);
      settings.append(l);
    }
    main.append(settings);
    return;
  }
  if (r === 'maintenance') {
    main.append(
      el(
        'p',
        t(
          'Elimina datos reales y ficticios y recupera los catálogos iniciales.',
          'Remove real and demo data and restore initial catalogs.',
        ),
      ),
    );
    button(
      main,
      t('Descargar respaldo opcional', 'Download optional backup'),
      safe(() => download(s)),
    );
    button(
      main,
      t('Restablecer aplicación', 'Reset application'),
      safe(async () => {
        if (
          !(await confirmDialog(
            t('¿Restablecer todos los datos GGE?', 'Reset all GGE data?'),
          ))
        )
          return;
        if (
          app.store.state.revision !== s.revision ||
          app.store.state.context !== s.context
        )
          throw Error('Revisión obsoleta');
        if (app.reset(() => true)) {
          notify(t('Aplicación restablecida', 'Application reset'));
          render();
        }
      }),
    );
    return;
  }
  button(
    main,
    t('Descargar respaldo completo', 'Download full backup'),
    safe(() => download(s)),
  );
  const label = el(
      'label',
      t('Seleccionar respaldo JSON', 'Select JSON backup'),
    ),
    file = el('input');
  file.type = 'file';
  file.accept = '.json,application/json';
  label.append(file);
  main.append(label);
  const panel = el('section');
  main.append(panel);
  file.onchange = safe(async () => {
    panel.replaceChildren();
    const f = file.files[0];
    if (!f) return;
    if (f.size > 20000000) throw Error('Archivo demasiado grande');
    const b = inspectBackup(await f.text(), s, validate);
    panel.append(
      el(
        'p',
        `${t(b.scope === 'full' ? 'Completo' : 'Parcial', b.scope === 'full' ? 'Full' : 'Partial')} · ${t(b.sourceContext === 'real' ? 'Real' : 'Demostración', b.sourceContext === 'real' ? 'Real' : 'Demo')} · ${b.data.transactions.length} ${t('movimientos', 'transactions')}`,
      ),
    );
    const choices = {};
    const result = el('section');
    panel.append(result);
    function draw() {
      result.replaceChildren();
      const plan = merge(s, b, choices);
      for (const c of plan.conflicts) {
        const field = el('fieldset');
        field.append(
          el('legend', c.id),
          el('pre', JSON.stringify(c.local, null, 2)),
          el('pre', JSON.stringify(c.imported, null, 2)),
        );
        button(field, t('Conservar local', 'Keep local'), () => {
          choices[c.id] = 'local';
          draw();
        });
        button(field, t('Usar importado', 'Use imported'), () => {
          choices[c.id] = 'imported';
          draw();
        });
        result.append(field);
      }
      const apply = button(
        result,
        t('Confirmar fusión', 'Confirm merge'),
        safe(() => {
          if (
            app.store.state.revision !== s.revision ||
            app.store.state.context !== s.context
          )
            throw Error('Revisión obsoleta');
          if (plan.conflicts.length || !integrity(plan.candidate))
            throw Error('Conflictos o referencias inválidas');
          app.commit(plan.candidate, 'DATA_IMPORTED');
          notify(t('Fusión completada', 'Merge complete'));
          render();
        }),
      );
      apply.disabled = !plan.valid;
      result.append(
        el(
          'p',
          `${plan.added} ${t('nuevos', 'new')}; ${plan.skipped} ${t('omitidos', 'skipped')}`,
        ),
      );
    }
    draw();
    if (b.scope === 'full')
      button(
        panel,
        t(
          'Reemplazar con respaldo preventivo',
          'Replace with preventive backup',
        ),
        safe(async () => {
          if (
            app.store.state.revision !== s.revision ||
            app.store.state.context !== s.context ||
            app.stale
          )
            throw Error('Revisión obsoleta');
          if (
            !(await confirmDialog(
              t('¿Preparar reemplazo?', 'Prepare replacement?'),
            ))
          )
            return;
          download(s);
          if (
            !(await confirmDialog(
              t(
                'Confirma que guardaste el respaldo preventivo.',
                'Confirm you saved the preventive backup.',
              ),
            ))
          )
            return;
          app.commit({ ...s, ...b.data }, 'DATA_IMPORTED');
          notify(t('Reemplazo completado', 'Replacement complete'));
          render();
        }),
      );
    button(panel, t('Cancelar', 'Cancel'), () => {
      panel.replaceChildren();
      file.value = '';
    });
  });
}
