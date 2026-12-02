import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import axe from 'axe-core';
import { chromium } from 'playwright';

const [beforeUrl = 'http://127.0.0.1:4129', afterUrl = 'http://127.0.0.1:4130', output = 'audit-results.json'] = process.argv.slice(2);
const browser = await chromium.launch({ chromiumSandbox: true });
const results = {};

async function inspect(base, expectedFixed) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  try {
    const automated = {};
    for (const path of ['/', '/projects', '/contact']) {
      await page.goto(base + path);
      await page.addScriptTag({ content: axe.source });
      const { violations } = await page.evaluate(() => window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      }));
      automated[path] = violations.map(({ id, impact, description, nodes }) => ({
        id, impact, description, nodes: nodes.map(({ target }) => target.join(' > ')),
      }));
    }

    await page.goto(base);
    const headings = await page.locator('main :is(h1,h2,h3,h4)').evaluateAll((nodes) =>
      nodes.map(({ tagName, textContent }) => [tagName, textContent]));
    const imageAlts = await page.locator('main img').evaluateAll((nodes) => nodes.map(({ alt }) => alt));
    const stamp = await page.locator('.render-stamp').evaluate((node) => {
      const color = getComputedStyle(node).color;
      const background = getComputedStyle(node.closest('.hero')).backgroundColor;
      const luminance = (rgb) => rgb.match(/\d+/g).map(Number).map((component) => {
        const channel = component / 255;
        return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
      }).reduce((sum, component, index) => sum + component * [.2126, .7152, .0722][index], 0);
      const values = [luminance(color), luminance(background)].sort((a, b) => b - a);
      return { color, background, ratio: Number(((values[0] + .05) / (values[1] + .05)).toFixed(2)) };
    });

    await page.keyboard.press('Tab');
    const first = await page.locator(':focus').textContent();
    let skipTarget = null;
    if (expectedFixed) {
      assert.equal(first, 'К основному содержимому');
      await page.keyboard.press('Enter');
      skipTarget = await page.locator(':focus').getAttribute('id');
      assert.equal(skipTarget, 'main-content');
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').textContent(), 'Смотреть проекты');
      await page.keyboard.press('Enter');
      await page.waitForURL('**/projects');
    }

    await page.goto(base);
    await page.route('**/api/contact', (route) => route.fulfill({ status: 202, json: { accepted: true } }));
    const navigation = [];
    for (let steps = 0; steps < 8; steps += 1) {
      await page.keyboard.press('Tab');
      const current = await page.locator(':focus').textContent();
      navigation.push(current);
      if (current === 'Contact') break;
    }
    assert.equal(navigation.at(-1), 'Contact');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/contact');
    const associatedMessage = await page.locator('textarea').evaluate((field) => Array.from(field.labels, (label) => label.textContent));
    const controls = [];
    for (const [id, input] of [['contact-name', 'Keyboard User'], ['contact-email', 'keyboard@example.com'], ['contact-message', 'Keyboard navigation check.']]) {
      for (let step = 0; step < 12 && !(await page.locator('#' + id).evaluate((node) => node === document.activeElement)); step += 1) {
        await page.keyboard.press('Tab');
      }
      assert.equal(await page.locator(':focus').getAttribute('id'), id);
      controls.push(await page.locator(':focus').evaluate((element) => {
        const style = getComputedStyle(element);
        return { id: element.id, outline: style.outlineStyle, width: style.outlineWidth, shadow: style.boxShadow };
      }));
      await page.keyboard.type(input);
    }
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'contact-email');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').textContent(), 'Отправить');
    await page.keyboard.press('Space');
    await page.getByText('Сообщение отправлено.').waitFor();
    if (expectedFixed) {
      assert.ok(Object.values(automated).every((issues) => issues.length === 0));
      assert.ok(stamp.ratio >= 4.5);
      assert.deepEqual(associatedMessage, ['Сообщение']);
      assert.deepEqual(headings.map(([tag]) => tag), ['H1', 'H2', 'H3', 'H3', 'H3']);
      assert.ok(imageAlts.every((alt) => alt.length >= 30));
      assert.ok(controls.every(({ outline, width }) => outline === 'solid' && width === '3px'));
    }
    return { automated, keyboard: { first, skipTarget, navigation, controls, submitted: true }, headings, imageAlts, associatedMessage, stamp };
  } finally {
    await page.close();
  }
}

try {
  results.before = await inspect(beforeUrl, false);
  results.after = await inspect(afterUrl, true);
  await mkdir(dirname(resolve(output)), { recursive: true });
  await writeFile(output, JSON.stringify(results, null, 2) + '\n');
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
