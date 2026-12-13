import { expect, test } from '../fixtures';
import { storyUrl } from '../storybook-url';

test.use({ viewport: { width: 320, height: 640 } });

test('navigation bar keeps the full indicator height and updates selection', async ({ page }) => {
  await page.goto(storyUrl('navigation-navigation-bar--destinations'));
  const search = page.getByRole('button', { name: /Search/ });
  await search.click();
  await expect(search).toHaveAttribute('aria-current', 'page');
  const indicator = search.locator(':scope > span > span[aria-hidden=true]').first();
  await expect(indicator).toHaveCSS('opacity', '1');
  await expect(indicator).toHaveCSS('height', '32px');
});

test('rail preserves the notification count and the destination label', async ({ page }) => {
  await page.goto(storyUrl('navigation-navigation-rail--default'));
  const search = page.getByRole('button', { name: /Search/ });
  await expect(search.getByText('2', { exact: true })).toBeVisible();
  await search.click();
  await expect(search).toHaveAttribute('aria-current', 'page');
});

test('standard drawer destinations use the full row', async ({ page }) => {
  await page.goto(storyUrl('navigation-navigation-drawer--default'));
  const inbox = page.getByRole('button', { name: /Inbox/ });
  const gap = await inbox.evaluate((node) => node.closest('li')!.clientWidth - node.clientWidth);
  expect(gap).toBeLessThanOrEqual(1);
  const drafts = page.getByRole('button', { name: 'Drafts' });
  await drafts.click();
  await expect(drafts).toHaveAttribute('aria-current', 'page');
  await expect(inbox).not.toHaveAttribute('aria-current', 'page');
});

test('tabs show an inset focus ring as keyboard focus moves', async ({ page }) => {
  await page.goto(storyUrl('containment-tabs--primarytabs'));
  const photos = page.getByRole('tab', { name: 'Photos' });
  await photos.focus();
  await photos.press('ArrowRight');
  const albums = page.getByRole('tab', { name: 'Albums' });
  await expect(albums).toBeFocused();
  await expect(albums.locator('..').locator('.m3-focus-ring[data-inward="true"]')).toBeVisible();
});

test('carousel arrows follow scroll boundaries in RTL', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(storyUrl('containment-carousel--default', { direction: 'rtl' }));
  const previous = page.getByRole('button', { name: 'Previous slides' });
  const next = page.getByRole('button', { name: 'Next slides' });
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(next).toBeDisabled();
  await expect(previous).toBeEnabled();
  await previous.click();
  await expect(previous).toBeDisabled();
});

test('scaffold positions content immediately below the sticky toolbar', async ({ page }) => {
  await page.goto(storyUrl('layout-scaffold--default'));
  const bar = page.getByRole('toolbar', { name: 'Top app bar' });
  const content = page.getByText('Content', { exact: true });
  await expect(content).toBeVisible();
  const bounds = await bar.boundingBox();
  expect((await content.boundingBox())!.y).toBeCloseTo(bounds!.y + bounds!.height, 0);
});
