/* Docs-only helpers: copy buttons + persisted light/dark toggle */
(() => {
  const KEY = 'bsm-color-scheme';
  const saved = localStorage.getItem(KEY);
  if (saved && window.MDL) window.MDL.setColorScheme(saved);

  const toggle = document.getElementById('docs-theme-toggle');
  const sync = () => {
    if (!toggle) return;
    const dark = window.MDL.getColorScheme() === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.querySelector('.material-icons').textContent = dark ? 'light_mode' : 'dark_mode';
  };
  if (toggle) {
    sync();
    toggle.addEventListener('click', () => {
      const next = window.MDL.getColorScheme() === 'dark' ? 'light' : 'dark';
      window.MDL.setColorScheme(next);
      localStorage.setItem(KEY, next);
      sync();
    });
  }

  document.querySelectorAll('.docs-code').forEach((box) => {
    const pre = box.querySelector('pre');
    if (!pre) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'docs-copy no-ripple';
    btn.textContent = 'copiar';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        btn.textContent = 'copiado';
        window.MDL.showSnackbar({ message: 'Código copiado al portapapeles' });
      } catch {
        btn.textContent = 'error';
      }
      setTimeout(() => { btn.textContent = 'copiar'; }, 1500);
    });
    box.appendChild(btn);
  });
})();
