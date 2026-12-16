/*!
 * @seip/bootstrap-material v1.0.1 (https://seip25.github.io/bootstrap-material/)
 * Material Design theme layer for Bootstrap 5.3
 * Licensed under Apache-2.0
 */
/* ==========================================================================
   MDL for Bootstrap 5 — Lightweight Vanilla JS Helpers
   - Authentic Material ripple effect on buttons & interactive targets
   - Accessible Snackbar helper (aria-live="polite")
   - Removable chips & table select-all helpers
   ========================================================================== */

(() => {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * 1. Material Ripple Effect
   * Triggers on pointerdown for .btn (except .no-ripple / disabled) and [data-mdl-ripple].
   */
  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || prefersReducedMotion()) return;

    const target = event.target.closest('.btn:not(.no-ripple), [data-mdl-ripple]');
    if (!target || target.disabled || target.classList.contains('disabled')) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement('span');
    wave.className = 'mdl-ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${event.clientX - rect.left - size / 2}px`;
    wave.style.top = `${event.clientY - rect.top - size / 2}px`;

    target.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  });

  /**
   * 2. Removable Chips
   */
  document.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('[data-mdl-chip-delete]');
    if (!deleteBtn) return;

    const chip = deleteBtn.closest('.mdl-chip');
    if (chip) {
      const label = chip.dataset.chipLabel || chip.textContent.trim();
      chip.remove();
      window.MDL.showSnackbar({ message: `Chip "${label}" eliminado.` });
    }
  });

  /**
   * 3. Table Select-All Helper (with master indeterminate sync)
   */
  document.addEventListener('change', (event) => {
    const master = event.target.closest('[data-mdl-select-all]');
    if (master) {
      const table = master.closest('table');
      if (!table) return;

      const rowCheckboxes = table.querySelectorAll('tbody input[type="checkbox"]');
      rowCheckboxes.forEach((cb) => {
        cb.checked = master.checked;
      });
      master.indeterminate = false;
      return;
    }

    const rowCheckbox = event.target.closest('table tbody input[type="checkbox"]');
    if (!rowCheckbox) return;

    const table = rowCheckbox.closest('table');
    const selectAll = table && table.querySelector('[data-mdl-select-all]');
    if (!selectAll) return;

    const checkboxes = Array.from(table.querySelectorAll('tbody input[type="checkbox"]'));
    const checkedCount = checkboxes.filter((cb) => cb.checked).length;
    selectAll.checked = checkedCount > 0 && checkedCount === checkboxes.length;
    selectAll.indeterminate = checkedCount > 0 && checkedCount < checkboxes.length;
  });

  /**
   * 4. Centralized Accessible Snackbar Helper
   */
  let snackbarTimer = null;
  let snackbarActionHandler = null;

  function ensureSnackbar() {
    let el = document.getElementById('mdl-snackbar');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'mdl-snackbar';
    el.className = 'mdl-snackbar';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    el.innerHTML = `
      <span class="mdl-snackbar-text"></span>
      <button type="button" class="mdl-snackbar-action" hidden></button>
    `;
    document.body.appendChild(el);

    const actionBtn = el.querySelector('.mdl-snackbar-action');
    actionBtn.addEventListener('click', () => {
      if (typeof snackbarActionHandler === 'function') {
        snackbarActionHandler();
      }
      hideSnackbar();
    });

    return el;
  }

  function hideSnackbar() {
    const el = document.getElementById('mdl-snackbar');
    if (!el) return;
    el.classList.remove('is-open');
    clearTimeout(snackbarTimer);
  }

  function showSnackbar({ message, actionText = '', onAction = null, timeout = 3500 } = {}) {
    if (!message) return;
    const el = ensureSnackbar();
    const textEl = el.querySelector('.mdl-snackbar-text');
    const actionBtn = el.querySelector('.mdl-snackbar-action');

    textEl.textContent = message;
    snackbarActionHandler = onAction;

    if (actionText) {
      actionBtn.textContent = actionText;
      actionBtn.hidden = false;
    } else {
      actionBtn.hidden = true;
    }

    el.classList.add('is-open');
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(hideSnackbar, timeout);
  }

  /**
   * 5. Color Scheme Helper (supports both data-bs-theme and data-theme)
   */
  function setColorScheme(mode = 'light', attribute = 'data-bs-theme') {
    const validModes = ['light', 'dark', 'auto'];
    const nextMode = validModes.includes(mode) ? mode : 'light';
    const root = document.documentElement;

    root.removeAttribute('data-bs-theme');
    root.removeAttribute('data-theme');
    root.setAttribute(attribute, nextMode);
    return nextMode;
  }

  function getColorScheme() {
    const root = document.documentElement;
    return root.getAttribute('data-bs-theme') || root.getAttribute('data-theme') || 'light';
  }

  window.MDL = {
    showSnackbar,
    hideSnackbar,
    setColorScheme,
    getColorScheme
  };
})();
