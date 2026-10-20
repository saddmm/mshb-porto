export function initScrollSpy(): void {
  try {
    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');
    if (!sections.length || !navLinks.length) return;

    let activeId = '';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
          }
        });

        navLinks.forEach((link) => {
          const href = link.getAttribute('href') || '';
          const targetId = href.startsWith('#') ? href.slice(1) : href.split('#')[1];
          if (targetId && targetId === activeId) {
            link.setAttribute('aria-current', 'true');
            link.classList.add('is-active');
          } else {
            link.removeAttribute('aria-current');
            link.classList.remove('is-active');
          }
        });
      },
      {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  } catch (err) {
    console.error('ScrollSpy script error:', err);
  }
}
