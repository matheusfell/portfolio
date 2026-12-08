import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

test('conteúdo real, links e carregamento sem erros', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ordem a partir da complexidade.');
  await expect(page.locator('.project')).toHaveCount(4);
  await expect(page.getByRole('region', { name: 'Código no dia a dia.' })).toContainText('Reis Advogados');
  await expect(page.getByRole('article', { name: 'Zixbe' })).toContainText('Analista de Desenvolvimento II');
  await expect(page.getByRole('article', { name: 'Zixbe' })).toContainText('Roberty');
  await expect(page.getByRole('article', { name: 'Reis Advogados' })).toContainText('cinco estados');
  await expect(page.getByRole('article', { name: 'Reis Advogados' }).locator('time')).toHaveAttribute('datetime', '2025-10');
  await expect(page.locator('.project-link').first()).toHaveAttribute('href', 'https://github.com/matheusfell/Ambush');
  await expect(page.locator('.project-link').last()).toHaveAttribute('href', 'https://meu-perfume.vercel.app');
  await expect(page.getByRole('link', { name: 'bentomatheus48@gmail.com' })).toHaveAttribute('href', 'mailto:bentomatheus48@gmail.com');
  expect(errors).toEqual([]);
});

test('comandos: atalho, filtro, estado vazio, navegação e Escape', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog');
  const input = page.getByRole('textbox', { name: 'Buscar comando ou seção' });
  await expect(dialog).toBeVisible();
  await expect(input).toBeFocused();
  await input.fill('naoexiste');
  await expect(page.locator('.empty-commands')).toBeVisible();
  await input.fill('experiência');
  await input.press('Enter');
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#experiencia$/);
  await expect(page.getByRole('heading', { name: 'Código no dia a dia.' })).toBeFocused();
  await page.keyboard.press('Control+k');
  await input.fill('projetos');
  await expect(dialog.getByRole('button', { name: /\.\/projetos/ })).toBeVisible();
  await input.press('Enter');
  await expect(dialog).not.toBeVisible();
  await expect(page).toHaveURL(/#projetos$/);
  await expect(page.getByRole('heading', { name: 'Projetos selecionados.' })).toBeFocused();
  const opener = page.getByRole('button', { name: 'Abrir menu de comandos', exact: true });
  await opener.click();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test('copiar e-mail confirma sucesso e erro sem quebrar a página', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Copiar endereço de e-mail' }).click();
  await expect(page.getByRole('status')).toContainText('E-mail copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('bentomatheus48@gmail.com');
  await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', { value: async () => { throw new Error('denied'); }, configurable: true }));
  await page.locator('.copy-email').click();
  await expect(page.getByRole('status')).toContainText('Não foi possível copiar');
  await expect(page.locator('.copy-email')).toBeEnabled();
});

test('gravura animada, navegação e respeito ao movimento reduzido', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.plate-ring')).toHaveCSS('animation-name', 'orbit');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.plate-ring')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.hero-art')).toHaveCSS('transform', 'none');
  await page.locator('.nav-links a[href="#contato"]').click();
  await expect(page.locator('.nav-links a[href="#contato"]')).toHaveAttribute('aria-current', 'location');
  await expect(page.locator('#contato')).toHaveCSS('opacity', '1');
});

test('layout responsivo, foco e contraste em desktop e celular', async ({ page }) => {
  await mkdir('artifacts', { recursive: true });
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width > 680 ? 1000 : 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.locator('.hero-art')).toBeVisible();
    expect(await page.locator('.hero-art').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.expertise-entry')).toHaveCount(5);
    const violations = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(violations.violations).toEqual([]);
    if (width === 1440 || width === 390) {
      await page.locator('img[loading="lazy"]').evaluateAll((images) => Promise.all(images.map((image) => {
        image.loading = 'eager';
        return image.decode();
      })));
      await page.screenshot({ path: `artifacts/${width === 1440 ? 'desktop' : 'mobile'}.png`, fullPage: true });
    }
  }
});
