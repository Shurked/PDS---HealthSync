import { test, expect } from '@playwright/test';
import path from 'path';

const artifactsDir = 'C:\\Users\\jorge\\.gemini\\antigravity-ide\\brain\\ea229a66-334e-4f38-bfd9-e54ec249fc16';

test.describe('Directory & Navigation E2E Tests (DIR/NAV)', () => {
  
  test('DIR-01 & DIR-02: Filtro por especialidad', async ({ page }) => {
    await page.goto('/specialties');
    
    // Captura: Specialties
    await page.screenshot({ path: path.join(artifactsDir, 'dir_specialties.jpg') });
    
    // Click on Cardiología link
    await page.click('a[href="/doctors?specialty=Cardiolog%C3%ADa"]');
    
    // Expect URL to have query param
    await expect(page).toHaveURL(/.*specialty=Cardiolog%C3%ADa/);
    
    await page.waitForTimeout(1000);
    
    // Check if the filter indicator is visible
    await expect(page.locator('text="Filtro: Cardiología"')).toBeVisible();
    
    // Captura: Filtered Doctors
    await page.screenshot({ path: path.join(artifactsDir, 'dir_filtered.jpg') });
  });

  test('DIR-03: Borrar filtro activo', async ({ page }) => {
    // Go to filtered URL directly
    await page.goto('/doctors?specialty=Neurolog%C3%ADa');
    await page.waitForTimeout(1000);
    
    // Check that filter is active
    await expect(page.locator('text="Filtro: Neurología"')).toBeVisible();
    
    // Click the X button to clear filter
    await page.click('text="✕"');
    
    await page.waitForTimeout(1000);
    
    // Expect URL to have no specialty param or just be /doctors
    await expect(page).toHaveURL(/.*\/doctors(\?.*)?/);
    
    // Expect the filter banner to be gone
    await expect(page.locator('text="Filtro: Neurología"')).not.toBeVisible();
  });

  test('DIR-04: Especialidad vacía', async ({ page }) => {
    await page.goto('/doctors?specialty=Extraterrestre');
    await page.waitForTimeout(1000);
    
    await expect(page.locator('text=/No se encontraron especialistas/')).toBeVisible();
    
    // Captura: Empty State
    await page.screenshot({ path: path.join(artifactsDir, 'dir_empty.jpg') });
  });
});
