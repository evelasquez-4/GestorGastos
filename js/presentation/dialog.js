import { translate as tr } from './i18n.js';
export function confirmDialog(
  message,
  { title = 'Confirmación', kind = '' } = {},
) {
  return new Promise((resolve) => {
    const previous = document.activeElement,
      d = document.createElement('dialog');
    d.setAttribute('aria-label', tr(title));
    if (kind) d.classList.add(kind);
    const p = document.createElement('p');
    p.textContent = message;
    p.id = 'gge-dialog-description';
    d.setAttribute('aria-describedby', p.id);
    const cancel = document.createElement('button'),
      ok = document.createElement('button');
    cancel.textContent = tr('Cancelar');
    ok.textContent = tr('Confirmar');
    d.append(p, cancel, ok);
    document.body.append(d);
    let accepted = false;
    cancel.onclick = () => d.close();
    ok.onclick = () => {
      accepted = true;
      d.close();
    };
    d.addEventListener(
      'close',
      () => {
        d.remove();
        if (previous?.isConnected) previous.focus();
        resolve(accepted);
      },
      { once: true },
    );
    try {
      d.showModal();
      cancel.focus();
    } catch {
      d.remove();
      resolve(false);
    }
  });
}

export function alertDialog(
  message,
  { title = 'Advertencia', kind = 'warning-dialog' } = {},
) {
  return new Promise((resolve) => {
    const previous = document.activeElement,
      d = document.createElement('dialog');
    d.setAttribute('aria-label', tr(title));
    d.classList.add(kind);
    const heading = document.createElement('h2');
    heading.textContent = tr(title);
    const p = document.createElement('p');
    p.textContent = tr(message);
    p.id = 'gge-dialog-description';
    d.setAttribute('aria-describedby', p.id);
    const ok = document.createElement('button');
    ok.textContent = tr('Aceptar');
    d.append(heading, p, ok);
    document.body.append(d);
    ok.onclick = () => d.close();
    d.addEventListener(
      'close',
      () => {
        d.remove();
        if (previous?.isConnected) previous.focus();
        resolve();
      },
      { once: true },
    );
    try {
      d.showModal();
      ok.focus();
    } catch {
      d.remove();
      resolve();
    }
  });
}
