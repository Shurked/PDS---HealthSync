import { test, expect } from '@playwright/test';
import path from 'path';

// Guardamos las capturas directamente en el directorio de artefactos del asistente
// para que el usuario pueda verlas en el UI.
const artifactsDir = 'C:\\Users\\jorge\\.gemini\\antigravity-ide\\brain\\ea229a66-334e-4f38-bfd9-e54ec249fc16';

test.describe('Flujo de Agendamiento de Citas (E2E)', () => {
  
  test('El paciente puede buscar y agendar una cita', async ({ page }) => {
    // 1. Navegar a la página principal
    await page.goto('/');
    await expect(page).toHaveTitle(/HealthSync/);
    
    // Captura: Home Page
    await page.screenshot({ path: path.join(artifactsDir, '1_home_page.jpg') });

    // 2. Click en Agendar Procedimiento
    await page.click('text="Agendar Procedimiento"');
    await expect(page).toHaveURL(/.*\/booking/);
    
    // Esperar a que la página de booking cargue
    await page.waitForSelector('text="Selección de Personal"');

    // Captura: Selección de Especialista (Paso 1)
    await page.screenshot({ path: path.join(artifactsDir, '2_booking_step1.jpg') });

    // 3. Seleccionar al primer médico (Dr. Carlos Mendoza)
    await page.click('text="Dr. Carlos Mendoza"');
    
    // 4. Seleccionar Fecha y Hora (Paso 2)
    await page.waitForSelector('text="Asignación Temporal"');
    await page.fill('input[type="date"]', '2026-12-01');
    
    // Captura: Selección de Fecha (Paso 2)
    await page.screenshot({ path: path.join(artifactsDir, '3_booking_step2.jpg') });

    // Click en Continuar
    await page.click('text="Proceder a Confirmación"');

    // 5. Confirmación (Paso 3)
    await page.waitForSelector('text="Expediente Abierto"');
    
    // Captura: Confirmación de Cita (Paso 3)
    await page.screenshot({ path: path.join(artifactsDir, '4_booking_step3.jpg') });
    
    // Validar el texto final
    await expect(page.locator('text=Expediente Abierto')).toBeVisible();
  });
});
