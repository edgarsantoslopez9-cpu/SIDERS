SIDERS - Sitio estático listo para deploy
Contenido:
- index.html
- styles.css
- script.js
- images/ (3 SVG de ejemplo)

Cómo usar:
1) Descargar y descomprimir este ZIP.
2) Editar archivos (index.html, styles.css, script.js) para personalizar productos, precios e imágenes.
3) Subir todo al repositorio de GitHub y activar GitHub Pages OR desplegar en Netlify / Vercel.

Mercado Pago (integración básica):
- Esta plantilla incluye un botón de 'Pagar con Mercado Pago' que actualmente simula el proceso.
- Para integrar Mercado Pago real:
  1. Crea una cuenta en Mercado Pago y consigue tus credenciales (ACCESS_TOKEN y PUBLIC_KEY).
  2. Usar el SDK de Mercado Pago o el checkout básico. Documentación: https://www.mercadopago.com.mx/developers/es
  3. Implementa un endpoint en tu servidor para crear preferencia y devolver la URL de checkout, o usa la integración front-end con PUBLIC_KEY si corresponde.
- Si no tienes backend, Netlify Functions o Vercel Serverless Functions pueden usarse para crear la preferencia segura.

Transferencia bancaria:
- Reemplaza los datos de ejemplo en index.html/script.js con tu información bancaria real.

Publicar gratis:
- GitHub Pages: crea un repo, sube los archivos y en Settings → Pages activa la rama main (root).
- Netlify: arrastra la carpeta al panel de Netlify y publica.

Personalización rápida:
- Cambia textos en index.html, productos en script.js (array 'products'), colores en styles.css.
- Sustituye images/*.svg por tus fotos reales (misma ruta y nombre o actualiza las rutas).

Contacto:
- Instagram incluido: https://www.instagram.com/siders_drop/
