/* ==========================================================================
   Gallery Demo Interactions (separate from reusable mdl-bootstrap.js)
   - Live Indigo / Pink shade switcher (inspired by MDL Customize)
   - Copy-to-clipboard code snippets
   - Demo triggers for Snackbar, Range slider & Form submission
   ========================================================================== */

(() => {
  const THEME_PRESETS = {
    classic: {
      name: 'MDL Clásico (Indigo 500 + Pink A200)',
      primary: '#3f51b5',
      primaryRgb: '63, 81, 181',
      primaryDark: '#303f9f',
      primaryLight: '#7986cb',
      primarySubtle: '#e8eaf6',
      accent: '#ff4081',
      accentRgb: '255, 64, 129',
      accentDark: '#f50057',
      accentLight: '#ff80ab',
      accentSubtle: '#fce4ec'
    },
    soft: {
      name: 'Indigo & Pink Suave (Indigo 400 + Pink 300)',
      primary: '#5c6bc0',
      primaryRgb: '92, 107, 192',
      primaryDark: '#3f51b5',
      primaryLight: '#9fa8da',
      primarySubtle: '#e8eaf6',
      accent: '#f06292',
      accentRgb: '240, 98, 146',
      accentDark: '#ec407a',
      accentLight: '#f8bbd0',
      accentSubtle: '#fce4ec'
    },
    pastel: {
      name: 'Pastel Material (Indigo 300 + Rose Pink)',
      primary: '#6675c8',
      primaryRgb: '102, 117, 200',
      primaryDark: '#4c5bb0',
      primaryLight: '#a6b0e5',
      primarySubtle: '#eef0fa',
      accent: '#f48fb1',
      accentRgb: '244, 143, 177',
      accentDark: '#ec6b96',
      accentLight: '#f8bbd0',
      accentSubtle: '#fdf0f5'
    },
    deepPurple: {
      name: 'Deep Purple + Pink A200',
      primary: '#673ab7',
      primaryRgb: '103, 58, 183',
      primaryDark: '#512da8',
      primaryLight: '#9575cd',
      primarySubtle: '#ede7f6',
      accent: '#ff4081',
      accentRgb: '255, 64, 129',
      accentDark: '#f50057',
      accentLight: '#ff80ab',
      accentSubtle: '#fce4ec'
    },
    teal: {
      name: 'Teal + Pink A200',
      primary: '#009688',
      primaryRgb: '0, 150, 136',
      primaryDark: '#00796b',
      primaryLight: '#4db6ac',
      primarySubtle: '#e0f2f1',
      accent: '#ff4081',
      accentRgb: '255, 64, 129',
      accentDark: '#f50057',
      accentLight: '#ff80ab',
      accentSubtle: '#fce4ec'
    }
  };

  function applyTheme(presetKey) {
    const preset = THEME_PRESETS[presetKey];
    if (!preset) return;

    const root = document.documentElement;
    root.style.setProperty('--mdl-primary', preset.primary);
    root.style.setProperty('--mdl-primary-rgb', preset.primaryRgb);
    root.style.setProperty('--mdl-primary-dark', preset.primaryDark);
    root.style.setProperty('--mdl-primary-light', preset.primaryLight);
    root.style.setProperty('--mdl-primary-subtle', preset.primarySubtle);
    root.style.setProperty('--mdl-accent', preset.accent);
    root.style.setProperty('--mdl-accent-rgb', preset.accentRgb);
    root.style.setProperty('--mdl-accent-dark', preset.accentDark);
    root.style.setProperty('--mdl-accent-light', preset.accentLight);
    root.style.setProperty('--mdl-accent-subtle', preset.accentSubtle);

    document.querySelectorAll('[data-theme-preset]').forEach((btn) => {
      const isSelected = btn.dataset.themePreset === presetKey;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.classList.toggle('is-active', isSelected);
    });

    const label = document.getElementById('active-theme-label');
    if (label) {
      label.textContent = `${preset.name} — Primary ${preset.primary.toUpperCase()} / Accent ${preset.accent.toUpperCase()}`;
    }

    const tokenOutput = document.getElementById('theme-tokens-snippet');
    if (tokenOutput) {
      tokenOutput.textContent = `:root {\n  --mdl-primary: ${preset.primary};\n  --mdl-primary-dark: ${preset.primaryDark};\n  --mdl-accent: ${preset.accent};\n  --mdl-accent-dark: ${preset.accentDark};\n}`;
    }
  }

  function syncColorModeUI(mode, attr = 'data-bs-theme') {
    const isDark = mode === 'dark';
    const toggleBtn = document.getElementById('theme-mode-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro');
      const icon = toggleBtn.querySelector('.material-icons');
      if (icon) icon.textContent = isDark ? 'light_mode' : 'dark_mode';
    }

    document.querySelectorAll('[data-color-mode]').forEach((btn) => {
      const btnMode = btn.dataset.colorMode;
      const btnAttr = btn.dataset.colorAttr || 'data-bs-theme';
      const active = btnMode === mode && (mode === 'light' || btnAttr === attr);
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // AppBar Dark/Light Toggle Button
    const modeToggleBtn = document.getElementById('theme-mode-toggle');
    if (modeToggleBtn) {
      modeToggleBtn.addEventListener('click', () => {
        const nextMode = window.MDL.getColorScheme() === 'dark' ? 'light' : 'dark';
        window.MDL.setColorScheme(nextMode, 'data-bs-theme');
        syncColorModeUI(nextMode, 'data-bs-theme');
        window.MDL.showSnackbar({
          message: nextMode === 'dark'
            ? 'Modo oscuro activado (data-bs-theme="dark")'
            : 'Modo claro activado (data-bs-theme="light")'
        });
      });
    }

    // Explicit data-bs-theme / data-theme mode buttons in Customizer
    document.querySelectorAll('[data-color-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.colorMode;
        const attr = btn.dataset.colorAttr || 'data-bs-theme';
        window.MDL.setColorScheme(mode, attr);
        syncColorModeUI(mode, attr);
        window.MDL.showSnackbar({
          message: mode === 'dark'
            ? `Modo oscuro aplicado usando ${attr}="dark"`
            : 'Modo claro aplicado'
        });
      });
    });

    // Theme preset buttons
    document.querySelectorAll('[data-theme-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themePreset);
        window.MDL.showSnackbar({
          message: `Paleta aplicada: ${THEME_PRESETS[btn.dataset.themePreset].name}`
        });
      });
    });

    // Copy code buttons
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetEl = document.getElementById(btn.dataset.copyTarget);
        if (!targetEl) return;

        try {
          await navigator.clipboard.writeText(targetEl.textContent.trim());
          window.MDL.showSnackbar({ message: 'Código copiado al portapapeles.' });
        } catch {
          window.MDL.showSnackbar({ message: 'No se pudo copiar automáticamente.' });
        }
      });
    });

    // Demo Snackbar buttons
    const simpleSnackBtn = document.getElementById('demo-snackbar-btn');
    if (simpleSnackBtn) {
      simpleSnackBtn.addEventListener('click', () => {
        window.MDL.showSnackbar({
          message: 'Cambios guardados en el proyecto.',
          actionText: 'Deshacer',
          onAction: () => {
            window.MDL.showSnackbar({ message: 'Acción deshecha.' });
          }
        });
      });
    }

    // Demo FAB click
    document.querySelectorAll('[data-demo-toast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.MDL.showSnackbar({ message: btn.dataset.demoToast });
      });
    });

    // Live Range Slider value
    const slider = document.getElementById('mdl-range-primary');
    const sliderValue = document.getElementById('mdl-range-value');
    if (slider && sliderValue) {
      slider.addEventListener('input', () => {
        sliderValue.textContent = `${slider.value}%`;
      });
    }

    // Demo form submission (accessible validation without page reload)
    const demoForm = document.getElementById('mdl-demo-form');
    if (demoForm) {
      demoForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!demoForm.checkValidity()) {
          const firstInvalid = demoForm.querySelector(':invalid');
          if (firstInvalid) {
            firstInvalid.classList.add('is-invalid');
            firstInvalid.focus();
          }
          window.MDL.showSnackbar({ message: 'Revisá los campos marcados antes de enviar.' });
          return;
        }
        window.MDL.showSnackbar({
          message: 'Formulario validado y enviado correctamente.',
          actionText: 'OK'
        });
      });

      demoForm.addEventListener('input', (event) => {
        if (event.target.classList.contains('is-invalid') && event.target.checkValidity()) {
          event.target.classList.remove('is-invalid');
        }
      });
    }

    // Active section highlight in appbar tabs
    const navLinks = document.querySelectorAll('.mdl-appbar-tabs .nav-link');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  });
})();
