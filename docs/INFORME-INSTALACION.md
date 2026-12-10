# Informe de instalacion de dependencias

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version: 1.0.0-rc.2

## Resultado

La instalacion de las dependencias termino correctamente mediante el archivo bloqueado del proyecto.

| Comprobacion | Resultado |
|---|---|
| Comando | `npm.cmd ci` |
| Descarga de navegadores Playwright | Deshabilitada durante la instalacion |
| Paquetes instalados | 225 |
| Dependencias auditadas | 226 |
| Dependencias directas verificadas | 11 |
| Archivos modificados por `npm ci` | Ninguno |
| Estado general | Instalacion correcta |

## Entorno

- Node.js: `v22.13.0`
- npm: `11.12.1`
- Sistema: Windows x64
- Administrador de paquetes: npm
- Archivo de bloqueo: `package-lock.json`

La variable `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` se utilizo para evitar la descarga de binarios de navegador durante `npm ci`. La instalacion no equivale a instalar los navegadores de Playwright.

## Dependencias directas instaladas

### Dependencias de desarrollo

- `@fontsource/inter@5.2.8`
- `@playwright/test@1.56.1`
- `@vitest/coverage-v8@3.2.4`
- `axe-core@4.10.3`
- `eslint@9.39.1`
- `lucide-static@0.468.0`
- `prettier@3.6.2`
- `vitest@3.2.4`

### Dependencias de produccion

- `chart.js@4.5.1`
- `jspdf@3.0.4`
- `jspdf-autotable@5.0.2`

La comprobacion `npm ls --depth=0` confirmo que todas las dependencias directas estan presentes en sus versiones declaradas.

## Instalacion reproducible

Se utilizo `npm ci` en lugar de `npm install` para:

- Respetar exactamente `package-lock.json`.
- Evitar cambios no controlados del manifiesto o del bloqueo.
- Reinstalar el directorio `node_modules` desde cero.

La ejecucion informo:

```text
added 225 packages, and audited 226 packages in 20s
```

No se modificaron `package.json` ni `package-lock.json` durante la instalacion.

## Advertencias de instalacion

Durante la instalacion se mostraron dos advertencias de obsolescencia:

- `glob@10.5.0` esta obsoleto y npm indica que existen vulnerabilidades corregidas en versiones posteriores.
- `eslint@9.39.1` esta marcado por npm como una version sin soporte.

Estas advertencias no impidieron que la instalacion finalizara.

## Auditoria de seguridad

La instalacion global reporto:

- 9 vulnerabilidades totales.
- 5 vulnerabilidades criticas.
- 4 vulnerabilidades moderadas.
- 0 vulnerabilidades altas.

La auditoria exclusiva de dependencias de produccion reporto `2` vulnerabilidades criticas relacionadas con `jspdf` y `jspdf-autotable`:

- `jspdf@3.0.4` esta dentro del rango vulnerable reportado por npm (`<=4.2.0`).
- `jspdf-autotable@5.0.2` depende de jsPDF y se considera afectada indirectamente.

npm indica como solucion una actualizacion mayor a `jspdf@4.2.1` y una de `jspdf-autotable@5.0.9`. No se aplico `npm audit fix --force` porque estas actualizaciones pueden alterar la API o el comportamiento de la exportacion PDF.

## Estado del repositorio

La instalacion no modifico archivos de codigo ni manifiestos. El informe es la unica incorporacion documental creada por esta tarea.

## Comandos siguientes

1. Revisar y actualizar jsPDF y jsPDF-AutoTable con pruebas de exportacion PDF.
2. Revisar las actualizaciones disponibles para ESLint, Vitest y sus dependencias transitivas.
3. Instalar los navegadores necesarios con `npm run browser:install` si se requieren pruebas Playwright.
4. Ejecutar `npm test`, `npm run test:vitest` y `npm run lint` despues de cualquier cambio de dependencias.
