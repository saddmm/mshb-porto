export function initLangSwitch(): void {
  try {
    const langLinks = document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]');
    if (!langLinks.length) return;

    langLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const hash = window.location.hash;
        if (hash) {
          const currentHref = link.getAttribute('href') || '';
          const [basePath] = currentHref.split('#');
          link.setAttribute('href', `${basePath}${hash}`);
        }
      });
    });
  } catch (err) {
    console.error('LangSwitch script error:', err);
  }
}
