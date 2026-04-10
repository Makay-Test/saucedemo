import { test, expect } from '@playwright/test';

test.describe('APC Data extraction', () => {
    test.beforeAll('Login', async ({ page }) => {
        
    });

    test('Extract data from page 1:', async ({ page }) => {
        await page.goto('');
        // Extract data
    })
    test('Extract data from page 2:', async ({ page }) => {
        await page.goto('');
        // Extract data
    });
    test('Extract data from page 3:', async ({ page }) => {
        await page.goto('');
        // Extract data

    });
    test('Extract data from page 4:', async ({ page }) => {
        await page.goto('');
        // Extract data
    })
});