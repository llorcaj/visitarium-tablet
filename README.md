# Visitarium QR Reader v2

Esta versión está centrada solo en implantar el lector QR.

## Qué incluye

- Selector de idioma.
- Botón principal para escanear QR.
- Redirección automática a Acai en el idioma elegido.
- Entrada manual de código por si falla la cámara.
- Botón de inicio de ruta.
- Código preparado para Android/tablet.

## Cómo probar en PC

1. Descomprime el ZIP.
2. Abre la carpeta en Visual Studio Code.
3. Instala la extensión Live Server.
4. Clic derecho en `index.html`.
5. Pulsa `Open with Live Server`.

## Cómo probar en móvil o tablet

Para que la cámara funcione bien, lo ideal es subirlo a una URL HTTPS, por ejemplo:

https://visitarium.es/kiosco/

Después lo abres en Chrome o Fully Kiosk Browser.

## Cómo crear los QR

Lo mejor es que cada QR contenga un texto simple:

SALA_01

No una URL completa.

Luego en `config.js` se vincula ese código con la URL de Acai en cada idioma.

## Archivos

- `index.html`: estructura.
- `style.css`: diseño.
- `app.js`: funcionamiento.
- `config.js`: URLs e idiomas.
## Nota

Esta versión carga la librería QR desde CDN:

https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js

Para producción podemos preparar una v3 con la librería descargada localmente, sin depender de CDN.
