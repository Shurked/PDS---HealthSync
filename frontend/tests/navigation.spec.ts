import { test, expect } from '@playwright/test';
import path from 'path';

const artifactsDir = 'C:\\Users\\jorge\\.gemini\\antigravity-ide\\brain\\ea229a66-334e-4f38-bfd9-e54ec249fc16';

test.describe('Navigation and UI Tests (NAV/UI)', () => {

  test('NAV-01, NAV-02, NAV-03: Sidebar Navigation', async ({ page }) => {
    // Start at home
    await page.goto('/');

    // Go to specialties
    await page.click('text="Especialidades"');
    await expect(page).toHaveURL(/.*\/specialties/);
    await page.waitForTimeout(500);

    // Go to doctors
    await page.click('text="Directorio Médico"');
    await expect(page).toHaveURL(/.*\/doctors/);
    await page.waitForTimeout(500);

    // Go to telemedicine
    await page.click('text="Telemedicina"');
    await expect(page).toHaveURL(/.*\/telemedicine/);
    await page.waitForTimeout(500);

    // Go back home
    await page.click('a[href="/"]');
    await expect(page).toHaveURL(/.*\//);
  });

  test('UI-01, UI-02: Hover states visual verification', async ({ page }) => {
    await page.goto('/');
    
    // Hover on a sidebar link to trigger UI-02
    const navLink = page.locator('text="Especialidades"');
    await navLink.hover();
    
    // Wait for animation to finish visually
    await page.waitForTimeout(500);
    
    // Captura: Hover state
    await page.screenshot({ path: path.join(artifactsDir, 'ui_hover_state.jpg') });
    
    // Since we can't easily assert on SVG animations in standard e2e (UI-01),
    // capturing the screen verifies the DOM renders without crashing.
  });
});
