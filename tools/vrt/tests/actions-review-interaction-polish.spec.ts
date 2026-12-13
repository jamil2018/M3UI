import { expect, test } from '../fixtures';
import { storyUrl } from '../storybook-url';

for (const [story, expected] of [
  ['actions-icon-button--sizes', [20, 24, 24, 32, 40]],
  ['actions-fab--sizes', [24, 28, 32, 24]],
  ['actions-button--withicons', [20, 20, 32]],
] as const) {
  test(`${story} sizes Material Symbols with their action slots`, async ({ page }) => {
    await page.goto(storyUrl(story));
    const icons = page
      .locator('#storybook-root button [aria-hidden=true]')
      .filter({ hasText: /\w/ });
    await expect(icons).toHaveCount(expected.length);
    expect(
      await icons.evaluateAll((nodes) =>
        nodes.map((node) => parseFloat(getComputedStyle(node).fontSize)),
      ),
    ).toEqual(expected);
  });
}

test('outlined icon keeps its contrasting glyph during hover and press', async ({ page }) => {
  await page.goto(storyUrl('actions-icon-button--variants'));
  const button = page.getByRole('button', { name: 'Outlined' });
  const color = await button.evaluate((node) => getComputedStyle(node).color);
  await button.hover();
  await expect(button).toHaveCSS('color', color);
  await page.mouse.down();
  await expect(button).toHaveCSS('color', color);
  await page.mouse.up();
});

test('filled split action suppresses native borders and opens a keyboard-dismissable menu', async ({
  page,
}) => {
  await page.goto(storyUrl('actions-split-button--default'));
  const trigger = page.getByRole('button', { name: 'Show menu' });
  await expect(trigger).toHaveCSS('border-top-width', '0px');
  await expect(page.getByRole('button', { name: 'Send' })).toHaveCSS('border-top-width', '0px');
  await trigger.click();
  await expect(page.getByRole('menuitem', { name: 'Schedule' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('RTL badge preserves numeric suffix order', async ({ page }) => {
  await page.goto(storyUrl('communication-badge--default', { direction: 'rtl' }));
  await expect(page.getByText('99+', { exact: true })).toHaveCSS('direction', 'ltr');
});

test('FAB menu opens immediately without stagger under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(storyUrl('actions-fab-menu--default'));
  await page.getByRole('button', { name: 'Create' }).click();
  const item = page.getByRole('menuitem', { name: 'Task' });
  await expect(item).toBeVisible();
  await item.click();
  await expect(item).toHaveCount(0);
});

test('menu keyboard highlight covers the entire item', async ({ page }) => {
  await page.goto(storyUrl('containment-menu--basic', { reducedMotion: true }));
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.keyboard.press('ArrowDown');
  const item = page.getByRole('menuitem', { name: 'Edit' });
  await expect(item).toBeFocused();
  const highlight = item.locator('.m3-lib-state-layer--focus');
  await expect(highlight).toBeVisible();
  expect(await highlight.boundingBox()).toEqual(await item.boundingBox());
});

test('toolbar selection respects reduced motion and keeps its target size', async ({ page }) => {
  await page.goto(storyUrl('actions-toolbar--default', { reducedMotion: true }));
  const italic = page.getByRole('button', { name: 'Italic' });
  await expect(italic).toHaveCSS('transition-property', 'none');
  const before = await italic.boundingBox();
  await italic.click();
  await expect(italic).toHaveAttribute('aria-pressed', 'true');
  expect(await italic.boundingBox()).toEqual(before);
});
