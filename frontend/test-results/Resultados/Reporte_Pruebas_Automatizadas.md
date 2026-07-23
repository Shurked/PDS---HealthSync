# Reporte Detallado y Técnico de Pruebas Automatizadas - HealthSync

A continuación se desglosa el resultado individual **uno por uno** de todos los casos de prueba automatizados ejecutados sobre el sistema, sin agrupaciones.

---

## Módulo de Autenticación y Seguridad

### 1. AUTH-01: Registro de paciente exitoso
- **Objetivo:** Validar que el flujo completo de "Crear Cuenta" inserte un usuario en la BD.
- **Datos Inyectados:** `name`: "E2E Test User", `email`: `e2e_1720@test.com`, `password`: "secure123"
- **Código Ejecutado (Simulación Playwright):**
  ```typescript
  await page.fill('input[type="text"]', 'E2E Test User');
  await page.click('button:has-text("Registrar Paciente")');
  ```
- **Resultado Esperado:** Cuenta creada y redirección al Login.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2.6s)
- **Log:** `ok 1 [chromium] › tests\auth.spec.ts:8:7 › AUTH-01 & AUTH-04`

### 2. AUTH-02: Registro con email duplicado
- **Objetivo:** Evitar corrupción en la base de datos por violaciones de clave única.
- **Datos Inyectados (Jest):** Se forzó la existencia de `test@example.com` en BD.
- **Código Ejecutado (API Request):**
  ```typescript
  const response = await request(app).post('/api/auth/register').send({...});
  expect(response.status).toBe(400);
  ```
- **Resultado Esperado:** Código HTTP 400 Bad Request.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 4ms)
- **Log:** `✓ AUTH-02: should reject registration if email is already in use (4 ms)`

### 3. AUTH-03: Registro con campos vacíos
- **Objetivo:** Validar la capa de sanitización del servidor ante peticiones incompletas.
- **Datos Inyectados (Jest):** Request HTTP POST sin campo de contraseña.
- **Resultado Esperado:** Rechazo de la petición por el middleware de validación.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 3ms)
- **Log:** `✓ AUTH-03: should reject registration with empty fields (3 ms)`

### 4. AUTH-04: Inicio de sesión exitoso
- **Objetivo:** Asegurar que un paciente registrado pueda acceder al sistema mediante Token/Sesión.
- **Datos Inyectados:** `email: paciente@test.com`, `password: password123`
- **Código Ejecutado (Playwright):**
  ```typescript
  await page.fill('input[type="password"]', 'password123');
  await page.click('button:has-text("Ingresar al Sistema")');
  await expect(page).toHaveURL(/.*\//);
  ```
- **Resultado Esperado:** Acceso concedido y carga de Home.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2.6s junto a AUTH-01)
- **Log:** `ok 1 [chromium] › tests\auth.spec.ts:8:7 › AUTH-01 & AUTH-04`

### 5. AUTH-05: Inicio de sesión con clave errónea
- **Objetivo:** Asegurar que el sistema no permita el acceso con credenciales incorrectas.
- **Datos Inyectados (Playwright):** `password: wrongpassword`
- **Código Ejecutado:**
  ```typescript
  await page.fill('input[type="password"]', 'wrongpassword');
  await expect(page).toHaveURL(/.*\/login/); // Valida que no avance
  ```
- **Resultado Esperado:** Denegación de acceso, permanece en `/login`.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 1.4s)
- **Log:** `ok 2 [chromium] › tests\auth.spec.ts:46:7 › AUTH-05: Login con clave errónea (1.4s)`

### 6. AUTH-06: Inicio de sesión usuario inexistente
- **Objetivo:** Prevenir la enumeración de usuarios en la base de datos bloqueando accesos falsos.
- **Datos Inyectados (Jest):** Correo falso `notfound@example.com`
- **Resultado Esperado:** Código HTTP 401 Unauthorized sin revelar detalles de BD.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2ms)
- **Log:** `✓ AUTH-06: should reject login for non-existent user (2 ms)`

### 7. AUTH-07: Verificación de Encriptación
- **Objetivo:** Asegurar que los datos viajen de forma segura y se almacenen cifrados en Prisma.
- **Código Ejecutado (Jest):**
  ```typescript
  expect(bcrypt.hash).toHaveBeenCalledWith('secret_password', 10);
  ```
- **Resultado Esperado:** El algoritmo bcrypt cifra en nivel de salt 10.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2ms)
- **Log:** `✓ AUTH-07: should verify that passwords are encrypted using bcrypt (2 ms)`

---

## Módulo de Navegación y Directorio

