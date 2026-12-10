import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => { await page.goto('/'); });

test('apresenta perfil, trajetória completa e ferramentas locais', async ({ page }) => {
 await expect(page.getByRole('heading', { name: 'Eduardo Paceli', exact: true })).toBeVisible();
 await expect(page.locator('[data-experience]')).toHaveCount(8);
 await expect(page.locator('[data-role]')).toHaveCount(12);
 await expect(page.locator('#experience')).toContainText('2026');
 await expect(page.locator('#experience')).not.toContainText('atual');
 await expect(page.locator('img[alt="Python"]').first()).toBeVisible();
 await expect(page.getByRole('link', { name: /eduardo.paceli@hotmail.com/ })).toHaveAttribute('href', 'mailto:eduardo.paceli@hotmail.com');
 await page.locator('img').evaluateAll(items => items.forEach(i => { (i as HTMLImageElement).loading = 'eager'; }));
 await expect.poll(() => page.locator('img').evaluateAll(items => items.every(i => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBeTruthy();
});

test('expansão é independente e preservada na tradução', async ({ page }) => {
 const accenture = page.getByRole('button', { name: /Accenture/ });
 const cadastra = page.getByRole('button', { name: /Cadastra/ });
 await expect(accenture).toHaveAttribute('aria-expanded', 'false');
 await accenture.click();
 await cadastra.click();
 await expect(accenture).toHaveAttribute('aria-expanded', 'true');
 await expect(cadastra).toHaveAttribute('aria-expanded', 'true');
 await page.getByRole('button', { name: 'English' }).click();
 await expect(page.locator('html')).toHaveAttribute('lang', 'en');
 await expect(page.getByRole('button', { name: /Accenture/ })).toHaveAttribute('aria-expanded', 'true');
 await expect(page.locator('#experience')).toContainText('Professional experience');
 await page.getByRole('button', { name: 'Português' }).click();
 await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

test('habilidades mostram o conteúdo sem expansores nos dois idiomas', async ({ page }) => {
 await expect(page.locator('#skills button')).toHaveCount(0);
 await expect(page.locator('#skills .skill-details')).toHaveCount(6);
 for (const details of await page.locator('#skills .skill-details').all()) await expect(details).toBeVisible();
 await expect(page.locator('#skills')).toContainText('Window Functions');
 await page.getByRole('button', { name: 'English' }).click();
 await expect(page.locator('#skills')).toContainText('stored procedures');
 for (const details of await page.locator('#skills .skill-details').all()) await expect(details).toBeVisible();
});

test('navegação funciona e o layout cabe na tela', async ({ page }) => {
 await page.getByRole('navigation').getByRole('link', { name: 'Habilidades' }).click();
 await expect(page).toHaveURL(/#skills$/);
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
 await page.setViewportSize({ width: 360, height: 740 });
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
 await page.setViewportSize({ width: 1280, height: 650 });
 const contacts = page.locator('.profile-contact');
 await contacts.scrollIntoViewIfNeeded();
 await expect(contacts).toBeVisible();
});

test('sem erros de console e sem violações automáticas de acessibilidade', async ({ page }) => {
 const errors: string[] = [];
 page.on('pageerror', error => errors.push(error.message));
 await page.getByRole('button', { name: /Accenture/ }).click();
 const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
 expect(results.violations).toEqual([]);
 expect(errors).toEqual([]);
});

test('perfil acompanha desktop e menu permanece acess?vel no celular', async ({ page }, testInfo) => {
 if (testInfo.project.name === 'desktop') {
  const before = await page.locator('.portrait').boundingBox();
  await page.locator('#skills').scrollIntoViewIfNeeded();
  const after = await page.locator('.portrait').boundingBox();
  expect(Math.abs(before!.y - after!.y)).toBeLessThan(15);
 } else {
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.getByRole('navigation')).toBeInViewport();
 }
});


test('menu destaca contato ao chegar ao fim por rolagem', async ({ page }) => {
 await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
 await expect(page.getByRole('navigation').getByRole('link', { name: 'Contato' })).toHaveAttribute('aria-current', 'location');
});


test('rotulos acessiveis incluem o texto visivel dos controles', async ({ page }) => {
 const result = await new AxeBuilder({ page }).withRules(['label-content-name-mismatch']).analyze();
 expect(result.violations).toEqual([]);
});

test('apresenta todos os interesses e marcas documentadas', async ({ page }) => {
 await expect(page.locator('.interests > div > span')).toHaveCount(28);
 await expect(page.locator('.brand-clients img')).toHaveCount(10);
 await expect(page.locator('.brand-partners img')).toHaveCount(10);
 for (const name of ['Podcasts', 'RPG', 'Política', 'Física', 'Meditação', 'Redes sociais']) await expect(page.locator('.interests')).toContainText(name);
 for (const name of ['Santander','Banco Carrefour','Vale','Volvo','Unilever','Paris Filmes','Jovem Nerd','Webedia']) await expect(page.locator('.brand-context').getByRole('img', { name, exact: true })).toBeVisible();
 await expect(page.locator('.intro-copy')).toHaveCount(0);
 await expect(page.locator('.intro-lead')).toHaveCount(0);
 await expect(page.locator('#overview-title')).toHaveText('Transformo dados em decisões que conectam produto, marketing e negócio.');
 await expect(page.locator('.about-copy')).not.toContainText('—');
 await expect(page.locator('.about-copy')).toContainText('meu lado curioso, meu lado nerd dos dados');
 await expect(page.locator('.about-copy')).not.toContainText('“');
 const portrait = await page.locator('.portrait').boundingBox();
 const name = await page.getByRole('heading', { name: 'Eduardo Paceli', exact: true }).boundingBox();
 expect(Math.abs(portrait!.width - name!.width)).toBeLessThan(2);
 for (const logo of await page.locator('.brand-context img').all()) {
  const box = await logo.boundingBox();
  expect(box!.height).toBeLessThanOrEqual(28);
 }
 await page.getByRole('button', { name: 'English' }).click();
 await expect(page.locator('#overview-title')).toHaveText('I turn data into decisions that connect product, marketing and business.');
 await expect(page.locator('.about-copy')).toContainText('my data nerd side');
 await expect(page.locator('.about-copy')).not.toContainText('—');
});


test('perfil continua fixo em desktop com janela baixa', async ({ page }, testInfo) => {
 test.skip(testInfo.project.name !== 'desktop', 'Layout lateral exclusivo de desktop');
 await page.setViewportSize({ width: 1280, height: 700 });
 await page.emulateMedia({ reducedMotion: 'reduce' });
 await page.locator('#skills').scrollIntoViewIfNeeded();
 await expect(page.locator('.profile')).toHaveCSS('position', 'sticky');
 const box = await page.locator('.profile').boundingBox();
 expect(box!.y).toBeGreaterThanOrEqual(0);
 expect(box!.y).toBeLessThanOrEqual(24);
 expect(box!.height).toBeLessThanOrEqual(660);
 await expect(page.locator('.portrait')).toBeInViewport();
});

test('inclui a consultoria Paceli.ads com periodo e atividades nos dois idiomas', async ({ page }) => {
 await expect(page.locator('[data-experience]').first()).toContainText('Accenture');
 const entry = page.locator('[data-experience]').nth(1);
 await expect(entry).toContainText('Paceli.ads');
 await expect(entry).toContainText('2020 — 2026');
 await expect(entry.getByRole('button')).toHaveAttribute('aria-expanded','false');
 await expect(entry.locator('.tool-list').first()).toContainText('Power BI');
 await expect(entry.locator('.tool-list').first()).toContainText('Data Studio');
 await expect(page.locator('main')).not.toContainText('Looker');
 await entry.getByRole('button').click();
 await expect(entry).toContainText('Performance Digital');
 await expect(entry).toContainText('Meta Ads');
 await expect(entry).toContainText('Google Ads');
 await expect(entry).toContainText('TikTok Ads');
 await expect(entry).toContainText('Cria\u00e7\u00e3o e manuten\u00e7\u00e3o de dashboards');
 await expect(entry).toContainText('Business Intelligence');
 await expect(entry).not.toContainText('Itaú');
 await expect(page.locator('.career-facts strong').nth(1)).toHaveText('8');
 await expect(page.locator('.career-facts strong').nth(2)).toHaveText('12');
 await page.getByRole('button', {name:'English'}).click();
 await expect(entry.getByRole('button')).toHaveAttribute('aria-expanded','true');
 await expect(entry).toContainText('Digital Performance');
 await expect(entry).toContainText('My own consultancy');
});

test('detalhes preservam todas as atividades dos cargos documentados nos PDFs', async ({ page }) => {
 const sourceCounts: [string, number[]][] = [
 ['Accenture',[5]], ['Cadastra',[8,6,8]], ['foodpass',[7]], ['A2C',[9]],
 ['Cammino Digital',[9,8]], ['Agência iNexxus',[4,5]], ['Riosoft',[4]],
 ];
 for (const [company,counts] of sourceCounts) {
  const card=page.locator('[data-experience]').filter({hasText:company});
  await card.getByRole('button').click();
  await expect(card.locator('.experience-areas')).toBeVisible();
  await expect(card.locator('.experience-areas')).toContainText('\u00c1reas de atua\u00e7\u00e3o');
  const roles=card.locator('[data-role]');
  await expect(roles).toHaveCount(counts.length);
  for(let i=0;i<counts.length;i++) await expect(roles.nth(i).locator('ul > li')).toHaveCount(counts[i]);
 }
 await expect(page.locator('#inexxus-details')).toContainText('Criação de artes no Adobe Illustrator');
 await expect(page.locator('#cammino-details')).toContainText('envios de campanhas semanais');
 await expect(page.locator('#a2c-details')).toContainText('Gameloft, Globo.com, Jovem Nerd');
 await expect(page.locator('#cadastra-details')).toContainText('Conta Smiles');
 await page.getByRole('button',{name:'English'}).click();
 for (const [company,counts] of sourceCounts) {
  const roles=page.locator('[data-experience]').filter({hasText:company}).locator('[data-role]');
  for(let i=0;i<counts.length;i++) await expect(roles.nth(i).locator('ul > li')).toHaveCount(counts[i]);
 }
 await expect(page.locator('#inexxus-details')).toContainText('Creating artwork in Adobe Illustrator');
 await expect(page.locator('#a2c-details')).toContainText('weekly results reports');
});

test('todas as ferramentas aparecem sem contador de itens ocultos', async ({ page }) => {
 const expected=[5,5,5,5,3,3,3,3];
 const cards=page.locator('[data-experience]');
 await expect(page.locator('.tool-overflow')).toHaveCount(0);
 for(let i=0;i<expected.length;i++){
  const tags=cards.nth(i).locator('.experience-body > .tool-list .tool');
  await expect(tags).toHaveCount(expected[i]);
  for(const tag of await tags.all()) await expect(tag).toBeVisible();
 }
 const cadastra=cards.filter({hasText:'Cadastra'});
 await expect(cadastra.getByRole('button')).toHaveAttribute('aria-expanded','false');
 await expect(cadastra.locator('.tool-list')).toContainText('Google Ads');
 await expect(cadastra.locator('.tool-list')).toContainText('Meta Ads');
 await cadastra.getByRole('button').click();
 await expect(cadastra.locator('.tool-list .tool')).toHaveCount(5);
});

test('logo da Globo preserva a proporcao original sem cortes', async ({ page }) => {
 const logo = page.getByRole('img', { name:'Globo.com', exact:true });
 await logo.scrollIntoViewIfNeeded();
 await expect.poll(() => logo.evaluate(img => (img as HTMLImageElement).naturalWidth / (img as HTMLImageElement).naturalHeight)).toBeGreaterThan(4);
});
