import { test, expect } from '@playwright/test';
import path from 'path';

const artifactsDir = 'C:\\Users\\jorge\\.gemini\\antigravity-ide\\brain\\ea229a66-334e-4f38-bfd9-e54ec249fc16';

test.describe('Authentication E2E Tests (AUTH)', () => {
  
  test('AUTH-01 & AUTH-04: Registro y Login', async ({ page }) => {
    // Navigate to register
    await page.goto('/register');
    await expect(page).toHaveTitle(/HealthSync/);
    
    // Fill register form
    await page.fill('input[type="text"]', 'E2E Test User');
    await page.fill('input[type="email"]', `e2e_${Date.now()}@test.com`);
    await page.fill('input[type="password"]', 'secure123');
    
    // Captura: Formulario de Registro
    await page.screenshot({ path: path.join(artifactsDir, 'auth_register_form.jpg') });
    
    // Click register
    await page.click('button:has-text("Registrar Paciente")');
    
    // Wait a bit for backend processing
    await page.waitForTimeout(1000);
    
    // Captura: Después del registro
    await page.screenshot({ path: path.join(artifactsDir, 'auth_after_register.jpg') });
    
    // Now test login (AUTH-04)
    await page.goto('/login');
    
    // It should be empty, let's fill it with test user (assuming paciente@test.com exists from seed)
    await page.fill('input[type="email"]', 'paciente@test.com');
    await page.fill('input[type="password"]', 'password123');
    
    await page.click('button:has-text("Ingresar al Sistema")');
    
    // Wait for redirect to home
    await page.waitForTimeout(1000);
    
    // Captura: Login exitoso
    await page.screenshot({ path: path.join(artifactsDir, 'auth_login_success.jpg') });
  });

  test('AUTH-05: Login con clave errónea', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[type="email"]', 'paciente@test.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    await page.click('button:has-text("Ingresar al Sistema")');
    
    await page.waitForTimeout(1000);
    // Debería quedarse en login
    await expect(page).toHaveURL(/.*\/login/);
  });
});
