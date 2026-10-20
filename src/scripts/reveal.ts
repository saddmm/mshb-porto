export function initReveal(): void {
  try {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    // Immediately reveal elements that are near or in viewport
    const revealIfVisible = () => {
      const vh = window.innerHeight;
      targets.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          const r = el.getBoundingClientRect();
          if (r.top < vh + 100 && r.bottom > -100) {
            el.classList.add('is-revealed');
          }
        }
      });
    };

    revealIfVisible();

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: '150px 0px 150px 0px',
          threshold: 0,
        }
      );

      targets.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          observer.observe(el);
        }
      });
    }

    // Scroll fallback to ensure no element ever stays hidden
    window.addEventListener('scroll', revealIfVisible, { passive: true });
  } catch (err) {
    console.error('Reveal script error:', err);
    // On any error, make everything visible
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
  }
}
