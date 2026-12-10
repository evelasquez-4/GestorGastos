# Guia rapida de operacion del usuario

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version: 1.0.0-rc.2

## Antes de comenzar

1. Inicie el servidor local:

```text
python -m http.server 8000 --bind 127.0.0.1
```

2. Abra la siguiente direccion en un navegador moderno:

```text
http://127.0.0.1:8000/
```

3. Use la navegacion principal o el menu movil. No abra la aplicacion con `file://`.

> Los datos se guardan en el LocalStorage del navegador para el origen `http://127.0.0.1:8000`. Cambiar el puerto, el equipo o el navegador puede hacer que los datos no aparezcan.

## 1. Abrir el panel de inicio

Seleccione **Inicio** en la navegacion principal o abra:

```text
http://127.0.0.1:8000/#/dashboard
```

El panel muestra:

- Ingresos efectivos del periodo.
- Gastos efectivos del periodo.
- Resultado efectivo.
- Saldo proyectado.
- Movimientos recientes.

Los valores se presentan en bolivianos (BOB). Un movimiento con fecha futura puede formar parte del saldo proyectado, pero no del saldo efectivo ni de algunos periodos historicos.

## 2. Registrar un ingreso o gasto

1. Seleccione **Ingresos** para registrar entradas de dinero o **Gastos** para registrar salidas.
2. Complete los campos del formulario:
   - Fecha.
   - Importe.
   - Categoria.
   - Metodo de pago.
   - Observaciones, si corresponde.
3. Confirme con el boton de registro.
4. Use los controles de editar o eliminar junto al movimiento cuando necesite modificarlo.

Para gastos negativos o situaciones que requieran confirmacion, revise el mensaje que muestra la aplicacion antes de continuar.

## 3. Elegir categoria y metodo de pago

Antes de registrar un movimiento, revise las opciones disponibles:

1. Abra **Categorias**.
2. Cree una categoria personalizada con el nombre y tipo correspondientes.
3. Evite nombres duplicados o protegidos.
4. Abra **Metodos de pago**.
5. Cree o seleccione el metodo utilizado, por ejemplo efectivo o una cuenta bancaria.

No se puede cambiar el tipo de una categoria despues de relacionarla con movimientos. Las referencias historicas protegidas se conservan para no alterar registros anteriores.

## 4. Consultar el historial y aplicar filtros

1. Seleccione **Historial**.
2. Utilice los filtros disponibles para acotar:
   - Tipo de movimiento.
   - Categoria.
   - Metodo de pago.
   - Fecha inicial y fecha final.
   - Importe.
   - Observaciones o texto de busqueda.
3. Combine varios filtros cuando necesite un resultado mas preciso.
4. Revise el orden de los movimientos y elimine los filtros para volver al conjunto completo.

El historial permite distinguir movimientos efectivos y futuros. No utilice el modulo como respaldo permanente; conserve tambien un archivo JSON si necesita conservar los datos fuera del navegador.

## 5. Revisar estadisticas y reportes

### Estadisticas

1. Seleccione **Estadisticas**.
2. Elija Dia, Semana, Mes, Año o Personalizado.
3. Para **Personalizado**, seleccione las fechas Desde y Hasta.
4. Revise los graficos y tablas de gastos por categoria, ingresos y gastos, evolucion del saldo y fuentes de ingresos.

### Reportes

1. Seleccione **Reportes**.
2. Aplique los filtros disponibles, especialmente si necesita un periodo o conjunto de movimientos determinado.
3. Exporte en el formato disponible:
   - CSV.
   - JSON.
   - PDF.

Cuando PDF no este disponible, utilice la opcion del navegador para imprimir la pagina y guardarla como PDF.

## 6. Crear y restaurar respaldos

### Crear un respaldo

1. Seleccione **Respaldos**.
2. Pulse **Descargar respaldo completo**.
3. Guarde el archivo JSON en una ubicacion privada y protegida.

El respaldo puede contener informacion financiera real. No lo publique ni lo comparta con personas no autorizadas.

### Restablecer o importar datos

1. Seleccione **Respaldos**.
2. Pulse para seleccionar el archivo JSON.
3. Revise el tipo de respaldo, el contexto y el numero de movimientos detectados.
4. Resuelva cada conflicto conservando el dato local o usando el dato importado.
5. Confirme la fusion cuando este disponible.

Para reemplazar todos los datos con un respaldo completo, siga la opcion de reemplazo preventivo. La aplicacion primero puede descargar el estado actual antes de aplicar el reemplazo.

La importacion no debe usarse sin comprobar el origen del archivo. Puede crearse una copia previa desde Respaldos antes de una operacion importante.

## 7. Activar el modo demostracion

1. Seleccione **Demostracion** en el menu.
2. Active el modo mediante el control disponible.
3. Observe la etiqueta **Modo demostracion · Datos ficticios**.
4. Realice pruebas con los movimientos ficticios sin mezclar datos reales.
5. Salga del modo demostracion antes de restablecer o importar datos reales.

Los datos de demostracion estan separados de los datos reales. No introduzca informacion financiera real mientras pruebe el modo demostracion.

## 8. Cambiar idioma y tema

1. Seleccione **Configuracion**.
2. Elija **Español** o **English** en el campo Idioma.
3. Elija **Claro** u **Oscuro** en el campo Tema.
4. La preferencia se guarda en el LocalStorage y se aplica a la aplicacion.

Cambiar el navegador, limpiar los datos del sitio o cambiar el origen puede restablecer las preferencias.

## 9. Restablecer la aplicacion

Antes de continuar:

1. Seleccione **Mantenimiento**.
2. Opcionalmente, pulse **Descargar respaldo opcional** para conservar una copia.
3. Pulse **Restablecer aplicacion**.
4. Confirme el dialogo cuando se solicite.

El restablecimiento elimina los datos reales y ficticios y recupera los catalogos iniciales.

> Esta accion puede eliminar movimientos, categorias personales y configuraciones. Haga primero un respaldo si necesita recuperar la informacion.

## Recomendaciones de uso seguro

- No use informacion financiera real en equipos compartidos.
- No comparta respaldos JSON sin controlar su acceso.
- Mantenga el servidor limitado a `127.0.0.1`.
- Detenga el servidor con `Ctrl+C` al finalizar.
- Use datos ficticios para demostraciones y pruebas.
- Haga una copia antes de importar, reemplazar o restablecer datos.
