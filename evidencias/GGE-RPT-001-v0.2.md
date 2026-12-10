# GGE-RPT-001 — Registro de pruebas

**Versión:** 0.2 — revisión propuesta, pendiente de aprobación | **Fecha:** 10 de diciembre de 2026

**Proyecto:** Gestor de Gastos Estudiantiles (GGE) · Elmer Velasquez y Gonzalo Cayoja.

**Alcance:** etapa académica complementaria, punto 2. DIA-001–014 aprobadas por Elmer en conversación. Punto 1 abierto; fases originales cerradas administrativamente. RC2 y PFE inmutables; sin publicación de la aplicación.

**Control de cambios:** v0.1 aprobada por Elmer; se conserva sin modificaciones. Esta revisión incorpora un reporte adicional del 10/12/2026, sin sustituir la evidencia anterior. GGE-RIA-001 aprobado; GGE-RCI-001 pendiente.

## 1. Alcance y clasificación
Se separan resultados históricos inspeccionados, resultados reportados por Elmer sobre la ejecución de Gonzalo y verificaciones pendientes. No se ejecutaron nuevas suites ni navegador durante esta preparación. Línea base académica reportada: `ccca88bbcd164ceaade800708835f5eefc0ca314`; SHA efectivamente evaluado por Gonzalo pendiente de comprobar.

## 2. Resultados históricos RC2
Fuente: AUDIT-SIMPLIFIED-RC2.txt, líneas 119–126, 157–160, 193–221; QAR y ACT-006.

| Control | Resultado histórico | Alcance |
|---|---|---|
| npm test / Node | 111/111; 0 fallos, 0 omitidas | Suite histórica |
| Vitest | 112/112; 12 archivos | Suite histórica |
| Cobertura | 97,81% líneas y sentencias; 91,04% ramas; 93,54% funciones | Dominio, no toda la interfaz |
| ESLint y Prettier | PASS | Auditoría histórica |
| 5000 registros | 49,24 ms Node; 117,08 ms Vitest; 124,57 ms con cobertura | Almacenamiento simulado, no navegador |
| PDF | 6 páginas | Prueba automatizada histórica |

Las suites comparten casos; no sumar como 223 casos únicos. El registro histórico no acredita por hash la identidad del árbol ejecutado con el ZIP. Se conserva el original privadamente por contener rutas locales.

## 3. Validación independiente GGE-TASK-001
Elmer confirmó instalación, ejecución de pruebas unitarias, comprobaciones funcionales y documento completado. No se recibió el documento ni los conteos unitarios. Fecha exacta, sistema, versiones, SHA, Issue y PR pendientes. No atribuir 111/111 históricos a Gonzalo.

## 4. Tres comprobaciones requeridas — reporte previo sobre Gonzalo
| ID | Procedimiento previsto | Resultado esperado | Resultado reportado | Evidencia |
|---|---|---|---|---|
| CP-001 | Registrar gasto ficticio válido | Registro y saldo actualizado | Satisfactorio | Pendiente de inspección |
| CP-002 | Intentar guardar gasto con importe negativo | Rechazo, sin registro ni cambio de saldo | Satisfactorio | Pendiente de inspección |
| CP-003 | Completar registro sin ratón mediante teclado | Orden adecuado, foco visible y operación funcional | Satisfactorio | Pendiente de inspección |

### Ficha a completar por Gonzalo para cada caso
| Dato | CP-001 | CP-002 | CP-003 |
|---|---|---|---|
| Fecha, entorno y SHA | Pendiente | Pendiente | Pendiente |
| Datos ficticios / precondición | Pendiente | Pendiente | Pendiente |
| Pasos realmente ejecutados | Pendiente | Pendiente | Pendiente |
| Resultado observado (saldo antes/después, mensaje o secuencia de teclas/foco) | Pendiente | Pendiente | Pendiente |
| Captura o evidencia real | Pendiente | Pendiente | Pendiente |
| Revisión de Elmer | Pendiente | Pendiente | Pendiente |

El resultado satisfactorio fue comunicado por Elmer; no se ha inspeccionado evidencia primaria. Una captura estática por sí sola no demuestra navegación por teclado: registrar secuencia y foco observado. No repetir pruebas si la evidencia existente es suficiente; si faltan datos, repetir de forma explícita con fecha nueva y datos ficticios.

## 5. Limitaciones vigentes
DEF-006-001 abierto, 11 deudas técnicas abiertas; 140 E2E RC2 y 420 ejecuciones cross aplazadas. No certificación WCAG, seguridad integral ni compatibilidad completa. No instalar navegadores ni modificar RC2. Punto 2 pendiente de incorporación y revisión en GitHub.

## 6. Reporte adicional de Elmer — 10/12/2026

Responsable declarado: Elmer Velasquez. Procedencia declarada: original (GGE-TASK-001). Entorno: macOS; versión, navegador, SHA y conteos unitarios pendientes. No se ha aclarado si Elmer ejecutó las pruebas o registró resultados de Gonzalo; no se fusionan las autorías.

| Caso | Estado global declarado | Resultado observado detallado | Archivos |
|---|---|---|---|
| CP-001 | Satisfactorio | Pendiente | Pendiente |
| CP-002 | Satisfactorio | Pendiente | Pendiente |
| CP-003 | Pendiente | Pendiente | Pendiente |

### CP-003 — controles individuales reportados

| Control | Reporte |
|---|---|
| Acceso al módulo Gastos mediante teclado | Sí |
| Indicador de foco visible | Sí |
| Orden de navegación coherente | Sí |
| Retroceso con Shift + Tab | Sí |
| Campos de texto accesibles | Sí |
| Selectores operables mediante teclado | Sí |
| Botón Guardar accesible | Sí |
| Confirmación perceptible | Sí |
| Registro completado sin ratón | Sí |
| Ausencia de bloqueo del teclado | Sí |

Diez de diez controles afirmativos, pero estado global pendiente. Se requiere ratificación explícita, secuencia real y evidencia; no equivale a certificación de accesibilidad. Observaciones: ninguna proporcionada.

### 6.1. Revisión documental
No se inspeccionaron capturas ni VALIDACION-INSTALACION.md. No se ejecutaron pruebas nuevas. Los estados anteriores de Gonzalo se conservan como reportados, no verificados. Solicitar SHA del árbol probado, navegador y versión, saldo y registro/persistencia de CP-001, importe y mensaje real y ausencia de cambios de CP-002, secuencia y ratificación de CP-003. No inferir datos a partir de ejemplos. Si no hay evidencia original suficiente, registrar una nueva ejecución con fecha y autor reales. Revisar privacidad antes de publicar.
