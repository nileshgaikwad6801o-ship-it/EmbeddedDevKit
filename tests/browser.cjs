const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => {
      if (/^https?:/.test(r.url())) errors.push('Unexpected network request ' + r.url());
    });
    const open = file => page.goto(pathToFileURL(path.resolve(file)).href);
    const text = selector => page.locator(selector).innerText();
    const press = name => page.getByRole('button', { name, exact: true }).click();
    await open('index.html');
    assert.equal(await page.locator('a[href="SensorCheck.html"]').count(), 1);
    await page.keyboard.press('/');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'search');
    await page.fill('#search', 'adc1');
    assert.equal(await page.locator('#cards a:visible').count(), 1);
    await page.fill('#search', 'no such tool');
    await press('Show all tools');
    assert.equal(await page.locator('#cards a:visible').count(), 4);
    await press('Switch to light mode');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await page.locator('a[href="ESP32.html"]').click();
    assert.equal(await page.locator('#pins button').count(), 34);
    await page.fill('#q', 'GPIO34');
    await press('GPIO34');
    assert.match(await text('#info'), /ADC1_CH6.*Input only/);
    await page.fill('#q', 'ADC2');
    assert.equal(await page.locator('#pins button').count(), 10);
    await press('ADC1');
    assert.equal(await page.locator('#pins button').count(), 8);
    await press('DAC');
    assert.equal(await page.locator('#pins button').count(), 2);
    await page.fill('#q', 'GPIO 6');
    assert.match(await text('#info'), /Reserved for flash/);
    await page.fill('#q', 'GPIO999');
    assert.match(await text('#info'), /No matching/);
    await press('All');
    assert.equal(await page.locator('#pins button').count(), 34);

    await open('Resistor.html');
    const selects = page.locator('#bands select');
    for (const [i, v] of ['brown','black','red','gold'].entries()) await selects.nth(i).selectOption(v);
    assert.match(await text('#result'), /^1000 Ω ±5%/);
    assert.equal(await text('#value'), '1 kΩ');
    await page.selectOption('#count', '5');
    assert.equal(await selects.count(), 5);
    assert.equal(await page.locator('#stripes rect').count(), 5);
    for (const [i, v] of ['brown','black','black','brown','brown'].entries()) await selects.nth(i).selectOption(v);
    assert.match(await text('#result'), /^1000 Ω ±1%/);
    await press('4.7 kΩ');
    assert.match(await text('#result'), /^4700 Ω ±1%/);
    await page.selectOption('#count', '4');
    assert.equal(await text('#value'), '4.7 kΩ');

    await open('SensorCheck.html');
    assert.equal(await text('#high'), '542');
    await page.uncheck('#average');
    await page.fill('#data', '12, 17, 20, 11');
    assert.equal(await page.isDisabled('#download'), true);
    await press('Analyze readings');
    assert.equal(await text('#mean'), '15');
    await page.press('#plot', 'ArrowRight');
    assert.match(await text('#point'), /Sample 1 of 4/);
    const csv = page.waitForEvent('download');
    await page.click('#download');
    const bytes = fs.readFileSync(await (await csv).path(), 'utf8');
    assert.equal(bytes.replaceAll('\r',''), 'sample,reading\n1,12\n2,17\n3,20\n4,11\n');
    await page.fill('#data','10, error, 15');
    await press('Analyze readings');
    assert.match(await text('#status'), /item 2/);
    assert.equal(await page.isDisabled('#download'), true);
    await press('Load example');
    assert.equal(await text('#count'),'32');

    await open('Examples.html');
    const normalize = code => code.replace(/\s+/g, '');
    for (const name of ['Blink', 'I2CScanner', 'AnalogRead']) {
      await page.locator('[data-name="' + name + '"]').click();
      const file = 'examples/' + name + '/' + name + '.ino';
      const original = fs.readFileSync(file, 'utf8');
      assert.equal(normalize(await page.locator('#code').textContent()), normalize(original));
      assert.equal(await page.locator('#download').getAttribute('href'), file);
      assert.ok((await page.locator('#source').getAttribute('href')).endsWith('/' + file));
    }
    // Simulate clipboard permission denial to check the accessible manual fallback.
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {value: undefined}));
    await press('Copy code');
    assert.equal(await page.evaluate(() => getSelection().toString()), await text('#code'));

    for (const file of ['index.html','ESP32.html','SensorCheck.html','Resistor.html','Examples.html']) {
      await open(file);
      for (const width of [320, 390, 820, 1280]) {
        await page.setViewportSize({ width, height: 880 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), file + ' at ' + width);
      }
    }
    await page.setViewportSize({width: 375, height: 800});
    await press('Navigation');
    await page.locator('nav summary').click();
    await page.locator('nav a[href="SensorCheck.html"]').click();
    assert.equal(await text('h1'), 'Sensor Check');
    assert.deepEqual(errors, []);
    console.log('Browser smoke tests passed');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
