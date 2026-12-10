# GGE — Gestor de Gastos Estudiantiles

Versión del código: **1.0.0-rc.2**. Proyecto académico de Elmer Velasquez y Gonzalo Cayoja. Cierre administrativo: 9 de diciembre de 2026. Esta copia independiente prepara la entrega en GitHub; no es una nueva versión funcional ni un despliegue público.

## Problema y usuario
Los estudiantes necesitan organizar ingresos y gastos dispersos, conocer su saldo y consultar sus movimientos por períodos. GGE propone centralizar estas tareas en una interfaz web local. Está dirigido a estudiantes que administran su presupuesto personal. No se ha realizado un estudio de usuarios que cuantifique el problema.

## Objetivos
Registrar y clasificar movimientos; consultar saldo e historial filtrado; generar reportes y respaldos de datos.

## Funcionalidades
Dashboard, gastos, ingresos, categorías, métodos de pago, historial, estadísticas, reportes, respaldos, configuración, demostración y mantenimiento. Moneda BOB, interfaz ES/EN y temas claro/oscuro. Exportación CSV, JSON y PDF; importación JSON con fusión o reemplazo según el tipo de respaldo. Usar datos ficticios en la demostración.

## Tecnologías y arquitectura
HTML5, CSS3, JavaScript ES Modules, Chart.js, jsPDF y AutoTable; LocalStorage; siete esquemas JSON. Node.js y npm para herramientas de desarrollo; Python para servir archivos estáticos.

```mermaid
flowchart TD
 S[Servidor estático] --> B[Navegador: HTML CSS JS y esquemas JSON]
 U[Estudiante] --> B
 B --> A[Vistas y router hash]
 A --> C[Application y dominio]
 C --> T[Store]
 C --> R[ContextRepository y StorageAdapter]
 R <--> L[LocalStorage: gge:data y gge:demo]
```
El navegador carga la interfaz, módulos y esquemas desde el servidor estático. Los movimientos se crean mediante formularios o datos ficticios de demostración; se validan en la aplicación y se guardan en LocalStorage por contexto. No existe backend operativo. Un backend futuro asumiría autenticación, autorización, persistencia compartida y sincronización mediante una API.

## Estructura
- `index.html`, `css/`: interfaz y estilos.
- `js/`: core, application, domain, infrastructure y presentation.
- `schemas/`: siete esquemas JSON.
- `vendor/`: recursos locales y licencias.
- `tests/`, `e2e/`, `scripts/`, `config/`: pruebas y herramientas.
- `docs/`: procedencia y limitaciones; `evidencias/`: registro académico pendiente.

## Instalación y ejecución
Requisitos: navegador moderno, Python 3; Node.js 22 y npm para preparar recursos y ejecutar herramientas. Desde la raíz del repositorio:

```bash
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci
npm run vendor
python3 -m http.server 8000 --bind 127.0.0.1
```
Abrir http://127.0.0.1:8000. No abrir con file://. No instalar navegadores para esta preparación. Las fuentes Inter faltan en RC2 y se regeneran con vendor; no ejecutar assets:install ni actualizar el lockfile. El servidor local no debe exponerse a la red. LocalStorage depende del origen (host y puerto); no usar información financiera real ni compartir respaldos. Detener con Ctrl+C.

## Pruebas
```bash
npm test
npm run test:vitest
npm run test:coverage
npm run lint
npm run format:check
```
Resultados históricos de RC2: 111 pruebas Node y 112 Vitest satisfactorias (casos compartidos), cobertura de líneas y sentencias 97,81%, ramas 91,04%, funciones 93,54%. Aceptación manual histórica: 12 módulos y 10 comprobaciones locales reportadas por el usuario. No equivalen a nuevas pruebas del clon. E2E (140) y multinavegador (420) aplazadas. No se certifica accesibilidad ni seguridad integral.

## Limitaciones y evolución
DEF-006-001: manejo de errores de conflictos de importación, aplazado; no se ha demostrado pérdida de datos. Once deudas técnicas abiertas, trazabilidad parcial, datos locales sin cifrado propio y riesgo de concurrencia. Ver [estado técnico](docs/ESTADO-TECNICO.md). No publicar mediante Pages sin autorización.

## Integrantes e historial
Repositorio previsto: https://github.com/evelasquez-4/GestorGastos (existencia no verificada).
- Elmer Velasquez — GitHub: `evelasquez-4`.
- Gonzalo Cayoja — GitHub: `gonzobst-ai`.

El historial Git comenzará con la importación real de la línea base. No se reconstruyen commits anteriores ni se atribuyen contribuciones no acreditadas. Ambos integrantes deberán realizar cambios auténticos, ramas y revisión cruzada. Ver [procedencia](docs/PROCEDENCIA.md).

Las licencias de terceros se conservan en vendor. No se concede una licencia nueva al código propio sin decisión de sus titulares.