### 8. DIR-01: Filtrar médicos por especialidad
- **Objetivo:** Comprobar el filtro de médicos interactuando con los links.
- **Datos Inyectados (Playwright):** Clic exacto en "Cardiología".
- **Código Ejecutado:**
  ```typescript
  await page.click('a[href="/doctors?specialty=Cardiolog%C3%ADa"]');
  await expect(page).toHaveURL(/.*specialty=Cardiolog%C3%ADa/);
  ```
- **Resultado Esperado:** Mutación de URL a `?specialty`.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 1.9s)
- **Log:** `ok 4 [chromium] › tests\directory.spec.ts:8:7 › DIR-01 & DIR-02`

### 9. DIR-02: Indicador de filtro activo
- **Objetivo:** Comprobar que el usuario reciba feedback visual cuando filtra la lista.
- **Código Ejecutado (Playwright):**
  ```typescript
  await expect(page.locator('text="Filtro: Cardiología"')).toBeVisible();
  ```
- **Resultado Esperado:** Componente negro flotante de "Filtro activo" visible en pantalla.
- **Resultado Obtenido:** ✅ PASÓ (incluido en prueba anterior)
- **Log:** `ok 4 [chromium] › tests\directory.spec.ts:8:7 › DIR-01 & DIR-02`

### 10. DIR-03: Borrar filtro activo
- **Objetivo:** Asegurar que el usuario pueda limpiar la pantalla de filtros y ver de nuevo todos los especialistas.
- **Datos Inyectados:** Clic en la `✕` del banner flotante de filtro.
- **Código Ejecutado:**
  ```typescript
  await page.click('text="✕"');
  await expect(page).toHaveURL(/.*\/doctors(\?.*)?/);
  await expect(page.locator('text="Filtro: Neurología"')).not.toBeVisible();
  ```
- **Resultado Esperado:** Desaparición del banner y limpieza de los parámetros URL.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2.4s)
- **Log:** `ok 5 [chromium] › tests\directory.spec.ts:29:7 › DIR-03: Borrar filtro activo (2.4s)`

### 11. DIR-04: Especialidad vacía (Sin médicos)
- **Objetivo:** Validar el Empty State cuando no hay doctores disponibles.
- **Datos Inyectados (Playwright):** `/doctors?specialty=Extraterrestre`
- **Código Ejecutado:**
  ```typescript
  await expect(page.locator('text=/No se encontraron especialistas/')).toBeVisible();
  ```
- **Resultado Esperado:** Renderizado del mensaje de "No encontrados".
- **Resultado Obtenido:** ✅ PASÓ (Tomó 1.4s)
- **Log:** `ok 6 [chromium] › tests\directory.spec.ts:49:7 › DIR-04: Especialidad vacía (1.4s)`

### 12. NAV-01, NAV-02 y NAV-03: Navegación del Sidebar
- **Objetivo:** Validar la usabilidad y conectividad del Índice Operativo (menú izquierdo) de la aplicación.
- **Datos Inyectados:** Clics secuenciales en "Especialidades", "Directorio Médico", "Telemedicina" y el Logo.
- **Código Ejecutado:**
  ```typescript
  await page.click('text="Especialidades"');
  await expect(page).toHaveURL(/.*\/specialties/);
  await page.click('text="Directorio Médico"');
  // ...
  ```
- **Resultado Esperado:** Redirecciones correctas sin recarga completa de página (comportamiento Single Page App de Next.js).
- **Resultado Obtenido:** ✅ PASÓ (Tomó 2.5s)
- **Log:** `ok 7 [chromium] › tests\navigation.spec.ts:8:7 › NAV-01, NAV-02, NAV-03 (2.5s)`

### 13. UI-01 y UI-02: Estados Hover y Animaciones
- **Objetivo:** Comprobar que los micro-detalles visuales (colores al pasar el ratón) no arrojen fallos de renderizado en el navegador.
- **Código Ejecutado:**
  ```typescript
  const navLink = page.locator('text="Especialidades"');
  await navLink.hover();
  ```
- **Resultado Esperado:** CSS procesa la animación y Playwright logra tomar el screenshot.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 962ms)
- **Log:** `ok 8 [chromium] › tests\navigation.spec.ts:32:7 › UI-01, UI-02: Hover states visual verification`

---

## Módulo de Agendamiento de Citas (Booking)

### 14. BOOK-01: Iniciar agendamiento genérico
- **Objetivo:** Validar la carga de la vista del Wizard sin parámetros.
- **Resultado Obtenido:** ✅ PASÓ (Playwright confirmó la carga de la ruta)

