# VAWHITE · tienda web (estática)

HTML, CSS y JavaScript sin dependencias. **Debe abrirse con un servidor local**: si haces doble clic en `index.html` (file://), el navegador bloquea las fuentes y `data/reviews.json`.

## Ejecutar en Visual Studio Code

1. Descomprime `vawhite-web.zip` y abre la carpeta `vawhite` con **Archivo → Abrir carpeta…**
2. Elige una opción:
   - **Live Server (la más fácil):** VS Code te sugerirá instalar la extensión recomendada *Live Server*. Instálala y pulsa **Go Live** en la barra inferior → se abre http://localhost:5500
   - **Terminal con Node.js:** `Terminal → Nueva terminal` y ejecuta `npm start` → http://localhost:5500
   - **Terminal con Python:** `python -m http.server 5500` (en Mac/Linux, `python3`)
   - **Depurar (F5):** lanza el servidor y abre Chrome con depuración.
3. La puerta de edad aparece en la primera visita. Para verla de nuevo, borra la cookie `vw_age` (DevTools → Application → Cookies).

## Qué editar

| Archivo | Para qué |
| --- | --- |
| `js/data.js` | Productos, precios por puffs, envíos, promos, horario y **`VW.WHATSAPP`** (tu número: `5939XXXXXXXX`, sin «+») |
| `data/reviews.json` | Reseñas reales (formato en `data/README-resenas.md`) |
| `css/styles.css` | Colores, tipografía, animaciones |
| `index.html` | Textos y secciones |
| `brand/` | Logotipos · `fonts/` fuentes autoalojadas · `media/hero/` video del hero |

Estructura JS: `main.js` (tienda, carrito, checkout, hero), `season.js` (Navidad, promos, efectos), `vapi.js` (chatbot VAPI), `whatsapp.js` (panel de WhatsApp), `art.js` (ilustraciones SVG de cada vape).

Pendientes del negocio en `negocio.md` (marcas `[PENDIENTE]`). No guardes claves ni secretos en estos archivos: el sitio es público.
