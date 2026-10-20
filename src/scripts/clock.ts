export function initClock(): void {
  try {
    const clockElements = document.querySelectorAll<HTMLElement>('[data-clock="wib"]');
    if (!clockElements.length) return;

    const lang = document.documentElement.lang || 'en';
    const formatter = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const update = () => {
      const now = new Date();
      const timeStr = formatter.format(now);
      clockElements.forEach((el) => {
        el.textContent = `${timeStr} WIB`;
      });
    };

    update();
    setInterval(update, 1000);
  } catch (err) {
    console.error('Clock script error:', err);
  }
}
