import { translate as tr } from '../presentation/i18n.js';
import { complement } from '../presentation/complement.js';
import {
  statsView,
  reportsView,
  disposeCharts,
} from '../presentation/reports.js';
import { dashboard } from '../presentation/overview.js';
import { operations } from '../presentation/operations.js';
import { validator, contextValidator } from '../domain/validation.js';
import { StorageAdapter } from '../infrastructure/storage.js';
import { ContextRepository } from '../infrastructure/repositories.js';
import { AppStore, EventBus } from './store.js';
import { Router, routes, route } from './router.js';
import { Application } from '../application/service.js';
const names = [
  'transaction',
  'category',
  'payment-method',
  'settings',
  'data-context',
  'backup-full',
  'backup-partial',
];
const labels = [
  'Inicio',
  'Gastos',
  'Ingresos',
  'Categorías',
  'Métodos de pago',
  'Historial',
  'Estadísticas',
  'Reportes',
  'Respaldos',
  'Configuración',
  'Demostración',
  'Mantenimiento',
];
const main = document.querySelector('main'),
  status = document.querySelector('#status');
function el(tag, text, cls) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function error(e) {
  status.textContent = tr(e.message);
  status.setAttribute('role', 'alert');
}
document.querySelector('.skip').addEventListener('click', (e) => {
  e.preventDefault();
  main.focus();
});
try {
  const schemas = await Promise.all(
    names.map(async (n) => {
      const r = await fetch(
        new URL(`../../schemas/${n}.schema.json`, import.meta.url),
      );
      if (!r.ok) throw Error('No se pudo cargar esquema');
      return r.json();
    }),
  );
  const repo = new ContextRepository(
      new StorageAdapter(localStorage),
      contextValidator(validator(schemas)),
    ),
    bus = new EventBus(),
    store = new AppStore(repo.load('real'), bus),
    app = new Application(repo, store);
  const nav = document.querySelector('#nav');
  routes.forEach((r, i) => {
    const a = el('a', labels[i]);
    a.href = '#/' + r;
    nav.append(a);
  });
  const money = (n) =>
    new Intl.NumberFormat('es-BO', {
      style: 'currency',
      currency: 'BOB',
    }).format(n / 100);
  const dashboardPrefs = {},
    historyPrefs = {};
  let lastContext;
  function render(r) {
    disposeCharts();
    const s = store.state;
    const en = s.settings.language === 'en';
    document.documentElement.lang = s.settings.language;
    document.title = en
      ? 'GGE — Your finances under control'
      : 'GGE — Tus finanzas bajo control';
    nav.setAttribute(
      'aria-label',
      en ? 'Main navigation' : 'Navegación principal',
    );
    document
      .querySelector('#mobile-nav')
      .setAttribute(
        'aria-label',
        en ? 'Mobile navigation' : 'Navegación móvil',
      );
    document.documentElement.dataset.theme = s.settings.theme;
    document.querySelector('#demo').textContent = en
      ? 'Demo mode · Fictional data'
      : 'Modo demostración · Datos ficticios';
    document.querySelector('.skip').textContent = en
      ? 'Skip to content'
      : 'Saltar al contenido';
    document.querySelector('#slogan').textContent = en
      ? 'Your finances under control'
      : 'Tus finanzas bajo control';
    const localized = en
      ? [
          'Home',
          'Expenses',
          'Income',
          'Categories',
          'Payment methods',
          'History',
          'Statistics',
          'Reports',
          'Backup',
          'Settings',
          'Demo',
          'Maintenance',
        ]
      : labels;
    Array.from(nav.children).forEach((a, i) => (a.textContent = localized[i]));
    if (lastContext !== s.context) {
      for (const p of [dashboardPrefs, historyPrefs])
        for (const k of Object.keys(p)) delete p[k];
      lastContext = s.context;
    }
    document.querySelector('#demo').hidden = s.context !== 'demo';
    for (const a of nav.children) {
      if (a.hash === '#/' + r) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    document.querySelectorAll('#mobile-nav a').forEach((a) => {
      const i = routes.indexOf(a.hash.slice(2));
      a.textContent = localized[i];
      if (a.hash === '#/' + r) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.querySelector('#more').textContent = en ? 'More' : 'Más';
    document.querySelector('#quick').textContent = en ? 'Add' : 'Registrar';
    main.replaceChildren(el('h1', localized[routes.indexOf(r)]));
    if (r === 'dashboard') {
      dashboard(main, s, money, dashboardPrefs);
    } else if (
      [
        'categories',
        'payment-methods',
        'history',
        'expenses',
        'income',
      ].includes(r)
    ) {
      operations(
        main,
        r,
        app,
        () => render(r),
        (msg, bad) => {
          status.textContent = tr(msg);
          status.setAttribute('role', bad ? 'alert' : 'status');
        },
        money,
        historyPrefs,
      );
    } else if (r === 'statistics') {
      statsView(main, s, dashboardPrefs);
    } else if (r === 'reports') {
      reportsView(main, s, historyPrefs, validator(schemas));
    } else if (['backup', 'settings', 'maintenance'].includes(r)) {
      complement(
        main,
        r,
        app,
        validator(schemas),
        () => render(r),
        (msg, bad) => {
          status.textContent = tr(msg);
          status.setAttribute('role', bad ? 'alert' : 'status');
        },
      );
    } else if (r === 'demo') {
      const b = el(
        'button',
        s.context === 'real'
          ? en
            ? 'Activate demo'
            : 'Activar demostración'
          : en
            ? 'Exit demo'
            : 'Salir de demostración',
      );
      b.onclick = () => {
        try {
          if (s.context === 'real') app.activateDemo();
          else app.exitDemo();
          status.textContent = tr('Contexto actualizado');
          render(r);
        } catch (e) {
          error(e);
        }
      };
      main.append(
        el(
          'p',
          tr(
            '30 movimientos ficticios iniciales, separados de tus datos reales.',
          ),
        ),
        b,
      );
    } else
      main.append(el('p', 'Módulo reservado para un incremento posterior.'));
  }
  const quick = document.querySelector('#quick');
  quick.onclick = () => {
    const r = route(location.hash);
    operations(
      main,
      r,
      app,
      () => {
        render(r);
        quick.focus();
      },
      (msg, bad) => {
        status.textContent = tr(msg);
        status.setAttribute('role', bad ? 'alert' : 'status');
      },
      money,
      historyPrefs,
      true,
    );
  };
  const more = document.querySelector('#more');
  more.onclick = () => {
    const open = nav.classList.toggle('expanded');
    more.setAttribute('aria-expanded', String(open));
  };
  nav.addEventListener('click', () => {
    nav.classList.remove('expanded');
    more.setAttribute('aria-expanded', 'false');
  });
  const router = new Router(render);
  router.start();
  window.addEventListener('storage', (e) => {
    if (e.key === null || ['gge:data', 'gge:demo'].includes(e.key)) {
      app.stale = true;
      error(
        Error('Datos modificados en otra pestaña. Recarga antes de continuar.'),
      );
    }
  });
  let financialDay = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/La_Paz',
  }).format(new Date());
  function checkDay() {
    const next = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/La_Paz',
    }).format(new Date());
    if (next !== financialDay) {
      if (main.querySelector('.editor')) return;
      financialDay = next;
      if (
        !main.querySelector('.editor') &&
        ['dashboard', 'history', 'statistics', 'reports'].includes(
          route(location.hash),
        )
      )
        render(route(location.hash));
    }
  }
  window.addEventListener('focus', checkDay);
  setInterval(checkDay, 15000);
} catch (e) {
  main.replaceChildren(el('h1', 'No se pudo iniciar la aplicación'));
  error(e);
}
