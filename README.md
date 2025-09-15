# Sauce Demo — Playwright + Cucumber (TypeScript)

Automatización E2E para la web https://www.saucedemo.com/ usando Playwright y cucumber.  
Patrón aplicado: Page Object Model (POM).

---

## Contenido del repositorio

- `features/` - archivos Gherkin (`.feature`) y support (world, hooks).
- `src/pages/` - Page Objects (Login, Products, Cart, Checkout).
- `src/steps/` - Step definitions (Cucumber).
- `package.json`, `cucumber.js`, `playwright.config.ts` - configuración y scripts.
- `reports/` - salida de reports (json) tras ejecución.

---

## Requisitos

- Node.js 18+  
- npm

---

## Instalación (local)

Instala dependencias:
```bash
npm install
