# Informe de revision de las instrucciones del README

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version revisada: 1.0.0-rc.2

## Conclusion

Las instrucciones del README son parcialmente adecuadas. Son suficientes para describir el proyecto y preparar una ejecucion basica en un entorno compatible, pero no constituyen una guia completa para operar el gestor como usuario.

## Resultado general

| Aspecto | Valoracion | Motivo |
|---|---|---|
| Descripcion del proyecto | Adecuada | Explica problema, usuario, objetivos y funcionalidades |
| Arquitectura | Adecuada | Describe tecnologias, flujo principal y persistencia |
| Requisitos | Parcialmente adecuada | Nombra herramientas, pero no documenta versiones exactas ni comprobacion |
| Instalacion | Adecuada | Indica dependencias, biblioteca vendorizada y servidor |
| Ejecucion | Adecuada | Indica la URL local y que no se debe usar `file://` |
| Operacion funcional | Insuficiente | No explica como registrar movimientos ni usar las vistas principales |
| Seguridad y datos | Parcialmente adecuada | Advierte sobre datos locales, respaldo y no exposicion |
| Windows | Parcialmente adecuada | Usa sintaxis Bash y `python3`, no siempre disponible en Windows |
| Pruebas | Adecuada para desarrollo | Lista los principales comandos y sus limitaciones |

## Hallazgos positivos

1. El README identifica claramente a Python como servidor estatico y a Node.js/npm como herramientas de desarrollo.
2. Advierte correctamente que la aplicacion no debe abrirse mediante `file://`.
3. Indica que el servidor local no debe exponerse a la red.
4. Explica que los datos se almacenan en LocalStorage y son dependientes del origen.
5. Incluye un bloqueo entre dependencia y recursos locales: `npm ci`, `npm run vendor` y servidor HTTP.
6. Distinge entre pruebas historicas y pruebas nuevas del clon, evitando presentar datos antiguos como resultados actuales.
7. Documenta limitaciones conocidas, como E2E aplazado y falta de certificacion integral de accesibilidad o seguridad.

## Hallazgos que requieren mejora

### 1. Falta una guia rapida de operacion

El README describe las funciones, pero no indica los pasos para utilizarlas.

Un usuario nuevo no recibe instrucciones para:

- Abrir el panel de inicio.
- Registrar un ingreso o gasto.
- Elegir categoria y metodo de pago.
- Consultar el historial y aplicar filtros.
- Revisar estadisticas y reportes.
- Crear y restaurar respaldos.
- Activar el modo demostracion.
- Cambiar idioma y tema.
- Restablecer la aplicacion.

La interfaz contiene doce rutas principales: Inicio, Gastos, Ingresos, Categorias, Metodos de pago, Historial, Estadisticas, Reportes, Respaldos, Configuracion, Demostracion y Mantenimiento.

### 2. La informacion de inicio no esta separada por sistema

El bloque de instalacion usa sintaxis Unix:

```text
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows, la sintaxis anterior no es equivalente a PowerShell y `python3` puede no apuntar al Python de usuario. El proyecto fue comprobado con `python` y `npm.cmd`.

El README deberia incluir instrucciones separadas para Windows y macOS/Linux o indicar comandos equivalentes.

### 3. El script `npm start` difiere de la instruccion manual

`package.json` define `npm start` como:

```text
python3 -m http.server 8000
```

La instruccion manual del README agrega `--bind 127.0.0.1`. Esto crea una diferencia de seguridad: el script puede enlazar todas las interfaces segun el comportamiento de Python, mientras que el README recomienda loopback.

Seria necesario hacer que `npm start` utilice el mismo enlace seguro documentado o explicar claramente por que no debe usar ese script.

### 4. Faltan instrucciones sobre datos y respaldos

El README menciona LocalStorage y respaldos, pero no explica el flujo practico:

- Los datos reales y ficticios estan separados.
- El modo demostracion utiliza datos ficticios.
- Antes de restablecer conviene descargar un respaldo opcional.
- Un respaldo completo puede fusionarse o reemplazarse con confirmacion.
- Los respaldos deben mantenerse privados porque contienen informacion financiera.
- Cambiar de puerto u origen puede afectar la disponibilidad de los datos.

### 5. La funcion PDF no esta explicada

El README afirma que existe exportacion PDF, pero no indica el comportamiento alternativo. La aplicacion puede utilizar jsPDF y AutoTable locales o solicitar imprimir y guardar como PDF desde el dialogo del navegador.

### 6. Requisitos incompletos

Aunque nombra Node.js 22 y Python 3, el README no indica:

- Comprobacion mediante `node --version`, `npm --version` y `python --version`.
- Uso de `npm.cmd ci` en entornos Windows donde `npm.ps1` esta bloqueado por Directiva de ejecucion.
- Que los navegadores Playwright son opcionales para la preparacion normal.
- Que Playwright necesita instalacion separada para ejecutar E2E.

### 7. No se documenta la parada del servidor

Se indica detener con Ctrl+C, pero no explica que cerrar el terminal debe cerrar el proceso o que el servidor debe volver a iniciarse en cada sesion.

## Riesgos operativos detectados

- Un usuario puede perder datos al limpiar el LocalStorage o cambiar el origen.
- Un usuario puede modificar datos reales sin salir del contexto de demostracion.
- La ejecucion por `npm start` puede ser menos segura si enlaza mas interfaces que `127.0.0.1`.
- Los comandos Bash pueden fallar o crear confusion en Windows.
- Un usuario puede tratar de publicar o compartir respaldos sin comprender su naturaleza privada.

## Recomendaciones

1. Añadir una seccion de inicio rapido separada por Windows y Unix.
2. Incluir un ejemplo de primer uso con ingreso, gasto, categoria, historial y reporte.
3. Explicar el modo demostracion y el reinicio seguro.
4. Añadir una seccion breve sobre respaldo, importacion y datos almacenados en LocalStorage.
5. Unificar `npm start` y el enlace `127.0.0.1` documentado.
6. Añadir comprobaciones previas de Node, npm y Python.
7. Incluir los comandos de Playwright solo en una seccion opcional de desarrollo.
8. Añadir una nota sobre exportacion PDF y la alternativa de imprimir con el navegador.

## Criterio final

El README es adecuado como descripcion tecnica y como guia inicial de instalacion. No es todavía una guia operativa suficiente para un usuario que desea aprender a usar todas las funciones del gestor sin ayuda adicional.
