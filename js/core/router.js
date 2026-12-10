export const routes = [
  'dashboard',
  'expenses',
  'income',
  'categories',
  'payment-methods',
  'history',
  'statistics',
  'reports',
  'backup',
  'settings',
  'demo',
  'maintenance',
];
export function route(hash) {
  const name = hash.replace(/^#\//, '');
  return routes.includes(name) ? name : 'dashboard';
}
export class Router {
  constructor(render, win = window) {
    this.win = win;
    this.listener = () => render(route(win.location.hash));
  }
  start() {
    this.win.addEventListener('hashchange', this.listener);
    this.listener();
  }
  stop() {
    this.win.removeEventListener('hashchange', this.listener);
  }
}
