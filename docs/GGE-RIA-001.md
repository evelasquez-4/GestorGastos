# GGE-RIA-001 — Registro de uso de IA

**Versión:** 0.1 — borrador para revisión | **Fecha:** 10 de diciembre de 2026

**Proyecto:** Gestor de Gastos Estudiantiles (GGE) · Elmer Velasquez y Gonzalo Cayoja.

**Alcance:** etapa académica complementaria, punto 2. DIA-001–014 aprobadas por Elmer en conversación. Punto 1 abierto; fases originales cerradas administrativamente. RC2 y PFE inmutables; sin publicación de la aplicación.

## 1. Objeto y procedencia
El punto 2 de entregaDemostracion.txt exige registro de IA y pruebas en el mismo repositorio. El tema 6 de RequisitosProyecto.rtf exige dos intervenciones en etapas distintas, prompt, propuesta, decisión y verificación, y comprensión de ambos integrantes. Se reutiliza GGE-EIA-001 v1.0, aprobado documentalmente por ACT-007. Los textos literales siguientes se transcriben de ese registro; no se dispone aquí de exportación independiente de los mensajes originales. La aprobación corresponde a Elmer, no se atribuye a Gonzalo sin evidencia.

## 2. IA-01 / EIA-01 — Fase 6, calidad
**Prompt literal registrado:**

> Apruebo GGE-DEF-001 v1.0 y GGE-DT-001 v1.0. Selecciono la alternativa A. Acepto el aplazamiento de DEF-006-001 y los riesgos documentados. Genera GGE-QAR-001 v1.0 y prepara el borrador GGE-ACT-006 sin modificar RC2. No cierres la Fase 6 ni inicies la Fase 7 sin mi autorización expresa.

**Propuesta de IA:** consolidar QAR y acta, mantener DEF-006-001 abierto y aplazado, registrar ocho riesgos y once deudas, emitir dictamen favorable condicionado sin certificar integralmente ni modificar código.

**Decisión humana literal registrada:**

> Apruebo formalmente GGE-QAR-001 v1.0 y GGE-ACT-006. Ratifico el aplazamiento de DEF-006-001, los riesgos, los once elementos de deuda técnica y todas las limitaciones residuales documentadas, incluido el alcance parcial de trazabilidad y evidencias académicas. Autorizo el cierre definitivo de la Fase 6 bajo la estrategia académica simplificada, conservando RC2 y los requisitos originales. Genera el acta aprobada y actualiza el estado general del proyecto. No modifiques RC2 ni inicies la Fase 7 hasta mi autorización expresa.

**Verificación:** QAR y ACT-006, auditoría histórica y contraste estático renovado en esta preparación: `js/presentation/complement.js` líneas 152–170 vacía el panel antes de `merge` y los callbacks llaman `draw()` directamente; `js/domain/imports.js` líneas 74–87 lanza `Nombre protegido` al intentar cambiar un nombre predefinido. La excepción puede dejar el panel vacío; no se acredita reproducción UI ni pérdida de datos. El defecto sigue abierto. La mejora propuesta (capturar el error y conservar opciones recuperables) no se implementó. El aporte efectivamente aceptado fue explicitar riesgos y condiciones de aceptación en la documentación.

## 3. IA-02 / EIA-02 — Fase 7, distribución
**Prompt literal registrado:**

> Apruebo formalmente GGE-SDP-001 v1.0. Autorizo la elaboración de GGE-SCM-001 v1.0 y GGE-CICD-001 v1.0, incluyendo instrucciones detalladas de GitHub, comandos Git y una propuesta de workflow YAML. No publiques la aplicación, no crees repositorios ni modifiques RC2 sin mi autorización expresa.

**Propuesta de IA:** SCM y CICD, GitHub Flow, staging selectivo y workflow manual con preparación separada de despliegue, `publish=false`, rama main y permisos por job.

**Decisión humana literal registrada:**

> Apruebo formalmente GGE-SCM-001 v1.0 y GGE-CICD-001 v1.0. Autorizo la elaboración de GGE-MIN-001 v1.0, GGE-MUS-001 v1.0 y GGE-DRP-001 v1.0, utilizando RC2 como línea base. No publiques la aplicación, no crees repositorios ni modifiques el código fuente sin mi autorización expresa.

**Verificación:** SCM, CICD y ACT-007; se inspeccionó el YAML dentro de GGE-FASE7-SCM-CICD.zip. `workflow_dispatch` define publish booleano falso; prepare exige main; deploy exige main y publish verdadero, depende de prepare y recibe permisos pages/id-token. La propuesta usa Node 22 y acciones por versión mayor, pendientes de validación/fijación por SHA. No ejecuta una suite de pruebas en el YAML: prepara recursos, comprueba diferencias y empaqueta. No se ejecutó ni se instaló el workflow. El control técnico no sustituye autorización humana. La mejora documental fue separar preparación de publicación y explicitar el control de autorización; no se acredita despliegue operativo.

## 4. Balance y pendientes
Dos intervenciones documentadas, con decisiones de Elmer y contraste documental/estático. RA-06 y CD-011 siguen parciales hasta acreditar comprensión y revisión de ambos integrantes (véase GGE-RCI-001.md). Para publicación del registro, revisar privacidad y conservar fuentes originales en archivo privado; no inventar enlaces a mensajes. No se atribuye a Gonzalo aceptación de las decisiones históricas.

## 5. Fuentes
GGE-EIA-001 v1.0, GGE-QAR-001 v1.0, GGE-DEF-001 v1.0, GGE-DT-001 v1.0, ACT-006 y ACT-007 aprobadas, GGE-SCM-001, GGE-CICD-001, YAML en GGE-FASE7-SCM-CICD.zip, RC2. Identidad de fuentes en el manifiesto privado adjunto al paquete.
