export function initCopy(): void {
  try {
    const copyButtons = document.querySelectorAll<HTMLButtonElement>('[data-copy-text]');
    const liveRegion = document.getElementById('copy-live-region');

    copyButtons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        const textToCopy = btn.getAttribute('data-copy-text');
        if (!textToCopy) return;

        let success = false;
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(textToCopy);
            success = true;
          } catch {
            success = false;
          }
        }

        if (!success) {
          try {
            const textarea = document.createElement('textarea');
            textarea.value = textToCopy;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            success = document.execCommand('copy');
            document.body.removeChild(textarea);
          } catch {
            success = false;
          }
        }

        if (success) {
          const originalText = btn.textContent;
          const notice = btn.getAttribute('data-copied-label') || '[ COPIED TO CLIPBOARD ]';
          btn.textContent = notice;
          btn.setAttribute('aria-pressed', 'true');

          if (liveRegion) {
            liveRegion.textContent = notice;
          }

          setTimeout(() => {
            btn.textContent = originalText;
            btn.setAttribute('aria-pressed', 'false');
            if (liveRegion) {
              liveRegion.textContent = '';
            }
          }, 2000);
        }
      });
    });
  } catch (err) {
    console.error('Copy script error:', err);
  }
}
