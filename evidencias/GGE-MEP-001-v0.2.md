# GGE-MEP-001 — Matriz de evidencias de pruebas

**Versión:** 0.2 — revisión propuesta, pendiente de aprobación | **Fecha:** 10 de diciembre de 2026

**Proyecto:** Gestor de Gastos Estudiantiles (GGE) · Elmer Velasquez y Gonzalo Cayoja.

**Alcance:** etapa académica complementaria, punto 2. DIA-001–014 aprobadas por Elmer en conversación. Punto 1 abierto; fases originales cerradas administrativamente. RC2 y PFE inmutables; sin publicación de la aplicación.

**Control de cambios:** v0.1 aprobada por Elmer; se conserva sin modificaciones. Esta revisión incorpora un reporte adicional del 10/12/2026, sin sustituir la evidencia anterior. GGE-RIA-001 aprobado; GGE-RCI-001 pendiente.

## 1. Matriz de trazabilidad
| ID | Requisito / control | Fuente | Estado | Acción pendiente |
|---|---|---|---|---|
| MEP-01 | IA en fase 6 | EIA, QAR, DEF, ACT-006, RC2 | Documentado y contraste estático | Revisión de ambos |
| MEP-02 | IA en fase 7 | EIA, SCM, CICD, ACT-007, YAML | Documentado; no ejecutado | Revisión de ambos |
| MEP-03 | Comprensión individual | ../docs/GGE-RCI-001.md | Pendiente | Respuestas propias y revisión |
| MEP-04 | Node 111/111 | AUDIT-SIMPLIFIED-RC2.txt 119–126 | Histórico inspeccionado | No atribuir a Gonzalo |
| MEP-05 | Vitest 112/112 | Mismo log 157–160 | Histórico inspeccionado | No sumar suites |
| MEP-06 | Cobertura y lint/formato | Mismo log 193–221 | Histórico inspeccionado | Alcance dominio |
| MEP-07 | Instalación y unitarias independientes | GGE-TASK-001; VALIDACION-INSTALACION.md | Reportado | Recibir documento, conteos, SHA |
| MEP-08 | CP-001 flujo correcto | GGE-RPT-001.md | Satisfactorio reportado (Gonzalo y Elmer) | Detalle y evidencia primaria |
| MEP-09 | CP-002 entrada inválida | GGE-RPT-001.md | Satisfactorio reportado (Gonzalo y Elmer) | Detalle y evidencia primaria |
| MEP-10 | CP-003 teclado | GGE-RPT-001.md | Gonzalo: satisfactorio reportado; Elmer: global pendiente, 10/10 controles afirmativos | Ratificación, secuencia y evidencia primaria |
| MEP-11 | Registro en mismo repositorio | GestorGastos | Pendiente | Rama, commit, PR, revisión e integración |
| MEP-12 | Conservación de RC2/PFE | SHA-256 de archivos originales | Verificado en preparación | Contraste Git tras integración |
| MEP-13 | Privacidad | Revisión de Elmer reportada | Parcial | Revisar nuevos documentos y capturas |

## 2. Condiciones de cierre propuestas
- Conservar las tres aprobaciones v0.1 (RIA, RPT, MEP); aprobar las revisiones v0.2 y RCI pendiente, completar resultados reales y comprensión individual.
- Incorporar documentos y evidencias autorizadas al mismo repositorio mediante `feature/ai-testing-evidence`, sin interferir con `feature/installation-validation`.
- Registrar commit, PR, revisión e integración reales; comprobar que el diff solo incluye documentación y evidencias autorizadas. No añadir workflows, archivos de datos personales, logs crudos ni respaldos.
- Mantener punto 1 abierto hasta acreditar su propio PR y revisión. No declarar RA-06 o RA-07 integralmente satisfechos por las tres pruebas.
- Solicitar aprobación expresa antes de GGE-EA-ACT-002. No se genera acta de cierre ahora.

## 3. Referencias internas
[Registro IA](../docs/GGE-RIA-001.md) · [Comprensión](../docs/GGE-RCI-001.md) · [Pruebas](GGE-RPT-001.md). La validación independiente se enlazará cuando esté disponible en main. Repositorio: https://github.com/evelasquez-4/GestorGastos.

## 4. Evaluación de revisión 0.2

Fuente adicional: reporte de Elmer del 10/12/2026, macOS, procedencia declarada GGE-TASK-001. SHA, navegador, conteos y archivos pendientes. Autoría de ejecución por aclarar. MEP-08 y MEP-09 permanecen reportados, MEP-10 requiere resolver discrepancia entre estado global pendiente y diez controles positivos. Ninguna evidencia primaria nueva inspeccionada. MEP-07, MEP-11 y MEP-13 no avanzan por este reporte; MEP-03 pendiente. MEP-12: SHA-256 de RC2 y PFE comprobados nuevamente contra valores históricos; no implica equivalencia con Git remoto. Los 13 controles conservan sus identificadores. No procede cierre del punto 2 ni del punto 1. No se realizaron operaciones GitHub.
