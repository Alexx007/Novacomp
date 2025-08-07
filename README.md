# Automatización de Escenarios Web y Móvil con Playwright

## Descripción

Este proyecto contiene pruebas automatizadas utilizando Playwright para dos escenarios principales:

### Escenario 1: Netflix (Web)

- Navegar a [www.netflix.com](https://www.netflix.com).
- Maximizar la ventana del navegador.
- Extraer e imprimir en consola:
  - La URL actual.
  - Los títulos de tres películas del género suspenso.

### Escenario 2: Gmail (Móvil)

- Acceder a la aplicación web de Gmail simulando un dispositivo móvil.
- Capturar e imprimir el mensaje de inicio de sesión exitoso.

---

## Consideraciones Técnicas y Buenas Prácticas

- El acceso a Gmail mediante automatización es desafiante debido a las estrictas medidas de seguridad y detección de bots de Google.
- Se recomienda realizar el inicio de sesión manualmente y guardar el estado de la sesión para evitar bloqueos por parte de Google.
- Se utiliza `playwright-stealth` para intentar minimizar la detección como bot, aunque no garantiza eludir todas las restricciones.
- Las pruebas están diseñadas para ejecutarse en entornos reales, con navegadores en modo no headless cuando es necesario.
- Se recomienda almacenar las sesiones y credenciales de forma segura, evitando exponer datos sensibles en el código.

---

## Requisitos

- Node.js >= 14
- Playwright instalado (`npm install @playwright/test`)
- Dependencias adicionales según configuración (por ejemplo, `playwright-extra` y `playwright-stealth`)

---

## Ejecución

Para correr las pruebas:

```bash
npx playwright test
