# Informe de preparacion de bibliotecas locales

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version: 1.0.0-rc.2

## Resultado

La preparacion de las bibliotecas locales termino correctamente con el comando:

```text
npm run vendor
```

El script copio las bibliotecas desde `node_modules` hacia `vendor` y tambien integro las licencias correspondientes.

| Comprobacion | Resultado |
|---|---|
| Bibliotecas integradas | 7 |
| Archivos de licencia integrados | 7 |
| Errores de integracion | 0 |
| Estado del repositorio | Sin cambios pendientes |

## Bibliotecas preparadas

| Biblioteca | Archivo local | Tamano |
|---|---|---:|
| Inter regular | `vendor/inter-400.woff2` | 23.664 bytes |
| Inter bold | `vendor/inter-700.woff2` | 24.356 bytes |
| Lucide wallet | `vendor/wallet.svg` | 465 bytes |
| axe-core | `vendor/axe.min.js` | 553.446 bytes |
| Chart.js | `vendor/chart.umd.js` | 208.518 bytes |
| jsPDF | `vendor/jspdf.umd.min.js` | 419.224 bytes |
| jsPDF-AutoTable | `vendor/jspdf.plugin.autotable.min.js` | 35.569 bytes |

## Licencias preparadas

| Biblioteca | Archivo de licencia |
|---|---|
| Inter | `vendor/inter-LICENSE` |
| Lucide | `vendor/lucide-LICENSE` |
| axe-core | `vendor/axe-LICENSE` |
| Chart.js | `vendor/chart-LICENSE.md` |
| jsPDF | `vendor/jspdf-LICENSE` |
| jsPDF-AutoTable | `vendor/autotable-LICENSE.txt` |

Se verifico que existen en el directorio `vendor` todas las bibliotecas principales y sus licencias.

## Resultado del script

El script `scripts/vendor.mjs` reporto:

```text
Todas las bibliotecas fueron integradas.
```

No se detectaron archivos de origen faltantes ni licencias ausentes.

## Dependencias utilizadas

La preparacion utilizo las siguientes versiones instaladas:

- `@fontsource/inter@5.2.8`
- `lucide-static@0.468.0`
- `axe-core@4.10.3`
- `chart.js@4.5.1`
- `jspdf@3.0.4`
- `jspdf-autotable@5.0.2`

## Estado final

La ejecucion termino con codigo exitoso y dejo los recursos locales disponibles sin modificaciones pendientes en Git. Los recursos pueden ser utilizados sin descargar bibliotecas externas durante la ejecucion de la aplicacion.
