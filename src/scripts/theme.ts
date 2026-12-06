export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'mshb-theme';

export function initTheme(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  if (!buttons.length) return;

  const syncButtons = (theme: ThemeMode) => {
    const isLight = theme === 'light';
    buttons.forEach((btn) => {
      const label = isLight
        ? btn.dataset.labelDark || 'Switch to dark mode'
        : btn.dataset.labelLight || 'Switch to light mode';
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
  };

  const applyTheme = (theme: ThemeMode, persist = true) => {
    document.documentElement.setAttribute('data-theme', theme);
    syncButtons(theme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  const current: ThemeMode =
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  syncButtons(current);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next: ThemeMode = active === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
    });
  });
}
