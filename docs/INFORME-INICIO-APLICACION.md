# Informe de inicio de la aplicacion

Fecha: 10 de diciembre de 2026  
Proyecto: GGE — Gestor de Gastos Estudiantiles  
Version: 1.0.0-rc.2

## Resultado

La aplicacion se inicio correctamente mediante un servidor estatico local.

| Comprobacion | Resultado |
|---|---|
| Servidor | Python `http.server` |
| Direccion | `http://127.0.0.1:8000/` |
| Interfaz | `HTTP 200 OK` |
| Vinculo de red | Loopback `127.0.0.1` |
| Estado | Activo en segundo plano |

## Comando ejecutado

```text
python -m http.server 8000 --bind 127.0.0.1
```

Se utilizo Python 3.14.3 y se vinculó el servicio unicamente a la interfaz local.

## Verificacion

Se solicito la pagina principal con:

```text
curl.exe -I http://127.0.0.1:8000/
```

La respuesta confirmo:

- Estado: `HTTP/1.0 200 OK`
- Tipo de contenido: `text/html`
- Longitud: `1406` bytes
- Servidor: `SimpleHTTP/0.6 Python/3.14.3`

Tambien se verifico que el puerto `8000` se encuentra a la escucha en `127.0.0.1`.

## Acceso

Abrir en un navegador:

```text
http://127.0.0.1:8000/
```

No es necesario abrir `index.html` con `file://`; la aplicacion debe ejecutarse desde el servidor HTTP local para cargar correctamente sus modulos y recursos.

## Alcance de seguridad

El servidor utiliza `--bind 127.0.0.1`, por lo que no expone la aplicacion a interfaces externas ni a otros equipos de la red.

## Estado final

La aplicacion permanece iniciada en segundo plano y responde satisfactoriamente por HTTP local.
