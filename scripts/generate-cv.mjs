import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { cvContent } from './cv-data.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const EXPORT_DIR = path.join(ROOT_DIR, 'exports');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/home/saddam/.cache/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  '/home/saddam/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const CHROME_BIN = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME_BIN) {
  console.error('No Chromium/Chrome binary found. Set CHROME_PATH and retry.');
  process.exit(1);
}

function renderHtml(data) {
  const linksHtml = data.links
    .map((l) => `<a href="${l.url}">${l.label}</a>`)
    .join(' <span class="sep">|</span> ');

  const experienceHtml = data.experiences
    .map(
      (exp) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-title">${exp.title}</span>
          <span class="entry-date">${exp.period}</span>
        </div>
        ${exp.intro ? `<p class="entry-intro">${exp.intro}</p>` : ''}
        <ul>
          ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const educationHtml = data.education
    .map(
      (edu) => `
      <div class="entry edu-entry">
        <div class="entry-head">
          <span class="entry-title">${edu.institution}</span>
          <span class="entry-date">${edu.period}</span>
        </div>
        ${edu.description ? `<p class="entry-desc">${edu.description}</p>` : ''}
        ${edu.bullets ? `<ul>${edu.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>`
    )
    .join('');

  const projectsHtml = data.projects
    .map(
      (proj) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-title">${proj.title}${
            proj.linkUrl
              ? ` <span class="sep">|</span> <a href="${proj.linkUrl}">${proj.linkLabel}</a>`
              : ''
          }</span>
          <span class="entry-date">${proj.year}</span>
        </div>
        <ul>
          ${proj.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const skillsHtml = data.skills
    .map(
      (s) => `
      <p class="skill-row"><b>${s.label} :</b> ${s.value}</p>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${data.lang}">
<head>
  <meta charset="utf-8" />
  <title>${data.docTitle}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 13mm 15mm 13mm 15mm;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Liberation Serif', 'Times New Roman', Times, serif;
      font-size: 9.6pt;
      line-height: 1.35;
      color: #111111;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
    }

    a {
      color: #1155cc;
      text-decoration: underline;
    }

    code {
      font-family: 'Liberation Mono', 'Courier New', monospace;
      font-size: 8.6pt;
    }

    .header {
      margin-bottom: 10px;
    }

    .header h1 {
      font-size: 13.5pt;
      font-weight: 700;
      letter-spacing: 0.2px;
      margin-bottom: 2px;
      color: #000000;
    }

    .header .meta-line {
      font-size: 9.5pt;
      line-height: 1.35;
    }

    .sep {
      color: #444444;
      font-weight: 400;
    }

    section {
      margin-top: 9px;
    }

    h2 {
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.3px;
      border-bottom: 1.3px solid #111111;
      padding-bottom: 2px;
      margin-bottom: 5px;
      color: #000000;
      break-after: avoid;
      page-break-after: avoid;
    }

    .summary-text {
      text-align: left;
    }

    .entry {
      margin-bottom: 7px;
      break-inside: avoid;
      page-break-inside: avoid;
    }

    .entry:last-child {
      margin-bottom: 0;
    }

    .edu-entry {
      margin-bottom: 5px;
    }

    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 2px;
    }

    .entry-title {
      font-weight: 700;
      font-size: 9.7pt;
      color: #000000;
    }

    .entry-title a {
      font-weight: 400;
    }

    .entry-date {
      font-size: 9.3pt;
      white-space: nowrap;
      color: #111111;
      flex-shrink: 0;
    }

    .entry-intro,
    .entry-desc {
      margin-bottom: 2px;
    }

    ul {
      padding-left: 16px;
      margin-top: 1px;
    }

    li {
      margin-bottom: 2px;
    }

    li:last-child {
      margin-bottom: 0;
    }

    .skill-row {
      margin-bottom: 2.5px;
      line-height: 1.35;
    }

    .skill-row:last-child {
      margin-bottom: 0;
    }
  </style>
</head>
<body>
  <header class="header">
    <h1>${data.name}</h1>
    <div class="meta-line">${data.location}</div>
    <div class="meta-line">
      <a href="mailto:${data.email}">${data.email}</a> <span class="sep">|</span> ${data.phone}
    </div>
    <div class="meta-line">${linksHtml}</div>
  </header>

  <section>
    <h2>${data.sections.summary}</h2>
    <p class="summary-text">${data.summary}</p>
  </section>

  <section>
    <h2>${data.sections.experience}</h2>
    ${experienceHtml}
  </section>

  <section>
    <h2>${data.sections.education}</h2>
    ${educationHtml}
  </section>

  <section>
    <h2>${data.sections.projects}</h2>
    ${projectsHtml}
  </section>

  <section>
    <h2>${data.sections.skills}</h2>
    ${skillsHtml}
  </section>
</body>
</html>`;
}

async function waitForDevTools(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const pages = await res.json();
      if (Array.isArray(pages) && pages[0]?.webSocketDebuggerUrl) {
        return pages[0].webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Timed out waiting for Chrome DevTools');
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const listeners = new Map();

    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        waitForEvent(eventName, timeoutMs = 10000) {
          return new Promise((res, rej) => {
            const timer = setTimeout(() => rej(new Error(`Timeout waiting for ${eventName}`)), timeoutMs);
            const arr = listeners.get(eventName) || [];
            arr.push((params) => {
              clearTimeout(timer);
              res(params);
            });
            listeners.set(eventName, arr);
          });
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method && listeners.has(msg.method)) {
        const cbs = listeners.get(msg.method);
        listeners.delete(msg.method);
        cbs.forEach((cb) => cb(msg.params));
      }
    });

    ws.addEventListener('error', reject);
  });
}

async function renderPdf(cdp, html, fileName) {
  const frameTree = await cdp.send('Page.getFrameTree');
  await cdp.send('Page.setDocumentContent', {
    frameId: frameTree.frameTree.frame.id,
    html,
  });

  await cdp.send('Runtime.evaluate', {
    expression: 'document.fonts.ready.then(() => true)',
    awaitPromise: true,
  });

  const { data } = await cdp.send('Page.printToPDF', {
    landscape: false,
    displayHeaderFooter: false,
    printBackground: true,
    paperWidth: 8.27,
    paperHeight: 11.69,
    preferCSSPageSize: true,
  });

  const pdfBuffer = Buffer.from(data, 'base64');
  const publicPath = path.join(PUBLIC_DIR, fileName);
  const exportPath = path.join(EXPORT_DIR, fileName);

  fs.writeFileSync(publicPath, pdfBuffer);
  fs.writeFileSync(exportPath, pdfBuffer);

  console.log(`Generated: ${publicPath}`);
  console.log(`Generated: ${exportPath}`);
}

async function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.mkdirSync(EXPORT_DIR, { recursive: true });

  const debugPort = 9232;
  const chrome = spawn(
    CHROME_BIN,
    [
      '--no-sandbox',
      '--disable-gpu',
      '--headless=new',
      `--remote-debugging-port=${debugPort}`,
      '--window-size=1200,1700',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'ignore'] }
  );

  try {
    const wsUrl = await waitForDevTools(debugPort);
    const cdp = await createCdpClient(wsUrl);
    await cdp.send('Page.enable');

    await renderPdf(cdp, renderHtml(cvContent.id), 'cv-saddam-id.pdf');
    await renderPdf(cdp, renderHtml(cvContent.en), 'cv-saddam-en.pdf');

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
