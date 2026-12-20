import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';

const output = path.resolve('out');
const screenshotRoot = path.resolve('screenshots');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = http.createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let filename = path.resolve(output, `.${pathname}`);
    if (!filename.startsWith(output + path.sep) && filename !== output) throw new Error('Invalid path');
    if ((await fs.stat(filename)).isDirectory()) filename = path.join(filename, 'index.html');
    const body = await fs.readFile(filename);
    response.writeHead(200, { 'Content-Type': mime[path.extname(filename)] ?? 'application/octet-stream' });
    response.end(body);
  } catch { response.writeHead(404); response.end('Not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const files = [];
const issues = [];
const results = [];
const browser = await chromium.launch({ headless: true });

async function inspect(page, label) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode().catch(() => undefined)));
    await Promise.all(document.getAnimations().filter(animation => animation.effect?.getTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => undefined)));
  });
  const result = await page.evaluate(() => ({
    viewport: innerWidth,
    document: document.documentElement.scrollWidth,
    fontsLoaded: document.fonts.check('400 16px Manrope'),
    brokenImages: Array.from(document.images).filter(image => !image.complete || image.naturalWidth === 0).map(image => image.src),
  }));
  results.push({ label, ...result });
  if (result.document > result.viewport) issues.push(`${label}: horizontal overflow ${result.document}px > ${result.viewport}px`);
  if (!result.fontsLoaded) issues.push(`${label}: Manrope did not load`);
  if (result.brokenImages.length) issues.push(`${label}: broken images ${result.brokenImages.join(', ')}`);
}

async function visit(page, route, label) {
  const response = await page.goto(base + route, { waitUntil: 'networkidle' });
  if (response.status() !== 200) issues.push(`${label}: HTTP ${response.status()}`);
  await inspect(page, label);
}

async function capture(page, filename, selector) {
  const destination = path.join(screenshotRoot, filename);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  if (selector === '@viewport') await page.screenshot({ path: destination, animations: 'disabled' });
  else if (selector) await page.locator(selector).screenshot({ path: destination, animations: 'disabled', style: '.nav{visibility:hidden!important}' });
  else await page.screenshot({ path: destination, fullPage: true, animations: 'disabled' });
  files.push(filename.replaceAll('\\', '/'));
}

try {
  for (const { folder, width, height } of [{ folder: 'desktop', width: 1440, height: 900 }, { folder: 'mobile', width: 390, height: 844 }]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
    const page = await context.newPage();
    page.on('pageerror', error => issues.push(`${folder}: browser error: ${error.message}`));
    await visit(page, '/', `${folder} homepage`);
    await capture(page, `${folder}/homepage.png`);
    for (const [name, id] of [['about', 'about'], ['experience', 'experience'], ['projects-section', 'projects'], ['tech-stack', 'stack'], ['ai-lab', 'ai-lab'], ['contact', 'contact']]) {
      await capture(page, `${folder}/${name}.png`, `#${id}`);
    }
    if (folder === 'mobile') {
      await page.evaluate(() => scrollTo(0, 0));
      await page.getByRole('button', { name: 'Open menu' }).click();
      await capture(page, 'mobile/navigation-expanded.png', '@viewport');
      await capture(page, 'mobile/navigation-expanded-full.png');
    }
    await visit(page, '/projects/', `${folder} projects overview`);
    await capture(page, `${folder}/projects-overview.png`);
    for (const slug of ['one-click-migration-tool', 'iot-telemetry-command-platform', 'event-driven-integration-workflows']) {
      await visit(page, `/projects/${slug}/`, `${folder} ${slug}`);
      await capture(page, `${folder}/${slug}.png`);
    }
    await context.close();
  }

  const keyboardContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const keyboardPage = await keyboardContext.newPage();
  await keyboardPage.goto(base + '/', { waitUntil: 'networkidle' });
  await keyboardPage.keyboard.press('Tab');
  const focus = await keyboardPage.evaluate(() => ({ label: document.activeElement?.getAttribute('aria-label'), outline: getComputedStyle(document.activeElement).outlineStyle }));
  if (focus.label !== 'Anubhav Gupta home' || focus.outline === 'none') issues.push('First keyboard link lacks expected visible focus');
  const mainNav = keyboardPage.getByRole('navigation', { name: 'Main navigation' });
  await mainNav.getByRole('link', { name: 'About' }).click();
  await keyboardPage.waitForFunction(() => document.querySelector('a[href="/#about"]')?.getAttribute('aria-current') === 'location');
  await mainNav.getByRole('link', { name: 'Contact' }).click();
  await keyboardPage.waitForFunction(() => document.querySelector('a[href="/#contact"]')?.getAttribute('aria-current') === 'location');
  await keyboardPage.goto(base + '/projects/');
  await keyboardPage.waitForFunction(() => document.querySelector('a[href="/#projects"]')?.getAttribute('aria-current') === 'location');
  await keyboardContext.close();

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto(base + '/', { waitUntil: 'networkidle' });
  const menuButton = mobilePage.getByRole('button', { name: 'Open menu' });
  await menuButton.focus();
  await mobilePage.keyboard.press('Enter');
  if (await mobilePage.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded') !== 'true') issues.push('Mobile menu did not open with Enter');
  await mobilePage.keyboard.press('Escape');
  if (await mobilePage.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded') !== 'false') issues.push('Mobile menu did not close with Escape');
  await mobileContext.close();

  const clipboardContext = await browser.newContext();
  await clipboardContext.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('Permission denied'); } } }));
  const clipboardPage = await clipboardContext.newPage();
  await clipboardPage.goto(base + '/', { waitUntil: 'networkidle' });
  await clipboardPage.getByRole('button', { name: 'Copy email address' }).click();
  if (!(await clipboardPage.getByRole('button', { name: 'Copy email address' }).innerText()).includes('Could not copy')) issues.push('Clipboard failure did not show feedback');
  await clipboardContext.close();

  const clipboardSuccessContext = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const clipboardSuccessPage = await clipboardSuccessContext.newPage();
  await clipboardSuccessPage.goto(base + '/', { waitUntil: 'networkidle' });
  await clipboardSuccessPage.getByRole('button', { name: 'Copy email address' }).click();
  const copiedEmail = await clipboardSuccessPage.evaluate(() => navigator.clipboard.readText());
  if (copiedEmail !== 'agwss382512@gmail.com') issues.push('Copy email did not write the expected address');
  await clipboardSuccessContext.close();
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}

await fs.writeFile(path.join(screenshotRoot, 'visual-audit.json'), JSON.stringify({ results, issues, files }, null, 2));
console.log(`Captured ${files.length} screenshots. Checked ${results.length} page layouts.`);
for (const file of files) console.log(`screenshots/${file}`);
if (issues.length) { console.error(issues.join('\n')); process.exitCode = 1; }
