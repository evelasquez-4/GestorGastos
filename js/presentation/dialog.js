import { translate as tr } from './i18n.js';
export function confirmDialog(message) {
  return new Promise((resolve) => {
    const previous = document.activeElement,
      d = document.createElement('dialog');
    d.setAttribute('aria-label', tr('Confirmación'));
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
