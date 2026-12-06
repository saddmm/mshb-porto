import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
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

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

function startStaticServer(dir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(dir, urlPath.endsWith('/') ? `${urlPath}index.html` : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(dir, urlPath, 'index.html');
      }
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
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

async function exportRouteToPdf(cdp, url, outPath, theme = 'dark') {
  await cdp.send('Emulation.setEmulatedMedia', { media: '' });
  const loadPromise = cdp.waitForEvent('Page.loadEventFired');
  await cdp.send('Page.navigate', { url });
  await loadPromise;

  // Apply theme, wait for fonts & reveal classes
  await cdp.send('Runtime.evaluate', {
    expression: `document.fonts.ready.then(() => {
      document.documentElement.setAttribute('data-theme', ${JSON.stringify(theme)});
      document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
      return true;
    })`,
    awaitPromise: true,
  });
  await new Promise((r) => setTimeout(r, 400));

  await cdp.send('Emulation.setEmulatedMedia', { media: 'print' });

  const { data } = await cdp.send('Page.printToPDF', {
    landscape: false,
    displayHeaderFooter: false,
    printBackground: true,
    scale: 0.65,
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    preferCSSPageSize: true,
  });

  fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
  console.log(`Exported: ${outPath}`);
}

function parseThemeArg() {
  const arg = process.argv.find((a) => a.startsWith('--theme='));
  const val = arg ? arg.split('=')[1] : 'dark';
  return ['dark', 'light', 'all'].includes(val) ? val : 'dark';
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ not found. Run "npm run build" first.');
    process.exit(1);
  }
  fs.mkdirSync(EXPORT_DIR, { recursive: true });

  const themeMode = parseThemeArg();
  const { server, port } = await startStaticServer(DIST_DIR);
  const debugPort = 9231;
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
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1200,
      height: 1700,
      deviceScaleFactor: 1,
      mobile: false,
    });

    if (themeMode === 'dark' || themeMode === 'all') {
      await exportRouteToPdf(cdp, `http://127.0.0.1:${port}/`, path.join(EXPORT_DIR, 'portfolio-id.pdf'), 'dark');
      await exportRouteToPdf(cdp, `http://127.0.0.1:${port}/en/`, path.join(EXPORT_DIR, 'portfolio-en.pdf'), 'dark');
    }
    if (themeMode === 'light' || themeMode === 'all') {
      await exportRouteToPdf(cdp, `http://127.0.0.1:${port}/`, path.join(EXPORT_DIR, 'portfolio-id-light.pdf'), 'light');
      await exportRouteToPdf(cdp, `http://127.0.0.1:${port}/en/`, path.join(EXPORT_DIR, 'portfolio-en-light.pdf'), 'light');
    }

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
