# GGE v0.2.0 — Fundamentos técnicos

Ejecutar `python3 -m http.server 8000` desde este directorio y abrir http://localhost:8000. No abrir index.html con file://. No requiere npm para funcionar. Navegador moderno con crypto.randomUUID (localhost o HTTPS).

```mermaid
flowchart TD
 A[Servidor estático] --> B[Navegador: HTML CSS ES Modules y esquemas]
 B --> C[Aplicación y dominio]
 C --> D[Repositorio y adaptador]
 D --> E[LocalStorage: gge:data / gge:demo]
```
Sin backend ni transmisión de registros. Un backend futuro requeriría autenticación, autorización, base de datos y sincronización, previa aprobación.

Disponible: navegación de 12 rutas, dashboard básico, lectura de catálogos e historial, demostración persistente aislada con 30 registros generados al iniciar. Las otras vistas son marcadores explícitos. No hay CRUD, importación/exportación operativa, gráficos, traducción ni tema oscuro todavía. Tipografía de sistema provisional; recursos Inter/Lucide pendientes. No es el producto final.

`npm test` ejecuta las 31 pruebas nativas sin instalar paquetes. `npm install` y `npm run test:vitest`, `npm run lint`, `npm run format:check` requieren acceso al registro npm. Versiones directas fijadas provisionalmente; instalación, lockfile, cobertura y compatibilidad pendientes. El validador local cubre los operadores usados por los siete esquemas, no es un motor general Draft 2020-12; fechas UTC restringidas a segundos 00–59. La integridad de contextos se comprueba al cargar y guardar; la integridad de respaldos y las reglas de transición CRUD quedan pendientes. Control de revisión no garantiza exclusión mutua. Pruebas de navegador pendientes.

Líneas base SRS 1.2, SAD 1.1, SDM 1.2, UIDS 1.2; contraste parcial. Fase 5 abierta, Fase 6 no iniciada.

## v0.3.0 — Incremento 2
Ejecutar `python3 -m http.server 8000` y abrir http://localhost:8000. En Gastos, Ingresos o Historial, seleccionar Registrar movimiento; editar o eliminar desde cada tarjeta. En Categorías y Métodos de pago, crear, editar, archivar, reactivar y eliminar elementos personalizados sin uso. Los datos se guardan por contexto. No usar datos sensibles hasta completar las pruebas de navegador.

Pruebas: `npm test` (41 casos Node). El registro npm no fue accesible; las herramientas configuradas no se instalaron. Chromium bloqueó la navegación local por política del entorno. No se certifica la interfaz ni cobertura. Se usan confirmaciones nativas y tarjetas provisionales, no el UI Kit definitivo. Las bibliotecas locales, validación general Draft 2020-12, repositorios completos, diseño responsive final, gráficos, exportación/importación y configuración siguen pendientes. No se cierra Fase 5 ni se inicia Fase 6.

## v0.4.0
Dashboard con períodos y proyección, historial con filtros y orden, tabla escritorio y tarjetas móvil. Ejecutar `python3 -m http.server 8000` y abrir http://localhost:8000. Pruebas: `npm test`. Véase docs/INC3.md para limitaciones vigentes.

## v0.5.0 — Estadísticas y reportes
Cuatro conjuntos estadísticos efectivos, tablas accesibles, CSV UTF-8 BOM, JSON completo/parcial y reporte imprimible. Las bibliotecas oficiales no están incluidas: DNS de npm bloqueado. En una máquina conectada ejecutar `npm install` y `npm run vendor`; reiniciar servidor. Versiones directas provisionales, sin lockfile ni verificación de instalación. Sin bibliotecas, se muestran barras provisionales y se usa impresión del navegador para PDF. No es equivalente a los cuatro tipos gráficos definitivos ni a PDF jsPDF verificado. Filtros de exportación provienen del historial de la sesión. Fase 5 abierta; pruebas de navegador, cobertura, accesibilidad integral y herramientas npm pendientes.

## v0.6.0
Nuevas vistas Respaldos, Configuración y Mantenimiento. Importación con confirmación y conflictos explícitos. Inglés parcial y tema oscuro inicial. Consultar docs/INC5.md y TEST-RESULTS.txt. Probar con datos ficticios antes de usar datos reales. Fase 5 abierta.

## v0.7.0 — integración parcial
Barra móvil, menú complementario, registro rápido provisional y diccionario de traducción parcial. Consulte docs/INC6.md y TEST-RESULTS.txt. No es una versión final. Fase 5 abierta. Para ejecutar: python3 -m http.server 8000. Para pruebas: npm test.

## 0.7.1
Estabilización parcial sobre ZIP integrado. Véase docs/EST-071.md.

## 0.7.2
Estabilización parcial: véase docs/EST-072.md.

## v0.7.3
Estabilización parcial: ver docs/EST-073.md y TEST-RESULTS.txt. Fase 5 abierta.

## 0.8.0
Candidata preliminar: véase docs/RC-080.md. Ejecutar `npm ci`, `npx playwright install chromium`, `npm run test:e2e`.
