# Informe de ejecucion de pruebas unitarias

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version: 1.0.0-rc.2

## Resultado general

Las dos suites unitarias disponibles terminaron correctamente.

| Suite | Comando | Resultado | Duracion |
|---|---|---:|---:|
| Node.js test runner | `npm test` | 111 aprobadas, 0 fallidas | 815 ms |
| Vitest | `npm run test:vitest` | 112 aprobadas, 0 fallidas | 1.77 s |

## Pruebas con Node.js

Se ejecuto:

```text
npm test
```

Esta suite usa `node --test tests/*.test.js` y obtuvo:

- Pruebas ejecutadas: 111.
- Pruebas aprobadas: 111.
- Pruebas fallidas: 0.
- Pruebas canceladas: 0.
- Pruebas omitidas: 0.
- Duracion: 815.1965 ms.

Los casos cubren validacion financiera, fechas, calendarios, persistencia, respaldos, importaciones, conflictos, rutas, operaciones CRUD, filtros, reportes, rendimiento simulado y carga de bibliotecas locales.

## Pruebas con Vitest

Se ejecuto:

```text
npm run test:vitest
```

Vitest utilizo el script previo `node scripts/sync-vitest.mjs` y obtuvo:

- Archivos de prueba aprobados: 12.
- Pruebas ejecutadas: 112.
- Pruebas aprobadas: 112.
- Pruebas fallidas: 0.
- Duracion: 1.77 s.

Se aprobaron las suites generadas y manuales correspondientes a navegador, base, importaciones, operaciones, resumen, informes, estabilizacion, rendimiento, casos limite y integracion.

## Casos destacados

Las ejecuciones validaron, entre otros comportamientos:

- Cálculos monetarios en centavos.
- Fechas y periodos personalizados.
- Operaciones de ingreso y gasto.
- CRUD de categorias y metodos de pago.
- Persistencia y aislamiento de datos.
- Manejo de errores de escritura y reinicio.
- Resolucion de conflictos de importacion.
- Generacion de exportaciones CSV y PDF.
- Carga de Chart.js y bibliotecas PDF locales.
- Procesamiento simulado de 5000 registros.
- Resolucion de las doce rutas de la aplicacion.

## Observaciones

- Las pruebas se ejecutaron con Node.js `v22.13.0`.
- Vitest ejecuto la version `3.2.4`.
- La prueba de 5000 registros informa `223.29 ms` en Node y `369.10 ms` en Vitest. Estos valores son mediciones simuladas en memoria, no tiempos de navegador.
- La ejecucion no requirio navegadores Playwright.
- Las pruebas unitarias no sustituyen las pruebas E2E ni las pruebas cross-browser.

## Estado final

Las pruebas unitarias terminaron con resultado positivo. No se detectaron fallos y no fue necesario modificar el codigo fuente durante esta ejecucion.
