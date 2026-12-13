import { expect, test } from '../fixtures';
import { storyUrl } from '../storybook-url';

test('switch press grows around a fixed center and cancellation restores it', async ({ page }) => {
  await page.goto(storyUrl('selection-switch--states'));
  const control = page.getByRole('switch').first();
  const thumb = control.locator(':scope > span > span').first();
  const geometry = () =>
    thumb.evaluate((node) => {
      const { left, width } = node.getBoundingClientRect();
      return { center: left + width / 2, width };
    });
  await control.hover();
  const start = await geometry();
  await page.mouse.down();
  await expect.poll(geometry).toEqual({ ...start, width: 28 });
  await control.dispatchEvent('pointercancel');
  await expect.poll(geometry).toEqual(start);
  await page.mouse.up();
});

test('switch mirrors in RTL and responds immediately to reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(storyUrl('selection-switch--states'));
  const control = page.getByRole('switch').first();
  await control.evaluate((node) => node.setAttribute('dir', 'rtl'));
  const offset = () =>
    control.evaluate((node) => {
      const thumb = node.querySelector('span > span')!.getBoundingClientRect();
      return thumb.left + thumb.width / 2 - node.getBoundingClientRect().left;
    });
  await expect.poll(offset).toBe(16);
  await expect(control).toHaveCSS('transition-property', 'none');
  await page.keyboard.press('Tab');
  await expect(control).toBeFocused();
  await expect(page.locator('.m3-focus-ring[data-visible=true]')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(control).not.toBeChecked();
  await expect.poll(offset).toBe(36);
});

test('changing segments preserves every target boundary throughout the transition', async ({
  page,
}) => {
  await page.goto(storyUrl('actions-segmented-button--default'));
  const week = page.getByRole('button', { name: 'Week' });
  await week.hover();
  await page.evaluate(() => document.fonts.ready);
  const positions = await week.evaluate((node) => {
    const frames: number[] = [];
    const start = performance.now();
    return new Promise<number[]>((resolve) => {
      function frame() {
        frames.push(node.getBoundingClientRect().left);
        if (performance.now() - start < 400) requestAnimationFrame(frame);
        else resolve(frames);
      }
      frame();
      node.click();
    });
  });
  await expect(week).toHaveAttribute('aria-pressed', 'true');
  expect(Math.max(...positions) - Math.min(...positions)).toBeLessThan(1);
});

test('filter chip uses one surface whose corners follow the selected shape', async ({ page }) => {
  await page.goto(storyUrl('selection-chip--default'));
  const photos = page.getByRole('button', { name: 'Photos' });
  await expect(photos).toHaveCSS('border-top-width', '0px');
  await expect(photos).toHaveCSS('height', '32px');
  const surface = photos.locator(':scope > span').first();
  await expect(surface).toHaveCSS('border-top-left-radius', '16px');
  await photos.click();
  await expect(surface).toHaveCSS('border-top-left-radius', '8px');
  await expect(photos).toHaveCSS('height', '32px');
});

test('selection controls stay usable in narrow dark RTL with motion disabled', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(
    storyUrl('foundations-selection-review--notifications', {
      scheme: 'dark',
      direction: 'rtl',
      reducedMotion: true,
    }),
  );
  const toggle = page.getByRole('switch');
  await expect(toggle).toHaveCSS('transition-property', 'none');
  await page.getByText('As they happen').click();
  await expect(page.getByRole('radio').first()).toBeChecked();
  await page.getByText('Send a copy by email').click();
  await expect(page.getByRole('checkbox')).not.toBeChecked();
  const weekly = page.getByRole('button', { name: 'Weekly' });
  await expect(weekly).toBeDisabled();
  await page.getByText('In a digest').click();
  await weekly.click();
  await weekly.click();
  await expect(weekly).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(page.getByRole('checkbox')).toBeDisabled();
  await expect(weekly).toBeDisabled();
  await toggle.click();
  await expect(weekly).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Replies' }).click();
  await expect(page.getByRole('button', { name: 'Replies' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('sheets have visible free corners, correct names, and an accessible close target', async ({
  page,
}) => {
  await page.goto(
    storyUrl('foundations-usability-review--controls', {
      scheme: 'dark',
      direction: 'rtl',
      reducedMotion: true,
    }),
  );
  await page.getByRole('button', { name: 'Open bottom sheet' }).click();
  const bottom = page.getByRole('dialog', { name: 'Bottom sheet' });
  await expect(bottom).toHaveCSS('border-top-left-radius', '28px');
  await expect(bottom).toHaveCSS('border-bottom-left-radius', '0px');
  await page.keyboard.press('Escape');
  await expect(bottom).toBeHidden();
  await page.getByRole('button', { name: 'Open side sheet' }).click();
  const side = page.getByRole('dialog', { name: 'Filters' });
  await expect(side).toHaveCSS('border-top-right-radius', '16px');
  await expect(side).toHaveCSS('border-top-left-radius', '0px');
  const close = side.getByRole('button', { name: 'Close' });
  await expect(close).toHaveCSS('width', '40px');
  await close.click();
  await expect(side).toBeHidden();
});

test('snackbar dismiss control has room around the glyph', async ({ page }) => {
  await page.goto(storyUrl('foundations-theme-portals--overlay-layouts'));
  await page.getByRole('button', { name: 'Show review snackbar' }).click();
  const close = page.getByRole('button', { name: 'Dismiss' });
  const title = page.getByRole('region', { name: 'Notifications' }).getByRole('heading').first();
  await expect(title).toHaveCSS('font-size', '14px');
  await expect(close).toHaveCSS('width', '40px');
  await close.click();
  await expect(close).toBeHidden();
});
