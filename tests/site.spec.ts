import { expect, test } from '@playwright/test';

test('FR: navigation, responsive layout and Academy', async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on('pageerror', err => consoleErrors.push(err.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('L’intelligence artificielle.');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const menu = page.getByRole('button', { name: 'Menu de navigation' });
  if (await menu.isVisible()) {
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page.locator('header').getByRole('link', { name: 'Formations', exact: true }).click();
  await expect(page).toHaveURL(/#academy$/);
  await expect(page.locator('.academy-course')).toHaveCount(6);
  await page.getByRole('button', { name: 'IA générative 2', exact: true }).click();
  await expect(page.locator('.academy-course')).toHaveCount(2);
  await page.getByRole('button', { name: 'Tous les parcours 6', exact: true }).click();
  const search = page.getByRole('searchbox', { name: 'Rechercher une formation' });
  await search.fill('Power BI');
  await expect(page.locator('.academy-course')).toHaveCount(1);
  await page.getByRole('button', { name: 'Voir le programme : Power BI & Data visualisation' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('.module-list li')).toHaveCount(4);
  const close = page.getByRole('button', { name: 'Fermer la fiche' });
  const box = await close.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await page.getByRole('button', { name: 'Voir le programme : Power BI & Data visualisation' }).click();
  await page.getByRole('link', { name: 'Demander cette formation' }).click();
  await expect(page.locator('[name=topic]')).toHaveValue('Power BI & Data visualisation');
  await expect(page).toHaveURL(/#contact$/);
  expect(consoleErrors).toEqual([]);
});

test('EN: search, bilingual privacy page and navigation', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const menu = page.getByRole('button', { name: 'Navigation menu' });
  if (await menu.isVisible()) await menu.click();
  await page.locator('header').getByRole('link', { name: 'Academy', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search for a course' }).fill('RAG');
  await expect(page.locator('.academy-course')).toHaveCount(1);
  await page.getByRole('button', { name: 'View syllabus: LLMs, RAG & AI agents' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Close course details' }).click();
  await page.getByRole('link', { name: 'Privacy and data', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/privacy$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText('Privacy and data');
  await page.getByRole('link', { name: 'FR', exact: true }).click();
  await expect(page).toHaveURL(/\/confidentialite$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('contact: validation, simulated failure and success; no real messages', async ({ page }) => {
  let requests = 0;
  let shouldFail = true;
  await page.route('https://formspree.io/f/**', async route => {
    requests++;
    const data = route.request().postDataJSON();
    expect(data.name).toBe('Test QA');
    expect(data.message).toBe('Test automatique sans envoi.');
    await route.fulfill({ status: shouldFail ? 503 : 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: !shouldFail }) });
  });
  await page.goto('/#contact');
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();
  expect(requests).toBe(0);
  await page.locator('[name=name]').fill('   ');
  await page.locator('[name=email]').fill('qa@example.com');
  await page.locator('[name=message]').fill('Test automatique sans envoi.');
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(page.getByText('Veuillez renseigner votre nom et votre message avec du texte.')).toBeVisible();
  expect(requests).toBe(0);
  await page.locator('[name=name]').fill(' Test QA ');
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(page.getByText('L’envoi a échoué.', { exact: false })).toBeVisible();
  await expect(page.locator('[name=message]')).toHaveValue('Test automatique sans envoi.');
  shouldFail = false;
  await page.getByRole('button', { name: 'Envoyer ma demande' }).click();
  await expect(page.getByText('Merci, votre message a bien été transmis.')).toBeVisible();
  await expect(page.locator('[name=name]')).toHaveValue('');
  await expect(page.locator('[name=message]')).toHaveValue('');
  expect(requests).toBe(2);
});

test('deep links and offscreen sections remain navigable in both languages', async ({ page }) => {
  for (const locale of ['/', '/en']) {
    await page.goto(`${locale}#contact`);
    await expect(page.locator('#contact h2')).toBeInViewport({ ratio: 0.1 });
    await expect(page.locator('form input[name=name]')).toBeVisible();
    for (const id of ['expertise', 'solutions', 'method', 'academy', 'about', 'contact']) {
      await page.goto('about:blank');
      await page.goto(`${locale}#${id}`);
      await expect(page.locator(`#${id} h2`).first()).toBeInViewport({ ratio: 0.1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.goto('about:blank');
    await page.goto(`${locale}#formations`);
    await expect(page.locator('#academy h2')).toBeInViewport({ ratio: 0.1 });
    await expect(page.getByRole('searchbox')).toBeVisible();
    await page.goto('about:blank');
    await page.goto(locale);
    await expect(page.locator('.hero-art img')).toBeVisible();
    expect(await page.locator('script[src]').evaluateAll(scripts => scripts.map(script => script.getAttribute('src')))).toEqual(['/scripts/site-interactions.js']);
    await expect.poll(() => page.locator('.hero-art img').evaluate(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0)).toBe(true);
    await expect.poll(() => page.evaluate(() => document.fonts.check('16px RobotoLocal'))).toBe(true);
    const primaryCta = page.locator('.hero-actions .btn');
    await primaryCta.click();
    await expect(page.locator('#contact h2')).toBeInViewport({ ratio: 0.1 });
    await expect(page.locator('[name=topic]')).toHaveValue(locale === '/' ? 'Diagnostic IA' : 'AI discovery');
  }
});
