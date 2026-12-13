import { expect, test } from '@playwright/test';

test('home page has expected h1', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toBeVisible();
});

test('generates an OG image at the requested size', async ({ request }) => {
	const response = await request.get('/og?width=320&height=180');
	expect(response.ok()).toBe(true);
	expect(response.headers()['content-type']).toContain('image/png');
	const image = await response.body();
	expect(image.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
	expect(image.readUInt32BE(16)).toBe(320);
	expect(image.readUInt32BE(20)).toBe(180);
});
