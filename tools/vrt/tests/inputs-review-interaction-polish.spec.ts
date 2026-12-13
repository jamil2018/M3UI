import { test, expect } from '../fixtures';
import { storyUrl } from '../storybook-url';

test.use({ viewport: { width: 330, height: 480 } });

const rtl = { direction: 'rtl', scheme: 'dark', reducedMotion: true };

test('Select aligns the popup to the trigger at mobile width', async ({ page }) => {
  await page.goto(storyUrl('selection-select--basic', rtl));
  const trigger = page.getByRole('combobox');
  await trigger.click();
  const list = page.getByRole('listbox');
  await expect(list).toBeVisible();
  const field = (await trigger.boundingBox())!;
  await expect
    .poll(async () => Math.abs((await list.boundingBox())!.width - field.width))
    .toBeLessThan(2);
  await expect.poll(async () => Math.abs((await list.boundingBox())!.x - field.x)).toBeLessThan(2);
  await page.getByRole('option', { name: 'Vue' }).click();
  await expect(trigger).toContainText('Vue');
  await expect(trigger).toHaveCSS('outline-offset', '8px');
});

test('Autocomplete reserves space for the live region only when empty', async ({ page }) => {
  await page.goto(storyUrl('inputs-autocomplete--default', rtl));
  const input = page.getByRole('combobox');
  await input.click();
  await expect(page.getByRole('option').first()).toBeVisible();
  const region = page.locator('[role="status"][aria-live="polite"]');
  await expect(region).toHaveCSS('height', '0px');
  await input.fill('no match');
  await expect(region).toContainText('No results found');
  await expect(region).toBeVisible();
});

test('docked calendar fits short viewports and RTL arrows follow the grid', async ({ page }) => {
  await page.goto(storyUrl('pickers-date-picker--docked', rtl));
  await page.getByRole('button', { name: 'Select date' }).click();
  const popup = page.getByRole('dialog');
  await expect(popup).toBeVisible();
  await expect
    .poll(async () => popup.evaluate((node) => node.getBoundingClientRect().bottom))
    .toBeLessThanOrEqual(480);
  const cell = page.getByRole('gridcell').nth(10);
  await cell.click();
  await cell.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('gridcell').nth(11)).toBeFocused();
});

test('RTL clock preserves hour-minute ordering and repeated PM activation', async ({ page }) => {
  await page.goto(storyUrl('pickers-time-picker--default', rtl));
  await page.getByRole('button', { name: 'Select time' }).click();
  const hour = page.getByRole('button', { name: 'Hour', exact: true });
  const minute = page.getByRole('button', { name: 'Minute', exact: true });
  await expect(hour).toBeVisible();
  expect((await hour.boundingBox())!.x).toBeLessThan((await minute.boundingBox())!.x);
  const pm = page.getByRole('button', { name: 'PM', exact: true });
  await pm.click();
  await pm.click();
  await expect(pm).toHaveAttribute('aria-pressed', 'true');
});

test('Search visibly identifies the focused input', async ({ page }) => {
  await page.goto(storyUrl('inputs-search--default', rtl));
  const input = page.getByRole('combobox');
  await input.focus();
  await expect(page.locator('.m3-lib-state-layer-host').filter({ has: input })).toHaveCSS(
    'outline-width',
    '2px',
  );
});
