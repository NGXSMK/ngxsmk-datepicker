import { expect, test } from '@playwright/test';

test.use({ locale: 'en-US', timezoneId: 'UTC' });

test.describe('Input click activation & typing (issue #355)', () => {
  test('opens calendar when clicking directly inside the input and preserves typing', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.clock.setFixedTime(new Date('2026-11-25T12:00:00Z'));
    await page.goto('/examples');

    const firstCard = page.locator('.demo-card').first();
    const input = firstCard.locator('input.ngxsmk-display-input');
    const popover = page.locator('.ngxsmk-popover-container:not(.ngxsmk-inline-container)');

    await expect(input).toBeVisible();
    await expect(popover).toBeHidden();

    // Click the exact center of the input (not the border)
    await input.click();
    await expect(popover).toBeVisible();
    await expect(input).toBeFocused();

    // Clicking the input again while open should keep the popover open
    await input.click();
    await expect(popover).toBeVisible();

    // Typing spaces should not be blocked or close the popover
    await input.fill('');
    await input.pressSequentially('11 20 2026');
    await expect(input).toHaveValue('11 20 2026');
    await expect(popover).toBeVisible();

    // Pressing Escape should close the popover
    await input.press('Escape');
    await expect(popover).toBeHidden();
  });
});
