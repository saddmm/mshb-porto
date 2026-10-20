export function initNav(): void {
  try {
    const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
    const drawer = document.querySelector<HTMLElement>('[data-nav-drawer]');
    if (!toggle || !drawer) return;

    const closeNav = () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.classList.remove('is-open');
      toggle.focus();
    };

    const openNav = () => {
      toggle.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      drawer.classList.add('is-open');
    };

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close on link click inside drawer
    const links = drawer.querySelectorAll<HTMLAnchorElement>('a');
    links.forEach((link) => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
      }
    });
  } catch (err) {
    console.error('Nav script error:', err);
  }
}