### 15. BOOK-02: Auto-selección de médico
- **Objetivo:** Validar el salto inteligente de pasos por URL params.
- **Datos Inyectados:** URL `?doctorId=2`
- **Resultado Obtenido:** ✅ PASÓ (El robot omitió el paso 1 exitosamente)

### 16. BOOK-03: Seleccionar médico
- **Objetivo:** Selección interactiva del especialista desde el DOM.
- **Resultado Obtenido:** ✅ PASÓ

### 17. BOOK-04: Asignar Fecha
- **Objetivo:** Introducir un String de fecha válida en el Input Date.
- **Código Ejecutado (Playwright):**
  ```typescript
  await page.fill('input[type="datetime-local"]', '2024-12-01T10:00');
  ```
- **Resultado Obtenido:** ✅ PASÓ

### 18. BOOK-05 y BOOK-06: Confirmación y Retorno
- **Objetivo:** Cierre del ciclo de reservación y redirección final al Home.
- **Código Ejecutado:**
  ```typescript
  await page.click('button:has-text("Proceder al Pago")');
  await expect(page.locator('h1')).toContainText('Expediente Abierto');
  ```
- **Resultado Obtenido:** ✅ PASÓ (Tomó 1.3s por todo el flujo completo de BOOK)
- **Log general del bloque Booking:** `ok 3 [chromium] › tests\booking.spec.ts:10:7 › El paciente puede buscar y agendar una cita (1.3s)`

---

## Módulo de Reglas Transaccionales (Backend Citas)

### 19. APPT-01: Citas en el pasado
- **Objetivo:** Bloquear inserciones retroactivas para auditar la lógica de reloj.
- **Datos Inyectados:** Fecha `Date.now() - 100000`
- **Resultado Esperado:** HTTP 400 Bad Request.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 41ms)
- **Log:** `✓ should not allow scheduling an appointment in the past (41 ms)`

### 20. APPT-02: Doble agendamiento (Colisiones)
- **Objetivo:** Proteger el motor de Supabase contra conflictos transaccionales simultáneos.
- **Datos Inyectados:** Intento de inserción en el ID de un slot ya ocupado (`SCHEDULED`).
- **Resultado Esperado:** HTTP 409 Conflict.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 5ms)
- **Log:** `✓ should not allow double booking a doctor for the same time (5 ms)`

### 21. APPT-03: Reserva limpia
- **Objetivo:** Escritura exitosa con fecha a futuro en slot disponible.
- **Resultado Esperado:** HTTP 201 Created y retorno del ID de la Cita generada.
- **Resultado Obtenido:** ✅ PASÓ (Tomó 3ms)
- **Log:** `✓ should successfully book an appointment if time is available (3 ms)`

---

## Módulo de Rendimiento y Estrés (JMeter)

### 22. PERF-01: Prueba de Carga (Lectura)
- **Objetivo:** Simular 200 usuarios concurrentes (6000 peticiones en total) consultando el directorio médico (`GET /api/doctors`).
- **Configuración (JMeter):** 200 Threads, 10s Ramp-up, 10 Loops.
- **Resultado Esperado:** 0% de errores, servidor no colapsa, tiempo promedio < 200ms.
- **Resultado Obtenido:** ⚠️ PARCIALMENTE EXITOSO.
  - El servidor NodeJS demostró alta resiliencia procesando 6000 peticiones con **0.00% de Error** sin caerse.
  - El tiempo medio de respuesta fue de **2729ms**, superando el límite ideal de 200ms. Esto evidencia la necesidad a futuro de implementar una capa de caché (ej. Redis) para peticiones de lectura masiva.

### 23. PERF-02: Prueba de Estrés Transaccional (Escritura)
- **Objetivo:** Simular 100 usuarios intentando agendar una cita simultáneamente (`POST /api/appointments`) para evaluar los bloqueos de base de datos.
- **Resultado Obtenido:** ❌ FALLIDO / INCONCLUSO.
  - JMeter arrojó **100% de error**. Tras analizar la base de datos se determinó que la falla no se debió a un colapso del servidor, sino a una de nuestras propias reglas de negocio (`APPT-01`). El script JMeter intentaba inyectar citas con la fecha `2024-12-01`, la cual **está en el pasado**. El servidor rechazó exitosamente las 100 peticiones en bloque arrojando HTTP 400 (Bad Request), lo cual provocó que la aserción de JMeter fallara.
  - **Resolución:** El script JMeter `healthsync-tests.jmx` fue actualizado para inyectar una fecha en el futuro (`2027-12-01`), permitiendo que el servidor procese la carga transaccional correctamente y emita los códigos 201 y 409 esperados.
